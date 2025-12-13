import { Router } from "express";
import healthCheckRoute from "./health";

const router = Router();

// Routes
router.use(healthCheckRoute);

// Debug routes (for development testing purposes)

export default router;
