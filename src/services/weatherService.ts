import axios from "axios";
import {
  Coordinates,
  NWSPointResponse,
  NWSForecastResponse,
  WeatherResponse,
} from "../types/weather";

const getTemperatureRating = (temp: number) => {
  if (temp < 55) return "cold";
  if (temp < 80) return "moderate";
  return "hot";
};

class WeatherService {
  private client;
  private baseURL: string = "https://api.weather.gov";

  constructor() {
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        "User-Agent": "(Abduls-weather-app, abdul@talebagha.com)", // NWS requires this
        Accept: "application/json+ld",
      },
    });
  }

  private async getPointData(
    coordinates: Coordinates,
  ): Promise<NWSPointResponse> {
    const { latitude, longitude } = coordinates;
    const response = await this.client.get<NWSPointResponse>(
      `/points/${latitude.toFixed(4)},${longitude.toFixed(4)}`,
    );
    return response.data;
  }

  private async getForecast(forecastUrl: string): Promise<NWSForecastResponse> {
    const response = await this.client.get<NWSForecastResponse>(forecastUrl);
    return response.data;
  }

  async getWeatherByCoordinates(
    coordinates: Coordinates,
  ): Promise<WeatherResponse> {
    const pointData = await this.getPointData(coordinates);

    const forecastData = await this.getForecast(pointData.properties.forecast);

    const periods = forecastData.properties.periods;
    const currentPeriod = periods[0];
    return {
      forcast: currentPeriod.shortForecast,
      temperatureRating: getTemperatureRating(currentPeriod.temperature),
    };
  }
}

export default new WeatherService();
