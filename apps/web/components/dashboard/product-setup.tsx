import { useStoreBuilder } from "@/store/store-builder";
import { Button, Card } from "../ui";
import { useStoreProducts } from "@/hooks/use-queries";
import { Package, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { alert } from "@/lib/use-alert-store";
import { useDeleteProduct } from "@/hooks/use-mutation";

export function ProductSetup() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {}, isLoading } = useStoreProducts(
    activeStoreId || "",
  );

  const [productPane, setProductPane] = useState(false);

  const {
    mutate: deleteProduct,
    isPending: isDeleting,
    variables: { productId } = {},
  } = useDeleteProduct();

  // useEffect(() => {
  //   if (!activeStoreId || !data) {
  //     setProductPane(false);
  //   }
  // }, [activeStoreId, data]);

  if (!activeStoreId || !data) return null;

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
        <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
          <Card className="relative w-full max-w-6xl overflow-hidden p-8">
            <div className="absolute top-4 right-4">
              <Button
                className="bg-white/90 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
                onClick={() => setProductPane(false)}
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
              {data?.map((product) => (
                <div
                  key={product._id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-md"
                >
                  {/* Product Image */}
                  <div className="flex h-48 w-full items-center justify-center overflow-hidden bg-slate-100">
                    {product.images ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Package className="h-12 w-12 text-slate-400" />
                    )}
                  </div>

                  {/* Product Details */}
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
                        ${product.price || 0}
                      </p>
                      <p className="text-xs text-slate-500">
                        Stock: {product.stock || 0} units
                      </p>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button className="h-8 bg-slate-950 px-3 text-sm font-semibold text-white">
                        Edit
                      </Button>
                      <Button
                        className="h-8 border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                        disabled={isDeleting}
                        onClick={() => {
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
                      >
                        {isDeleting && productId === product._id
                          ? "Deleting..."
                          : "Delete"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-full bg-slate-50 p-3">
              <Button className="w-full">Add New Product</Button>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
