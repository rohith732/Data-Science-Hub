import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { usePredictMovieRating, useGetMovieInsights, getGetMovieInsightsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Film, Star, TrendingUp } from "lucide-react";

const GENRES = ["Drama", "Action", "Comedy", "Thriller", "Biography", "Crime", "Adventure", "Sci-Fi", "Romance", "Horror", "Animation", "Fantasy", "Documentary", "Mystery", "Other"];

const formSchema = z.object({
  genre: z.string().min(1),
  director: z.string().min(1),
  leadActor: z.string().min(1),
  budget: z.coerce.number().min(0),
  year: z.coerce.number().min(1900).max(2025),
  runtime: z.coerce.number().min(1).max(400),
});

export default function MovieRating() {
  const { data: insights, isLoading } = useGetMovieInsights({
    query: { queryKey: getGetMovieInsightsQueryKey() },
  });
  const predictMutation = usePredictMovieRating();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { genre: "Drama", director: "Christopher Nolan", leadActor: "Leonardo DiCaprio", budget: 150, year: 2020, runtime: 148 },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    predictMutation.mutate({ data: values });
  };

  const ratingColor = (r: number) =>
    r >= 8 ? "text-green-400" : r >= 7 ? "text-yellow-400" : r >= 5 ? "text-orange-400" : "text-red-400";

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Film className="w-8 h-8 text-pink-400" />
          Movie Rating Prediction
        </h1>
        <p className="text-muted-foreground">
          Estimate IMDb-style ratings using regression over genre baselines, director prestige, cast, budget, and era factors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Live Prediction</CardTitle>
              <CardDescription>Enter movie details to estimate its rating.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="genre"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Genre</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select genre" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {GENRES.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="director"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Director</FormLabel>
                        <FormControl><Input placeholder="e.g. Christopher Nolan" {...field} /></FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="leadActor"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lead Actor</FormLabel>
                        <FormControl><Input placeholder="e.g. Tom Hanks" {...field} /></FormControl>
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget ($M)</FormLabel>
                          <FormControl><Input type="number" step="1" {...field} /></FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="year"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Year</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="runtime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Runtime (minutes)</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={predictMutation.isPending}>
                    {predictMutation.isPending ? "Predicting..." : "Predict Rating"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {predictMutation.data && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="border-border/50 bg-card/50">
                <CardHeader><CardTitle>Prediction Result</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className={`text-5xl font-bold mb-1 ${ratingColor(predictMutation.data.rating)}`}>
                      {predictMutation.data.rating.toFixed(1)}
                    </div>
                    <div className="flex items-center justify-center gap-1 text-yellow-400 mb-1">
                      {Array.from({ length: Math.round(predictMutation.data.rating / 2) }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">out of 10 — {predictMutation.data.confidence} confidence</div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground border-b border-border pb-1">Score Breakdown</h4>
                    {predictMutation.data.breakdown.map((f, i) => (
                      <div key={i} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{f.label}</span>
                        <span className={f.impact === "positive" ? "text-green-400" : f.impact === "negative" ? "text-red-400" : "text-muted-foreground"}>
                          {f.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Film, label: "Total Movies", value: insights?.totalMovies?.toLocaleString(), color: "text-pink-400" },
              { icon: Star, label: "Avg Rating", value: insights ? insights.avgRating.toFixed(1) : undefined, color: "text-yellow-400" },
              { icon: TrendingUp, label: "R² Score", value: insights ? `${(insights.modelMetrics.r2Score * 100).toFixed(1)}%` : undefined, color: "text-green-400" },
              { icon: TrendingUp, label: "MAE", value: insights ? insights.modelMetrics.mae.toFixed(2) : undefined, color: "text-blue-400" },
            ].map(({ icon: Icon, label, value, color }) => (
              <Card key={label} className="bg-card/50">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Icon className={`w-5 h-5 ${color} mb-2`} />
                  <div className="text-2xl font-bold">{isLoading ? <Skeleton className="h-8 w-16" /> : value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/50">
              <CardHeader><CardTitle className="text-sm">Rating Distribution</CardTitle></CardHeader>
              <CardContent className="h-[250px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.ratingDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="range" stroke="#888" fontSize={11} />
                      <YAxis stroke="#888" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} />
                      <Bar dataKey="count" name="Movies" radius={[4, 4, 0, 0]}>
                        {insights.ratingDistribution.map((_, i) => (
                          <Cell key={i} fill={`hsl(${30 + i * 18}, 70%, 55%)`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader><CardTitle className="text-sm">Top Genres by Volume</CardTitle></CardHeader>
              <CardContent className="h-[250px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.topGenres.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 40, left: 60, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                      <XAxis type="number" stroke="#888" fontSize={11} />
                      <YAxis type="category" dataKey="label" stroke="#888" fontSize={11} width={60} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} />
                      <Bar dataKey="count" name="Movies" radius={[0, 4, 4, 0]} fill="hsl(var(--chart-4))" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
