import { Button, Card } from "../../ui";
import { Package, PencilLine, Trash2 } from "lucide-react";
import type { ProductDto } from "@easely/shared-types";
import { formatPrice } from "@/templates/shared";

type ProductManagementPaneProps = {
  products: ProductDto[];
  isDeleting: boolean;
  deletingProductId?: string;
  onClose: () => void;
  onEdit: (product: ProductDto) => void;
  onDelete: (product: ProductDto) => void;
  onAddNew?: () => void;
};

export function ProductManagementPane({
  products,
  isDeleting,
  deletingProductId,
  onClose,
  onEdit,
  onDelete,
  onAddNew,
}: ProductManagementPaneProps) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <Card className="relative w-full max-w-6xl overflow-hidden p-8">
        <div className="absolute top-4 right-4">
          <Button
            className="bg-white/90 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
        <h2 className="text-2xl font-bold mb-4">Product Management</h2>
        <p className="text-sm text-gray-600 mb-6">
          Here you can manage your products, update inventory, and configure
          settings.
        </p>
        <div className="grid max-h-[500px] gap-4 overflow-y-auto md:max-h-[600px] md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product._id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-md"
            >
              <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-slate-100">
                <div className="absolute right-0 top-0 m-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 shadow-sm">
                    {product.isCustomProduct ? "Custom product" : "AI product"}
                  </span>
                </div>
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]} // Display the first image
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Package className="h-12 w-12 text-slate-400" />
                )}
              </div>

              <div className="p-4">
                <div className="mb-3 flex items-start justify-between">
                  <h3 className="font-semibold text-slate-900 flex-1">
                    {product.name}
                  </h3>
                </div>
                <p className="mb-3 text-sm text-slate-600 line-clamp-2">
                  {product.description || "No description"}
                </p>
                <div className="mb-4 space-y-1">
                  <p className="text-sm font-semibold text-emerald-700">
                    {formatPrice(product.price || 0, product.currency)}
                  </p>
                  <p className="text-xs text-slate-500">
                    Stock: {product.stock || 0} units
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                    onClick={() => onEdit(product)}
                  >
                    <PencilLine className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <Button
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-700 shadow-sm transition hover:bg-rose-100 disabled:opacity-60"
                    disabled={isDeleting}
                    onClick={() => onDelete(product)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {isDeleting && deletingProductId === product._id
                      ? "Deleting..."
                      : "Delete"}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-full bg-slate-50 p-3">
          <Button className="w-full" onClick={() => onAddNew?.()}>
            Add New Product
          </Button>
        </div>
      </Card>
    </div>
  );
}
