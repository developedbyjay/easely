// eslint-disable no-console
import { RequestHandler } from "express";
import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { catchAsync } from "@utils/async-handler";
import { Hero, TemplateKey, Theme } from "@autostore/shared-types";

const updateStoreTheme: RequestHandler = catchAsync(async (req, res, next) => {
  const { storeId } = req.params;
  const { merchantId } = req;
  const {
    primaryColor,
    secondaryColor,
    accentColor,
    fontFamily,
    borderRadius,
  } = req.body as Theme;

  const updated = await StoreModel.findOneAndUpdate(
    { _id: storeId, merchantId },
    {
      theme: {
        primaryColor,
        secondaryColor,
        accentColor,
        fontFamily,
        borderRadius,
      },
    },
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

const updateStoreHero: RequestHandler = catchAsync(async (req, res, next) => {
  const { storeId } = req.params;
  const { merchantId } = req;
  const { title, subtitle, ctaText } = req.body as Hero;

  const updated = await StoreModel.findOneAndUpdate(
    { _id: storeId, merchantId },
    { hero: { title, subtitle, ctaText } },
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

const updateStoreTemplate: RequestHandler = catchAsync(
  async (req, res, next) => {
    const { storeId } = req.params;
    const { merchantId } = req;
    const { templateKey } = req.body as { templateKey: TemplateKey };

    const updated = await StoreModel.findOneAndUpdate(
      { _id: storeId, merchantId },
      { templateKey },
      { returnDocument: "after" },
    );

    if (!updated) {
      return next(new AppError("Store not found", 404));
    }

    res.status(200).json({
      status: "success",
      data: updated,
    });
  },
);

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

export {
  updateStoreTheme,
  updateStoreHero,
  updateStoreTemplate,
  changeStoreStatus,
};
