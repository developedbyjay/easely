import { Types } from "mongoose";
import { AppError, catchAsync } from "@utils/helpers";
import { verifyAccessToken } from "@utils/jwt";
import type { Request, Response, NextFunction, RequestHandler } from "express";

const authenticate: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { authorization } = req.headers;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return next(new AppError("Access Token missing", 401));
    }

    const token = authorization!.split(" ")[1];
    const decoded = verifyAccessToken(token) as { merchantId: Types.ObjectId };

    if (!decoded || !decoded.merchantId) {
      return next(new AppError("Invalid Access Token", 401));
    }

    req.merchantId = decoded.merchantId;

    next();
  },
);

export { authenticate };
