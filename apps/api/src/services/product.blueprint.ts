import {
  ProductCategory,
  ProductDto,
  ProductType,
} from "@autostore/shared-types";
import { GoogleGenerativeAI, Schema, SchemaType } from "@google/generative-ai";
import { fallbackProductProfiles } from "@utils/fallback-profiles";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

const allowedProductCategories: ProductCategory[] = [
  "fashion",
  "beauty",
  "electronics",
  "grocery",
  "furniture",
  "home-decor",
  "sports",
  "toys",
  "books",
  "health",
  "automotive",
  "jewelry",
  "accessories",
  "art",
  "music",
];

const allowedProductTypes: string[] = [
  "physical",
  "digital",
  "service",
  "subscription",
  "bundle",
  "custom",
  "gift-card",
  "rental",
  "preorder",
  "limited-edition",
  "jackets",
  "t-shirts",
  "jeans",
  "sneakers",
  "hoodies",
  "smartphones",
  "laptops",
  "headphones",
  "smartwatches",
  "skincare",
  "makeup",
  "bodycare",
  "fragrance",
  "haircare",
  "fresh produce",
  "snacks",
  "beverages",
  "frozen foods",
  "organic",
  "rings",
  "necklaces",
  "bracelets",
  "watches",
  "earrings",
  "ebooks",
  "audiobooks",
  "paperbacks",
  "courses",
  "guides",
  "car accessories",
  "engine parts",
  "tires",
  "car care",
  "tools",
  "chairs",
  "tables",
  "sofas",
  "beds",
  "decor",
  "gym equipment",
  "yoga mats",
  "dumbbells",
  "sportswear",
  "supplements",
];

function sanitizeString(value: string | undefined, fallback: string): string {
  const normalized = value?.trim();
  return normalized ? normalized : fallback;
}

function sanitizeCategory(
  value: string | undefined,
  fallback: ProductCategory,
): ProductCategory {
  return allowedProductCategories.includes(value as ProductCategory)
    ? (value as ProductCategory)
    : fallback;
}

function sanitizeProductType(
  value: string | undefined,
  fallback: ProductType,
): ProductType {
  return allowedProductTypes.includes(value ?? "")
    ? (value as ProductType)
    : fallback;
}

function sanitizePrice(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return asMoney(Math.max(0, value));
}

function sanitizeStock(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || Number.isNaN(value)) return fallback;
  return Math.max(0, Math.floor(value));
}

function sanitizeImages(
  value: string[] | undefined,
  fallback: string[],
): string[] {
  const sanitized = Array.isArray(value)
    ? value
        .map((img) => img?.trim())
        .filter((img): img is string => Boolean(img))
    : [];

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeBadge(
  value: string[] | undefined,
  fallback: string[],
): string[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .map((badge) => badge?.trim())
    .filter((badge): badge is string => Boolean(badge));
}

function sanitizeCurrency(value: string | undefined, fallback: string): string {
  const normalized = value?.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(normalized ?? "") ? normalized! : fallback;
}

function inferCategory(prompt: string): ProductCategory {
  const lower = prompt.toLowerCase();

  if (/(skincare|beauty|cosmetic|makeup|fragrance|haircare)/.test(lower))
    return "beauty";
  if (/(electronics|gadget|phone|laptop|tech|audio|smartwatch)/.test(lower))
    return "electronics";
  if (/(grocery|food|organic|snack|fresh|supermarket|beverage)/.test(lower))
    return "grocery";
  if (/(furniture|chair|table|sofa|bed|decor)/.test(lower)) return "furniture";
  if (/(sport|fitness|gym|yoga|supplement)/.test(lower)) return "sports";
  if (/(toy|kids|game|play)/.test(lower)) return "toys";
  if (/(book|ebook|audiobook|novel|guide|course)/.test(lower)) return "books";
  if (/(health|wellness|vitamin|nutrition)/.test(lower)) return "health";
  if (/(car|automotive|engine|tire|garage)/.test(lower)) return "automotive";
  if (/(jewel|ring|necklace|bracelet|earring|watch)/.test(lower))
    return "jewelry";
  if (/(accessor|bag|wallet|belt)/.test(lower)) return "accessories";
  if (/(art|canvas|print|poster|creative)/.test(lower)) return "art";
  if (/(music|sound|studio|producer|dj)/.test(lower)) return "music";

  return "fashion";
}

function inferTone(
  prompt: string,
): "luxury" | "playful" | "minimal" | "bold" | "modern" {
  const lower = prompt.toLowerCase();

  if (/(luxury|premium|exclusive|elegant)/.test(lower)) return "luxury";
  if (/(playful|fun|colorful|kid-friendly)/.test(lower)) return "playful";
  if (/(minimal|clean|simple)/.test(lower)) return "minimal";
  if (/(bold|strong|edgy)/.test(lower)) return "bold";

  return "modern";
}

function buildAudienceHint(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("women")) return "women";
  if (lower.includes("men")) return "men";
  if (lower.includes("kids")) return "kids";
  return "everyday shoppers";
}

function tonePriceMultiplier(tone: ReturnType<typeof inferTone>): number {
  if (tone === "luxury") return 1.2;
  if (tone === "minimal") return 0.95;
  if (tone === "playful") return 0.9;
  return 1;
}

function asMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function buildFallbackProducts(prompt: string): ProductDto[] {
  const category = inferCategory(prompt);
  const tone = inferTone(prompt);
  const audienceHint = buildAudienceHint(prompt);
  const profile =
    fallbackProductProfiles[category] ?? fallbackProductProfiles.fashion;
  const priceMultiplier = tonePriceMultiplier(tone);

  return profile.seeds.slice(0, 5).map((seed, index) => {
    const descriptor = profile.descriptors[index % profile.descriptors.length];
    const name = `${descriptor} ${seed.name}`;
    const price = asMoney(seed.basePrice * priceMultiplier + index * 3);
    const badge: string[] = [];

    if (index === 0) badge.push("Best Seller");
    if (tone === "luxury" && index < 2) badge.push("Premium Pick");
    if (tone === "playful" && index === 2) badge.push("Staff Favorite");

    return {
      name,
      description: `A ${tone} ${category} product designed for ${audienceHint}.`,
      price,
      category,
      productType: seed.productType,
      images: [
        `https://via.placeholder.com/300?text=${encodeURIComponent(name)}`,
      ],
      stock: seed.stock,
      badge,
      currency: "USD",
      isCustomProduct: false,
    };
  });
}

const productBluePrintSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    products: {
      type: SchemaType.ARRAY,
      minItems: 5,
      maxItems: 5,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          name: { type: SchemaType.STRING },
          description: { type: SchemaType.STRING },
          price: { type: SchemaType.NUMBER },
          category: {
            type: SchemaType.STRING,
            format: "enum",
            enum: allowedProductCategories as string[],
          },
          productType: {
            type: SchemaType.STRING,
            format: "enum",
            enum: allowedProductTypes,
          },
          images: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
          },
          stock: { type: SchemaType.NUMBER },
          badge: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
          },
          currency: {
            type: SchemaType.STRING,
            description: "3-letter ISO currency code, e.g., USD",
          },
        },
        required: [
          "name",
          "description",
          "price",
          "category",
          "productType",
          "images",
          "stock",
          "badge",
          "currency",
        ],
      },
    },
  },
  required: ["products"],
};

type UnsplashSearchResult = {
  id: string;
  urls?: { regular?: string; small?: string };
};

async function getProductImagesFromUnsplash(
  query: string,
  perPage = 5,
): Promise<UnsplashSearchResult[]> {
  if (!process.env.UNSPLASH_ACCESS_KEY) return [];

  const unsplashApiUrl =
    process.env.UNSPLASH_API_URL ?? "https://api.unsplash.com/search/photos";

  try {
    const unsplashRes = await fetch(
      `${unsplashApiUrl}?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=squarish&content_filter=high`,
      {
        headers: {
          Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
        },
      },
    );

    if (!unsplashRes.ok) return [];

    const data = (await unsplashRes.json()) as {
      results?: UnsplashSearchResult[];
    };

    return data.results ?? [];
  } catch (error) {
    void error;
    return [];
  }
}
// This function tries to find relevant images for each product using Unsplash, ensuring that the same image is not used for multiple products. It uses a set to track used image IDs and tries multiple search queries based on the product name and category to find suitable images.
async function attachUnsplashImages(
  prompt: string,
  products: ProductDto[],
): Promise<ProductDto[]> {
  const usedImageIds = new Set<string>();

  const productsWithUnsplashImages: ProductDto[] = [];

  for (const product of products) {
    const searchQueries = [
      `${prompt} ${product.name} product`,
      `${product.name} ${product.category} product`,
      `${product.category} product`,
    ];

    let selectedImage: string | undefined;
    let selectedId: string | undefined;

    for (const searchQuery of searchQueries) {
      const candidates = await getProductImagesFromUnsplash(searchQuery, 5);

      if (candidates.length === 0) continue;

      const uniqueCandidate = candidates.find(
        (candidate) =>
          candidate.id &&
          !usedImageIds.has(candidate.id) &&
          (candidate.urls?.regular ?? candidate.urls?.small),
      );

      const fallbackCandidate = candidates.find(
        (candidate) => candidate.urls?.regular ?? candidate.urls?.small,
      );

      const picked = uniqueCandidate ?? fallbackCandidate;

      if (!picked) continue;

      selectedImage = picked.urls?.regular ?? picked.urls?.small;
      selectedId = picked.id;
      break;
    }

    if (!selectedImage) {
      productsWithUnsplashImages.push(product);
      continue;
    }

    if (selectedId) usedImageIds.add(selectedId);

    productsWithUnsplashImages.push({
      ...product,
      images: [selectedImage],
    });
  }

  return productsWithUnsplashImages;
}

// This function generates product ideas based on a store description prompt. It uses a generative AI model to create product concepts that fit the store's theme and target audience. The function includes robust sanitization and fallback mechanisms to ensure that it returns valid product data even if the AI response is incomplete or malformed. It also attempts to enhance the generated products with relevant images from Unsplash, while ensuring that the same image is not reused across multiple products.
export async function generateProductsFromPrompt(
  prompt: string,
): Promise<ProductDto[]> {
  const fallbackProducts = buildFallbackProducts(prompt);
  let products = fallbackProducts;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: [
        "You are a helpful assistant that generates product ideas based on a store description.",
        "Generate exactly 5 products that fit the store's theme and target audience.",
        "Each product should have a name, description, price, category, product type, images, stock quantity, badges, currency, and a flag indicating if it's a custom product.",
        "Use the following JSON schema to format your response:",
        JSON.stringify(productBluePrintSchema, null, 2),
      ].join(" "),
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: productBluePrintSchema,
      },
    });

    const result = await model.generateContent(`Store description: ${prompt}`);
    const content = result.response.text().trim();
    if (!content) return attachUnsplashImages(prompt, fallbackProducts);
    const parsed = JSON.parse(content) as { products?: Partial<ProductDto>[] };

    if (!parsed.products || !Array.isArray(parsed.products)) {
      return attachUnsplashImages(prompt, fallbackProducts);
    }

    const sanitizedProducts = parsed.products
      .slice(0, 5)
      .map((product, index) => {
        const fallback = fallbackProducts[index] ?? fallbackProducts[0];

        return {
          name: sanitizeString(product.name, fallback.name),
          description: sanitizeString(
            product.description,
            fallback.description,
          ),
          price: sanitizePrice(product.price, fallback.price),
          category: sanitizeCategory(product.category, fallback.category),
          productType: sanitizeProductType(
            product.productType,
            fallback.productType,
          ),
          images: sanitizeImages(product.images, fallback.images),
          stock: sanitizeStock(product.stock, fallback.stock),
          badge: sanitizeBadge(product.badge, fallback.badge),
          currency: sanitizeCurrency(product.currency, fallback.currency),
          isCustomProduct: false,
        };
      });

    if (sanitizedProducts.length < 5) {
      products = [
        ...sanitizedProducts,
        ...fallbackProducts.slice(sanitizedProducts.length, 5),
      ];
    } else {
      products = sanitizedProducts;
    }
  } catch (error) {
    void error;
    products = fallbackProducts;
  }

  return attachUnsplashImages(prompt, products);
}
