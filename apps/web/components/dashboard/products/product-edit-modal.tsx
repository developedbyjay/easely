import { Button, Card, Input, Textarea } from "../../ui";
import type React from "react";
import type { ProductCategory, ProductType } from "@autostore/shared-types";
import { CurrencySelect } from "./currency-select";

type EditFormState = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: ProductCategory | "";
  productType: ProductType | "";
  currency: string;
  imageUrl: string;
  badgeInput: string;
  isCustomProduct: boolean;
};

type ProductEditModalProps = {
  editForm: EditFormState;
  setEditForm: React.Dispatch<React.SetStateAction<EditFormState>>;
  isSaving: boolean;
  onClose: () => void;
  onSave: () => void;
};

export function ProductEditModal({
  editForm,
  setEditForm,
  isSaving,
  onClose,
  onSave,
}: ProductEditModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <Card className="relative w-full max-w-2xl overflow-hidden p-8">
        <div className="absolute right-4 top-4">
          <Button
            className="bg-white/90 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Edit Product</h3>
        <p className="mt-1 text-sm text-slate-600">
          Update the product details and save your changes.
        </p>

        <div className="mt-6 grid gap-4 grid-cols-2">
          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">
              Product name
            </label>
            <Input
              value={editForm.name}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              placeholder="Product name"
            />
          </div>

          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">
              Description
            </label>
            <Textarea
              rows={4}
              value={editForm.description}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Product description"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Price
            </label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={editForm.price}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  price: e.target.value,
                }))
              }
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Stock
            </label>
            <Input
              type="number"
              min="0"
              step="1"
              value={editForm.stock}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  stock: e.target.value,
                }))
              }
              placeholder="0"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Category
            </label>
            <Input
              value={editForm.category}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  category: e.target.value as ProductCategory,
                }))
              }
              placeholder="Category"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Product type
            </label>
            <Input
              value={editForm.productType}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  productType: e.target.value as ProductType,
                }))
              }
              placeholder="Product type"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Currency
            </label>
            <CurrencySelect
              value={editForm.currency}
              onChange={(value) =>
                setEditForm((prev) => ({
                  ...prev,
                  currency: value,
                }))
              }
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Primary image URL
            </label>
            <Input
              value={editForm.imageUrl}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  imageUrl: e.target.value,
                }))
              }
              placeholder="https://..."
            />
          </div>

          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">
              Badge
            </label>
            <Input
              value={editForm.badgeInput}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  badgeInput: e.target.value,
                }))
              }
              placeholder="Best Seller, Limited"
            />
          </div>

          <div className="col-span-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
              <input
                type="checkbox"
                checked={editForm.isCustomProduct}
                onChange={(e) =>
                  setEditForm((prev) => ({
                    ...prev,
                    isCustomProduct: e.target.checked,
                  }))
                }
              />
              Custom product
            </label>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button onClick={onSave} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
