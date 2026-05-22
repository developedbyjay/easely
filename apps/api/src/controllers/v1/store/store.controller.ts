import { isValidObjectId } from "mongoose";
import { NextFunction, RequestHandler, Request, Response } from "express";

import { StoreModel } from "@models/store.model";
import { ProductModel } from "@models/product.model";
import { AppError, catchAsync } from "@utils/helpers";
import { deleteFromS3, invalidateCloudFrontCache } from "@utils/file-service";

const getMerchantStore: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const identifier = req.params.identifier;
    const merchantId = req.merchantId;

    const query: Record<string, string> = isValidObjectId(identifier)
      ? { _id: identifier }
      : { slug: identifier };

    if (merchantId) {
      query.merchantId = String(merchantId);
    }

    const store = await StoreModel.findOne(query).select("-__v");

    if (!store) {
      return next(new AppError("Store not found", 404));
    }

    if (!merchantId) {
      store.set("analytics.views", (store.analytics?.views ?? 0) + 1);
      await store.save();
    }

    res.status(200).json({
      status: "success",
      data: store,
    });
  },
);

const getMerchantStores: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const merchantId = req.merchantId;

    const stores = await StoreModel.find({ merchantId })
      .select("-__v -hero -theme -layout -analytics")
      .lean();

    if (!stores || stores.length === 0) {
      return next(new AppError("No stores found", 404));
    }

    res.status(200).json({
      status: "success",
      data: stores,
    });
  },
);

const deleteMerchantStore: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { storeId } = req.params;
    const store = await StoreModel.findByIdAndDelete(storeId);
    if (!store) {
      return next(new AppError("Store not found", 404));
    }

    // delete store products images from s3
    const products = await ProductModel.find({ storeId: store._id }).select(
      "images",
    );
    const allImageUrls = products
      .map((product) => {
        return (
          product.images?.filter(
            (url) => url.includes(`${process.env.AWS_CLOUDFRONT_URL}/`),
          ) || []
        );
      })
      .flat();

    try {
      const deleteImagePromises = allImageUrls.map((imageUrl) => {
        const fileKey = imageUrl.replace(
          `${process.env.AWS_CLOUDFRONT_URL}/`,
          "",
        );
        return deleteFromS3(fileKey);
      });

      const invalidatePromises = allImageUrls.map((imageUrl) => {
        const fileKey = imageUrl.replace(
          `${process.env.AWS_CLOUDFRONT_URL}/`,
          "/",
        );
        return invalidateCloudFrontCache([fileKey]);
      });

      await Promise.all([...deleteImagePromises, ...invalidatePromises]);
    } catch (error) {
      return next(new AppError("Failed to delete product images", 500));
    }

    res.status(200).json({
      status: "success",
      message: "Store and its products deleted successfully",
    });
  },
);

const getStoreAnalytics: RequestHandler = catchAsync(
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

export {
  getMerchantStore,
  getMerchantStores,
  deleteMerchantStore,
  getStoreAnalytics,
};
