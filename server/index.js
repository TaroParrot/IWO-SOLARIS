import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === "production";
const app = express();

// Hosts like Render put a proxy in front of the app. This lets rate limiting
// see the real visitor address and keeps HTTPS detection correct.
if (isProd) app.set("trust proxy", 1);

app.use(helmet());
// In production the site and API share one address, so CORS is only needed locally
if (!isProd) app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// In production, serve the built React site from client/dist
if (isProd) {
  const dist = path.join(__dirname, "../client/dist");
  app.use(express.static(dist));
  // Any other page address (like /dashboard/general/class) loads the React app
  app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    res.sendFile(path.join(dist, "index.html"));
  });
}

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
