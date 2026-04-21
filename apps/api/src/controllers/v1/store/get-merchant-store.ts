import { isValidObjectId } from "mongoose";
import { NextFunction, RequestHandler, Request, Response } from "express";
import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";

const getMerchantStore: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    // This approach allows fetching a store by either its ID or slug, while ensuring it belongs to the authenticated merchant, but if the route is not authenticated, it can fetch any store by slug without merchant restriction.

    // If the route is authenticated, req.merchantId will be set, and the query will include the merchantId to ensure the store belongs to the authenticated merchant. If the route is not authenticated, req.merchantId will be undefined, and the query will only filter by _id or slug, allowing access to any store by slug without merchant restriction.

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

    // If the store is accessed via slug (public route), increment the view count in analytics. If accessed via ID (authenticated route), do not increment views.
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

export { getMerchantStore };
