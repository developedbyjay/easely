import slugify from "slugify";
import {
  CustomTemplateContent,
  StoreBlueprint,
  StoreCategory,
  StoreTone,
  TemplateKey,
} from "@autostore/shared-types";
import { fallbackStoreProfiles } from "@utils/fallback-profiles";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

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

const allowedFontFamilies = [
  "system-ui, sans-serif",
  "sans-serif",
  "serif",
  "monospace",
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  "Inter, sans-serif",
  "Roboto, sans-serif",
  '"Open Sans", sans-serif',
  "Lato, sans-serif",
  "Montserrat, sans-serif",
  "Poppins, sans-serif",
  '"DM Sans", sans-serif',
  "Nunito, sans-serif",
  "Raleway, sans-serif",
  '"Work Sans", sans-serif',
  "Manrope, sans-serif",
  "Outfit, sans-serif",
  "Sora, sans-serif",
  '"Space Grotesk", sans-serif',
  '"Plus Jakarta Sans", sans-serif',
  "Archivo, sans-serif",
  '"IBM Plex Sans", sans-serif',
  '"Noto Sans", sans-serif',
  '"Geist Sans", sans-serif',
  "Rubik, sans-serif",
  "Urbanist, sans-serif",
  "Cabin, sans-serif",
  "Quicksand, sans-serif",
  "Heebo, sans-serif",
  "Karla, sans-serif",
  "Ubuntu, sans-serif",
  '"Josefin Sans", sans-serif',
  "Arimo, sans-serif",
  '"Public Sans", sans-serif',
  "Asap, sans-serif",
  '"Playfair Display", serif',
  "Merriweather, serif",
  '"Libre Baskerville", serif',
  '"Cormorant Garamond", serif',
  "Cinzel, serif",
  '"DM Serif Display", serif',
  '"IBM Plex Serif", serif',
  "Lora, serif",
  '"PT Serif", serif',
  '"Crimson Text", serif',
  '"EB Garamond", serif',
  "Bitter, serif",
  "Arvo, serif",
  "Domine, serif",
  "Cardo, serif",
  '"Noto Serif", serif',
  "Prata, serif",
  "Fraunces, serif",
  "Spectral, serif",
  '"JetBrains Mono", monospace',
  '"Fira Code", monospace',
  '"Source Code Pro", monospace',
  '"Roboto Mono", monospace',
  "Inconsolata, monospace",
  '"Space Mono", monospace',
  '"Ubuntu Mono", monospace',
  '"Geist Mono", monospace',
  '"IBM Plex Mono", monospace',
  '"Share Tech Mono", monospace',
  '"Courier Prime", monospace',
  '"Anonymous Pro", monospace',
  '"Bebas Neue", display',
  "Oswald, sans-serif",
  "Syne, sans-serif",
  '"Clash Display", sans-serif',
  "Righteous, display",
  "Lobster, display",
  "Pacifico, handwriting",
  '"Abril Fatface", serif',
  '"Cinzel Decorative", serif',
  "Comfortaa, display",
  '"Permanent Marker", handwriting',
  "Sacramento, handwriting",
  '"Great Vibes", handwriting',
  "Monoton, display",
  "Bungee, display",
] as const;

const fontFamilyFallbackMap: Record<string, string> = {
  Inter: "Inter, sans-serif",
  Poppins: "Poppins, sans-serif",
  Nunito: "Nunito, sans-serif",
  Lora: "Lora, serif",
};

function sanitizeTemplateKey(
  value: string | undefined,
  category: StoreCategory,
): TemplateKey {
  if (allowedTemplateKeys.includes(value as TemplateKey))
    return value as TemplateKey;
  return fallbackStoreProfiles[category].templateKey;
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

function normalizeFontFamily(value: string): string {
  return fontFamilyFallbackMap[value] ?? value;
}

function sanitizeFontFamily(
  value: string | undefined,
  fallback: string,
): string {
  if (
    value &&
    allowedFontFamilies.includes(value as (typeof allowedFontFamilies)[number])
  )
    return value;
  return allowedFontFamilies.includes(
    fallback as (typeof allowedFontFamilies)[number],
  )
    ? fallback
    : normalizeFontFamily(fallback);
}

function sanitizeHexColor(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  return /^#([A-Fa-f0-9]{6})$/.test(value.trim()) ? value.trim() : fallback;
}

function sanitizeString(value: string | undefined, fallback: string): string {
  const v = value?.trim();
  return v ? v : fallback;
}

function buildDefaultContent(): CustomTemplateContent {
  return {
    featuredProductsEyebrow: "Featured products",
    featuredProductsTitle: "Shaped around the template structure",
    categoriesEyebrow: "Built by the merchant",
    categoriesFeatures: [
      {
        title: "Built by the merchant",
        description:
          "Store owners can shape the template name, palette, and layout to match their brand.",
      },
      {
        title: "Editable sections",
        description:
          "Choose which content blocks appear in the storefront before publishing.",
      },
      {
        title: "Saved for reuse",
        description:
          "The configuration stays attached to the store record for later edits.",
      },
      {
        title: "Same product catalog",
        description:
          "Switching templates does not change the underlying products.",
      },
    ],
    testimonialsEyebrow: "Merchant feedback",
    testimonialsTitle: "A warmer, more premium feel for storefronts",
    newsletterTitle: "Keep shoppers coming back with your storefront",
    faqEyebrow: "FAQ",
    faqTitle: "Answers for shoppers before they buy",
  };
}

function sanitizeContent(
  value: StoreBlueprint["content"] | undefined,
  fallback: CustomTemplateContent,
): CustomTemplateContent {
  return {
    featuredProductsEyebrow: sanitizeString(
      value?.featuredProductsEyebrow,
      fallback.featuredProductsEyebrow,
    ),
    featuredProductsTitle: sanitizeString(
      value?.featuredProductsTitle,
      fallback.featuredProductsTitle,
    ),
    categoriesEyebrow: sanitizeString(
      value?.categoriesEyebrow,
      fallback.categoriesEyebrow,
    ),
    categoriesFeatures: value?.categoriesFeatures?.length
      ? value.categoriesFeatures.map((feature, index) => ({
          title: sanitizeString(
            feature?.title,
            fallback.categoriesFeatures[index]?.title ??
              fallback.categoriesFeatures[0].title,
          ),
          description: sanitizeString(
            feature?.description,
            fallback.categoriesFeatures[index]?.description ??
              fallback.categoriesFeatures[0].description,
          ),
        }))
      : fallback.categoriesFeatures,
    testimonialsEyebrow: sanitizeString(
      value?.testimonialsEyebrow,
      fallback.testimonialsEyebrow,
    ),
    testimonialsTitle: sanitizeString(
      value?.testimonialsTitle,
      fallback.testimonialsTitle,
    ),
    newsletterTitle: sanitizeString(
      value?.newsletterTitle,
      fallback.newsletterTitle,
    ),
    faqEyebrow: sanitizeString(value?.faqEyebrow, fallback.faqEyebrow),
    faqTitle: sanitizeString(value?.faqTitle, fallback.faqTitle),
  };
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
  const content = buildDefaultContent();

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

  const profile = fallbackStoreProfiles[category];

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
      fontFamily: normalizeFontFamily(profile.fontFamily),
      borderRadius: tone === "luxury" ? "lg" : tone === "minimal" ? "sm" : "md",
    },
    hero: {
      title: `Discover ${businessName}`,
      subtitle: `A ${tone} ${category} store curated for ${targetAudience.toLowerCase()}.`,
      ctaText: "Shop Now",
    },
    content,
    layout: {
      sections: profile.sections,
      productCardStyle: profile.cardStyle,
    },
  };
}

const storeBlueprintSchema = {
  type: "object",
  properties: {
    businessName: { type: "string" },
    category: {
      type: "string",
      enum: allowedCategories as string[],
    },
    tone: {
      type: "string",
      enum: allowedTones as string[],
    },
    targetAudience: { type: "string" },
    templateKey: {
      type: "string",
      enum: allowedTemplateKeys as string[],
    },
    theme: {
      type: "object",
      properties: {
        primaryColor: {
          type: "string",
          description: "Must be a valid Hex code, e.g., #FFFFFF",
        },
        secondaryColor: {
          type: "string",
          description: "Must be a valid Hex code",
        },
        accentColor: {
          type: "string",
          description: "Must be a valid Hex code",
        },
        fontFamily: {
          type: "string",
          enum: allowedFontFamilies as unknown as string[],
        },
        borderRadius: {
          type: "string",
          enum: ["sm", "md", "lg"],
        },
      },
      required: [
        "primaryColor",
        "secondaryColor",
        "accentColor",
        "fontFamily",
        "borderRadius",
      ],
    },
    hero: {
      type: "object",
      properties: {
        title: { type: "string" },
        subtitle: { type: "string" },
        ctaText: { type: "string" },
      },
      required: ["title", "subtitle", "ctaText"],
    },
    layout: {
      type: "object",
      properties: {
        sections: {
          type: "array",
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
      required: ["sections", "productCardStyle"],
    },
    content: {
      type: "object",
      properties: {
        featuredProductsEyebrow: { type: "string" },
        featuredProductsTitle: { type: "string" },
        categoriesEyebrow: { type: "string" },
        categoriesFeatures: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              description: { type: "string" },
            },
            required: ["title", "description"],
          },
        },
        testimonialsEyebrow: { type: "string" },
        testimonialsTitle: { type: "string" },
        newsletterTitle: { type: "string" },
        faqEyebrow: { type: "string" },
        faqTitle: { type: "string" },
      },
      required: [
        "featuredProductsEyebrow",
        "featuredProductsTitle",
        "categoriesEyebrow",
        "categoriesFeatures",
        "testimonialsEyebrow",
        "testimonialsTitle",
        "newsletterTitle",
        "faqEyebrow",
        "faqTitle",
      ],
    },
  },
  required: [
    "businessName",
    "category",
    "tone",
    "targetAudience",
    "templateKey",
    "theme",
    "hero",
    "content",
    "layout",
  ],
};

export async function generateStoreBlueprint(
  prompt: string,
): Promise<Omit<StoreBlueprint, "id" | "status" | "analytics">> {
  const fallback = buildFallbackBlueprint(prompt);

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: [
            "You are an expert ecommerce storefront architect.",
            "Convert the merchant's prompt into a strict JSON object for a storefront blueprint.",
            "Use only the allowed enums and values implied by the schema.",
            "Pick the best store category from: fashion, beauty, electronics, grocery, furniture.",
            "Pick the best tone from: luxury, playful, minimal, bold, modern.",
            "Select fontFamily from the exact allowed values in the schema, not bare family names.",
            "Prioritize premium-feeling fonts for luxury, clean sans-serifs for minimal, and more eclectic fonts for playful.",
            "Pick the best templateKey from: luxury-fashion, beauty-modern, minimal-tech, organic-grocery, home-furniture.",
            "Keep hero copy short, natural, and commercially strong.",
            "Generate a content block for the storefront sections with fresh, category-aware copy.",
            "The content block must include featuredProductsEyebrow, featuredProductsTitle, categoriesEyebrow, categoriesFeatures, testimonialsEyebrow, testimonialsTitle, newsletterTitle, faqEyebrow, and faqTitle.",
            "Make categoriesFeatures an array of 4 short feature objects with title and description fields.",
            "You MUST return your response as a valid JSON object matching the following schema:",
            "Choose theme colors as a cohesive brand palette, not random attractive colors.",
            "Make primaryColor the dominant brand color, secondaryColor a supporting surface/background color, and accentColor a restrained CTA highlight.",
            "Prefer category-and-tone-specific palettes: luxury fashion should lean black, ivory, and gold; beauty should lean blush, rose, cream, and charcoal; electronics should lean slate, ice, and blue/cyan; grocery should lean forest, sage, cream, and fresh green; furniture should lean walnut, sand, stone, and brass.",
            "Avoid neon tones, muddy grays, overly saturated primaries, and generic blue-gray palettes unless they clearly fit electronics or minimal tech.",
            "Keep contrast strong enough for readable UI, and make the palette feel premium, intentional, and on-brand.",
            JSON.stringify(storeBlueprintSchema, null, 2),
          ].join("\n"),
        },
        {
          role: "user",
          content: `Merchant prompt: ${prompt}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content?.trim();

    if (!content) return fallback;

    const parsed = JSON.parse(content) as Omit<
      StoreBlueprint,
      "id" | "status" | "analytics"
    >;

    const category = sanitizeCategory(parsed.category);
    const profile = fallbackStoreProfiles[category];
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
      content: sanitizeContent(parsed.content, buildDefaultContent()),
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
        fontFamily: sanitizeFontFamily(
          parsed.theme?.fontFamily,
          normalizeFontFamily(profile.fontFamily),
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
    void error;
    return fallback;
  }
}
