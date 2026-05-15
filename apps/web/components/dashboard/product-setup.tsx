import { useStoreBuilder } from "@/store/store-builder";
import { Button, Card } from "../ui";
import { useStoreProducts } from "@/hooks/use-queries";
import { Package, ArrowRight } from "lucide-react";
import { useState } from "react";
import { alert } from "@/lib/use-alert-store";
import { useDeleteProduct, useUpdateProduct } from "@/hooks/use-mutation";
import { ProductManagementPane } from "./products/product-management-pane";
import { ProductEditModal } from "./products/product-edit-modal";
import type {
  ProductCategory,
  ProductDto,
  ProductType,
} from "@autostore/shared-types";

export function ProductSetup() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {}, isLoading } = useStoreProducts(
    activeStoreId || "",
  );

  const [productPane, setProductPane] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductDto | null>(null);
  const [editForm, setEditForm] = useState<{
    name: string;
    description: string;
    price: string;
    stock: string;
    category: ProductCategory | "";
    productType: ProductType | "";
    currency: string;
    imageUrl: string;
    isCustomProduct: boolean;
  }>({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    productType: "",
    currency: "USD",
    imageUrl: "",
    isCustomProduct: false,
  });

  const {
    mutate: deleteProduct,
    isPending: isDeleting,
    variables: { productId } = {},
  } = useDeleteProduct();

  const updateProduct = useUpdateProduct(activeStoreId || "");

  if (!activeStoreId || !data) return null;

  const openEditForm = (product: ProductDto) => {
    setEditingProduct(product);
    setEditForm({
      name: product.name ?? "",
      description: product.description ?? "",
      price: product.price?.toString() ?? "",
      stock: product.stock?.toString() ?? "",
      category: product.category ?? "",
      productType: product.productType ?? "",
      currency: product.currency ?? "USD",
      imageUrl: product.images?.[0] ?? "",
      isCustomProduct: product.isCustomProduct ?? false,
    });
  };

  const closeEditForm = () => {
    setEditingProduct(null);
  };

  const handleEditSave = async () => {
    if (!editingProduct || !activeStoreId) return;

    const price = Number(editForm.price);
    const stock = Number(editForm.stock);
    const imageUrl = editForm.imageUrl.trim();

    await updateProduct.mutateAsync({
      productId: editingProduct._id as string,
      updates: {
        name: editForm.name.trim(),
        description: editForm.description.trim(),
        price: Number.isNaN(price) ? 0 : price,
        stock: Number.isNaN(stock) ? 0 : stock,
        category: editForm.category || undefined,
        productType: editForm.productType || undefined,
        currency: editForm.currency.trim() || "USD",
        images: imageUrl ? [imageUrl] : (editingProduct.images ?? []),
        isCustomProduct: editForm.isCustomProduct,
      },
    });

    closeEditForm();
  };

  return (
    <>
      <Card className="p-6">
        <div className="relative flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                <Package className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900">
                  Product Setup
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Configure your products and inventory settings
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-950">
                {isLoading ? "..." : data?.length || 0}
              </span>
              <span className="text-sm font-medium text-slate-600">
                {data?.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>

          <Button
            className="mt-1 w-full gap-2"
            disabled={isLoading || !data}
            onClick={() => setProductPane(true)}
          >
            Manage Products
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
      {productPane && (
        <ProductManagementPane
          products={data}
          isDeleting={isDeleting}
          deletingProductId={productId as string | undefined}
          onClose={() => setProductPane(false)}
          onEdit={openEditForm}
          onDelete={(product) => {
            alert({
              title: "Delete product",
              description: `Are you sure you want to delete ${product.name}? This action cannot be undone.`,
              cancelLabel: "Cancel",
              confirmLabel: "Delete",
              onConfirm: async () => {
                deleteProduct({
                  productId: product._id as string,
                  storeId: activeStoreId as string,
                });
              },
            });
          }}
        />
      )}
      {editingProduct && (
        <ProductEditModal
          editForm={editForm}
          setEditForm={setEditForm}
          isSaving={updateProduct.isPending}
          onClose={closeEditForm}
          onSave={() => void handleEditSave()}
        />
      )}
    </>
  );
}
