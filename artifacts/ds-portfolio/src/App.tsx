import { Switch, Route, Router as WouterRouter, Link } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { BrainCircuit, Ship, Flower2, Film, TrendingUp, ShieldAlert, ChevronRight } from "lucide-react";

import Home from "./pages/home";
import Titanic from "./pages/titanic";
import Iris from "./pages/iris";
import MovieRating from "./pages/movie-rating";
import Sales from "./pages/sales";
import Fraud from "./pages/fraud";

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-hidden">
      <aside className="w-full md:w-64 border-b md:border-r border-border bg-card/50 backdrop-blur-xl shrink-0 z-10 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border shrink-0">
          <Link href="/" className="flex items-center gap-2 text-primary font-bold tracking-tight hover:opacity-80 transition-opacity">
            <BrainCircuit className="w-5 h-5" />
            <span>CodSoft DS</span>
          </Link>
        </div>
        <nav className="p-4 flex flex-col gap-2 overflow-y-auto">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-4 px-2">Models</div>
          <NavLink href="/titanic" icon={Ship} label="Titanic Survival" />
          <NavLink href="/iris" icon={Flower2} label="Iris Classification" />
          <NavLink href="/movie-rating" icon={Film} label="Movie Rating" />
          <NavLink href="/sales" icon={TrendingUp} label="Sales Prediction" />
          <NavLink href="/fraud" icon={ShieldAlert} label="Fraud Detection" />
        </nav>
      </aside>
      <main className="flex-1 relative overflow-y-auto overflow-x-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-card/40 via-background to-background">
        {children}
      </main>
    </div>
  );
}

function NavLink({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <Link href={href} className="group flex items-center justify-between px-2 py-2.5 rounded-md hover:bg-secondary text-sm font-medium transition-colors text-muted-foreground hover:text-foreground">
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" />
        <span>{label}</span>
      </div>
      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
    </Link>
  );
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/titanic" component={Titanic} />
        <Route path="/iris" component={Iris} />
        <Route path="/movie-rating" component={MovieRating} />
        <Route path="/sales" component={Sales} />
        <Route path="/fraud" component={Fraud} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
