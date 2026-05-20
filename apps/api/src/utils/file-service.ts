import sharp from "sharp";
import { NextFunction, RequestHandler } from "express";
import multer, { FileFilterCallback } from "multer";
import {
  CloudFrontClient,
  CreateInvalidationCommand,
} from "@aws-sdk/client-cloudfront";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
// import { getSignedUrl as getS3SignedUrl } from "@aws-sdk/s3-request-presigner";
import { getSignedUrl } from "@aws-sdk/cloudfront-signer";
import { AppError, catchAsync } from "./helpers";

// ============================================================================
// File Upload Configuration
// ============================================================================

const storage = multer.memoryStorage();

const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: FileFilterCallback,
) => {
  if (file.mimetype.startsWith("image/")) {
    callback(null, true);
  } else {
    callback(new AppError("Only image files are allowed!", 400));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB file size limit
});

export const resizeImage: RequestHandler = catchAsync(
  async (req: Express.Request, res: Express.Response, next: NextFunction) => {
    if (!req.file) {
      return next();
    }
    const resizedImageBuffer = await sharp(req.file.buffer)
      .resize(800, 800, {
        fit: sharp.fit.cover,
        position: sharp.strategy.entropy,
      })
      .toBuffer();

    req.file.buffer = resizedImageBuffer;
    next();
  },
);

export const resizeMultipleImages: RequestHandler = catchAsync(
  async (req: Express.Request, res: Express.Response, next: NextFunction) => {
    if (!req.files) {
      return next();
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    // Resize all uploaded images
    const resizePromises = Object.keys(files).flatMap((fieldname) =>
      files[fieldname].map(async (file) => {
        const resizedImageBuffer = await sharp(file.buffer)
          .resize(800, 800, {
            fit: sharp.fit.cover,
            position: sharp.strategy.entropy,
          })
          .toBuffer();
        file.buffer = resizedImageBuffer;
      }),
    );

    await Promise.all(resizePromises);
    next();
  },
);

export const single = upload.single.bind(upload);
export const array = upload.array.bind(upload);
export const fields = upload.fields.bind(upload);

// ============================================================================
// AWS S3 & CloudFront Configuration
// ============================================================================

const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

const cloudfront = new CloudFrontClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

export const uploadToS3 = async (
  key: string,
  body: Buffer,
  contentType: string,
) => {
  if (!key) {
    throw new AppError("File key is required for upload", 400);
  }
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET_NAME || "",
    Key: key,
    Body: body,
    ContentType: contentType,
  });

  try {
    return await s3Client.send(command);
  } catch (error) {
    console.log("Error uploading to S3:", error);
    throw new AppError("Failed to upload file to S3", 500);
  }
};

export const getPreSignedUrl = async (key: string, expiresIn = 3600) => {
  if (!key) {
    throw new AppError(
      "File key is required for generating pre-signed URL",
      400,
    );
  }
  return getSignedUrl({
    keyPairId: process.env.AWS_CLOUDFRONT_KEY_PAIR_ID || "",
    privateKey: process.env.AWS_CLOUDFRONT_PRIVATE_KEY || "",
    url: `${process.env.AWS_CLOUDFRONT_URL}/${key}`,
    dateLessThan: new Date(Date.now() + expiresIn * 1000).toISOString(),
  });
};

export const deleteFromS3 = async (key: string) => {
  if (!key) {
    throw new AppError("File key is required for deletion", 400);
  }
  try {
    console.log("Deleting file from S3:", key);
    const command = new DeleteObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME || "",
      Key: key,
    });
    return await s3Client.send(command);
  } catch (error) {
    console.log("Error deleting from S3:", error);
    throw new AppError("Failed to delete file from S3", 500);
  }
};

export const invalidateCloudFrontCache = async (paths: string[]) => {
  if (!paths || paths.length === 0) return;
  const invalidationCommand = new CreateInvalidationCommand({
    DistributionId: process.env.AWS_CLOUDFRONT_DISTRIBUTION_ID || "",
    InvalidationBatch: {
      CallerReference: `${Date.now()}`,
      Paths: {
        Quantity: paths.length,
        Items: paths,
      },
    },
  });
  await cloudfront.send(invalidationCommand);
};
