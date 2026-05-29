import mongoose, { Schema, Types } from "mongoose";

export type ThemeSection = {
  id: string;
  type: string;
  settings: Record<string, unknown>;
};

export type ThemePage = {
  key: string;
  title?: string;
  sections: ThemeSection[];
};

export interface IStoreTheme {
  storeId: Types.ObjectId;
  pages: ThemePage[];
  updatedBy?: Types.ObjectId;
}

const ThemeSectionSchema = new Schema<ThemeSection>(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    settings: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false },
);

const ThemePageSchema = new Schema<ThemePage>(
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

StoreThemeSchema.index({ storeId: 1 }, { unique: true });

export const StoreThemeModel = mongoose.model<IStoreTheme>(
  "StoreTheme",
  StoreThemeSchema,
);
