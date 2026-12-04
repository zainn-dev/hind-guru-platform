export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 4000),
  jwtAccessSecret:
    process.env.JWT_ACCESS_SECRET || "dev-only-hind-guru-access-secret-change-in-prod-32chars",
  jwtRefreshSecret:
    process.env.JWT_REFRESH_SECRET || "dev-only-hind-guru-refresh-secret-change-in-prod-32chars",
  accessTtlSeconds: Number(process.env.JWT_ACCESS_TTL_SECONDS || 900),
  refreshTtlSeconds: Number(process.env.JWT_REFRESH_TTL_SECONDS || 604800),
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  aiProvider: process.env.AI_PROVIDER || "demo",
  aiApiKey: process.env.AI_PROVIDER_API_KEY || "",
  paymentProvider: process.env.PAYMENT_PROVIDER || "demo",
  videoProvider: process.env.VIDEO_PROVIDER || "demo",
};
