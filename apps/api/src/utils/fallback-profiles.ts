import {
  ProductCategory,
  ProductType,
  StoreBlueprint,
  StoreCategory,
  TemplateKey,
} from "@autostore/shared-types";

type ProductSeed = {
  name: string;
  productType: ProductType;
  basePrice: number;
  stock: number;
};
export const fallbackProductProfiles: Record<
  ProductCategory,
  {
    descriptors: string[];
    seeds: ProductSeed[];
  }
> = {
  fashion: {
    descriptors: ["Tailored", "Essential", "Signature", "Everyday", "Premium"],
    seeds: [
      {
        name: "Denim Jacket",
        productType: "jackets",
        basePrice: 89.99,
        stock: 45,
      },
      {
        name: "Classic Tee",
        productType: "t-shirts",
        basePrice: 24.99,
        stock: 90,
      },
      { name: "Slim Jeans", productType: "jeans", basePrice: 59.99, stock: 65 },
      {
        name: "Street Sneakers",
        productType: "sneakers",
        basePrice: 79.99,
        stock: 50,
      },
      {
        name: "Cotton Hoodie",
        productType: "hoodies",
        basePrice: 49.99,
        stock: 70,
      },
    ],
  },
  beauty: {
    descriptors: ["Glow", "Hydra", "Pure", "Radiance", "Daily"],
    seeds: [
      {
        name: "Vitamin C Serum",
        productType: "skincare",
        basePrice: 34.99,
        stock: 80,
      },
      {
        name: "Matte Lip Kit",
        productType: "makeup",
        basePrice: 29.99,
        stock: 75,
      },
      {
        name: "Nourish Body Lotion",
        productType: "bodycare",
        basePrice: 19.99,
        stock: 85,
      },
      {
        name: "Eau De Parfum",
        productType: "fragrance",
        basePrice: 69.99,
        stock: 40,
      },
      {
        name: "Repair Hair Mask",
        productType: "haircare",
        basePrice: 24.99,
        stock: 60,
      },
    ],
  },
  electronics: {
    descriptors: ["Smart", "Pro", "Next Gen", "Ultra", "Core"],
    seeds: [
      {
        name: "5G Smartphone",
        productType: "smartphones",
        basePrice: 699.99,
        stock: 25,
      },
      {
        name: "Lightweight Laptop",
        productType: "laptops",
        basePrice: 1099.99,
        stock: 15,
      },
      {
        name: "Noise-Cancel Headphones",
        productType: "headphones",
        basePrice: 249.99,
        stock: 35,
      },
      {
        name: "Fitness Smartwatch",
        productType: "smartwatches",
        basePrice: 199.99,
        stock: 30,
      },
      {
        name: "Tech Essentials Bundle",
        productType: "bundle",
        basePrice: 149.99,
        stock: 40,
      },
    ],
  },
  grocery: {
    descriptors: ["Fresh", "Farm", "Daily", "Healthy", "Organic"],
    seeds: [
      {
        name: "Seasonal Produce Box",
        productType: "fresh produce",
        basePrice: 39.99,
        stock: 55,
      },
      {
        name: "Crunch Snack Pack",
        productType: "snacks",
        basePrice: 12.99,
        stock: 120,
      },
      {
        name: "Hydration Mix",
        productType: "beverages",
        basePrice: 14.99,
        stock: 110,
      },
      {
        name: "Frozen Family Meal",
        productType: "frozen foods",
        basePrice: 24.99,
        stock: 70,
      },
      {
        name: "Organic Pantry Set",
        productType: "organic",
        basePrice: 29.99,
        stock: 80,
      },
    ],
  },
  furniture: {
    descriptors: ["Modern", "Crafted", "Comfort", "Studio", "Minimal"],
    seeds: [
      {
        name: "Accent Chair",
        productType: "chairs",
        basePrice: 169.99,
        stock: 20,
      },
      {
        name: "Dining Table",
        productType: "tables",
        basePrice: 329.99,
        stock: 12,
      },
      {
        name: "Lounge Sofa",
        productType: "sofas",
        basePrice: 599.99,
        stock: 8,
      },
      {
        name: "Platform Bed",
        productType: "beds",
        basePrice: 449.99,
        stock: 10,
      },
      {
        name: "Statement Decor Set",
        productType: "decor",
        basePrice: 89.99,
        stock: 30,
      },
    ],
  },
  "home-decor": {
    descriptors: ["Modern", "Crafted", "Comfort", "Studio", "Minimal"],
    seeds: [
      {
        name: "Accent Chair",
        productType: "chairs",
        basePrice: 169.99,
        stock: 20,
      },
      {
        name: "Dining Table",
        productType: "tables",
        basePrice: 329.99,
        stock: 12,
      },
      {
        name: "Lounge Sofa",
        productType: "sofas",
        basePrice: 599.99,
        stock: 8,
      },
      {
        name: "Platform Bed",
        productType: "beds",
        basePrice: 449.99,
        stock: 10,
      },
      {
        name: "Statement Decor Set",
        productType: "decor",
        basePrice: 89.99,
        stock: 30,
      },
    ],
  },
  sports: {
    descriptors: ["Active", "Power", "Core", "Performance", "Fit"],
    seeds: [
      {
        name: "Strength Dumbbell Set",
        productType: "dumbbells",
        basePrice: 89.99,
        stock: 35,
      },
      {
        name: "Balance Yoga Mat",
        productType: "yoga mats",
        basePrice: 29.99,
        stock: 80,
      },
      {
        name: "Athlete Sportswear Set",
        productType: "sportswear",
        basePrice: 54.99,
        stock: 55,
      },
      {
        name: "Whey Protein Blend",
        productType: "supplements",
        basePrice: 39.99,
        stock: 65,
      },
      {
        name: "Home Gym Kit",
        productType: "gym equipment",
        basePrice: 199.99,
        stock: 18,
      },
    ],
  },
  toys: {
    descriptors: ["Play", "Fun", "Creative", "Smart", "Family"],
    seeds: [
      {
        name: "Starter Toy Box",
        productType: "physical",
        basePrice: 24.99,
        stock: 95,
      },
      {
        name: "Educational Puzzle Kit",
        productType: "physical",
        basePrice: 29.99,
        stock: 70,
      },
      {
        name: "Remote Racer",
        productType: "physical",
        basePrice: 39.99,
        stock: 50,
      },
      {
        name: "Creative Build Set",
        productType: "physical",
        basePrice: 34.99,
        stock: 60,
      },
      {
        name: "Family Game Bundle",
        productType: "bundle",
        basePrice: 44.99,
        stock: 40,
      },
    ],
  },
  books: {
    descriptors: ["Classic", "Bestseller", "Insight", "Modern", "Essential"],
    seeds: [
      {
        name: "Pocket Paperback",
        productType: "paperbacks",
        basePrice: 14.99,
        stock: 120,
      },
      {
        name: "Digital Reading Pass",
        productType: "ebooks",
        basePrice: 9.99,
        stock: 999,
      },
      {
        name: "Narrated Story",
        productType: "audiobooks",
        basePrice: 12.99,
        stock: 999,
      },
      {
        name: "Skill Builder Course",
        productType: "courses",
        basePrice: 59.99,
        stock: 200,
      },
      {
        name: "Practical Guide Series",
        productType: "guides",
        basePrice: 19.99,
        stock: 150,
      },
    ],
  },
  health: {
    descriptors: ["Wellness", "Vital", "Balance", "Daily", "Pure"],
    seeds: [
      {
        name: "Daily Multivitamins",
        productType: "supplements",
        basePrice: 21.99,
        stock: 130,
      },
      {
        name: "Hydration Electrolytes",
        productType: "beverages",
        basePrice: 16.99,
        stock: 100,
      },
      {
        name: "Recovery Yoga Mat",
        productType: "yoga mats",
        basePrice: 32.99,
        stock: 65,
      },
      {
        name: "Healthy Snack Box",
        productType: "snacks",
        basePrice: 18.99,
        stock: 85,
      },
      {
        name: "At-Home Wellness Kit",
        productType: "bundle",
        basePrice: 74.99,
        stock: 35,
      },
    ],
  },
  automotive: {
    descriptors: ["Road", "Pro", "Garage", "Auto", "Performance"],
    seeds: [
      {
        name: "Detailing Care Set",
        productType: "car care",
        basePrice: 44.99,
        stock: 55,
      },
      {
        name: "Premium Tire Pair",
        productType: "tires",
        basePrice: 139.99,
        stock: 25,
      },
      {
        name: "Workshop Tool Kit",
        productType: "tools",
        basePrice: 99.99,
        stock: 30,
      },
      {
        name: "Interior Upgrade Pack",
        productType: "car accessories",
        basePrice: 59.99,
        stock: 45,
      },
      {
        name: "Engine Maintenance Parts",
        productType: "engine parts",
        basePrice: 119.99,
        stock: 22,
      },
    ],
  },
  jewelry: {
    descriptors: ["Elegant", "Luxe", "Timeless", "Shine", "Signature"],
    seeds: [
      { name: "Gold Ring", productType: "rings", basePrice: 129.99, stock: 28 },
      {
        name: "Pendant Necklace",
        productType: "necklaces",
        basePrice: 99.99,
        stock: 34,
      },
      {
        name: "Charm Bracelet",
        productType: "bracelets",
        basePrice: 84.99,
        stock: 37,
      },
      {
        name: "Classic Watch",
        productType: "watches",
        basePrice: 179.99,
        stock: 18,
      },
      {
        name: "Pearl Earrings",
        productType: "earrings",
        basePrice: 74.99,
        stock: 40,
      },
    ],
  },
  accessories: {
    descriptors: ["Urban", "Everyday", "Classic", "Premium", "Travel"],
    seeds: [
      {
        name: "Everyday Wrist Watch",
        productType: "watches",
        basePrice: 89.99,
        stock: 42,
      },
      {
        name: "Leather Bracelet",
        productType: "bracelets",
        basePrice: 39.99,
        stock: 60,
      },
      {
        name: "Minimal Necklace",
        productType: "necklaces",
        basePrice: 49.99,
        stock: 52,
      },
      {
        name: "Statement Ring",
        productType: "rings",
        basePrice: 44.99,
        stock: 55,
      },
      {
        name: "Classic Earring Duo",
        productType: "earrings",
        basePrice: 34.99,
        stock: 66,
      },
    ],
  },
  art: {
    descriptors: ["Gallery", "Studio", "Creative", "Modern", "Curated"],
    seeds: [
      {
        name: "Canvas Print",
        productType: "physical",
        basePrice: 59.99,
        stock: 24,
      },
      {
        name: "Collector Poster",
        productType: "physical",
        basePrice: 24.99,
        stock: 80,
      },
      {
        name: "Digital Art Pack",
        productType: "digital",
        basePrice: 19.99,
        stock: 999,
      },
      {
        name: "Artist Masterclass",
        productType: "courses",
        basePrice: 89.99,
        stock: 120,
      },
      {
        name: "Creative Starter Bundle",
        productType: "bundle",
        basePrice: 49.99,
        stock: 45,
      },
    ],
  },
  music: {
    descriptors: ["Studio", "Live", "Sound", "Pro", "Rhythm"],
    seeds: [
      {
        name: "Wireless Audio Kit",
        productType: "headphones",
        basePrice: 159.99,
        stock: 33,
      },
      {
        name: "Digital Music Guide",
        productType: "guides",
        basePrice: 14.99,
        stock: 999,
      },
      {
        name: "Creator Sound Course",
        productType: "courses",
        basePrice: 79.99,
        stock: 200,
      },
      {
        name: "Producer Bundle",
        productType: "bundle",
        basePrice: 129.99,
        stock: 28,
      },
      {
        name: "Limited Edition Merch",
        productType: "limited-edition",
        basePrice: 54.99,
        stock: 30,
      },
    ],
  },
};

export const fallbackStoreProfiles: Record<
  StoreCategory,
  {
    templateKey: TemplateKey;
    colors: [string, string, string];
    fontFamily: string;
    sections: StoreBlueprint["layout"]["sections"];
    cardStyle: StoreBlueprint["layout"]["productCardStyle"];
    filters: string[];
  }
> = {
  fashion: {
    templateKey: "luxury-fashion",
    colors: ["#111111", "#f5f5f5", "#d4af37"],
    fontFamily: "Inter",
    sections: ["hero", "featuredProducts", "categories", "newsletter"],
    cardStyle: "premium",
    filters: ["jackets", "shirts", "trousers", "shoes"],
  },
  beauty: {
    templateKey: "beauty-modern",
    colors: ["#fff7fb", "#2a2a2a", "#d96aa7"],
    fontFamily: "Poppins",
    sections: ["hero", "featuredProducts", "testimonials", "newsletter"],
    cardStyle: "classic",
    filters: ["skincare", "bodycare", "makeup", "fragrance"],
  },
  electronics: {
    templateKey: "minimal-tech",
    colors: ["#0f172a", "#e2e8f0", "#38bdf8"],
    fontFamily: "Inter",
    sections: ["hero", "featuredProducts", "faq", "newsletter"],
    cardStyle: "minimal",
    filters: ["phones", "audio", "accessories", "computing"],
  },
  grocery: {
    templateKey: "organic-grocery",
    colors: ["#1f3b2d", "#f7fff6", "#8bc34a"],
    fontFamily: "Nunito",
    sections: ["hero", "categories", "featuredProducts", "newsletter"],
    cardStyle: "classic",
    filters: ["fresh", "snacks", "drinks", "wellness"],
  },
  furniture: {
    templateKey: "home-furniture",
    colors: ["#4b3621", "#f7efe7", "#b88c5a"],
    fontFamily: "Lora",
    sections: ["hero", "featuredProducts", "testimonials", "faq"],
    cardStyle: "premium",
    filters: ["chairs", "tables", "storage", "decor"],
  },
};
