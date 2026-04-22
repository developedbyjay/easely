import { ProductModel } from "@models/product.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { NextFunction, Response, Request, RequestHandler } from "express";

const getStoreProducts: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { storeId } = req.params;
    const products = await ProductModel.find({ store: storeId });

    if (!products) {
      return next(new AppError("Products not found for this store", 404));
    }

    res.status(200).json({
      status: "success",
      data: {
        products,
      },
    });
  },
);

export { getStoreProducts };
