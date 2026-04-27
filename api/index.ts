import express from "express";
import cors from "cors";
import { connectDB } from "../server/db";
import authRoutes from "../server/routes/authRoutes";
import productRoutes from "../server/routes/productRoutes";
import orderRoutes from "../server/routes/orderRoutes";
import featureRoutes from "../server/routes/featureRoutes";
import warrantyRoutes from "../server/routes/warrantyRoutes";

const app = express();

// CORS — allow your frontend domain
app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  credentials: true,
}));

// Database initialization
connectDB();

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
    time: new Date().toISOString(),
    service: "Tern Technologies Backend"
  });
});

// Root path handler for Vercel
app.get("/", (req, res) => {
  res.json({ message: "Tern Technologies API is running." });
});

// Catch unmatched /api routes
app.all("/api/*", (req, res) => {
  res.status(404).json({ error: "API endpoint not found", path: req.originalUrl });
});

// For Vercel, we export the app instead of calling app.listen
// But for local development, we can still listen
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

export default app;

