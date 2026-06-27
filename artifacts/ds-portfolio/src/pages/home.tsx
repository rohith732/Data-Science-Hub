import { Link } from "wouter";
import { motion } from "framer-motion";
import { Ship, Flower2, Film, TrendingUp, ShieldAlert, ArrowRight, BrainCircuit } from "lucide-react";

export default function Home() {
  const models = [
    {
      id: "titanic",
      title: "Titanic Survival",
      description: "Classification model predicting passenger survival based on demographics and ticket class.",
      icon: Ship,
      path: "/titanic",
      color: "text-blue-400"
    },
    {
      id: "iris",
      title: "Iris Classification",
      description: "Classic pattern recognition task classifying iris flower species from physical measurements.",
      icon: Flower2,
      path: "/iris",
      color: "text-purple-400"
    },
    {
      id: "movie",
      title: "Movie Rating",
      description: "Regression model estimating user ratings based on genre, budget, and historical data.",
      icon: Film,
      path: "/movie-rating",
      color: "text-pink-400"
    },
    {
      id: "sales",
      title: "Sales Prediction",
      description: "Time-series and regression model forecasting sales performance from marketing spend.",
      icon: TrendingUp,
      path: "/sales",
      color: "text-green-400"
    },
    {
      id: "fraud",
      title: "Fraud Detection",
      description: "Anomaly detection identifying suspicious credit card transactions in real-time.",
      icon: ShieldAlert,
      path: "/fraud",
      color: "text-red-400"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-mono mb-6 border border-primary/20">
          <BrainCircuit className="w-4 h-4" />
          <span>Internship Portfolio</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          CodSoft <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Data Science</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          An interactive showcase of five machine learning models. Explore real-time predictions, dive into dataset insights, and analyze model performance metrics.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.map((model, index) => {
          const Icon = model.icon;
          return (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link 
                href={model.path}
                className="group block h-full bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`w-12 h-12 rounded-lg bg-background flex items-center justify-center border border-border mb-6 group-hover:scale-110 transition-transform ${model.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{model.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {model.description}
                </p>
                <div className="flex items-center text-sm font-medium text-primary mt-auto">
                  <span>Explore Model</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
