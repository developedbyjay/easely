import slugify from "slugify";
import {
  StoreBlueprint,
  StoreCategory,
  StoreTone,
  TemplateKey,
} from "@autostore/shared-types";

const fallbackProfiles: Record<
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

const allowedCategories: StoreCategory[] = [
  "fashion",
  "beauty",
  "electronics",
  "grocery",
  "furniture",
];

const allowedTones: StoreTone[] = [
  "luxury",
  "playful",
  "minimal",
  "bold",
  "modern",
];

const allowedTemplateKeys: TemplateKey[] = [
  "luxury-fashion",
  "beauty-modern",
  "minimal-tech",
  "organic-grocery",
  "home-furniture",
];

function sanitizeTemplateKey(
  value: string | undefined,
  category: StoreCategory,
): TemplateKey {
  if (allowedTemplateKeys.includes(value as TemplateKey))
    return value as TemplateKey;
  return fallbackProfiles[category].templateKey;
}

function sanitizeSections(
  value: StoreBlueprint["layout"]["sections"] | undefined,
  fallback: StoreBlueprint["layout"]["sections"],
): StoreBlueprint["layout"]["sections"] {
  const allowed = new Set([
    "hero",
    "categories",
    "featuredProducts",
    "testimonials",
    "newsletter",
    "faq",
  ]);

  const result = Array.isArray(value)
    ? value.filter((s) => allowed.has(s))
    : fallback;

  const unique = Array.from(new Set(result));
  if (!unique.includes("hero")) unique.unshift("hero");
  if (!unique.includes("featuredProducts")) unique.push("featuredProducts");

  return unique as StoreBlueprint["layout"]["sections"];
}

function sanitizeCardStyle(
  value: StoreBlueprint["layout"]["productCardStyle"] | undefined,
  fallback: StoreBlueprint["layout"]["productCardStyle"],
): StoreBlueprint["layout"]["productCardStyle"] {
  return value === "minimal" || value === "classic" || value === "premium"
    ? value
    : fallback;
}

function sanitizeCategory(value: string | undefined): StoreCategory {
  return allowedCategories.includes(value as StoreCategory)
    ? (value as StoreCategory)
    : "fashion";
}

function sanitizeTone(value: string | undefined): StoreTone {
  return allowedTones.includes(value as StoreTone)
    ? (value as StoreTone)
    : "modern";
}

function sanitizeHexColor(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  return /^#([A-Fa-f0-9]{6})$/.test(value.trim()) ? value.trim() : fallback;
}

function sanitizeString(value: string | undefined, fallback: string): string {
  const v = value?.trim();
  return v ? v : fallback;
}

function sanitizeBusinessName(prompt: string, value?: string): string {
  const candidate = sanitizeString(
    value,
    prompt.slice(0, 40).trim() || "Auto Store",
  );
  return candidate.length > 80 ? candidate.slice(0, 80).trim() : candidate;
}

function buildFallbackBlueprint(
  prompt: string,
): Omit<StoreBlueprint, "id" | "status" | "analytics"> {
  const lower = prompt.toLowerCase();

  let category: StoreCategory = "fashion";
  if (/(skincare|beauty|cosmetic|makeup|fragrance)/.test(lower))
    category = "beauty";
  else if (/(electronics|gadgets|phone|laptop|tech|audio)/.test(lower))
    category = "electronics";
  else if (/(grocery|food|organic|snack|fresh|supermarket)/.test(lower))
    category = "grocery";
  else if (/(furniture|chair|table|sofa|home decor)/.test(lower))
    category = "furniture";

  let tone: StoreTone = "modern";
  if (/(luxury|premium|exclusive|elegant)/.test(lower)) tone = "luxury";
  else if (/(playful|fun|colorful)/.test(lower)) tone = "playful";
  else if (/(minimal|clean|simple)/.test(lower)) tone = "minimal";
  else if (/(bold|strong|edgy)/.test(lower)) tone = "bold";

  const targetAudience = lower.includes("women")
    ? "Women"
    : lower.includes("men")
      ? "Men"
      : lower.includes("kids")
        ? "Kids"
        : "General shoppers";

  const profile = fallbackProfiles[category];

  const businessName =
    prompt
      .replace(/^create\s+/i, "")
      .replace(/store|shop|for/gi, "")
      .trim()
      .split(" ")
      .slice(0, 3)
      .join(" ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "Auto Store";

  const slug =
    slugify(businessName, { lower: true, strict: true }) ||
    `store-${Date.now()}`;

  return {
    businessName,
    slug,
    category,
    tone,
    targetAudience,
    templateKey: profile.templateKey,
    theme: {
      primaryColor: profile.colors[0],
      secondaryColor: profile.colors[1],
      accentColor: profile.colors[2],
      fontFamily: profile.fontFamily,
      borderRadius: tone === "luxury" ? "lg" : tone === "minimal" ? "sm" : "md",
    },
    hero: {
      title: `Discover ${businessName}`,
      subtitle: `A ${tone} ${category} store curated for ${targetAudience.toLowerCase()}.`,
      ctaText: "Shop Now",
    },
    layout: {
      sections: profile.sections,
      productCardStyle: profile.cardStyle,
    },
  };
}
export async function generateStoreBlueprint(
  prompt: string,
): Promise<Omit<StoreBlueprint, "id" | "status" | "analytics">> {
  const fallback = buildFallbackBlueprint(prompt);
  try {
    const response = await openai.responses.create({
      model: "gpt-5.4",
      instructions: [
        "You are an expert ecommerce storefront architect.",
        "Convert the merchant's prompt into a strict JSON object for a storefront blueprint.",
        "Do not include markdown, explanations, or code fences.",
        "Use only the allowed enums and values implied by the schema.",
        "Pick the best store category from: fashion, beauty, electronics, grocery, furniture.",
        "Pick the best tone from: luxury, playful, minimal, bold, modern.",
        "Pick the best templateKey from: luxury-fashion, beauty-modern, minimal-tech, organic-grocery, home-furniture.",
        "Keep hero copy short, natural, and commercially strong.",
      ].join(" "),
      input: `Merchant prompt: ${prompt}`,
      text: {
        format: {
          type: "json_schema",
          name: "store_blueprint",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: [
              "businessName",
              "category",
              "tone",
              "targetAudience",
              "templateKey",
              "theme",
              "hero",
              "layout",
            ],
            properties: {
              businessName: {
                type: "string",
                minLength: 2,
                maxLength: 80,
              },
              category: {
                type: "string",
                enum: allowedCategories,
              },
              tone: {
                type: "string",
                enum: allowedTones,
              },
              targetAudience: {
                type: "string",
                minLength: 2,
                maxLength: 60,
              },
              templateKey: {
                type: "string",
                enum: allowedTemplateKeys,
              },
              theme: {
                type: "object",
                additionalProperties: false,
                required: [
                  "primaryColor",
                  "secondaryColor",
                  "accentColor",
                  "fontFamily",
                  "borderRadius",
                ],
                properties: {
                  primaryColor: {
                    type: "string",
                    pattern: "^#([A-Fa-f0-9]{6})$",
                  },
                  secondaryColor: {
                    type: "string",
                    pattern: "^#([A-Fa-f0-9]{6})$",
                  },
                  accentColor: {
                    type: "string",
                    pattern: "^#([A-Fa-f0-9]{6})$",
                  },
                  fontFamily: {
                    type: "string",
                    minLength: 2,
                    maxLength: 40,
                  },
                  borderRadius: {
                    type: "string",
                    enum: ["sm", "md", "lg"],
                  },
                },
              },
              hero: {
                type: "object",
                additionalProperties: false,
                required: ["title", "subtitle", "ctaText"],
                properties: {
                  title: {
                    type: "string",
                    minLength: 3,
                    maxLength: 80,
                  },
                  subtitle: {
                    type: "string",
                    minLength: 8,
                    maxLength: 180,
                  },
                  ctaText: {
                    type: "string",
                    minLength: 2,
                    maxLength: 24,
                  },
                },
              },
              layout: {
                type: "object",
                additionalProperties: false,
                required: ["sections", "productCardStyle"],
                properties: {
                  sections: {
                    type: "array",
                    minItems: 3,
                    maxItems: 6,
                    items: {
                      type: "string",
                      enum: [
                        "hero",
                        "categories",
                        "featuredProducts",
                        "testimonials",
                        "newsletter",
                        "faq",
                      ],
                    },
                  },
                  productCardStyle: {
                    type: "string",
                    enum: ["minimal", "classic", "premium"],
                  },
                },
              },
            },
          },
        },
      },
    });

    const content = response.output_text?.trim();
    if (!content) return fallback;

    const parsed = JSON.parse(content) as Omit<
      StoreBlueprint,
      "id" | "status" | "analytics"
    >;
    const category = sanitizeCategory(parsed.category);
    const profile = fallbackProfiles[category];
    const businessName = sanitizeBusinessName(prompt, parsed.businessName);

    const slug =
      slugify(businessName, { lower: true, strict: true }) ||
      `store-${Date.now()}`;

    return {
      businessName,
      slug,
      category,
      tone: sanitizeTone(parsed.tone),
      targetAudience: sanitizeString(
        parsed.targetAudience,
        fallback.targetAudience,
      ),
      templateKey: sanitizeTemplateKey(parsed.templateKey, category),
      theme: {
        primaryColor: sanitizeHexColor(
          parsed.theme?.primaryColor,
          profile.colors[0],
        ),
        secondaryColor: sanitizeHexColor(
          parsed.theme?.secondaryColor,
          profile.colors[1],
        ),
        accentColor: sanitizeHexColor(
          parsed.theme?.accentColor,
          profile.colors[2],
        ),
        fontFamily: sanitizeString(
          parsed.theme?.fontFamily,
          profile.fontFamily,
        ),
        borderRadius:
          parsed.theme?.borderRadius === "sm" ||
          parsed.theme?.borderRadius === "md" ||
          parsed.theme?.borderRadius === "lg"
            ? parsed.theme.borderRadius
            : fallback.theme.borderRadius,
      },
      hero: {
        title: sanitizeString(parsed.hero?.title, `Discover ${businessName}`),
        subtitle: sanitizeString(
          parsed.hero?.subtitle,
          `A ${fallback.tone} ${fallback.category} store curated for ${fallback.targetAudience.toLowerCase()}.`,
        ),
        ctaText: sanitizeString(parsed.hero?.ctaText, "Shop Now"),
      },
      layout: {
        sections: sanitizeSections(parsed.layout?.sections, profile.sections),
        productCardStyle: sanitizeCardStyle(
          parsed.layout?.productCardStyle,
          profile.cardStyle,
        ),
      },
    };
  } catch (error) {
    console.error(
      "OpenAI blueprint generation failed. Falling back to rules-based blueprint.",
      error,
    );
    return fallback;
  }
}
