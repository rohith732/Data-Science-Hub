import { Router } from "express";

const router = Router();

// ─── Titanic Insights ──────────────────────────────────────────────────────────

router.get("/insights/titanic", (_req, res) => {
  res.json({
    totalPassengers: 891,
    survived: 342,
    survivalRate: 0.3838,
    byClass: [
      { label: "1st Class", count: 216, percentage: 62.96 },
      { label: "2nd Class", count: 184, percentage: 47.28 },
      { label: "3rd Class", count: 491, percentage: 24.24 },
    ],
    byGender: [
      { label: "Female", count: 314, percentage: 74.2 },
      { label: "Male", count: 577, percentage: 18.89 },
    ],
    modelMetrics: {
      accuracy: 0.8212,
      precision: 0.7965,
      recall: 0.7609,
      f1Score: 0.7783,
    },
    ageDistribution: [
      { range: "0–10", count: 62 },
      { range: "11–20", count: 102 },
      { range: "21–30", count: 196 },
      { range: "31–40", count: 150 },
      { range: "41–50", count: 96 },
      { range: "51–60", count: 55 },
      { range: "61–80", count: 36 },
    ],
  });
});

// ─── Iris Insights ─────────────────────────────────────────────────────────────

router.get("/insights/iris", (_req, res) => {
  res.json({
    totalSamples: 150,
    species: [
      { label: "Setosa", count: 50, percentage: 33.33 },
      { label: "Versicolor", count: 50, percentage: 33.33 },
      { label: "Virginica", count: 50, percentage: 33.33 },
    ],
    modelMetrics: {
      accuracy: 0.9733,
      precision: 0.9735,
      recall: 0.9733,
      f1Score: 0.9733,
    },
    featureImportance: [
      { feature: "Petal Length", importance: 0.565 },
      { feature: "Petal Width", importance: 0.328 },
      { feature: "Sepal Length", importance: 0.073 },
      { feature: "Sepal Width", importance: 0.034 },
    ],
    scatterData: [
      // Setosa cluster (small petals)
      { x: 1.4, y: 0.2, label: "Setosa" },
      { x: 1.5, y: 0.2, label: "Setosa" },
      { x: 1.3, y: 0.2, label: "Setosa" },
      { x: 1.5, y: 0.4, label: "Setosa" },
      { x: 1.7, y: 0.3, label: "Setosa" },
      { x: 1.4, y: 0.2, label: "Setosa" },
      { x: 1.6, y: 0.6, label: "Setosa" },
      { x: 1.4, y: 0.2, label: "Setosa" },
      { x: 1.1, y: 0.1, label: "Setosa" },
      { x: 1.5, y: 0.2, label: "Setosa" },
      // Versicolor cluster (medium petals)
      { x: 4.7, y: 1.4, label: "Versicolor" },
      { x: 4.5, y: 1.5, label: "Versicolor" },
      { x: 4.9, y: 1.5, label: "Versicolor" },
      { x: 4.0, y: 1.3, label: "Versicolor" },
      { x: 4.6, y: 1.5, label: "Versicolor" },
      { x: 4.5, y: 1.3, label: "Versicolor" },
      { x: 4.7, y: 1.6, label: "Versicolor" },
      { x: 3.3, y: 1.0, label: "Versicolor" },
      { x: 4.6, y: 1.3, label: "Versicolor" },
      { x: 3.9, y: 1.4, label: "Versicolor" },
      // Virginica cluster (large petals)
      { x: 6.0, y: 2.5, label: "Virginica" },
      { x: 5.1, y: 1.9, label: "Virginica" },
      { x: 5.9, y: 2.1, label: "Virginica" },
      { x: 5.6, y: 1.8, label: "Virginica" },
      { x: 5.8, y: 2.2, label: "Virginica" },
      { x: 6.6, y: 2.1, label: "Virginica" },
      { x: 4.5, y: 1.7, label: "Virginica" },
      { x: 6.3, y: 1.8, label: "Virginica" },
      { x: 5.8, y: 1.8, label: "Virginica" },
      { x: 6.1, y: 2.5, label: "Virginica" },
    ],
  });
});

// ─── Movie Insights ────────────────────────────────────────────────────────────

router.get("/insights/movie", (_req, res) => {
  res.json({
    totalMovies: 7777,
    avgRating: 6.5,
    ratingDistribution: [
      { range: "1–2", count: 120 },
      { range: "2–3", count: 280 },
      { range: "3–4", count: 520 },
      { range: "4–5", count: 890 },
      { range: "5–6", count: 1450 },
      { range: "6–7", count: 2100 },
      { range: "7–8", count: 1680 },
      { range: "8–9", count: 580 },
      { range: "9–10", count: 157 },
    ],
    topGenres: [
      { label: "Drama", count: 2142, percentage: 27.5 },
      { label: "Action", count: 1245, percentage: 16.0 },
      { label: "Comedy", count: 1089, percentage: 14.0 },
      { label: "Thriller", count: 856, percentage: 11.0 },
      { label: "Biography", count: 623, percentage: 8.0 },
      { label: "Crime", count: 545, percentage: 7.0 },
      { label: "Sci-Fi", count: 467, percentage: 6.0 },
      { label: "Other", count: 810, percentage: 10.5 },
    ],
    modelMetrics: {
      r2Score: 0.7834,
      mae: 0.4812,
      rmse: 0.6321,
    },
  });
});

// ─── Sales Insights ────────────────────────────────────────────────────────────

router.get("/insights/sales", (_req, res) => {
  res.json({
    totalRecords: 200,
    avgSales: 14.02,
    channelCorrelations: [
      { feature: "TV", importance: 0.782 },
      { feature: "Radio", importance: 0.576 },
      { feature: "Newspaper", importance: 0.228 },
    ],
    modelMetrics: {
      r2Score: 0.9059,
      mae: 1.2742,
      rmse: 1.6913,
    },
    trendData: [
      { x: 10, y: 8.5, label: "TV" },
      { x: 25, y: 9.8, label: "TV" },
      { x: 40, y: 11.2, label: "TV" },
      { x: 65, y: 13.4, label: "TV" },
      { x: 90, y: 15.8, label: "TV" },
      { x: 120, y: 17.9, label: "TV" },
      { x: 160, y: 20.1, label: "TV" },
      { x: 200, y: 22.5, label: "TV" },
      { x: 250, y: 25.3, label: "TV" },
      { x: 290, y: 27.0, label: "TV" },
    ],
  });
});

// ─── Fraud Insights ────────────────────────────────────────────────────────────

router.get("/insights/fraud", (_req, res) => {
  res.json({
    totalTransactions: 284807,
    fraudCount: 492,
    fraudRate: 0.001727,
    riskByCategory: [
      { label: "Gambling", count: 142, percentage: 28.86 },
      { label: "Cryptocurrency", count: 98, percentage: 19.92 },
      { label: "Money Transfer", count: 87, percentage: 17.68 },
      { label: "Electronics", count: 65, percentage: 13.21 },
      { label: "Retail", count: 52, percentage: 10.57 },
      { label: "Restaurant", count: 25, percentage: 5.08 },
      { label: "Other", count: 23, percentage: 4.68 },
    ],
    modelMetrics: {
      accuracy: 0.9994,
      precision: 0.9487,
      recall: 0.8163,
      f1Score: 0.8775,
    },
    amountDistribution: [
      { range: "$0–50", count: 115432 },
      { range: "$50–200", count: 98210 },
      { range: "$200–500", count: 42180 },
      { range: "$500–1k", count: 18650 },
      { range: "$1k–5k", count: 8920 },
      { range: "$5k+", count: 1415 },
    ],
  });
});

export default router;
