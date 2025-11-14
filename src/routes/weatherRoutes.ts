import { Router } from "express";
import z from "zod";
import { getWeatherByLatLong } from "../controllers/weatherController";
import { weatherQuerySchema } from "../schemas/weatherSchema";
import { validate } from "../middlewares/validate";

const router = Router();

// Define routes
router.get(
  "/",
  validate(z.object({ query: weatherQuerySchema })),
  getWeatherByLatLong,
);

export default router;
