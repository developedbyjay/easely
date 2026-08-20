import { StoreBlueprint } from "@easely/shared-types";
import mongoose, { Schema, Types } from "mongoose";

export interface IStore extends StoreBlueprint {
  merchantId: Types.ObjectId;
}

const StoreSchema = new Schema<IStore>(
  {
    merchantId: {
      type: Schema.Types.ObjectId,
      ref: "Merchant",
      required: true,
    },
    businessName: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    tone: { type: String, required: true },
    targetAudience: { type: String, required: true },
    templateKey: { type: String, required: true },
    currency: { type: String, default: "USD" },
    content: {
      featuredProductsEyebrow: { type: String },
      featuredProductsTitle: { type: String },
      categoriesEyebrow: { type: String },
      categoriesFeatures: [
        {
          title: { type: String },
          description: { type: String },
        },
      ],
      testimonialsEyebrow: { type: String },
      testimonialsTitle: { type: String },
      newsletterTitle: { type: String },
      faqEyebrow: { type: String },
      faqTitle: { type: String },
    },
    customTemplate: {
      name: { type: String },
      description: { type: String },
      hero: {
        title: { type: String },
        subtitle: { type: String },
        ctaText: { type: String },
      },
      theme: {
        primaryColor: { type: String },
        secondaryColor: { type: String },
        accentColor: { type: String },
        fontFamily: { type: String },
        borderRadius: { type: String },
      },
      content: {
        featuredProductsEyebrow: { type: String },
        featuredProductsTitle: { type: String },
        categoriesEyebrow: { type: String },
        categoriesFeatures: [
          {
            title: { type: String },
            description: { type: String },
          },
        ],
        testimonialsEyebrow: { type: String },
        testimonialsTitle: { type: String },
        newsletterTitle: { type: String },
        faqEyebrow: { type: String },
        faqTitle: { type: String },
      },
      layout: {
        templateStyle: {
          type: String,
          enum: ["editorial", "split", "gallery"],
          default: "editorial",
        },
        sections: [{ type: String }],
        productCardStyle: { type: String },
      },
    },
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

export const StoreModel = mongoose.model<IStore>("Store", StoreSchema);
