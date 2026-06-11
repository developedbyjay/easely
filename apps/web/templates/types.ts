import type { ProductDto, StoreBlueprint } from "@easly/shared-types";

export type StorefrontProps = {
  store: StoreBlueprint;
  products: ProductDto[];
};
