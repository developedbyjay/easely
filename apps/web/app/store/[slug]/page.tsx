import { notFound } from "next/navigation";
import { templateRegistry } from "@/templates";
import { getStoreBySlug, getStoreProducts } from "@/hooks/queries";
import { ProductDto, StoreBlueprint, TemplateKey } from "@easely/shared-types";

/**
 * The data layer rethrows on any API failure, and an uncaught throw here
 * renders Next's "This page couldn't load" error page instead of the shop.
 * A storefront that is briefly missing its catalogue should still render, so
 * only a genuinely missing store is allowed to 404.
 */
async function loadStore(slug: string): Promise<StoreBlueprint | null> {
  try {
    const { data } = await getStoreBySlug(slug);
    return data ?? null;
  } catch (error) {
    console.error(`Failed to load store "${slug}":`, error);
    return null;
  }
}

async function loadProducts(storeId: string): Promise<ProductDto[]> {
  try {
    const { data } = await getStoreProducts(storeId);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`Failed to load products for store ${storeId}:`, error);
    return [];
  }
}

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const store = await loadStore(slug);
  if (!store?._id) return notFound();

  const products = await loadProducts(store._id);

  const templateKey = store.templateKey as TemplateKey;
  const Template = templateRegistry[templateKey] ?? templateRegistry.custom;

  return <Template store={store} products={products} />;
}
