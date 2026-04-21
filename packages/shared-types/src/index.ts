export type StoreStatus = "draft" | "published";

export type BorderRadius = "sm" | "md" | "lg";

export type Hero = {
  title: string;
  subtitle: string;
  ctaText: string;
};

export type Theme = {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  borderRadius: BorderRadius;
};

export interface MerchantDto {
  email: string;
  password: string;
  name: string;
  stores: string[]; // Array of store IDs
}

export type StoreCategory =
  | "fashion"
  | "beauty"
  | "electronics"
  | "grocery"
  | "furniture";

export type StoreTone = "luxury" | "playful" | "minimal" | "bold" | "modern";

export type TemplateKey =
  | "luxury-fashion"
  | "beauty-modern"
  | "minimal-tech"
  | "organic-grocery"
  | "home-furniture";

export type HomeSection =
  | "hero"
  | "categories"
  | "featuredProducts"
  | "testimonials"
  | "newsletter"
  | "faq";
export type ProductCardStyle = "minimal" | "classic" | "premium";

export interface StoreBlueprint {
  businessName: string;
  slug: string;
  category: string;
  tone: string;
  targetAudience: string;
  templateKey: string;
  status: StoreStatus;
  hero: Hero;

  theme: Theme;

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

export interface ProductDto {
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
