import { Response } from "express";

type successResInt<T> = {
  res: Response;
  data: T;
  message: string;
  status: number;
};

type errorResInt = {
  res: Response;
  error: unknown;
  message: string;
  status: number;
};

export const successRes = <T>({
  res,
  data,
  message,
  status,
}: successResInt<T>) => {
  res.status(status).json({ success: true, message, data });
};

export const errorRes = ({ res, error, message, status }: errorResInt) => {
  res.status(status).json({ success: false, message, error });
};
