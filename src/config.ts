const config = {
  api: {
    weatherServiceApi: process.env.WEATHER_SERVICE_API || "",
  },
  redis: {
    host: process.env.REDIS_URL || "",
  },
};

export default config;
