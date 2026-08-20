import { MerchantModel } from "@models/merchant.model";
import { AppError, catchAsync } from "@utils/helpers";
import { RequestHandler, Request, Response, NextFunction } from "express";

const merchantProfile: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const merchantId = req.merchantId;

    const merchant =
      await MerchantModel.findById(merchantId).select("-__v -password");

    if (!merchant) {
      return next(new AppError("Merchant not found", 404));
    }
    
    res.status(200).json({
      status: "success",
      data: merchant,
    });
  },
);

export { merchantProfile };
