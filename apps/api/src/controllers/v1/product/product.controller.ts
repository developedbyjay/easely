import { RequestHandler, Request, Response, NextFunction } from "express";

import { ProductModel } from "@models/product.model";
import { AppError, catchAsync } from "@utils/helpers";
import {
  uploadToS3,
  deleteFromS3,
  invalidateCloudFrontCache,
  isExternalImageUrl,
  resolveImageUrl,
  toStorageKey,
} from "@utils/file-service";
import { cryptoRandomString } from "@utils/helpers";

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

    await Promise.all(
      products.map(async (product) => {
        if (product.images && product.images.length > 0) {
          const signedImageUrls = await Promise.all(
            product.images.map(resolveImageUrl),
          );
          product.set("images", signedImageUrls);
        }
      }),
    );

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

    if (product.images && product.images.length > 0) {
      const signedImageUrls = await Promise.all(
        product.images.map(resolveImageUrl),
      );
      product.set("images", signedImageUrls);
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
      stock,
      badge,
      currency,
      isCustomProduct,
    } = req.body ?? {};

    if (!storeId) {
      return next(new AppError("Store ID is required", 400));
    }

    const imageUrls: string[] = [];
    const files = Object.values(
      (req.files as { [fieldname: string]: Express.Multer.File[] }) ?? {},
    ).flat() as Express.Multer.File[];

    if (files && files.length > 0) {
      const productImageNames: string[] = files.map((file) => {
        return (
          file.originalname.replace(/\s+/g, "_") + "_" + cryptoRandomString(8)
        );
      });

      try {
        await Promise.all([
          ...files.map((file, index) => {
            const fileKey = `products/${storeId}/${productImageNames[index]}`;
            return uploadToS3(fileKey, file.buffer, file.mimetype);
          }),
        ]);

        imageUrls.push(
          ...productImageNames.map(
            (name) =>
              `${process.env.AWS_CLOUDFRONT_URL}/products/${storeId}/${name}`,
          ),
        );
      } catch (error) {
        return next(new AppError("Failed to upload product images", 500));
      }
    }

    const product = await ProductModel.create({
      storeId,
      name,
      description,
      price,
      category,
      productType,
      images: imageUrls,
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

    const files = Object.values(
      (req.files as { [fieldname: string]: Express.Multer.File[] }) ?? {},
    ).flat() as Express.Multer.File[];

    if (files && files.length > 0) {
      const product = await ProductModel.findById(req.params.productId)
        .select("images")
        .lean();

      if (!product) {
        return next(new AppError("Product not found", 404));
      }

      try {
        const productImageNames: string[] = files.map((file) => {
          return (
            file.originalname.replace(/\s+/g, "_") + "_" + cryptoRandomString(8)
          );
        });

        await Promise.all([
          ...files.map((file, index) => {
            const fileKey = `products/${storeId}/${productImageNames[index]}`;
            return uploadToS3(fileKey, file.buffer, file.mimetype);
          }),
        ]);

        // Only our own uploads can be removed; external URLs are not ours.
        const ownedImages = (product.images ?? []).filter(
          (url) => !isExternalImageUrl(url),
        );

        if (ownedImages.length > 0) {
          const deletePromises = ownedImages.map((imageUrl) =>
            deleteFromS3(toStorageKey(imageUrl)),
          );

          const invalidatePromises = ownedImages.map((imageUrl) =>
            invalidateCloudFrontCache([`/${toStorageKey(imageUrl)}`]),
          );
          await Promise.all([...deletePromises, ...invalidatePromises]);
        }

        filteredUpdates.images = productImageNames.map(
          (name) =>
            `${process.env.AWS_CLOUDFRONT_URL}/products/${storeId}/${name}`,
        );
      } catch (error) {
        return next(new AppError("Failed to upload product images", 500));
      }
    }

    if (Array.isArray(updates.images)) {
      filteredUpdates.images = updates.images;
    }

    if (Object.keys(filteredUpdates).length === 0) {
      return next(new AppError("No valid fields provided for update", 400));
    }

    const product = await ProductModel.findOneAndUpdate(
      { _id: productId, storeId },
      filteredUpdates,
      { returnDocument: "after", runValidators: true },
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

    // Delete associated images from S3 if they exist
    // Only our own uploads can be removed; external URLs are not ours.
    const ownedImages = (product.images ?? []).filter(
      (url) => !isExternalImageUrl(url),
    );

    if (ownedImages.length > 0) {
      try {
        const deleteImagePromises = ownedImages.map((imageUrl) =>
          deleteFromS3(toStorageKey(imageUrl)),
        );

        const invalidatePromises = ownedImages.map((imageUrl) =>
          invalidateCloudFrontCache([`/${toStorageKey(imageUrl)}`]),
        );

        await Promise.all([...deleteImagePromises, ...invalidatePromises]);
      } catch (error) {
        return next(new AppError("Failed to delete product images", 500));
      }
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
