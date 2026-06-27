import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { usePredictSales, useGetSalesInsights, getGetSalesInsightsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, DollarSign, Activity } from "lucide-react";

const formSchema = z.object({
  tvBudget: z.coerce.number().min(0).max(500),
  radioBudget: z.coerce.number().min(0).max(500),
  newspaperBudget: z.coerce.number().min(0).max(500),
});

const CHANNEL_COLORS = ["hsl(var(--primary))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"];

export default function Sales() {
  const { data: insights, isLoading } = useGetSalesInsights({
    query: { queryKey: getGetSalesInsightsQueryKey() },
  });
  const predictMutation = usePredictSales();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { tvBudget: 100, radioBudget: 30, newspaperBudget: 20 },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    predictMutation.mutate({ data: values });
  };

  const watchedValues = form.watch();

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-green-400" />
          Sales Prediction
        </h1>
        <p className="text-muted-foreground">
          Forecast product sales from advertising spend across TV, Radio, and Newspaper channels. Model trained on 200 real-world market records.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Budget Allocation</CardTitle>
              <CardDescription>Set advertising spend per channel (in $thousands) to forecast expected sales.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {([
                    { name: "tvBudget", label: "TV Budget", color: "text-primary" },
                    { name: "radioBudget", label: "Radio Budget", color: "text-purple-400" },
                    { name: "newspaperBudget", label: "Newspaper Budget", color: "text-yellow-400" },
                  ] as const).map(({ name, label, color }) => (
                    <FormField
                      key={name}
                      control={form.control}
                      name={name}
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center">
                            <FormLabel className={color}>{label}</FormLabel>
                            <span className="text-sm font-mono font-medium">${watchedValues[name]}k</span>
                          </div>
                          <FormControl>
                            <Slider
                              min={0}
                              max={300}
                              step={5}
                              value={[field.value]}
                              onValueChange={([v]) => field.onChange(v)}
                              className="mt-2"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  ))}
                  <Button type="submit" className="w-full" disabled={predictMutation.isPending}>
                    {predictMutation.isPending ? "Calculating..." : "Forecast Sales"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {predictMutation.data && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="border-l-4 border-l-green-500 bg-card/50">
                <CardHeader><CardTitle>Forecast Result</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-5xl font-bold text-green-400 mb-1">
                      {predictMutation.data.predictedSales.toFixed(1)}k
                    </div>
                    <div className="text-sm text-muted-foreground">{predictMutation.data.unit} — {predictMutation.data.confidence} confidence</div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground border-b border-border pb-1">Channel Contribution</h4>
                    {predictMutation.data.breakdown.map((f, i) => (
                      <div key={i} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{f.label}</span>
                        <span className="font-mono text-green-400">{f.value}</span>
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
              { icon: DollarSign, label: "Records", value: insights?.totalRecords, color: "text-green-400" },
              { icon: TrendingUp, label: "Avg Sales", value: insights ? `${insights.avgSales.toFixed(1)}k` : undefined, color: "text-primary" },
              { icon: Activity, label: "R² Score", value: insights ? `${(insights.modelMetrics.r2Score * 100).toFixed(1)}%` : undefined, color: "text-blue-400" },
              { icon: Activity, label: "RMSE", value: insights ? insights.modelMetrics.rmse.toFixed(2) : undefined, color: "text-yellow-400" },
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
              <CardHeader><CardTitle className="text-sm">TV Spend vs Sales Trend</CardTitle></CardHeader>
              <CardContent className="h-[250px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={insights.trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="x" stroke="#888" fontSize={11} label={{ value: "TV Budget ($k)", position: "insideBottom", offset: -2, fill: "#888", fontSize: 10 }} />
                      <YAxis stroke="#888" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} formatter={(v: number) => [`${v}k`, "Sales"]} />
                      <Line type="monotone" dataKey="y" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))", r: 3 }} name="Sales" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader><CardTitle className="text-sm">Channel Correlation with Sales</CardTitle></CardHeader>
              <CardContent className="h-[250px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.channelCorrelations} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="feature" stroke="#888" fontSize={12} />
                      <YAxis stroke="#888" fontSize={11} domain={[0, 1]} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} formatter={(v: number) => [`${(v * 100).toFixed(1)}%`, "Correlation"]} />
                      <Bar dataKey="importance" name="Correlation" radius={[4, 4, 0, 0]}>
                        {insights.channelCorrelations.map((_, i) => (
                          <Cell key={i} fill={CHANNEL_COLORS[i % CHANNEL_COLORS.length]} />
                        ))}
                      </Bar>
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
