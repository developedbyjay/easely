/* eslint-disable no-console */

import { Worker, Job } from "bullmq";
import { GenerationJobModel } from "@models/generation-job.model";
import { StoreModel } from "@models/store.model";
import { ProductModel } from "@models/product.model";
import { MerchantModel } from "@models/merchant.model";
import { generateStoreBlueprint } from "@services/store.blueprint";
import { generateProductsForStore } from "@services/product.blueprint";
import { Types } from "mongoose";
import { getRedisConnection } from "@utils/queue-config";

interface StoreGenerationJob {
  merchantId: string;
  prompt: string;
  jobId: string;
}

export const createStoreGenerationWorker = () => {
  const worker = new Worker(
    "store-generation",
    async (job: Job<StoreGenerationJob>) => {
      const { merchantId, prompt, jobId } = job.data;

      try {
        // Update job status to running
        const generationJob = await GenerationJobModel.findById(jobId);
        if (!generationJob) {
          throw new Error(`Generation job ${jobId} not found`);
        }

        generationJob.status = "running";
        await generationJob.save();

        // Progress: 10%
        await job.updateProgress(10);

        // Generate store blueprint
        const generatedStore = await generateStoreBlueprint(prompt);
        const { blueprint } = generatedStore;
        await job.updateProgress(40);

        // Generate products against the blueprint so both describe one shop
        const products = await generateProductsForStore(generatedStore);
        await job.updateProgress(60);

        // Check for existing slug
        const existingSlug = await StoreModel.findOne({
          slug: blueprint.slug,
        });

        const uniqueSlug = existingSlug
          ? `${blueprint.slug}-${Date.now().toString().slice(-4)}`
          : blueprint.slug;

        // Create the store
        const store = await StoreModel.create({
          merchantId: new Types.ObjectId(merchantId),
          businessName: blueprint.businessName,
          slug: uniqueSlug,
          category: blueprint.category,
          tone: blueprint.tone,
          targetAudience: blueprint.targetAudience,
          templateKey: blueprint.templateKey,
          currency: blueprint.currency,
          content: blueprint.content,
          hero: blueprint.hero,
          theme: blueprint.theme,
          layout: blueprint.layout,
          status: "draft",
        });

        await job.updateProgress(75);

        // Update merchant with new store reference
        await MerchantModel.findOneAndUpdate(
          { _id: new Types.ObjectId(merchantId) },
          { $push: { stores: new Types.ObjectId(store._id.toString()) } },
        );

        // Create all products associated with the store
        await Promise.all(
          products.map((product) => {
            return ProductModel.create({
              ...product,
              storeId: new Types.ObjectId(store._id.toString()),
            });
          }),
        );

        await job.updateProgress(90);

        // Update generation job with store reference and completed status
        generationJob.storeId = new Types.ObjectId(store._id.toString());
        generationJob.parsedBlueprint = blueprint;
        generationJob.status = "completed";
        await generationJob.save();

        await job.updateProgress(100);

        return {
          success: true,
          storeId: store._id,
          storeName: store.businessName,
          slug: store.slug,
          productCount: products.length,
        };
      } catch (error) {
        console.error(`Error processing store generation job ${jobId}:`, error);

        // Update job status to failed
        const generationJob = await GenerationJobModel.findById(jobId);
        if (generationJob) {
          generationJob.status = "failed";
          generationJob.errorMessage =
            error instanceof Error ? error.message : "Unknown error occurred";
          await generationJob.save();
        }

        // Re-throw to let BullMQ handle retries
        throw error;
      }
    },
    {
      connection: getRedisConnection(),
      concurrency: parseInt(process.env.QUEUE_CONCURRENCY || "2", 10),
    },
  );

  // Worker event handlers
  worker.on("completed", (job) => {
    console.log(`Job ${job.id} completed successfully`);
  });

  worker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed after retries:`, err.message);
  });

  worker.on("error", (err) => {
    console.error("Worker error:", err);
  });

  // worker.on("progress", (job, progress) => {
  //   console.log(`Job ${job.id} progress: ${progress}%`);
  // });

  return worker;
};
