import type { ProductDto, StoreBlueprint } from "@easely/shared-types";

export type StorefrontProps = {
  store: StoreBlueprint;
  products: ProductDto[];
};
