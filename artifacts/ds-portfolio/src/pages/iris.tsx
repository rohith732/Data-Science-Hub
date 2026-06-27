import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend } from "recharts";
import { usePredictIris, useGetIrisInsights, getGetIrisInsightsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Flower2, Activity, Layers } from "lucide-react";

const formSchema = z.object({
  sepalLength: z.coerce.number().min(1).max(10),
  sepalWidth: z.coerce.number().min(1).max(10),
  petalLength: z.coerce.number().min(0.1).max(10),
  petalWidth: z.coerce.number().min(0.1).max(10),
});

const SPECIES_COLORS: Record<string, string> = {
  Setosa: "hsl(var(--primary))",
  Versicolor: "hsl(var(--chart-2))",
  Virginica: "hsl(var(--chart-3))",
};

const SPECIES_TEXT: Record<string, string> = {
  setosa: "text-cyan-400",
  versicolor: "text-purple-400",
  virginica: "text-green-400",
};

export default function Iris() {
  const { data: insights, isLoading } = useGetIrisInsights({
    query: { queryKey: getGetIrisInsightsQueryKey() },
  });
  const predictMutation = usePredictIris();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { sepalLength: 5.1, sepalWidth: 3.5, petalLength: 1.4, petalWidth: 0.2 },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    predictMutation.mutate({ data: values });
  };

  const scatterBySpecies = insights?.scatterData
    ? {
        Setosa: insights.scatterData.filter((p) => p.label === "Setosa"),
        Versicolor: insights.scatterData.filter((p) => p.label === "Versicolor"),
        Virginica: insights.scatterData.filter((p) => p.label === "Virginica"),
      }
    : null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Flower2 className="w-8 h-8 text-purple-400" />
          Iris Flower Classification
        </h1>
        <p className="text-muted-foreground">
          Classify iris flower species from sepal and petal measurements using a decision tree trained on the classic Fisher dataset.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Live Classification</CardTitle>
              <CardDescription>Enter flower measurements (in cm) to identify the species.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {(["sepalLength", "sepalWidth", "petalLength", "petalWidth"] as const).map((field) => (
                      <FormField
                        key={field}
                        control={form.control}
                        name={field}
                        render={({ field: f }) => (
                          <FormItem>
                            <FormLabel className="capitalize text-xs">
                              {field.replace(/([A-Z])/g, " $1")} (cm)
                            </FormLabel>
                            <FormControl>
                              <Input type="number" step="0.1" {...f} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <Button type="submit" className="w-full" disabled={predictMutation.isPending}>
                    {predictMutation.isPending ? "Classifying..." : "Classify Species"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {predictMutation.data && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="border-border/50 bg-card/50">
                <CardHeader>
                  <CardTitle>Classification Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className={`text-4xl font-bold mb-1 capitalize ${SPECIES_TEXT[predictMutation.data.species] ?? "text-primary"}`}>
                      Iris {predictMutation.data.species}
                    </div>
                    <div className="text-sm text-muted-foreground">{predictMutation.data.confidence} confidence</div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground border-b border-border pb-1">Species Probabilities</h4>
                    {Object.entries(predictMutation.data.probabilities).map(([sp, prob]) => (
                      <div key={sp} className="space-y-1">
                        <div className="flex justify-between text-sm capitalize">
                          <span>{sp}</span>
                          <span className="font-mono">{(prob * 100).toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full bg-primary transition-all"
                            style={{ width: `${prob * 100}%` }}
                          />
                        </div>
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
              { icon: Layers, label: "Total Samples", value: insights?.totalSamples, color: "text-primary" },
              { icon: Activity, label: "Accuracy", value: insights ? `${(insights.modelMetrics.accuracy * 100).toFixed(1)}%` : undefined, color: "text-green-400" },
              { icon: Activity, label: "Precision", value: insights ? `${(insights.modelMetrics.precision * 100).toFixed(1)}%` : undefined, color: "text-blue-400" },
              { icon: Activity, label: "F1 Score", value: insights ? `${(insights.modelMetrics.f1Score * 100).toFixed(1)}%` : undefined, color: "text-purple-400" },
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
              <CardHeader>
                <CardTitle className="text-sm">Feature Importance</CardTitle>
              </CardHeader>
              <CardContent className="h-[230px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.featureImportance} layout="vertical" margin={{ top: 0, right: 10, left: 80, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                      <XAxis type="number" domain={[0, 1]} stroke="#888" fontSize={11} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                      <YAxis type="category" dataKey="feature" stroke="#888" fontSize={11} width={80} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} formatter={(v: number) => [`${(v * 100).toFixed(1)}%`, "Importance"]} />
                      <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                        {insights.featureImportance.map((_, i) => (
                          <Cell key={i} fill={["hsl(var(--primary))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"][i % 4]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-sm">Petal Dimensions Scatter</CardTitle>
              </CardHeader>
              <CardContent className="h-[230px]">
                {isLoading || !scatterBySpecies ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="x" name="Petal Length" stroke="#888" fontSize={11} label={{ value: "Length", position: "insideBottom", offset: -2, fill: "#888", fontSize: 10 }} />
                      <YAxis dataKey="y" name="Petal Width" stroke="#888" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} cursor={{ strokeDasharray: "3 3" }} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      {Object.entries(scatterBySpecies).map(([name, data]) => (
                        <Scatter key={name} name={name} data={data} fill={SPECIES_COLORS[name] ?? "#888"} />
                      ))}
                    </ScatterChart>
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
