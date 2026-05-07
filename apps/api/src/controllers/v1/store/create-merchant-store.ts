import { Response, NextFunction, Request, RequestHandler } from "express";
import { GenerationJobModel } from "@models/generation.model";
import { catchAsync } from "@utils/async-handler";
import { generateStoreBlueprint } from "src/services/store.blueprint";
import { StoreModel } from "@models/store.model";
import { AppError } from "@utils/app.error";
import { generateProductsFromPrompt } from "src/services/product.blueprint";
import { ProductModel } from "@models/product.model";
import { MerchantModel } from "@models/merchant.model";

const generateStoreWithProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const prompt = req.body.prompt as string;
    const { merchantId } = req;

    const job = await GenerationJobModel.create({
      merchantId,
      prompt,
      status: "running",
    });

    try {
      const blueprint = await generateStoreBlueprint(prompt);

      const products = await generateProductsFromPrompt(prompt);

      const existingSlug = await StoreModel.findOne({ slug: blueprint.slug });

      const uniqueSlug = existingSlug
        ? `${blueprint.slug}-${Date.now().toString().slice(-4)}`
        : blueprint.slug;

      // Create the store first
      const store = await StoreModel.create({
        merchantId,
        businessName: blueprint.businessName,
        slug: uniqueSlug,
        category: blueprint.category,
        tone: blueprint.tone,
        targetAudience: blueprint.targetAudience,
        templateKey: blueprint.templateKey,
        hero: blueprint.hero,
        theme: blueprint.theme,
        layout: blueprint.layout,
        status: "draft",
      });

      // update merchant with new store reference
      await MerchantModel.findOneAndUpdate(
        { _id: merchantId },
        { $push: { stores: store._id } },
      );

      // Now create products with the storeId reference
      await Promise.all(
        products.map((product) => {
          return ProductModel.create({
            ...product,
            storeId: store._id,
          });
        }),
      );

      job.status = "completed";
      await job.save();

      res.status(201).json({
        status: "success",
        data: store,
        products,
      });
    } catch (error) {
      job.status = "failed";
      await job.save();

      console.error("Store generation failed:", error);
      next(new AppError("Failed to generate store", 500));
    }
  },
);

export { generateStoreWithProduct };
