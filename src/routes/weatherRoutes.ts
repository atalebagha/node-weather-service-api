import { Router } from "express";
import z from "zod";
import { getWeatherByLatLong } from "../controllers/weatherController";
import { weatherQuerySchema } from "../schemas/weatherSchema";
import { validate } from "../middlewares/validate";
import { cache } from "../middlewares/cache";
import { apiLimiter } from "../middlewares/rateLimit";
import { authenticate } from "../middlewares/auth";

const router = Router();

// Define routes
router.get(
  "/",
  apiLimiter,
  authenticate,
  validate(z.object({ query: weatherQuerySchema })),
  cache(600),
  getWeatherByLatLong,
);

export default router;
