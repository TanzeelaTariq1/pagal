import express from "express";
import { connectDB } from "../server/db";
import authRoutes from "../server/routes/authRoutes";
import productRoutes from "../server/routes/productRoutes";
import orderRoutes from "../server/routes/orderRoutes";
import featureRoutes from "../server/routes/featureRoutes";
import warrantyRoutes from "../server/routes/warrantyRoutes";

const app = express();

// Middleware
app.use(express.json());

// Logging API requests
app.use("/api", (req, res, next) => {
  console.log(`📡 API Request: ${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/warranties", warrantyRoutes);
app.use("/api", featureRoutes);

// Health
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    time: new Date().toISOString()
  });
});

// Catch unmatched /api routes
app.all("/api/*", (req, res) => {
  res.status(404).json({ error: "API endpoint not found", path: req.originalUrl });
});

// Connect to database on cold start
connectDB().catch(console.error);

export default app;
