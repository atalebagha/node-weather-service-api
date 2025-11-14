import { Request, Response } from "express";
import weatherService from "../services/weatherService";

// get weather by lat and long
export const getWeatherByLatLong = async (req: Request, res: Response) => {
  const { lat, long } = req.query;
  const response = await weatherService.getWeatherByCoordinates({
    latitude: Number(lat),
    longitude: Number(long),
  });
  res.json({
    success: true,
    data: response,
  });
};
