import { StoreBlueprint } from "@autostore/shared-types";
import mongoose, { Schema, Document, Types } from "mongoose";

export interface IStore extends StoreBlueprint, Document {
  merchantId: Types.ObjectId;
}

const StoreSchema = new Schema<IStore>(
  {
    merchantId: { type: Schema.Types.ObjectId, ref: "Merchant", required: true },
    businessName: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    tone: { type: String, required: true },
    targetAudience: { type: String, required: true },
    templateKey: { type: String, required: true },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    hero: {
      title: { type: String, required: true },
      subtitle: { type: String, required: true },
      ctaText: { type: String, required: true },
    },
    theme: {
      primaryColor: { type: String, required: true },
      secondaryColor: { type: String, required: true },
      accentColor: { type: String, required: true },
      fontFamily: { type: String, required: true },
      borderRadius: { type: String, required: true },
    },
    layout: {
      sections: [{ type: String, required: true }],
      productCardStyle: { type: String, required: true },
    },
    analytics: {
      views: { type: Number, default: 0 },
      revenue: { type: Number, default: 0 },
      conversions: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
);

StoreSchema.index({ merchantId: 1 });
StoreSchema.index({ slug: 1 });

export const StoreModel = mongoose.model<IStore>("Store", StoreSchema);