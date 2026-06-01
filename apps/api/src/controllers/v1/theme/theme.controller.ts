import { RequestHandler } from "express";
import { StoreThemeModel } from "@models/store-theme.model";
import { StoreModel } from "@models/store.model";
import { AppError, catchAsync, cryptoRandomString } from "@utils/helpers";
import { getPreSignedUrl, uploadToS3 } from "@utils/file-service";

const getStoreTheme: RequestHandler = catchAsync(async (req, res, next) => {
  const { storeId } = req.params;
  const { merchantId } = req;

  const storeExists = await StoreModel.exists({ _id: storeId, merchantId });
  if (!storeExists) {
    return next(new AppError("Store not found", 404));
  }

  let themeConfig = await StoreThemeModel.findOne({
    storeId,
  }).lean();

  if (themeConfig) {
   themeConfig = {
     ...themeConfig,
     pages: await Promise.all(
       themeConfig.pages.map(async (page) => ({
         ...page,
         sections: await Promise.all(
           page.sections.map(async (section) => {
             if (section.type === "LogoBar" && section.settings?.logoUrl) {
               return {
                 ...section,
                 settings: {
                   ...section.settings,
                   logoUrl: await getPreSignedUrl(
                     section.settings.logoUrl as string,
                   ),
                 },
               };
             }
             return section;
           }),
         ),
       })),
     ),
   };
  }

  res.status(200).json({
    status: "success",
    data: themeConfig ?? {
      storeId,
      pages: [],
    },
  });
});

const updateStoreThemeConfig: RequestHandler = catchAsync(
  async (req, res, next) => {
    const { storeId } = req.params;
    const { merchantId } = req;
    const payload = req.body?.themeConfig ?? req.body;

    const storeExists = await StoreModel.exists({ _id: storeId, merchantId });
    if (!storeExists) {
      return next(new AppError("Store not found", 404));
    }

    const updated = await StoreThemeModel.findOneAndUpdate(
      { storeId },
      {
        storeId,
        pages: payload.pages,
        updatedBy: merchantId,
      },
      {
        upsert: true,
        returnDocument: "after",
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      status: "success",
      data: updated,
    });
  },
);

const uploadThemeAsset: RequestHandler = catchAsync(async (req, res, next) => {
  const { storeId } = req.params;
  const { merchantId } = req;

  const storeExists = await StoreModel.exists({ _id: storeId, merchantId });
  if (!storeExists) {
    return next(new AppError("Store not found", 404));
  }

  if (!req.file) {
    return next(new AppError("File is required", 400));
  }

  const rawType =
    typeof req.body?.assetType === "string" ? req.body.assetType : "asset";
  const normalizedType = rawType.trim().toLowerCase();
  const allowedTypes = new Set([
    "logo",
    "hero-banner",
    "promo-banner",
    "promo",
  ]);
  const safeType = allowedTypes.has(normalizedType) ? normalizedType : "asset";
  const safeName = req.file.originalname.replace(/\s+/g, "_");
  const fileKey = `themes/${storeId}/${safeType}_${cryptoRandomString(8)}_${safeName}`;

  await uploadToS3(fileKey, req.file.buffer, req.file.mimetype);

 await StoreThemeModel.findOneAndUpdate(
   { storeId },
   { $set: { "pages.$[page].sections.$[section].settings.logoUrl": fileKey } },
   {
     arrayFilters: [
       {
         "page.sections": {
           $elemMatch: { "settings.logoUrl": { $exists: true } },
         },
       },
       { "section.settings.logoUrl": { $exists: true } },
     ],
   },
 );

  const presignedUrl = await getPreSignedUrl(fileKey);

  res.status(201).json({
    status: "success",
    data: {
      url: presignedUrl,
    },
  });
});

export { getStoreTheme, updateStoreThemeConfig, uploadThemeAsset };
