import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import connectDB from "./backend/config/db.js";
import authRoutes from "./backend/routes/authRoutes.js";
import productRoutes from "./backend/routes/productRoutes.js";
import orderRoutes from "./backend/routes/orderRoutes.js";
import mlRoutes from "./backend/routes/mlRoutes.js";

// Load environment variables
dotenv.config();

async function startServer() {
  // Connect to database
  await connectDB();

  const app = express();
  const PORT = process.env.PORT || 3000;

  // Standard Express middlewares
  app.use(cors());
  app.use(express.json());

  // Mount API endpoints
  app.use("/api/auth", authRoutes);
  app.use("/api/products", productRoutes);
  app.use("/api/orders", orderRoutes);
  app.use("/api/ml", mlRoutes);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date(),
      environment: process.env.NODE_ENV || "development"
    });
  });

  // Integrate Vite for Frontend SPA
  if (process.env.NODE_ENV !== "production") {
    console.log("⚙️  Running in DEVELOPMENT mode: Mounting Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("📦 Running in PRODUCTION mode: Serving built static assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind to 0.0.0.0 and port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 E2E Farming Server available at http://localhost:${PORT}`);
  });
}

startServer();
