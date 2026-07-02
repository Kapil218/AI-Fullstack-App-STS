import app from "./app.js";
import { logger } from "./config/logger.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  logger.info({ port: env.PORT }, "STS server running");
});
