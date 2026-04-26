import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./server/db";
import authRoutes from "./server/routes/authRoutes";
import productRoutes from "./server/routes/productRoutes";
import orderRoutes from "./server/routes/orderRoutes";
import featureRoutes from "./server/routes/featureRoutes";
import warrantyRoutes from "./server/routes/warrantyRoutes";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3001;

  // Database
  await connectDB();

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

  // Vite/Static Setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Note: process.cwd() is root, so dist is relative to root
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
