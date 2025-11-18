import { Request, Response, NextFunction } from "express";
import redis from "../database/redis";

export const cache = (ttl: number = 600) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!redis.isConnected()) {
      await redis.connect();
    }

    const key = `cache:${req.originalUrl}`;
    const cached = await redis.get(key);

    if (cached) {
      // console.log("test cache:  ", cached);
      return res.json(cached);
    }

    const originalJson = res.json.bind(res);

    res.json = (data: any) => {
      redis.set(key, data, ttl);
      return originalJson(data);
    };

    next();
  };
};
