import { StoreBlueprint } from "@autostore/shared-types";
import { Schema, Document, model, Types } from "mongoose";

export interface IGenerationJob extends Document {
  merchantId: Types.ObjectId;
  prompt: string;
  storeId?: Types.ObjectId;
  parsedBlueprint?: Omit<StoreBlueprint, "id" | "status" | "analytics">;
  status: "pending" | "running" | "completed" | "failed";
  errorMessage?: string;
  updatedAt: Date;
  createdAt: Date;
}

const GenerationJobSchema = new Schema(
  {
    merchantId: {
      type: Schema.Types.ObjectId,
      ref: "Merchant",
      required: true,
    },
    prompt: { type: String, required: true },
    storeId: { type: Schema.Types.ObjectId, ref: "Store" },
    parsedBlueprint: { type: Schema.Types.Mixed },
    status: {
      type: String,
      enum: ["pending", "running", "completed", "failed"],
      default: "pending",
    },
    errorMessage: { type: String },
  },
  { timestamps: true },
);

export const GenerationJobModel = model<IGenerationJob>(
  "GenerationJob",
  GenerationJobSchema,
);
