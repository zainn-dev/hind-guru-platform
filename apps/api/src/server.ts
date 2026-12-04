import { env } from "./config/env";
import { createApp } from "./app";

const app = createApp();

app.listen(env.port, () => {
  console.log(`Hind Guru Academy API running on http://localhost:${env.port}`);
  console.log(`OpenAPI spec: http://localhost:${env.port}/api/v1/openapi.json`);
});
