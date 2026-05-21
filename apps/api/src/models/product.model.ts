import { ProductDto } from "@autostore/shared-types";
import { model, Schema, Document, Types } from "mongoose";

export interface IProduct extends Omit<ProductDto, "_id">, Document {
  storeId: Types.ObjectId;
}

const ProductSchema = new Schema(
  {
    storeId: { type: Schema.Types.ObjectId, ref: "Store", required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    productType: { type: String, required: true },
    images: [{ type: String, required: true }],
    stock: { type: Number, required: true },
    badge: [{ type: String }],
    currency: { type: String, required: true, default: "USD" },
    isCustomProduct: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const ProductModel = model<IProduct>("Product", ProductSchema);
