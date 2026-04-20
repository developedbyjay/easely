import { StoreBlueprint } from "@autostore/shared-types";
import mongoose, { Schema, Document } from "mongoose";

export interface IStore extends StoreBlueprint, Document {}

const StoreSchema = new Schema<IStore>(
  {
    merchantId: { type: String, required: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    tone: { type: String, required: true },
    targetAudience: { type: String, required: true },
    templateKey: { type: String, required: true },
    status: {
      type: String,
      enum: ["draft", "published", "unpublished"],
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

export default mongoose.model<IStore>("Store", StoreSchema);
