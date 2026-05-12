import type { ProductDto, StoreDto } from "@ai-storefront/shared";

export type StorefrontProps = {
  store: StoreDto;
  products: ProductDto[];
};
