import slugify from "slugify";
import {
  CustomTemplateContent,
  StoreBlueprint,
  StoreCategory,
  StoreTone,
  TemplateKey,
} from "@easely/shared-types";
import { fallbackStoreProfiles } from "@utils/fallback-profiles";
import { analyzePrompt, PromptBrief, selectSeeds } from "@services/prompt-brief";
import {
  groq,
  GROQ_MODEL,
  logGenerationFailure,
} from "@services/groq-client";

export type StoreBlueprintDraft = Omit<
  StoreBlueprint,
  "id" | "status" | "analytics"
>;

/**
 * The blueprint plus the reading of the prompt that produced it. Product
 * generation takes both so the catalogue describes the same shop.
 */
export type GeneratedStore = {
  blueprint: StoreBlueprintDraft;
  brief: PromptBrief;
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

/** The mood the merchant asked for drives the typeface, not the category. */
const toneFontFamily: Record<StoreTone, string> = {
  luxury: '"Playfair Display", serif',
  minimal: "Inter, sans-serif",
  bold: "Archivo, sans-serif",
  playful: "Quicksand, sans-serif",
  modern: '"Plus Jakarta Sans", sans-serif',
};

const toneCtaText: Record<StoreTone, string> = {
  luxury: "Shop the collection",
  minimal: "Browse products",
  bold: "Shop now",
  playful: "Start shopping",
  modern: "Shop now",
};

const NEUTRAL_SURFACE = "#f6f4f1";

function sanitizeTemplateKey(
  value: string | undefined,
  fallback: TemplateKey,
): TemplateKey {
  if (allowedTemplateKeys.includes(value as TemplateKey))
    return value as TemplateKey;
  return fallback;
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

  const filtered = Array.isArray(value)
    ? value.filter((s) => allowed.has(s))
    : [];

  const result = filtered.length > 0 ? filtered : fallback;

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

function sanitizeCategory(
  value: string | undefined,
  fallback: StoreCategory,
): StoreCategory {
  return allowedCategories.includes(value as StoreCategory)
    ? (value as StoreCategory)
    : fallback;
}

function sanitizeTone(value: string | undefined, fallback: StoreTone): StoreTone {
  return allowedTones.includes(value as StoreTone)
    ? (value as StoreTone)
    : fallback;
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

function sanitizeCurrency(value: string | undefined, fallback: string): string {
  const normalized = value?.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(normalized ?? "") ? normalized! : fallback;
}

/** Perceived brightness, used to tell a page background from a brand colour. */
function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;

  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function isLight(hex: string): boolean {
  return luminance(hex) > 0.72;
}

/**
 * Turns the colours named in the prompt into a usable three-part palette:
 * a dominant brand colour, a light surface behind content, and a CTA accent.
 * Falls back to the category palette for whatever the merchant left unsaid.
 */
function buildPalette(
  brief: PromptBrief,
  profile: (typeof fallbackStoreProfiles)[StoreCategory],
): { primaryColor: string; secondaryColor: string; accentColor: string } {
  const named = brief.colors;

  if (named.length === 0) {
    return {
      primaryColor: profile.colors[0],
      secondaryColor: profile.colors[1],
      accentColor: profile.colors[2],
    };
  }

  const primaryColor = named.find((color) => !isLight(color)) ?? named[0];
  const remaining = named.filter((color) => color !== primaryColor);

  const secondaryColor =
    remaining.find(isLight) ??
    (isLight(profile.colors[1]) ? profile.colors[1] : NEUTRAL_SURFACE);

  const accentColor =
    remaining.find((color) => color !== secondaryColor) ??
    (profile.colors[2] === primaryColor ? NEUTRAL_SURFACE : profile.colors[2]);

  return { primaryColor, secondaryColor, accentColor };
}

const minorWords = new Set(["and", "or", "of", "the", "for", "in", "to", "with"]);

function titleCase(value: string): string {
  return value
    .split(/\s+/)
    .map((word, index) =>
      index > 0 && minorWords.has(word.toLowerCase())
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
}

/**
 * Uses the merchant's own brand name when they gave one, otherwise builds a
 * readable name from the niche and location rather than echoing the prompt.
 */
export function deriveBusinessName(brief: PromptBrief): string {
  const explicit = brief.prompt.match(
    /\b(?:called|named|brand(?:\s+name)?\s+is|store\s+name\s+is)\s+["']?([A-Za-z0-9&'’\- ]{2,40}?)["']?(?=\s*[.,;]|$)/i,
  );

  if (explicit?.[1]) return titleCase(explicit[1].trim());

  const noun = brief.niche.brandNoun;
  const place = brief.region && !/^the /i.test(brief.region) ? brief.region : null;

  if (place) return `${place} ${noun}`;

  // "The Footwear" needs the noun; "The Baby Store" already carries one.
  const selfNaming = /(store|shop|studio|bar|co|company|solutions|kitchen)$/i;
  return selfNaming.test(noun) ? `The ${noun}` : `The ${noun} Store`;
}

function joinGoods(goods: string[]): string {
  const lowered = goods.map((good) => good.replace(/\s*\([^)]*\)/g, "").toLowerCase());

  if (lowered.length === 0) return "curated pieces";
  if (lowered.length === 1) return lowered[0];
  if (lowered.length === 2) return `${lowered[0]} and ${lowered[1]}`;

  return `${lowered.slice(0, 2).join(", ")} and ${lowered[2]}`;
}

/**
 * Storefront copy grounded in what the merchant described. The previous default
 * described the template builder itself, which read as filler on a live store.
 */
function buildBrandContent(
  brief: PromptBrief,
  businessName: string,
): CustomTemplateContent {
  const nicheLabel = brief.niche.label;
  const audience = brief.audience.toLowerCase();
  const goods = joinGoods(
    brief.mentionedGoods.length > 0
      ? brief.mentionedGoods
      : selectSeeds(brief.prompt, brief.niche, 3).map((seed) => seed.name),
  );
  const place = brief.region ?? "your area";

  return {
    featuredProductsEyebrow: `Featured ${nicheLabel}`,
    featuredProductsTitle: `Best sellers at ${businessName}`,
    categoriesEyebrow: `Why shoppers choose ${businessName}`,
    categoriesFeatures: [
      {
        title: `Real ${nicheLabel}`,
        description: `Every item is ${goods} we stock and check ourselves before it reaches you.`,
      },
      {
        title: `Made for ${audience}`,
        description: `Sizes, pricing and packaging chosen with ${audience} in mind.`,
      },
      {
        title: `Delivery to ${place}`,
        description: `Fast dispatch to ${place}, with nationwide delivery arranged on request.`,
      },
      {
        title: "Easy to reach us",
        description:
          "Message us before or after ordering and a real person answers about stock and delivery.",
      },
    ],
    testimonialsEyebrow: "Customer reviews",
    testimonialsTitle: `What ${audience} say about ${businessName}`,
    newsletterTitle: `Be first to hear about new ${nicheLabel}`,
    faqEyebrow: "FAQ",
    faqTitle: `Ordering, payment and delivery in ${place}`,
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

/**
 * A brand name the model returned is rejected when it is just the prompt read
 * back, which is how raw prompt text used to end up as the shop name.
 */
function sanitizeBusinessName(brief: PromptBrief, value?: string): string {
  const candidate = value?.trim().replace(/^["']|["']$/g, "");

  if (!candidate || candidate.length < 2) return deriveBusinessName(brief);
  if (candidate.length > 60) return deriveBusinessName(brief);
  if (brief.prompt.toLowerCase().includes(candidate.toLowerCase()) && candidate.split(/\s+/).length > 4)
    return deriveBusinessName(brief);

  return candidate;
}

function buildBlueprintFromBrief(brief: PromptBrief): StoreBlueprintDraft {
  const businessName = deriveBusinessName(brief);
  const profile = fallbackStoreProfiles[brief.storeCategory];
  const palette = buildPalette(brief, profile);
  const goods = joinGoods(
    brief.mentionedGoods.length > 0
      ? brief.mentionedGoods
      : selectSeeds(brief.prompt, brief.niche, 3).map((seed) => seed.name),
  );
  const audience = brief.audience.toLowerCase();

  const slug =
    slugify(businessName, { lower: true, strict: true }) ||
    `store-${Date.now()}`;

  return {
    businessName,
    slug,
    category: brief.storeCategory,
    tone: brief.tone,
    targetAudience: brief.audience,
    templateKey: brief.templateKey,
    currency: brief.currency,
    theme: {
      ...palette,
      fontFamily: toneFontFamily[brief.tone],
      borderRadius:
        brief.tone === "luxury" ? "lg" : brief.tone === "minimal" ? "sm" : "md",
    },
    hero: {
      title: brief.region
        ? `${titleCase(brief.niche.label)} in ${brief.region}`
        : `${titleCase(brief.niche.label)} for ${audience}`,
      subtitle: `${businessName} stocks ${goods} for ${audience}${
        brief.region ? `, delivered across ${brief.region}` : ""
      }.`,
      ctaText: toneCtaText[brief.tone],
    },
    content: buildBrandContent(brief, businessName),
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
    currency: {
      type: "string",
      description: "3-letter ISO currency code the merchant sells in, e.g. NGN",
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
    "currency",
    "theme",
    "hero",
    "content",
    "layout",
  ],
};

/**
 * The deterministic reading of the prompt, handed to the model as facts it must
 * respect rather than leaving it to re-infer them.
 */
function buildBriefMessage(brief: PromptBrief): string {
  const goods =
    brief.mentionedGoods.length > 0
      ? brief.mentionedGoods.join(", ")
      : "not stated explicitly";

  return [
    `Merchant prompt: ${brief.prompt}`,
    "",
    "Facts extracted from that prompt — your output must agree with all of them:",
    `- Sells: ${brief.niche.label}`,
    `- Items named by the merchant: ${goods}`,
    `- Target audience: ${brief.audience}`,
    `- Location: ${brief.region ?? "not stated"}`,
    `- Selling currency: ${brief.currency}`,
    `- Mood: ${brief.tone}`,
    `- Colours the merchant asked for: ${
      brief.colors.length > 0 ? brief.colors.join(", ") : "none stated"
    }`,
  ].join("\n");
}

export async function generateStoreBlueprint(
  prompt: string,
): Promise<GeneratedStore> {
  const brief = analyzePrompt(prompt);
  const fallback = buildBlueprintFromBrief(brief);

  try {
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        {
          role: "system",
          content: [
            "You are an expert ecommerce storefront architect.",
            "Convert the merchant's prompt into a strict JSON object for a storefront blueprint.",
            "Use only the allowed enums and values implied by the schema.",
            "",
            "Grounding rules — these matter more than style:",
            "Write about the merchant's actual business. Never describe a store builder, a template, or this tool.",
            "Reuse the merchant's own words for what they sell. If they said wigs and frontals, the copy says wigs and frontals, not 'products' or 'items'.",
            "businessName must be a short brand name of 1-4 words that a signboard could carry. Never copy a sentence from the prompt.",
            "If the merchant named a city or area, reference it in the copy and keep delivery claims consistent with it.",
            "Set currency to the currency the merchant sells in. Naira is NGN, cedis GHS, pounds GBP, shillings KES, rand ZAR.",
            "If the merchant named colours, the palette must use them: their first colour is primaryColor and their second is accentColor.",
            "Only invent a palette when the merchant named no colours.",
            "",
            "Pick the best store category from: fashion, beauty, electronics, grocery, furniture.",
            "Pick the best tone from: luxury, playful, minimal, bold, modern.",
            "Select fontFamily from the exact allowed values in the schema, not bare family names.",
            "Prioritize premium-feeling fonts for luxury, clean sans-serifs for minimal, and more eclectic fonts for playful.",
            "Pick the best templateKey from: luxury-fashion, beauty-modern, minimal-tech, organic-grocery, home-furniture.",
            "Keep hero copy short, natural, and commercially strong.",
            "The content block must include featuredProductsEyebrow, featuredProductsTitle, categoriesEyebrow, categoriesFeatures, testimonialsEyebrow, testimonialsTitle, newsletterTitle, and faqTitle, all written about this specific shop.",
            "Make categoriesFeatures an array of 4 short feature objects with title and description fields, each naming something concrete about this business.",
            "Make secondaryColor a light surface colour that text stays readable on.",
            "Avoid neon tones, muddy grays, and generic blue-gray palettes unless they clearly fit electronics or minimal tech.",
            "You MUST return your response as a valid JSON object matching the following schema:",
            JSON.stringify(storeBlueprintSchema, null, 2),
          ].join("\n"),
        },
        {
          role: "user",
          content: buildBriefMessage(brief),
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content?.trim();

    if (!content) return { blueprint: fallback, brief };

    const parsed = JSON.parse(content) as Partial<StoreBlueprintDraft>;

    const category = sanitizeCategory(parsed.category, brief.storeCategory);
    const profile = fallbackStoreProfiles[category];
    const businessName = sanitizeBusinessName(brief, parsed.businessName);

    const slug =
      slugify(businessName, { lower: true, strict: true }) ||
      `store-${Date.now()}`;

    // The merchant's stated colours win; the model only fills the gaps.
    const palette = buildPalette(brief, profile);
    const hasNamedColors = brief.colors.length > 0;

    const blueprint: StoreBlueprintDraft = {
      businessName,
      slug,
      category,
      tone: sanitizeTone(parsed.tone, brief.tone),
      targetAudience: sanitizeString(parsed.targetAudience, brief.audience),
      templateKey: sanitizeTemplateKey(parsed.templateKey, brief.templateKey),
      currency: sanitizeCurrency(parsed.currency, brief.currency),
      content: sanitizeContent(
        parsed.content,
        buildBrandContent(brief, businessName),
      ),
      theme: {
        primaryColor: hasNamedColors
          ? palette.primaryColor
          : sanitizeHexColor(parsed.theme?.primaryColor, palette.primaryColor),
        // A merchant who asked for "red and cream" gets cream, not the model's white.
        secondaryColor: brief.colors.some(isLight)
          ? palette.secondaryColor
          : sanitizeHexColor(
              parsed.theme?.secondaryColor,
              palette.secondaryColor,
            ),
        accentColor: hasNamedColors
          ? palette.accentColor
          : sanitizeHexColor(parsed.theme?.accentColor, palette.accentColor),
        fontFamily: sanitizeFontFamily(
          parsed.theme?.fontFamily,
          toneFontFamily[brief.tone],
        ),
        borderRadius:
          parsed.theme?.borderRadius === "sm" ||
          parsed.theme?.borderRadius === "md" ||
          parsed.theme?.borderRadius === "lg"
            ? parsed.theme.borderRadius
            : fallback.theme.borderRadius,
      },
      hero: {
        title: sanitizeString(parsed.hero?.title, fallback.hero.title),
        subtitle: sanitizeString(parsed.hero?.subtitle, fallback.hero.subtitle),
        ctaText: sanitizeString(parsed.hero?.ctaText, fallback.hero.ctaText),
      },
      layout: {
        sections: sanitizeSections(parsed.layout?.sections, profile.sections),
        productCardStyle: sanitizeCardStyle(
          parsed.layout?.productCardStyle,
          profile.cardStyle,
        ),
      },
    };

    return { blueprint, brief };
  } catch (error) {
    logGenerationFailure("store blueprint", error);
    return { blueprint: fallback, brief };
  }
}
