import { RequestHandler, Request, Response, NextFunction } from "express";
import { catchAsync } from "@utils/async-handler";
import { ProductModel } from "@models/product.model";
import { AppError } from "@utils/app.error";

const getStoreProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { productId } = req.params;

    const product = await ProductModel.findById(productId);
    if (!product) {
      return next(new AppError("Product not found", 404));
    }

    res.status(200).json({
      status: "success",
      data: {
        product,
      },
    });
  },
);

export { getStoreProduct };
