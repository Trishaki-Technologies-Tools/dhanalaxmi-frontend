import "./config/env.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import orderRoutes from "./routes/order.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import addressRoutes from "./routes/address.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";
import settingsRoutes from "./routes/settings.routes.js";
import bannerRoutes from "./routes/banner.routes.js";
import couponRoutes from "./routes/coupon.routes.js";
import reviewRoutes from "./routes/review.routes.js";

const app = express();

const isProduction =
  process.env.NODE_ENV === "production" || process.env.APP_ENV === "production";

const defaultOrigins = isProduction
  ? [
      "https://dhanalaxmijewellerss.com",
      "https://www.dhanalaxmijewellerss.com",
      "https://admin.dhanalaxmijewellerss.com",
    ]
  : ["http://localhost:3000", "http://localhost:5173"];

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
  : defaultOrigins;

app.use(
  cors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        callback(null, true);
      } else {
        callback(new Error(`CORS origin blocked: ${origin}`));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/reviews", reviewRoutes);

// Serve built frontend static files when present (Hostinger unified Node.js hosting)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distCandidates = [
  path.resolve(__dirname, "../../../dist"),
  path.resolve(process.cwd(), "../dist"),
  path.resolve(process.cwd(), "dist"),
];
const frontendDistDir = distCandidates.find((dir) => fs.existsSync(path.join(dir, "index.html")));

if (frontendDistDir) {
  app.use(express.static(frontendDistDir, { index: false }));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    return res.sendFile(path.join(frontendDistDir, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.json({
      status: "OK",
      service: "Dhanalaxmi Silver Luxe API",
      health: "/api/health",
    });
  });
}

export default app;
