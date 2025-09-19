import { NextFunction, Request, Response } from "express";
import { errorRes } from "../utils/responce";
import jwt from "jsonwebtoken";
import { env } from "../utils/env";
import User from "../models/user.model";

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token: string = req.headers["authorization"]?.split(" ")[1]!;

    if (!token)
      return errorRes({
        res,
        error: "token must be require",
        message: "token not found",
        status: 403,
      });

    jwt.verify(
      token,
      env.ACCESS_TOKEN_KEY!,
      async (error, data): Promise<any> => {
        if (error)
          return errorRes({
            res,
            error: "Invalid Token",
            message: "Unauthorized",
            status: 401,
          });

        if (typeof data === "string" || !data) return;

        const findUser = await User.findOne({ userName: data.userName });

        if (!findUser)
          return errorRes({
            res,
            error: "invalid Credential",
            message: "User not Found in db",
            status: 401,
          });

        next();
      }
    );
  } catch (error: any) {
    return errorRes({
      res,
      error: error.message,
      message: "Token not found",
      status: 403,
    });
  }
};
