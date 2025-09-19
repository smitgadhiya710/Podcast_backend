import { Request, Response, NextFunction } from "express";

interface CustomError extends Error {
  statusCode?: number;
}

const errorHandler = async (
  error: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  console.error(error.stack);
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Interval Server Error",
  });
};

export default errorHandler;
