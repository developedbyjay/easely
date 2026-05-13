import { Response, NextFunction, Request, RequestHandler } from "express";

import { catchAsync } from "@utils/async-handler";
import { AppError } from "@utils/app.error";
import { GenerationJobModel } from "@models/generation-job.model";

const getGenerationJobStatus: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { jobId } = req.params;
    const { merchantId } = req;

    try {
      const generationJob = await GenerationJobModel.findOne({
        _id: jobId,
        merchantId,
      });

      if (!generationJob) {
        return next(new AppError("Generation job not found", 404));
      }

      res.status(200).json({
        status: "success",
        data: {
          jobId: generationJob._id,
          status: generationJob.status,
          storeId: generationJob.storeId || null,
          prompt: generationJob.prompt,
          errorMessage: generationJob.errorMessage || null,
          createdAt: generationJob.createdAt,
          updatedAt: generationJob.updatedAt,
        },
      });
    } catch (error) {
      console.error("Failed to fetch generation job status:", error);
      next(
        new AppError(
          error instanceof Error
            ? error.message
            : "Failed to fetch generation job status",
          500,
        ),
      );
    }
  },
);

const listGenerationJobs: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { merchantId } = req;
    const { limit = 10, offset = 0 } = req.query;

    try {
      const jobs = await GenerationJobModel.find({ merchantId })
        .sort({ createdAt: -1 })
        .limit(parseInt(limit as string, 10))
        .skip(parseInt(offset as string, 10));

      const total = await GenerationJobModel.countDocuments({ merchantId });

      res.status(200).json({
        status: "success",
        data: {
          jobs: jobs.map((job) => ({
            jobId: job._id,
            status: job.status,
            storeId: job.storeId || null,
            prompt: job.prompt,
            errorMessage: job.errorMessage || null,
            createdAt: job.createdAt,
            updatedAt: job.updatedAt,
          })),
          pagination: {
            total,
            limit: parseInt(limit as string, 10),
            offset: parseInt(offset as string, 10),
          },
        },
      });
    } catch (error) {
      console.error("Failed to fetch generation jobs:", error);
      next(
        new AppError(
          error instanceof Error
            ? error.message
            : "Failed to fetch generation jobs",
          500,
        ),
      );
    }
  },
);

export { getGenerationJobStatus, listGenerationJobs };
