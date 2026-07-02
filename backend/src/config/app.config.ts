import type { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import { httpLogger } from "./logger.js";
import { env } from "./env.js";

export const applyAppConfig = (app: Express): void => {
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    }),
  );
  app.use(helmet());
  app.use(compression());
  app.use(cookieParser());
  app.use(httpLogger);
};
