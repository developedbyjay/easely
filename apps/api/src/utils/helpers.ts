import crypto from "crypto";
import { RequestHandler } from "express";

// Utility function to generate a random string of specified length
export const cryptoRandomString = (length: number = 32): string => {
  return crypto
    .randomBytes(Math.ceil(length / 2))
    .toString("hex")
    .slice(0, length);
};


// Utility function to wrap async route handlers and catch errors
export const catchAsync =
  (fn: RequestHandler): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };


  // Custom error class for application-specific errors
export class AppError extends Error {
  public isOperational: boolean;
  public status: string;
  public code?: number | string;

  constructor(
    public message: string,
    public statusCode: number,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.message = message;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

