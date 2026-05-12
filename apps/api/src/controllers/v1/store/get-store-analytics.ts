import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { NextFunction, Request, Response, RequestHandler } from "express";

export const getStoreAnalytics: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const storeId = req.params.storeId;
    const merchantId = req.merchantId;

    const store = await StoreModel.findOne({ _id: storeId, merchantId }).select(
      "analytics",
    );
    if (!store) return next(new AppError("Store not found", 404));

    res.status(200).json({ status: "success", data: store.analytics });
  },
);
