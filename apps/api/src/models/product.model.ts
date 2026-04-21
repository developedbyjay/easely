import { ProductDto } from "@autostore/shared-types";
import { model,Schema, Document } from "mongoose";

export interface IProduct extends ProductDto, Document {}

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
  },
  { timestamps: true },
);

export const ProductModel = model<IProduct>("Product", ProductSchema);
