import { useMemo, useState } from "react";
import type React from "react";
import type { ProductCategory, ProductType } from "@autostore/shared-types";
import { Button, Card, Input, Textarea } from "../../ui";
import { CurrencySelect } from "./currency-select";
import { ImageUpload } from "./image-upload";

export type ProductFormState = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: ProductCategory | "";
  productType: ProductType | "";
  currency: string;
  images: File[];
  existingImages?: string[];
  badgeInput: string;
  isCustomProduct: boolean;
};

type ProductFormMode = "create" | "edit";

type ProductFormModalProps = {
  mode: ProductFormMode;
  form: ProductFormState;
  setForm: React.Dispatch<React.SetStateAction<ProductFormState>>;
  isSaving: boolean;
  isSubmitDisabled?: boolean;
  onClose: () => void;
  onSave: () => void;
};

const copy = {
  create: {
    title: "Add a new product",
    subtitle: "Fill out the product details to add it to your store.",
    submitLabel: "Add product",
    imageHint: "At least one product image is required.",
  },
  edit: {
    title: "Edit Product",
    subtitle: "Update the product details and save your changes.",
    submitLabel: "Save changes",
    imageHint:
      "Upload replacement images. Leave this empty to keep the current product images.",
  },
} as const;

export function ProductFormModal({
  mode,
  form,
  setForm,
  isSaving,
  isSubmitDisabled,
  onClose,
  onSave,
}: ProductFormModalProps) {
  const [showValidation, setShowValidation] = useState(false);

  const validation = useMemo(() => {
    const priceValue = Number(form.price);
    const stockValue = Number(form.stock);
    const isCreateMode = mode === "create";

    return {
      name: !form.name.trim() ? "Product name is required." : undefined,
      description: !form.description.trim()
        ? "Description is required."
        : undefined,
      price:
        form.price && (Number.isNaN(priceValue) || priceValue < 0)
          ? "Price must be a positive number."
          : undefined,
      stock:
        form.stock && (Number.isNaN(stockValue) || stockValue < 0)
          ? "Stock must be a positive number."
          : undefined,
      images:
        isCreateMode && form.images.length === 0
          ? copy.create.imageHint
          : undefined,
    };
  }, [form, mode]);

  const hasErrors = Object.values(validation).some(Boolean);
  const content = copy[mode];

  const handleSave = () => {
    setShowValidation(true);
    if (hasErrors || isSubmitDisabled) return;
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
        <h3 className="text-2xl font-bold text-slate-900">{content.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{content.subtitle}</p>
        {showValidation && hasErrors && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
            Please fix the highlighted fields before saving.
          </div>
        )}

        <div className="mt-6 max-h-150 overflow-y-auto rounded-2xl border border-slate-200/70 bg-white/80 p-4">
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-600">
                Product name
              </label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({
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
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({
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
                value={form.price}
                onChange={(e) =>
                  setForm((prev) => ({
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
                value={form.stock}
                onChange={(e) =>
                  setForm((prev) => ({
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
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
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
                value={form.productType}
                onChange={(e) =>
                  setForm((prev) => ({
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
                value={form.currency}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    currency: value,
                  }))
                }
              />
            </div>

            <div className="col-span-2">
              <ImageUpload
                maxFiles={2}
                headerMsg={content.imageHint}
                existingImages={form.existingImages}
                selectedFiles={form.images}
                onFilesSelected={(files) =>
                  setForm((prev) => ({
                    ...prev,
                    images: files,
                  }))
                }
              />

              {showValidation && validation.images && (
                <p className="mt-1 text-xs font-semibold text-rose-600">
                  {validation.images}
                </p>
              )}
            </div>

            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-600">
                Badge
              </label>
              <Input
                value={form.badgeInput}
                onChange={(e) =>
                  setForm((prev) => ({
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
                  checked={form.isCustomProduct}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      isCustomProduct: e.target.checked,
                    }))
                  }
                />
                Custom product
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving || isSubmitDisabled}>
            {isSaving ? "Saving..." : content.submitLabel}
          </Button>
        </div>
      </Card>
    </div>
  );
}
