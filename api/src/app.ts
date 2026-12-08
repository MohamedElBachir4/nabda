import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth";
import profileRoutes from "./routes/profile";
import appointmentRoutes from "./routes/appointments";
import journalRoutes from "./routes/journal";
import measurementRoutes from "./routes/measurements";
import wellnessRoutes from "./routes/wellness";
import nursingRoutes from "./routes/nursing";
import babyCareRoutes from "./routes/babyCare";

export function createApp() {
  const app = express();

  // Netlify may forward "/api/..." or "/.netlify/functions/api/..."
  app.use((req, _res, next) => {
    const raw = req.url || "/";
    let nextUrl = raw;
    if (nextUrl.startsWith("/.netlify/functions/api")) {
      nextUrl = nextUrl.slice("/.netlify/functions/api".length) || "/";
    } else if (nextUrl.startsWith("/api/") || nextUrl === "/api") {
      nextUrl = nextUrl.slice("/api".length) || "/";
    }
    if (nextUrl !== raw) req.url = nextUrl;
    next();
  });

  app.use(
    cors({
      origin: true,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "6mb" }));

  app.get("/health", (_req, res) => {
    res.json({
      ok: true,
      service: "nabda-api",
      hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
      hasJwtSecret: Boolean(process.env.JWT_SECRET),
    });
  });

  app.use("/auth", authRoutes);
  app.use("/profile", profileRoutes);
  app.use("/appointments", appointmentRoutes);
  app.use("/journal", journalRoutes);
  app.use("/measurements", measurementRoutes);
  app.use("/wellness", wellnessRoutes);
  app.use("/nursing", nursingRoutes);
  app.use("/baby-care", babyCareRoutes);

  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}

export const app = createApp();
