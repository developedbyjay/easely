import { RequestHandler } from "express";
import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";

const changeStoreStatus: RequestHandler = catchAsync(async (req, res, next) => {
  const { storeId } = req.params;
  const { merchantId } = req;
  const { status } = req.body as { status: "published" | "draft" };

  if (status !== "published" && status !== "draft") {
    return next(
      new AppError("Invalid status. Use 'published' or 'draft'.", 400),
    );
  }

  const updated = await StoreModel.findOneAndUpdate(
    { _id: storeId, merchantId },
    { status },
    { returnDocument: "after" },
  );

  if (!updated) {
    return next(new AppError("Store not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: updated,
  });
});

export { changeStoreStatus };
