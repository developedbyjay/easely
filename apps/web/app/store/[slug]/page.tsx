import { notFound } from "next/navigation";
import { templateRegistry } from "@/templates";
import { getStoreBySlug, getStoreProducts } from "@/hooks/queries";
import { TemplateKey } from "@autostore/shared-types";

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: StoreData } = await getStoreBySlug(slug);
  if (!StoreData) return notFound();
  const { data: StoreProducts } = await getStoreProducts(StoreData?._id!);
  if (!StoreProducts) return notFound();

  const templateKey = StoreData.templateKey as TemplateKey;
  const Template = templateRegistry[templateKey] ?? templateRegistry.custom;
  return <Template store={StoreData} products={StoreProducts} />;
}
