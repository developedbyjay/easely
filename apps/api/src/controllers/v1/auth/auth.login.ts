import { MerchantDto } from "@autostore/shared-types";
import { MerchantModel } from "@models/merchant.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { generateTokens } from "@utils/jwt";
import { RequestHandler, Response, Request, NextFunction } from "express";

const login: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const { email, password } = req.body as Pick<
      MerchantDto,
      "email" | "password"
    >;

    const merchant = await MerchantModel.findOne({ email }).select("-__v");

    if (!merchant) {
      return next(new AppError("Invalid email or password", 401));
    }

    const isPasswordValid = await merchant.comparePassword(password);

    if (!isPasswordValid) {
      return next(new AppError("Invalid email or password", 401));
    }

    const { accessToken } = await generateTokens(merchant._id, res);

    res.status(200).json({
      status: "success",
      data: { ...merchant.toObject(), password: undefined },
      accessToken,
    });
  },
);
export { login };
