import { NextFunction, Request, Response } from "express";
import { errorRes, successRes } from "../utils/responce";
import redis from "../config/redisClient";

export const cache = (prefix: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const key = `${prefix}-${req.url}`;
      const cacheData = await redis.get(key);

      if (cacheData)
        return successRes({
          res,
          data: JSON.parse(cacheData),
          message: "cached Data",
          status: 200,
        });

      next();
    } catch (error) {
      errorRes({
        res,
        error,
        message: "Something Went Wrong Try again Later",
        status: 500,
      });
    }
  };
};
