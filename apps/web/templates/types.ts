import type { ProductDto, StoreBlueprint } from "@autostore/shared-types";

export type StorefrontProps = {
  store: StoreBlueprint;
  products: ProductDto[];
};
