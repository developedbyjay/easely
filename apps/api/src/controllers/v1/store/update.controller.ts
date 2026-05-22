// eslint-disable no-console
import { RequestHandler } from "express";
import { StoreModel } from "@models/store.model";
import { AppError, catchAsync } from "@utils/helpers";
import {
  CustomTemplateConfig,
  CustomTemplateContent,
  Hero,
  TemplateKey,
  Theme,
} from "@autostore/shared-types";

function buildDefaultCustomTemplateContent(): CustomTemplateContent {
  return {
    featuredProductsEyebrow: "Featured products",
    featuredProductsTitle: "Shaped around the custom template structure",
    categoriesEyebrow: "Built by the merchant",
    categoriesFeatures: [
      {
        title: "Built by the merchant",
        description:
          "Store owners can shape the template name, palette, and layout to match their brand.",
      },
      {
        title: "Editable sections",
        description:
          "Choose which content blocks appear in the storefront before publishing.",
      },
      {
        title: "Saved for reuse",
        description:
          "The configuration stays attached to the store record for later edits.",
      },
      {
        title: "Same product catalog",
        description:
          "Switching to a custom template does not change the underlying products.",
      },
    ],
    testimonialsEyebrow: "Merchant feedback",
    testimonialsTitle: "A warmer, more premium feel for storefronts",
    newsletterTitle: "Keep shoppers coming back with your custom storefront",
    faqEyebrow: "FAQ",
    faqTitle: "Answers for shoppers before they buy",
  };
}

function normalizeCustomTemplate(
  customTemplate: CustomTemplateConfig,
): CustomTemplateConfig {
  const defaultContent = buildDefaultCustomTemplateContent();

  return {
    ...customTemplate,
    content: {
      ...defaultContent,
      ...customTemplate.content,
      categoriesFeatures: customTemplate.content?.categoriesFeatures?.length
        ? customTemplate.content.categoriesFeatures
        : defaultContent.categoriesFeatures,
    },
    layout: {
      ...customTemplate.layout,
      templateStyle: customTemplate.layout.templateStyle ?? "editorial",
    },
  };
}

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

const updateStoreContent: RequestHandler = catchAsync(
  async (req, res, next) => {
    const { storeId } = req.params;
    const { merchantId } = req;
    const { content } = req.body as {
      content: CustomTemplateContent;
    };

    const normalizedContent: CustomTemplateContent = {
      ...buildDefaultCustomTemplateContent(),
      ...content,
      categoriesFeatures: content.categoriesFeatures?.length
        ? content.categoriesFeatures
        : buildDefaultCustomTemplateContent().categoriesFeatures,
    };

    const updated = await StoreModel.findOneAndUpdate(
      { _id: storeId, merchantId },
      { content: normalizedContent },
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

const updateStoreCustomTemplate: RequestHandler = catchAsync(
  async (req, res, next) => {
    const { storeId } = req.params;
    const { merchantId } = req;
    const { customTemplate } = req.body as {
      customTemplate: CustomTemplateConfig;
    };

    const normalizedCustomTemplate = normalizeCustomTemplate(customTemplate);

    const updated = await StoreModel.findOneAndUpdate(
      { _id: storeId, merchantId },
      {
        templateKey: "custom",
        customTemplate: normalizedCustomTemplate,
        hero: normalizedCustomTemplate.hero,
        theme: normalizedCustomTemplate.theme,
        layout: normalizedCustomTemplate.layout,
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
  updateStoreContent,
  updateStoreCustomTemplate,
  changeStoreStatus,
};
