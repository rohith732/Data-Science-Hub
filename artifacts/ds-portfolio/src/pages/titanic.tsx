import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { usePredictTitanic, useGetTitanicInsights, getGetTitanicInsightsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Ship, Activity, Users, Percent } from "lucide-react";

const formSchema = z.object({
  pclass: z.coerce.number().min(1).max(3),
  sex: z.enum(["male", "female"]),
  age: z.coerce.number().min(0).max(120),
  sibSp: z.coerce.number().min(0),
  parch: z.coerce.number().min(0),
  fare: z.coerce.number().min(0),
  embarked: z.enum(["C", "Q", "S"])
});

export default function Titanic() {
  const { data: insights, isLoading: isInsightsLoading } = useGetTitanicInsights({
    query: { queryKey: getGetTitanicInsightsQueryKey() }
  });

  const predictMutation = usePredictTitanic();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pclass: 3,
      sex: "male",
      age: 25,
      sibSp: 0,
      parch: 0,
      fare: 15,
      embarked: "S"
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    predictMutation.mutate({ data: values });
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Ship className="w-8 h-8 text-primary" />
          Titanic Survival Prediction
        </h1>
        <p className="text-muted-foreground">
          Predict whether a passenger would survive the Titanic disaster based on demographic and ticket information.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Live Prediction</CardTitle>
              <CardDescription>Enter passenger details to predict survival probability.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="pclass"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Class</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={String(field.value)}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select class" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">1st Class</SelectItem>
                              <SelectItem value="2">2nd Class</SelectItem>
                              <SelectItem value="3">3rd Class</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="sex"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sex</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select sex" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="fare"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fare ($)</FormLabel>
                          <FormControl>
                            <Input type="number" step="0.1" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="sibSp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Siblings/Spouses</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="parch"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Parents/Children</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="embarked"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Port of Embarkation</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select port" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="C">Cherbourg (C)</SelectItem>
                            <SelectItem value="Q">Queenstown (Q)</SelectItem>
                            <SelectItem value="S">Southampton (S)</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" disabled={predictMutation.isPending}>
                    {predictMutation.isPending ? "Analyzing..." : "Predict Survival"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {predictMutation.data && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className={`border-l-4 ${predictMutation.data.survived ? 'border-l-green-500' : 'border-l-destructive'}`}>
                <CardHeader>
                  <CardTitle>Prediction Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className={`text-4xl font-bold mb-2 ${predictMutation.data.survived ? 'text-green-500' : 'text-destructive'}`}>
                      {predictMutation.data.survived ? 'Survived' : 'Did Not Survive'}
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                      <Activity className="w-4 h-4" />
                      {(predictMutation.data.probability * 100).toFixed(1)}% Probability
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium border-b border-border pb-1">Key Factors</h4>
                    {predictMutation.data.factors.map((f, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{f.label}</span>
                        <span className={f.impact === 'positive' ? 'text-green-400' : f.impact === 'negative' ? 'text-red-400' : 'text-yellow-400'}>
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
            <Card className="bg-card/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <Users className="w-5 h-5 text-primary mb-2" />
                <div className="text-2xl font-bold">{isInsightsLoading ? <Skeleton className="h-8 w-16" /> : insights?.totalPassengers}</div>
                <div className="text-xs text-muted-foreground mt-1">Total Records</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <Percent className="w-5 h-5 text-green-500 mb-2" />
                <div className="text-2xl font-bold">{isInsightsLoading ? <Skeleton className="h-8 w-16" /> : `${((insights?.survivalRate || 0) * 100).toFixed(1)}%`}</div>
                <div className="text-xs text-muted-foreground mt-1">Survival Rate</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <Activity className="w-5 h-5 text-blue-500 mb-2" />
                <div className="text-2xl font-bold">{isInsightsLoading ? <Skeleton className="h-8 w-16" /> : `${((insights?.modelMetrics.accuracy || 0) * 100).toFixed(1)}%`}</div>
                <div className="text-xs text-muted-foreground mt-1">Model Accuracy</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <Activity className="w-5 h-5 text-purple-500 mb-2" />
                <div className="text-2xl font-bold">{isInsightsLoading ? <Skeleton className="h-8 w-16" /> : `${((insights?.modelMetrics.f1Score || 0) * 100).toFixed(1)}%`}</div>
                <div className="text-xs text-muted-foreground mt-1">F1 Score</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-sm">Survival by Class</CardTitle>
              </CardHeader>
              <CardContent className="h-[250px]">
                {isInsightsLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.byClass} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="label" stroke="#888" fontSize={12} />
                      <YAxis stroke="#888" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                      <Bar dataKey="percentage" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Survival %" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-sm">Survival by Gender</CardTitle>
              </CardHeader>
              <CardContent className="h-[250px]">
                {isInsightsLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.byGender} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="label" stroke="#888" fontSize={12} />
                      <YAxis stroke="#888" fontSize={12} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                      <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} formatter={(v: number) => [`${v.toFixed(1)}%`, "Survival Rate"]} />
                      <Bar dataKey="percentage" radius={[4, 4, 0, 0]} name="Survival %">
                        {insights.byGender.map((_, index) => (
                          <Cell key={index} fill={index === 0 ? "hsl(var(--primary))" : "hsl(var(--chart-2))"} />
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
