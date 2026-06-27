import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, RadialBarChart, RadialBar } from "recharts";
import { usePredictFraud, useGetFraudInsights, getGetFraudInsightsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldAlert, ShieldCheck, AlertTriangle, Activity } from "lucide-react";

const MERCHANT_CATEGORIES = ["Grocery", "Restaurant", "Retail", "Electronics", "Travel", "Gas", "Entertainment", "Healthcare", "Gambling", "Cryptocurrency", "Money Transfer", "Other"];

const formSchema = z.object({
  amount: z.coerce.number().min(0.01),
  hour: z.coerce.number().min(0).max(23),
  merchantCategory: z.string().min(1),
  distanceFromHome: z.coerce.number().min(0),
  onlineTransaction: z.boolean(),
  unusualLocation: z.boolean(),
});

const RISK_CONFIG: Record<string, { color: string; bg: string; border: string; icon: typeof ShieldCheck }> = {
  low: { color: "text-green-400", bg: "bg-green-400/10", border: "border-l-green-500", icon: ShieldCheck },
  medium: { color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-l-yellow-500", icon: AlertTriangle },
  high: { color: "text-orange-400", bg: "bg-orange-400/10", border: "border-l-orange-500", icon: ShieldAlert },
  critical: { color: "text-red-400", bg: "bg-red-400/10", border: "border-l-red-500", icon: ShieldAlert },
};

export default function Fraud() {
  const { data: insights, isLoading } = useGetFraudInsights({
    query: { queryKey: getGetFraudInsightsQueryKey() },
  });
  const predictMutation = usePredictFraud();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { amount: 150, hour: 14, merchantCategory: "Retail", distanceFromHome: 5, onlineTransaction: false, unusualLocation: false },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    predictMutation.mutate({ data: values });
  };

  const result = predictMutation.data;
  const riskCfg = result ? RISK_CONFIG[result.riskLevel] : null;
  const RiskIcon = riskCfg?.icon ?? ShieldCheck;

  const gaugeData = result ? [
    { name: "Risk", value: result.riskScore, fill: result.riskLevel === "low" ? "#4ade80" : result.riskLevel === "medium" ? "#facc15" : result.riskLevel === "high" ? "#fb923c" : "#f87171" },
  ] : [];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-red-400" />
          Credit Card Fraud Detection
        </h1>
        <p className="text-muted-foreground">
          Detect suspicious transactions in real-time using an ensemble classifier trained on 284,807 anonymized credit card transactions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Transaction Analyzer</CardTitle>
              <CardDescription>Enter transaction details to assess fraud risk.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Amount ($)</FormLabel>
                          <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="hour"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Hour (0–23)</FormLabel>
                          <FormControl><Input type="number" min={0} max={23} {...field} /></FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="merchantCategory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Merchant Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {MERCHANT_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="distanceFromHome"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Distance from Home (miles)</FormLabel>
                        <FormControl><Input type="number" step="1" {...field} /></FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="space-y-3">
                    <FormField
                      control={form.control}
                      name="onlineTransaction"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-lg border border-border p-3">
                          <div>
                            <FormLabel className="text-sm cursor-pointer">Online Transaction</FormLabel>
                          </div>
                          <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="unusualLocation"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-lg border border-border p-3">
                          <div>
                            <FormLabel className="text-sm cursor-pointer">Unusual Location</FormLabel>
                          </div>
                          <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={predictMutation.isPending}>
                    {predictMutation.isPending ? "Analyzing..." : "Analyze Transaction"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {result && riskCfg && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className={`border-l-4 ${riskCfg.border} bg-card/50`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <RiskIcon className={`w-5 h-5 ${riskCfg.color}`} />
                    {result.isFraud ? "Fraud Detected" : "Transaction Legitimate"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className={`text-3xl font-bold ${riskCfg.color}`}>{result.riskScore}/100</div>
                      <div className="text-sm text-muted-foreground capitalize">{result.riskLevel} risk</div>
                    </div>
                    <div className="w-24 h-24">
                      <RadialBarChart width={96} height={96} innerRadius="60%" outerRadius="90%" data={gaugeData} startAngle={90} endAngle={-270}>
                        <RadialBar dataKey="value" cornerRadius={4} background={{ fill: "#1a1a1a" }} />
                      </RadialBarChart>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground border-b border-border pb-1">Risk Factors</h4>
                    {result.factors.map((f, i) => (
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
              { icon: Activity, label: "Transactions", value: insights?.totalTransactions?.toLocaleString(), color: "text-primary" },
              { icon: ShieldAlert, label: "Fraud Rate", value: insights ? `${(insights.fraudRate * 100).toFixed(3)}%` : undefined, color: "text-red-400" },
              { icon: ShieldCheck, label: "Accuracy", value: insights ? `${(insights.modelMetrics.accuracy * 100).toFixed(2)}%` : undefined, color: "text-green-400" },
              { icon: Activity, label: "F1 Score", value: insights ? `${(insights.modelMetrics.f1Score * 100).toFixed(1)}%` : undefined, color: "text-blue-400" },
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
              <CardHeader><CardTitle className="text-sm">Fraud by Merchant Category</CardTitle></CardHeader>
              <CardContent className="h-[250px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.riskByCategory.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 40, left: 80, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                      <XAxis type="number" stroke="#888" fontSize={11} />
                      <YAxis type="category" dataKey="label" stroke="#888" fontSize={11} width={80} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} />
                      <Bar dataKey="count" name="Fraud Cases" radius={[0, 4, 4, 0]}>
                        {insights.riskByCategory.slice(0, 6).map((_, i) => (
                          <Cell key={i} fill={`hsl(${0 + i * 12}, 70%, ${60 - i * 3}%)`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader><CardTitle className="text-sm">Transaction Amount Distribution</CardTitle></CardHeader>
              <CardContent className="h-[250px]">
                {isLoading || !insights ? (
                  <Skeleton className="w-full h-full" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={insights.amountDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="range" stroke="#888" fontSize={11} />
                      <YAxis stroke="#888" fontSize={11} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
                      <Tooltip contentStyle={{ backgroundColor: "#111", borderColor: "#333" }} formatter={(v: number) => [v.toLocaleString(), "Transactions"]} />
                      <Bar dataKey="count" name="Transactions" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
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
