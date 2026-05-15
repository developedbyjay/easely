import { RequestHandler, Request, Response, NextFunction } from "express";
import { catchAsync } from "@utils/async-handler";
import { ProductModel } from "@models/product.model";
import { AppError } from "@utils/app.error";

const allowedFields = new Set([
  "name",
  "description",
  "price",
  "category",
  "productType",
  "images",
  "stock",
  "badge",
  "currency",
  "isCustomProduct",
]);

const updateStoreProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { productId, storeId } = req.params;
    const updates = req.body ?? {};

    const filteredUpdates: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.has(key)) {
        filteredUpdates[key] = value;
      }
    }

    if (Object.keys(filteredUpdates).length === 0) {
      return next(new AppError("No valid fields provided for update", 400));
    }

    const product = await ProductModel.findOneAndUpdate(
      { _id: productId, storeId },
      filteredUpdates,
      { new: true, runValidators: true },
    );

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

export { updateStoreProduct };
