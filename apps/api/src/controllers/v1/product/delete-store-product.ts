import { ProductModel } from "@models/product.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { NextFunction, Request, RequestHandler, Response } from "express";

const deleteStoreProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { productId, storeId } = req.params;
    console.log("Deleting product with ID:", productId, "from store ID:", storeId);
    const product = await ProductModel.findOneAndDelete({
      _id: productId,
      storeId,
    });
    if (!product) {
      return next(new AppError("Product not found", 404));
    }

    res.status(200).json({
      status: "success",
      message: "Product deleted successfully",
    });
  },
);

export { deleteStoreProduct };
