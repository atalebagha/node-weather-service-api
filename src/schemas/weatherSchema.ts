import { z } from "zod";

export const weatherQuerySchema = z.object({
  lat: z
    .string()
    .transform((val) => parseFloat(val))
    .refine((val) => !isNaN(val), {
      message: "Latitude must be a valid number",
    })
    .refine((val) => val >= -90 && val <= 90, {
      message: "Latitude must be between -90 and 90 degrees",
    }),
  long: z
    .string()
    .transform((val) => parseFloat(val))
    .refine((val) => !isNaN(val), {
      message: "Longitude must be a valid number",
    })
    .refine((val) => val >= -180 && val <= 180, {
      message: "Longitude must be between -180 and 180 degrees",
    }),
});

export type WeatherQuery = z.infer<typeof weatherQuerySchema>;
