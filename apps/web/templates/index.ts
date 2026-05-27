import type { TemplateKey } from "@autostore/shared-types";
import { BeautyModernTemplate } from "./beauty-modern";
import { CustomStoreTemplate } from "./custom-template";
import { HomeFurnitureTemplate } from "./home-furniture";
import { LuxuryFashionTemplate } from "./luxury-fashion";
import { MinimalTechTemplate } from "./minimal-tech";
import { OrganicGroceryTemplate } from "./organic-grocery";

export const templateRegistry: Record<TemplateKey, React.ComponentType<any>> = {
  "luxury-fashion": LuxuryFashionTemplate,
  "beauty-modern": BeautyModernTemplate,
  "minimal-tech": MinimalTechTemplate,
  "organic-grocery": OrganicGroceryTemplate,
  "home-furniture": HomeFurnitureTemplate,
  custom: CustomStoreTemplate,
};

export { CustomStoreTemplate } from "./custom-template";
