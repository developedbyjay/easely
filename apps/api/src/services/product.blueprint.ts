import {
  ProductCategory,
  ProductDto,
} from "@autostore/shared-types";
import { fallbackProductProfiles } from "@utils/fallback-profiles";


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
        `https://via.placeholder.com/600x600?text=${encodeURIComponent(name)}`,
      ],
      stock: seed.stock,
      badge,
      currency: "USD",
      isCustomProduct: false,
    };
  });
}
