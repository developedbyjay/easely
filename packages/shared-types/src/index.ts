export type StoreStatus = "draft" | "published" | "unpublished";

export interface MerchantDto {
  email: string;
  password: string;
  name: string;
  stores: string[]; // Array of store IDs
}

export interface StoreBlueprint {
  merchantId: string;
  name: string;
  slug: string;
  category: string;
  tone: string;
  targetAudience: string;
  templateKey: string;
  status: StoreStatus;
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
  };

  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    fontFamily: string;
    borderRadius: string;
  };

  layout: {
    sections: string[];
    productCardStyle: string;
  };

  analytics: {
    views: number;
    revenue: number;
    conversions: number;
  };
}

export interface BaseProductDto {
  name: string;
  description: string;
  price: number;
  category: string;
  productType: string;
  images: string[];
  stock: number;
  badge: string[];
  currency: string;
}

export interface ProductDto extends BaseProductDto {
  //  Once i make plans for AI generated products, i can add fields here like storeId, isAiGenerated, etc. For now, this is just a base product DTO that can be extended in the future without breaking existing code.
}

export interface StoreProductDto extends BaseProductDto {
  // Once i make plans for AI generated products, i will delete the StoreProductDto and just use ProductDto for both custom and AI generated products, with additional fields to differentiate between the two. For now, this is just a store product DTO that extends the base product DTO with store-specific fields.
  storeId: string;
  productId: string;
  sortOrder: number;
  isCustomProduct: boolean;
}
