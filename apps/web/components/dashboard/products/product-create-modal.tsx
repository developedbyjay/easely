import { Button, Card, Input, Textarea } from "../../ui";
import { useMemo, useState } from "react";
import type React from "react";
import type { ProductCategory, ProductType } from "@autostore/shared-types";

type CreateFormState = {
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

type ProductCreateModalProps = {
  createForm: CreateFormState;
  setCreateForm: React.Dispatch<React.SetStateAction<CreateFormState>>;
  isSaving: boolean;
  isSubmitDisabled: boolean;
  onClose: () => void;
  onSave: () => void;
};

export function ProductCreateModal({
  createForm,
  setCreateForm,
  isSaving,
  isSubmitDisabled,
  onClose,
  onSave,
}: ProductCreateModalProps) {
  const [showValidation, setShowValidation] = useState(false);

  const validation = useMemo(() => {
    const priceValue = Number(createForm.price);
    const stockValue = Number(createForm.stock);
    const imageUrl = createForm.imageUrl.trim();

    return {
      name: !createForm.name.trim() ? "Product name is required." : undefined,
      description: !createForm.description.trim()
        ? "Description is required."
        : undefined,
      price:
        createForm.price && (Number.isNaN(priceValue) || priceValue < 0)
          ? "Price must be a positive number."
          : undefined,
      stock:
        createForm.stock && (Number.isNaN(stockValue) || stockValue < 0)
          ? "Stock must be a positive number."
          : undefined,
      imageUrl: !imageUrl
        ? "Primary image URL is required."
        : !imageUrl.startsWith("http")
          ? "Primary image URL must start with http or https."
          : undefined,
    };
  }, [createForm]);

  const hasErrors = Object.values(validation).some(Boolean);

  const handleSave = () => {
    setShowValidation(true);
    if (hasErrors) return;
    onSave();
  };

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
        <h3 className="text-2xl font-bold text-slate-900">Add a new product</h3>
        <p className="mt-1 text-sm text-slate-600">
          Fill out the product details to add it to your store.
        </p>
        {showValidation && hasErrors && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
            Please fix the highlighted fields before saving.
          </div>
        )}

        <div className="mt-6 grid gap-4 grid-cols-2">
          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">
              Product name
            </label>
            <Input
              value={createForm.name}
              onChange={(e) =>
                setCreateForm((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              placeholder="Product name"
            />
            {showValidation && validation.name && (
              <p className="mt-1 text-xs font-semibold text-rose-600">
                {validation.name}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">
              Description
            </label>
            <Textarea
              rows={4}
              value={createForm.description}
              onChange={(e) =>
                setCreateForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Product description"
            />
            {showValidation && validation.description && (
              <p className="mt-1 text-xs font-semibold text-rose-600">
                {validation.description}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Price
            </label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={createForm.price}
              onChange={(e) =>
                setCreateForm((prev) => ({
                  ...prev,
                  price: e.target.value,
                }))
              }
              placeholder="0.00"
            />
            {showValidation && validation.price && (
              <p className="mt-1 text-xs font-semibold text-rose-600">
                {validation.price}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Stock
            </label>
            <Input
              type="number"
              min="0"
              step="1"
              value={createForm.stock}
              onChange={(e) =>
                setCreateForm((prev) => ({
                  ...prev,
                  stock: e.target.value,
                }))
              }
              placeholder="0"
            />
            {showValidation && validation.stock && (
              <p className="mt-1 text-xs font-semibold text-rose-600">
                {validation.stock}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Category
            </label>
            <Input
              value={createForm.category}
              onChange={(e) =>
                setCreateForm((prev) => ({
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
              value={createForm.productType}
              onChange={(e) =>
                setCreateForm((prev) => ({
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
            <Input
              value={createForm.currency}
              onChange={(e) =>
                setCreateForm((prev) => ({
                  ...prev,
                  currency: e.target.value,
                }))
              }
              placeholder="USD"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">
              Primary image URL
            </label>
            <Input
              value={createForm.imageUrl}
              onChange={(e) =>
                setCreateForm((prev) => ({
                  ...prev,
                  imageUrl: e.target.value,
                }))
              }
              placeholder="https://..."
            />
            {showValidation && validation.imageUrl && (
              <p className="mt-1 text-xs font-semibold text-rose-600">
                {validation.imageUrl}
              </p>
            )}
          </div>

          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">
              Badge
            </label>
            <Input
              value={createForm.badgeInput}
              onChange={(e) =>
                setCreateForm((prev) => ({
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
                checked={createForm.isCustomProduct}
                onChange={(e) =>
                  setCreateForm((prev) => ({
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
          <Button
            onClick={handleSave}
            disabled={isSaving || isSubmitDisabled || hasErrors}
          >
            {isSaving ? "Saving..." : "Add product"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export type { CreateFormState };
