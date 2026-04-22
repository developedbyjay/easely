import { ProductModel } from "@models/product.model";
import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { NextFunction, RequestHandler, Request, Response } from "express";

const deleteMerchantStore: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { storeId } = req.params;
    const store = await StoreModel.findByIdAndDelete(storeId);
    if (!store) {
      return next(new AppError("Store not found", 404));
    }

    await ProductModel.deleteMany({ storeId: store._id });

    res.status(200).json({
      status: "success",
      message: "Store and its products deleted successfully",
    });
  },
);

export { deleteMerchantStore };
