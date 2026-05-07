import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { NextFunction, RequestHandler, Request, Response } from "express";

const getMerchantStores: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const merchantId = req.merchantId;

    const stores = await StoreModel.find({ merchantId }).select("-__v -hero -theme -layout -analytics").lean();

    if (!stores || stores.length === 0) {
      return next(new AppError("No stores found", 404));
    }

    res.status(200).json({
      status: "success",
      data: stores,
    });
  },
);

export { getMerchantStores };
