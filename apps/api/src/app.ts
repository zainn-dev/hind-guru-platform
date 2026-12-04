import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { env } from "./config/env";
import { apiRouter } from "./routes/apiRouter";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigin === "*" ? true : [env.corsOrigin, "http://localhost:3000", "http://127.0.0.1:3000"],
      credentials: true,
    })
  );
  app.use(express.json({ limit: "1mb" }));

  const limiter = rateLimit({
    windowMs: 60_000,
    max: 180,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api", limiter);

  app.use("/api/v1", apiRouter);

  app.get("/", (_req, res) => {
    res.json({
      service: "The Hind Guru Academy API",
      docs: "/api/v1/openapi.json",
      health: "/api/v1/health",
    });
  });

  return app;
}
