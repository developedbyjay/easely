import { ProductModel } from "@models/product.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { NextFunction, Request, RequestHandler, Response } from "express";

const createStoreProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { storeId } = req.params;
    const {
      name,
      description,
      price,
      category,
      productType,
      images,
      stock,
      badge,
      currency,
      isCustomProduct,
    } = req.body ?? {};

    if (!storeId) {
      return next(new AppError("Store ID is required", 400));
    }

    const product = await ProductModel.create({
      storeId,
      name,
      description,
      price,
      category,
      productType,
      images,
      stock,
      badge,
      currency,
      isCustomProduct,
    });

    res.status(201).json({
      status: "success",
      data: {
        product,
      },
    });
  },
);

export { createStoreProduct };
