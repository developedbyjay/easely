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
} from "../../hooks/use-mutation";
import { ProductManagementPane } from "./products/product-management-pane";

import type { ProductDto } from "@autostore/shared-types";
import {
  ProductFormModal,
  type ProductFormState,
} from "./products/product-form-modal";

export function ProductManagement() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {}, isLoading } = useStoreProducts(
    activeStoreId || "",
  );

  const [productPane, setProductPane] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductDto | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editForm, setEditForm] = useState<ProductFormState>({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    productType: "",
    currency: "USD",
    images: [],
    badgeInput: "",
    isCustomProduct: false,
  });
  const [createForm, setCreateForm] = useState<ProductFormState>({
    name: "fashion product",
    description: "for the lovers of fashion",
    price: "234",
    stock: "324",
    category: "fashion",
    productType: "physical",
    currency: "USD",
    images: [],
    badgeInput: "limitless",
    isCustomProduct: true,
  });

  const {
    mutate: deleteProduct,
    isPending: isDeleting,
    variables: { productId } = {},
  } = useDeleteProduct();

  const updateProduct = useUpdateProduct(activeStoreId || "");
  const createProduct = useCreateProduct(activeStoreId || "");
  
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
      images: [],
      existingImages: product.images,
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
    const badge = editForm.badgeInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (editForm.images.length > 0) {
      const formData = new FormData();
      formData.append("name", editForm.name.trim());
      formData.append("description", editForm.description.trim());
      formData.append("price", Number.isNaN(price) ? "0" : String(price));
      formData.append("stock", Number.isNaN(stock) ? "0" : String(stock));

      if (editForm.category) formData.append("category", editForm.category);
      if (editForm.productType)
        formData.append("productType", editForm.productType);

      formData.append("currency", editForm.currency.trim() || "USD");
      badge.forEach((item) => formData.append("badge", item));
      formData.append(
        "isCustomProduct",
        editForm.isCustomProduct ? "true" : "false",
      );
      editForm.images.forEach((file) => {
        formData.append("images", file);
      });

      await updateProduct.mutateAsync({
        productId: editingProduct._id as string,
        updates: formData,
      });
    } else {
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
          badge: badge.length ? badge : undefined,
          isCustomProduct: editForm.isCustomProduct,
        },
      });
    }

    closeEditForm();
  };

  const handleCreateSave = async () => {
    if (!activeStoreId) return;

    const price = Number(createForm.price);
    const stock = Number(createForm.stock);
    const images = createForm.images;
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
        images: images.length > 0 ? images : [],
        badge: badge.length ? badge : [],
        isCustomProduct: true,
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
      images: [],
      badgeInput: "",
      isCustomProduct: false,
    });
    closeCreateForm();
  };

  const isCreateDisabled =
    !createForm.name.trim() ||
    !createForm.description.trim() ||
    !createForm.images.length;

  if (!activeStoreId) return null;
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
          products={data!}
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
        <ProductFormModal
          mode="edit"
          form={editForm}
          setForm={setEditForm}
          isSaving={updateProduct.isPending}
          onClose={closeEditForm}
          onSave={() => void handleEditSave()}
        />
      )}
      {createOpen && (
        <ProductFormModal
          mode="create"
          form={createForm}
          setForm={setCreateForm}
          isSaving={createProduct.isPending}
          isSubmitDisabled={isCreateDisabled}
          onClose={closeCreateForm}
          onSave={() => void handleCreateSave()}
        />
      )}
    </>
  );
}
