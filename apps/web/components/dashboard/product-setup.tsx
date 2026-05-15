import { useStoreBuilder } from "@/store/store-builder";
import { Button, Card } from "../ui";
import { useStoreProducts } from "@/hooks/use-queries";
import { Package, ArrowRight } from "lucide-react";
import { useState } from "react";
import { alert } from "@/lib/use-alert-store";
import {
  useCreateProduct,
  useDeleteProduct,
  useUpdateProduct,
} from "@/hooks/use-mutation";
import { ProductManagementPane } from "./products/product-management-pane";
import { ProductEditModal } from "./products/product-edit-modal";
import {
  ProductCreateModal,
  CreateFormState,
} from "./products/product-create-modal";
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
  const [createOpen, setCreateOpen] = useState(false);
  const [editForm, setEditForm] = useState<{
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
  }>({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    productType: "",
    currency: "USD",
    imageUrl: "",
    badgeInput: "",
    isCustomProduct: false,
  });
  const [createForm, setCreateForm] = useState<CreateFormState>({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    productType: "",
    currency: "USD",
    imageUrl: "",
    badgeInput: "",
    isCustomProduct: false,
  });

  const {
    mutate: deleteProduct,
    isPending: isDeleting,
    variables: { productId } = {},
  } = useDeleteProduct();

  const updateProduct = useUpdateProduct(activeStoreId || "");
  const createProduct = useCreateProduct(activeStoreId || "");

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
      badgeInput: product.badge?.join(", ") ?? "",
      isCustomProduct: product.isCustomProduct ?? false,
    });
  };

  const closeEditForm = () => {
    setEditingProduct(null);
  };

  const closeCreateForm = () => {
    setCreateOpen(false);
  };

  const handleEditSave = async () => {
    if (!editingProduct || !activeStoreId) return;

    const price = Number(editForm.price);
    const stock = Number(editForm.stock);
    const imageUrl = editForm.imageUrl.trim();
    const badge = editForm.badgeInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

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
        badge: badge.length ? badge : undefined,
        isCustomProduct: editForm.isCustomProduct,
      },
    });

    closeEditForm();
  };

  const handleCreateSave = async () => {
    if (!activeStoreId) return;

    const price = Number(createForm.price);
    const stock = Number(createForm.stock);
    const imageUrl = createForm.imageUrl.trim();
    const badge = createForm.badgeInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    await createProduct.mutateAsync({
      storeId: activeStoreId,
      payload: {
        name: createForm.name.trim(),
        description: createForm.description.trim(),
        price: Number.isNaN(price) ? 0 : price,
        stock: Number.isNaN(stock) ? 0 : stock,
        category: createForm.category || "fashion",
        productType: createForm.productType || "physical",
        currency: createForm.currency.trim() || "USD",
        images: imageUrl ? [imageUrl] : [],
        badge: badge.length ? badge : [],
        isCustomProduct: createForm.isCustomProduct,
      },
    });

    setCreateForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      productType: "",
      currency: "USD",
      imageUrl: "",
      badgeInput: "",
      isCustomProduct: false,
    });
    closeCreateForm();
  };

  const isCreateDisabled =
    !createForm.name.trim() ||
    !createForm.description.trim() ||
    !createForm.imageUrl.trim();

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
          onAddNew={() => setCreateOpen(true)}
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
      {createOpen && (
        <ProductCreateModal
          createForm={createForm}
          setCreateForm={setCreateForm}
          isSaving={createProduct.isPending}
          isSubmitDisabled={isCreateDisabled}
          onClose={closeCreateForm}
          onSave={() => void handleCreateSave()}
        />
      )}
    </>
  );
}
