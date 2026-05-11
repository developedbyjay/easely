/* eslint-disable no-console */

import { Response, NextFunction, Request, RequestHandler } from "express";
import { Types } from "mongoose";
import { GenerationJobModel } from "@models/generation-job.model";
import { catchAsync } from "@utils/async-handler";
import { storeGenerationQueue } from "@utils/queue-config";
import { AppError } from "@utils/app.error";

const generateStoreWithProduct: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const prompt = req.body.prompt as string;
    const merchantId = req.merchantId as Types.ObjectId;

    if (!merchantId) {
      return next(new AppError("Merchant ID not found in request", 401));
    }

    try {
      // Create a generation job record
      const generationJob = await GenerationJobModel.create({
        merchantId,
        prompt,
        status: "pending",
      });

      // Enqueue the store generation job
      const queuedJob = await storeGenerationQueue.add(
        "store-generation",
        {
          merchantId: merchantId.toString(),
          prompt,
          jobId: generationJob._id.toString(),
        },
        {
          jobId: generationJob._id.toString(),
          priority: 10,  
        },
      );

 

      // Respond immediately with job details
      res.status(202).json({
        status: "accepted",
        message: "Store generation job has been queued",
        data: {
          jobId: generationJob._id,
          queueId: queuedJob.id,
          status: "pending",
        },
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Failed to queue store generation:", error);
      next(
        new AppError(
          error instanceof Error
            ? error.message
            : "Failed to queue store generation",
          500,
        ),
      );
    }
  },
);

export { generateStoreWithProduct };
