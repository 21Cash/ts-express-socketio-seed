import { Router } from "express";
import { logger } from "../managers/logger";

const healthCheckRoute = Router();

healthCheckRoute.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, message: "Health Check 200 Status OK." });
  logger.debugLog("Health check endpoint called.");
});

export default healthCheckRoute;
