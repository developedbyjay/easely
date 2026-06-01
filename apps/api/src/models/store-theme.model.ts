import { ThemePageConfig, ThemeSectionConfig } from "@autostore/shared-types";
import mongoose, { Schema, Types } from "mongoose";


export interface IStoreTheme {
  storeId: Types.ObjectId;
  pages: ThemePageConfig[];
  updatedBy?: Types.ObjectId;
}

const ThemeSectionSchema = new Schema<ThemeSectionConfig>(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    settings: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false },
);

const ThemePageSchema = new Schema<ThemePageConfig>(
  {
    key: { type: String, required: true },
    title: { type: String },
    sections: { type: [ThemeSectionSchema], default: [] },
  },
  { _id: false },
);

const StoreThemeSchema = new Schema<IStoreTheme>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
      unique: true,
    },
    pages: { type: [ThemePageSchema], default: [] },
    updatedBy: { type: Schema.Types.ObjectId, ref: "Merchant" },
  },
  { timestamps: true },
);

export const StoreThemeModel = mongoose.model<IStoreTheme>(
  "StoreTheme",
  StoreThemeSchema,
);
