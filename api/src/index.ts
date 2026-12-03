import "dotenv/config";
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

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: "12mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "nabda-api" });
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

app.listen(port, () => {
  console.log(`Nabda API listening on http://localhost:${port}`);
});
