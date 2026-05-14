import { useStoreBuilder } from "@/store/store-builder";
import { Button, Card } from "../ui";
import { useStoreProducts } from "@/hooks/use-queries";
import { Package, ArrowRight, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { alert } from "@/lib/use-alert-store";
import { useDeleteProduct } from "@/hooks/use-mutation";
import { toast } from "sonner";

export function ProductSetup() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {}, isLoading } = useStoreProducts(
    activeStoreId || "",
  );

  const [productPane, setProductPane] = useState(true);
  const [productId, setProductId] = useState("");


  const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct(
    activeStoreId || "",
    productId,
  );

  useEffect(() => {
    if (productId) {
      deleteProduct(undefined, {
        onSuccess: () => {
          toast.success("Product deleted successfully");
          setProductId("");
        },
        onError: () => {
          toast.error("Failed to delete product");
          setProductId("");
        },
      });
    }
  }, [productId]);

  if (!activeStoreId || !data) return null;

  return (
    <>
      <Card className="group relative overflow-hidden border-0 to-blue-50 p-6">
        <div className="relative flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700 shadow-md">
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

          <div className="flex items-center gap-2 rounded-lg bg-white/60 px-3 py-2 backdrop-blur-sm">
            <div className="flex w-full p-2 rounded items-baseline gap-1 bg-linear-to-br from-indigo-50">
              <span className="text-2xl font-bold text-indigo-600">
                {isLoading ? "..." : data?.length || 0}
              </span>
              <span className="text-sm font-medium text-slate-600">
                {data?.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>

          <Button
            className="mt-1 w-full gap-2 bg-indigo-600 font-semibold text-white shadow-md transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg hover:gap-3 disabled:opacity-50"
            disabled={isLoading || !data}
            onClick={() => setProductPane(true)}
          >
            Manage Products
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
      {productPane && (
        <div className="fixed min-h-full bg-black/30 inset-0 z-50 flex items-center justify-center px-4">
          <div className="relative rounded-2xl w-full max-w-6xl overflow-hidden bg-white p-8 shadow-2xl">
            <div className="absolute top-4 right-4">
              <Button
                className="bg-indigo-600 font-semibold text-white shadow-md transition-all duration-200 hover:bg-indigo-700 hover:shadow-lg"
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
            <div className="grid gap-4 max-h-[500] md:max-h-[600] overflow-y-scroll  md:grid-cols-2 lg:grid-cols-3">
              {data?.map((product) => (
                <div
                  key={product._id}
                  className="rounded-lg border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:border-indigo-300 hover:shadow-md"
                >
                  {/* Product Image */}
                  <div className="h-48 w-full bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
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
                      <p className="text-sm font-semibold text-indigo-600">
                        ${product.price || 0}
                      </p>
                      <p className="text-xs text-slate-500">
                        Stock: {product.stock || 0} units
                      </p>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button className="h-8 bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700">
                        Edit
                      </Button>
                      <Button
                        className="h-8 bg-red-100 p-0 text-red-600 hover:bg-red-200 disabled:opacity-50"
                        disabled={isDeleting}
                        onClick={() => {
                          alert({
                            title: "Delete product",
                            description: `Are you sure you want to delete ${product.name}? This action cannot be undone.`,
                            cancelLabel: "Cancel",
                            confirmLabel: "Delete",
                            onConfirm: () => {
                              setProductId(product._id as string);
                            },
                          });
                        }}
                      >
                        {isDeleting ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 mt-2 rounded-full flex justify-center">
              <Button className="w-full bg-green-600 text-white font-semibold hover:bg-green-700">
                Add New Product
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
