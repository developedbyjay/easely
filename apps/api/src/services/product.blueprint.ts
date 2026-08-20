import {
  ProductCategory,
  ProductDto,
  ProductType,
  StoreTone,
} from "@easely/shared-types";
import {
  isPlausiblePrice,
  NicheSeed,
  PromptBrief,
  scalePrice,
  selectSeeds,
} from "@services/prompt-brief";
import type { GeneratedStore } from "@services/store.blueprint";
import {
  groq,
  GROQ_MODEL,
  logGenerationFailure,
} from "@services/groq-client";

const PRODUCT_COUNT = 5;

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

/**
 * Product types that make sense per category. Validating against the full union
 * let the model file a beauty product as "sofas"; validating per category keeps
 * the type consistent with what the store actually sells.
 */
const categoryProductTypes: Record<ProductCategory, ProductType[]> = {
  fashion: [
    "physical",
    "custom",
    "jackets",
    "t-shirts",
    "jeans",
    "sneakers",
    "hoodies",
    "limited-edition",
    "preorder",
    "bundle",
    "gift-card",
  ],
  beauty: [
    "skincare",
    "makeup",
    "bodycare",
    "fragrance",
    "haircare",
    "bundle",
    "subscription",
    "gift-card",
    "physical",
  ],
  electronics: [
    "smartphones",
    "laptops",
    "headphones",
    "smartwatches",
    "physical",
    "bundle",
    "preorder",
    "service",
    "limited-edition",
  ],
  grocery: [
    "fresh produce",
    "snacks",
    "beverages",
    "frozen foods",
    "organic",
    "bundle",
    "subscription",
    "service",
    "custom",
    "physical",
  ],
  furniture: [
    "chairs",
    "tables",
    "sofas",
    "beds",
    "decor",
    "physical",
    "custom",
    "preorder",
    "bundle",
  ],
  "home-decor": ["decor", "chairs", "tables", "physical", "custom", "bundle"],
  sports: [
    "gym equipment",
    "yoga mats",
    "dumbbells",
    "sportswear",
    "supplements",
    "physical",
    "bundle",
  ],
  toys: ["physical", "bundle", "gift-card", "custom", "limited-edition"],
  books: [
    "ebooks",
    "audiobooks",
    "paperbacks",
    "courses",
    "guides",
    "physical",
    "bundle",
  ],
  health: [
    "supplements",
    "beverages",
    "organic",
    "snacks",
    "yoga mats",
    "physical",
    "bundle",
    "service",
  ],
  automotive: [
    "car accessories",
    "engine parts",
    "tires",
    "car care",
    "tools",
    "physical",
    "service",
  ],
  jewelry: [
    "rings",
    "necklaces",
    "bracelets",
    "watches",
    "earrings",
    "custom",
    "limited-edition",
    "physical",
    "bundle",
  ],
  accessories: [
    "watches",
    "bracelets",
    "necklaces",
    "rings",
    "earrings",
    "physical",
    "custom",
    "bundle",
  ],
  art: [
    "physical",
    "digital",
    "courses",
    "bundle",
    "custom",
    "limited-edition",
  ],
  music: [
    "headphones",
    "guides",
    "courses",
    "bundle",
    "limited-edition",
    "digital",
    "physical",
  ],
};

/** Rotated per product so five cards do not repeat the same sentence. */
const toneBlurbs: Record<StoreTone, string[]> = {
  luxury: [
    "Finished to a premium standard and checked before dispatch.",
    "A considered piece, sourced in small quantities.",
    "Quality you can feel the moment you unwrap it.",
  ],
  minimal: [
    "Simple, well made and easy to live with.",
    "No fuss — it does exactly what you need.",
    "Clean design that holds up with daily use.",
  ],
  bold: [
    "Built to stand out and handle daily use.",
    "Made for people who do not blend in.",
    "Hard wearing, and it looks the part.",
  ],
  playful: [
    "Bright, easy going and made to enjoy.",
    "A small treat that brightens the day.",
    "Fun to use and simple to look after.",
  ],
  modern: [
    "Practical, fairly priced and ready to ship.",
    "Everyday value without cutting corners.",
    "Straightforward quality at a fair price.",
  ],
};

/** Words that describe marketing, not a photographable subject. */
const imageStopWords = new Set([
  "premium",
  "signature",
  "classic",
  "luxury",
  "deluxe",
  "essential",
  "everyday",
  "quality",
  "best",
  "new",
  "original",
  "authentic",
  "exclusive",
  "special",
  "limited",
  "edition",
  "pack",
  "set",
  "kit",
  "bundle",
  "deal",
  "collection",
  "pro",
  "plus",
  "the",
  "and",
  "with",
  "for",
  "our",
]);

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
  category: ProductCategory,
  fallback: ProductType,
): ProductType {
  const allowed = categoryProductTypes[category] ?? [];
  return allowed.includes(value as ProductType)
    ? (value as ProductType)
    : fallback;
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
        // Models hallucinate image URLs; only real, fetchable ones are useful.
        .filter((img) => /^https?:\/\//.test(img))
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
    .filter((badge): badge is string => Boolean(badge))
    // Models return "bestseller" or "BEST SELLER"; cards show them side by side.
    .map((badge) =>
      badge.replace(
        /\w\S*/g,
        (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
      ),
    )
    .slice(0, 2);
}

/** A neutral tile so a card never renders a broken image. */
function placeholderImage(name: string): string {
  return `https://placehold.co/800x800/eeeeee/8a8a8a?text=${encodeURIComponent(
    name,
  )}`;
}

function buildBadges(index: number, tone: StoreTone): string[] {
  const badges: string[] = [];

  if (index === 0) badges.push("Best Seller");
  if (tone === "luxury" && index === 1) badges.push("Premium Pick");
  if (tone === "playful" && index === 2) badges.push("Staff Favourite");
  if (tone === "bold" && index === 2) badges.push("Trending");

  return badges;
}

function buildDescription(
  seed: NicheSeed,
  brief: PromptBrief,
  businessName: string,
  index: number,
): string {
  const audience = brief.audience.toLowerCase();
  const place = brief.region ? ` shopping in ${brief.region}` : "";
  const blurbs = toneBlurbs[brief.tone];

  return `${seed.name} from ${businessName}. ${blurbs[index % blurbs.length]} Picked for ${audience}${place}.`;
}

/**
 * The catalogue built straight from the prompt. This is what ships when Groq is
 * unavailable, and it is also the per-field fallback for the model's output.
 */
export function buildSeedProducts({ blueprint, brief }: GeneratedStore): ProductDto[] {
  const seeds = selectSeeds(brief.prompt, brief.niche, PRODUCT_COUNT);
  const currency = blueprint.currency ?? brief.currency;

  return seeds.map((seed, index) => ({
    name: seed.name,
    description: buildDescription(seed, brief, blueprint.businessName, index),
    price: scalePrice(seed.basePrice, currency),
    category: brief.productCategory,
    productType: sanitizeProductType(
      seed.productType,
      brief.productCategory,
      seed.productType,
    ),
    images: [placeholderImage(seed.name)],
    stock: seed.stock,
    badge: buildBadges(index, brief.tone),
    currency,
    isCustomProduct: false,
  }));
}

const productBluePrintSchema = {
  type: "object",
  properties: {
    products: {
      type: "array",
      minItems: PRODUCT_COUNT,
      maxItems: PRODUCT_COUNT,
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          price: {
            type: "number",
            description: "Price in the store's own currency",
          },
          category: {
            type: "string",
            enum: allowedProductCategories as string[],
          },
          productType: { type: "string" },
          stock: { type: "number" },
          badge: {
            type: "array",
            items: { type: "string" },
          },
          /** The subject of a stock photo, used to source the product image. */
          imageQuery: {
            type: "string",
            description:
              "2-4 plain words naming the physical object, e.g. 'lace frontal wig'",
          },
        },
        required: [
          "name",
          "description",
          "price",
          "category",
          "productType",
          "stock",
          "badge",
          "imageQuery",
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

/**
 * Reports the first image failure of a single generation. Scoped per call
 * rather than per module because the worker runs jobs concurrently.
 */
function createImageFailureReporter(): (detail: string) => void {
  let reported = false;

  return (detail: string) => {
    if (reported) return;
    reported = true;
    // eslint-disable-next-line no-console
    console.error(
      `[generation] product images fell back to placeholders — Unsplash ${detail}`,
    );
  };
}

async function searchUnsplash(
  query: string,
  perPage: number,
  reportFailure: (detail: string) => void,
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

    if (!unsplashRes.ok) {
      // Usually a 403 from the demo tier's 50 requests/hour cap. Products still
      // get placeholders, but silence here made the cause impossible to spot.
      reportFailure(
        `${unsplashRes.status} for "${query}" (rate limit remaining: ${
          unsplashRes.headers.get("x-ratelimit-remaining") ?? "unknown"
        })`,
      );
      return [];
    }

    const data = (await unsplashRes.json()) as {
      results?: UnsplashSearchResult[];
    };

    return data.results ?? [];
  } catch (error) {
    reportFailure(
      `request failed for "${query}": ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    return [];
  }
}

/**
 * Reduces a product name to a photographable subject. Stock photo search does
 * badly with brand adjectives, sizes and pack counts, so they are stripped.
 */
export function buildImageQuery(name: string, imageHint: string): string {
  const words = name
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-zA-Z\s]/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 2 && !imageStopWords.has(word));

  const subject = words.slice(0, 3).join(" ");

  return subject.length > 0 ? subject : imageHint;
}

/**
 * Attaches one distinct photo per product.
 *
 * The previous version searched with the entire merchant prompt prepended to
 * the product name, which is far too noisy for image search and returned
 * unrelated photos. Each product is now searched by its own subject, with a
 * shared niche-level pool covering anything that misses.
 */
async function attachProductImages(
  products: ProductDto[],
  queries: string[],
  imageHint: string,
): Promise<ProductDto[]> {
  if (!process.env.UNSPLASH_ACCESS_KEY) return products;

  const reportFailure = createImageFailureReporter();
  const usedIds = new Set<string>();

  const results = await Promise.all(
    products.map((product, index) =>
      searchUnsplash(queries[index] ?? imageHint, 6, reportFailure).then(
        (candidates) => ({ index, candidates }),
      ),
    ),
  );

  const candidatesByIndex = new Map(
    results.map((result) => [result.index, result.candidates]),
  );

  // The broad niche search is only worth a request when something missed. The
  // free Unsplash tier allows 50 requests an hour, so each one has to earn it.
  const needsPool = results.some((result) => result.candidates.length === 0);
  const pool = needsPool
    ? await searchUnsplash(imageHint, 20, reportFailure)
    : [];

  return products.map((product, index) => {
    const candidates = [...(candidatesByIndex.get(index) ?? []), ...pool];

    const picked =
      candidates.find(
        (candidate) =>
          candidate.id &&
          !usedIds.has(candidate.id) &&
          (candidate.urls?.regular ?? candidate.urls?.small),
      ) ??
      candidates.find(
        (candidate) => candidate.urls?.regular ?? candidate.urls?.small,
      );

    const image = picked?.urls?.regular ?? picked?.urls?.small;

    if (!image) return product;
    if (picked?.id) usedIds.add(picked.id);

    return { ...product, images: [image] };
  });
}

/** Facts the model must agree with, rather than re-inferring from the prompt. */
function buildProductBrief(
  { blueprint, brief }: GeneratedStore,
  seeds: NicheSeed[],
): string {
  const currency = blueprint.currency ?? brief.currency;

  return [
    `Merchant prompt: ${brief.prompt}`,
    "",
    "The storefront has already been decided. Your products must fit it:",
    `- Shop name: ${blueprint.businessName}`,
    `- Sells: ${brief.niche.label}`,
    `- Items the merchant named: ${
      brief.mentionedGoods.length > 0
        ? brief.mentionedGoods.join(", ")
        : "not stated explicitly"
    }`,
    `- Product category (use this exact value): ${brief.productCategory}`,
    `- Allowed productType values: ${categoryProductTypes[brief.productCategory].join(", ")}`,
    `- Target audience: ${blueprint.targetAudience}`,
    `- Location: ${brief.region ?? "not stated"}`,
    `- Prices must be in ${currency}`,
    `- Tone of voice: ${blueprint.tone}`,
    "",
    "Realistic prices for this shop, in the store currency — stay in this range:",
    ...seeds.map(
      (seed) =>
        `- ${seed.name}: about ${scalePrice(seed.basePrice, currency)} ${currency}`,
    ),
  ].join("\n");
}

export async function generateProductsForStore(
  store: GeneratedStore,
): Promise<ProductDto[]> {
  const { blueprint, brief } = store;
  const seedProducts = buildSeedProducts(store);
  const seeds = selectSeeds(brief.prompt, brief.niche, PRODUCT_COUNT);
  const currency = blueprint.currency ?? brief.currency;

  let products = seedProducts;
  let queries = seeds.map((seed) => seed.imageQuery);

  try {
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        {
          role: "system",
          content: [
            "You generate the opening product catalogue for a real merchant's online store.",
            `Generate exactly ${PRODUCT_COUNT} products.`,
            "",
            "Grounding rules — these matter more than variety:",
            "Only list things this merchant actually sells. A wig shop sells wigs, not t-shirts.",
            "If the merchant named specific items, those items must appear first, using their words.",
            "Prices must be plausible for the stated currency and market. Do not price in dollars when the store sells in naira.",
            "Write each description as the shop owner would: what the item is, who it suits, why it is worth buying. Two sentences maximum.",
            "Never mention store builders, templates, AI, or this tool.",
            "Set category to the exact value given, and productType to one of the allowed values.",
            "imageQuery must be 2-4 plain words naming the physical object so a stock photo can be found. No brand names, no adjectives, no sizes.",
            "Give a badge only where it is deserved; an empty array is fine.",
            "You MUST return your response as a valid JSON object matching the following schema:",
            JSON.stringify(productBluePrintSchema, null, 2),
          ].join("\n"),
        },
        {
          role: "user",
          content: buildProductBrief(store, seeds),
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content?.trim();

    if (content) {
      const parsed = JSON.parse(content) as {
        products?: (Partial<ProductDto> & { imageQuery?: string })[];
      };

      if (Array.isArray(parsed.products) && parsed.products.length > 0) {
        const sanitized = parsed.products
          .slice(0, PRODUCT_COUNT)
          .map((product, index) => {
            const fallback = seedProducts[index] ?? seedProducts[0];
            const seed = seeds[index] ?? seeds[0];
            const category = sanitizeCategory(
              product.category,
              brief.productCategory,
            );

            const price =
              typeof product.price === "number" &&
              isPlausiblePrice(product.price, fallback.price, currency)
                ? Math.round(product.price * 100) / 100
                : fallback.price;

            return {
              product: {
                name: sanitizeString(product.name, fallback.name),
                description: sanitizeString(
                  product.description,
                  fallback.description,
                ),
                price,
                category,
                productType: sanitizeProductType(
                  product.productType,
                  category,
                  fallback.productType,
                ),
                images: sanitizeImages(product.images, fallback.images),
                stock: sanitizeStock(product.stock, fallback.stock),
                badge: sanitizeBadge(product.badge, fallback.badge),
                // One store, one currency — never per product.
                currency,
                isCustomProduct: false,
              } satisfies ProductDto,
              query: sanitizeString(
                product.imageQuery,
                buildImageQuery(
                  sanitizeString(product.name, fallback.name),
                  seed.imageQuery,
                ),
              ),
            };
          });

        const merged = [
          ...sanitized,
          ...seedProducts.slice(sanitized.length).map((product, offset) => ({
            product,
            query: seeds[sanitized.length + offset]?.imageQuery ?? brief.niche.imageHint,
          })),
        ].slice(0, PRODUCT_COUNT);

        products = merged.map((entry) => entry.product);
        queries = merged.map((entry) => entry.query);
      }
    }
  } catch (error) {
    logGenerationFailure("product catalogue", error);
    products = seedProducts;
    queries = seeds.map((seed) => seed.imageQuery);
  }

  return attachProductImages(products, queries, brief.niche.imageHint);
}
