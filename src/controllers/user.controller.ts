import { Request, Response } from "express";
import { errorRes, successRes } from "../utils/responce";
import User from "../models/user.model";
import jwt from "jsonwebtoken";
import { compare, hash } from "bcrypt-ts";
import redis from "../config/redisClient";
import { getValueFromCookie } from "../helper/getValueFromCookie";
import { env } from "../utils/env";
import { UserLoginInt, UserModelInterface } from "../types/users";

export const registartion = async (req: Request, res: Response) => {
  try {
    const data: UserModelInterface = req.body;

    const encryptPass = await hash(data.password, 10);

    await User.create({ ...data, password: encryptPass });
    return successRes({
      res,
      data: null,
      message: "users Created",
      status: 201,
    });
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "something went wrong",
      status: 500,
    });
  }
};

// app.get("/get", async (req, res) => {
//   const value = await redis.get("greeting");
//   res.send(value || "No value found");
// });

export const login = async (req: Request, res: Response) => {
  try {
    const data: UserLoginInt = req.body;
    const findUser = await User.findOne({ userName: data.userName });

    if (!findUser)
      return errorRes({
        res,
        error: "Enter valid user name",
        message: "Username not found",
        status: 401,
      });

    const isPasswordValid = await compare(data.password, findUser.password);
    if (!isPasswordValid)
      return errorRes({
        res,
        error: "Enter valid password",
        message: "invalid Password",
        status: 401,
      });

    const accessToken = jwt.sign(
      {
        id: findUser._id,
        userName: findUser.userName,
      },
      env.ACCESS_TOKEN_KEY!,
      { expiresIn: "1d" }
    );

    const refreshToken = jwt.sign(
      {
        id: findUser._id,
        userName: findUser.userName,
      },
      env.REFRESH_TOKEN_KEY!,
      { expiresIn: "7d" }
    );

    await redis.set(
      `user-${findUser._id}`,
      refreshToken,
      "EX",
      7 * 24 * 60 * 60 * 1000
    );

    res.cookie("refresh-token", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: true,
      sameSite: "strict",
    });

    successRes({
      res,
      data: {
        accessToken,
        refreshToken,
        credential: { id: findUser._id, userName: findUser.userName },
      },
      message: "success",
      status: 200,
    });
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "something went wrong",
      status: 500,
    });
  }
};

export const refreshToken = (req: Request, res: Response) => {
  try {
    const token =
      (req.headers.refreshToken! as string) ||
      getValueFromCookie(req.headers.cookie!, "refresh-token");

    if (!token)
      return errorRes({
        res,
        error: "token not found",
        message: "token must be require",
        status: 500,
      });

    jwt.verify(
      token,
      env.REFRESH_TOKEN_KEY!,
      async (err, data): Promise<any> => {
        if (err)
          return errorRes({
            res,
            error: "invalid token",
            message: "unauthorized",
            status: 500,
          });
        try {
          if (typeof data === "string" || !data) return;

          const findUser: UserModelInterface | null = await User.findOne({
            userName: data?.userName,
          });
          if (!findUser)
            return errorRes({
              res,
              error: "user not found in data base",
              message: "user not found",
              status: 500,
            });

          const accessToken = jwt.sign(
            {
              id: findUser?._id,
              userName: findUser.userName,
            },
            env.ACCESS_TOKEN_KEY!,
            { expiresIn: "1d" }
          );
          const refreshToken = jwt.sign(
            {
              id: findUser?._id,
              userName: findUser?.userName,
            },
            env.REFRESH_TOKEN_KEY!,
            { expiresIn: "7d" }
          );

          await redis.set(
            `user-${findUser?._id}`,
            refreshToken,
            "EX",
            7 * 24 * 60 * 60 * 1000
          );
          res.cookie("refresh-token", refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            secure: true,
            sameSite: "strict",
          });
          successRes({
            res,
            data: {
              accessToken,
              refreshToken,
            },
            message: "success",
            status: 200,
          });
        } catch (error) {
          return errorRes({
            res,
            error,
            message: "invalid token",
            status: 500,
          });
        }
      }
    );
  } catch (error) {
    return errorRes({
      res,
      error,
      message: "something went wrong",
      status: 500,
    });
  }
};

// export const logout = (req: Request, res: Response) => {
//   try {
//   } catch (error) {
//     return errorRes({
//       res,
//       error: "",
//       message: "something went wrong",
//       status: 500,
//     });
//   }
// };
