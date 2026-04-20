import bcrypt from "bcrypt";
import { Schema, model, Document } from "mongoose";
import { MerchantDto } from "@autostore/shared-types";

export interface IMerchant extends MerchantDto, Document {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const MerchantSchema = new Schema<IMerchant>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    stores: [{ type: Schema.Types.ObjectId, ref: "Store" }],
  },
  { timestamps: true },
);

MerchantSchema.pre<IMerchant>("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

MerchantSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const MerchantModel = model<IMerchant>("Merchant", MerchantSchema);
