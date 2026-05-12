import { AppError } from "@utils/app.error";
import { validationResult } from "express-validator";
import type { Request, Response, NextFunction } from "express";

const validationError = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // console.log(req.query)
  const errors = validationResult(req);
  console.log(req.body);
  if (!errors.isEmpty()) {
    return next(
      new AppError(
        `Validation Error: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        400,
      ),
    );
  }
  next();
};

export { validationError };
