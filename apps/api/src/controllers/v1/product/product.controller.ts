import { RequestHandler, Request, Response, NextFunction } from "express";

import { ProductModel } from "@models/product.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";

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

const getStoreProducts: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { storeId } = req.params;
    const products = await ProductModel.find({ storeId: storeId });

    if (!products) {
      return next(new AppError("Products not found for this store", 404));
    }

    res.status(200).json({
      status: "success",
      data: products,
    });
  },
);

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

const deleteStoreProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { productId, storeId } = req.params;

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

export {
  getStoreProducts,
  getStoreProduct,
  createStoreProduct,
  updateStoreProduct,
  deleteStoreProduct,
};
