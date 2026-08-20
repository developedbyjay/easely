export type StoreStatus = "draft" | "published";

export type BorderRadius = "sm" | "md" | "lg";

export type StoreAnalytics = {
  views: number;
  revenue: number;
  conversions: number;
};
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

export type ThemeSectionConfig = {
  id: string;
  type: string;
  settings: Record<string, unknown>;
};

export type ThemePageConfig = {
  key: string;
  title?: string;
  sections: ThemeSectionConfig[];
};

export type ThemeConfig = {
  storeId: string;
  pages: ThemePageConfig[];
  createdAt?: string;
  updatedAt?: string;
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
  | "home-furniture"
  | "custom";

export type TemplateStyle = "editorial" | "split" | "gallery";

export type TemplateFeature = {
  title: string;
  description: string;
};

export type CustomTemplateContent = {
  featuredProductsEyebrow: string;
  featuredProductsTitle: string;
  categoriesEyebrow: string;
  categoriesFeatures: TemplateFeature[];
  testimonialsEyebrow: string;
  testimonialsTitle: string;
  newsletterTitle: string;
  faqEyebrow: string;
  faqTitle: string;
};

export type CustomTemplateConfig = {
  name: string;
  description: string;
  hero: Hero;
  theme: Theme;
  content?: CustomTemplateContent;
  layout: {
    templateStyle: TemplateStyle;
    sections: HomeSection[];
    productCardStyle: ProductCardStyle;
  };
};

export type HomeSection =
  | "hero"
  | "categories"
  | "featuredProducts"
  | "testimonials"
  | "newsletter"
  | "faq";
export type ProductCardStyle = "minimal" | "classic" | "premium";

export type ProductCategory =
  | "fashion"
  | "beauty"
  | "electronics"
  | "grocery"
  | "furniture"
  | "home-decor"
  | "sports"
  | "toys"
  | "books"
  | "health"
  | "automotive"
  | "jewelry"
  | "accessories"
  | "art"
  | "music";

export type ProductType =
  | "physical"
  | "digital"
  | "service"
  | "subscription"
  | "bundle"
  | "custom"
  | "gift-card"
  | "rental"
  | "preorder"
  | "limited-edition"
  | "jackets"
  | "t-shirts"
  | "jeans"
  | "sneakers"
  | "hoodies"
  | "smartphones"
  | "laptops"
  | "headphones"
  | "smartwatches"
  | "skincare"
  | "makeup"
  | "bodycare"
  | "fragrance"
  | "haircare"
  | "fresh produce"
  | "snacks"
  | "beverages"
  | "frozen foods"
  | "organic"
  | "rings"
  | "necklaces"
  | "bracelets"
  | "watches"
  | "earrings"
  | "ebooks"
  | "audiobooks"
  | "paperbacks"
  | "courses"
  | "guides"
  | "car accessories"
  | "engine parts"
  | "tires"
  | "car care"
  | "tools"
  | "chairs"
  | "tables"
  | "sofas"
  | "beds"
  | "decor"
  | "gym equipment"
  | "yoga mats"
  | "dumbbells"
  | "sportswear"
  | "supplements";

export interface StoreBlueprint {
  _id?: string;
  businessName: string;
  slug: string;
  category: string;
  tone: string;
  targetAudience: string;
  templateKey: TemplateKey;
  /** ISO code the store prices in, e.g. "NGN". Defaults to USD for older stores. */
  currency?: string;
  content?: CustomTemplateContent;
  customTemplate?: CustomTemplateConfig;
  themeConfig?: ThemeConfig;
  status: StoreStatus;
  hero: Hero;

  theme: Theme;

  layout: {
    templateStyle?: TemplateStyle;
    sections: string[];
    productCardStyle: string;
  };

  analytics: StoreAnalytics;
}

export interface ProductDto {
  _id?: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  productType: ProductType;
  images: string[];
  stock: number;
  badge: string[];
  originalPrice?: number;
  currency: string;
  isCustomProduct: boolean;
}
