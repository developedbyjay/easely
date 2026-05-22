import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { TemplateKey } from "@autostore/shared-types";

export const examplePrompts = [
  "Create a premium skincare store for women in Lagos with a soft pink and charcoal palette, elegant tone, and curated hero copy.",
  "Generate a trendy streetwear store targeting Gen Z in New York, featuring bold colors, edgy typography, and a vibrant, urban vibe.",
  "Design a minimalist home decor store for eco-conscious consumers in Berlin, using earthy tones, clean lines, and a calm, inviting atmosphere.",
  "Build a high-end tech gadget store for professionals in Tokyo, with a sleek black and silver color scheme, futuristic design elements, and concise, informative copy.",
  "Create a luxury jewelry store for affluent women in Dubai, featuring gold accents, deep navy blue background, sophisticated typography, and glamorous imagery.",
  "Design a sustainable fashion store targeting millennial environmentalists in Portland, with organic colors, handcrafted aesthetics, and mission-driven storytelling.",
  "Generate a fitness and wellness equipment store for health enthusiasts in Sydney, using energetic colors like lime green and charcoal, modern layout, and motivational copy.",
  "Build a vintage book and collectibles store for nostalgic collectors in London, with warm browns, vintage textures, cozy design, and curated product descriptions.",
  "Create a modern furniture store for young professionals in Singapore, featuring sleek Scandinavian design, light grays and whites, minimalist aesthetic, and product specs.",
  "Design a gourmet coffee and tea shop for connoisseurs in Melbourne, with rich browns and creams, warm typography, coffee shop ambiance, and tasting notes.",
  "Generate a gaming accessories store for esports enthusiasts in South Korea, with bold blacks and neon colors, gaming-inspired design, high-energy messaging.",
  "Build a artisanal cosmetics store for beauty lovers in Paris, featuring soft pastels, luxury branding, French elegance, and ingredient-focused descriptions.",
  "Create a pet products and supplies store for pet parents in Canada, with playful colors, friendly design, pet-focused imagery, and helpful care tips.",
  "Design a luxury watch store for collectors in Switzerland, with premium blacks and golds, sophisticated typography, heritage storytelling, and technical specifications.",
  "Generate a yoga and meditation gear store for wellness practitioners in Bali, with calm blues and earth tones, serene design, mindfulness messaging, and product benefits.",
  "Build a handmade craft supplies store for DIY creators in Brooklyn, with vibrant colors, artisan aesthetic, inspirational design, and project guides.",
  "Create a premium outdoor and camping gear store for adventurers in Colorado, with natural greens and browns, rugged design, adventure storytelling, and product reviews.",
  "Design a luxury perfume store for fragrance enthusiasts in Paris, with dark elegance, gold details, sensory language, and scent family information.",
  "Generate a vegan and cruelty-free beauty store for ethical consumers in Los Angeles, with pastel pinks and greens, inclusive design, values-driven copy.",
  "Build a custom sneaker and streetwear customization store for creative youth in Atlanta, with bold blacks and bright accents, hip-hop culture vibes, and design tools.",
  "Create a premium organic skincare store for sensitive skin sufferers in Scandinavia, using soft whites and greens, clinical cleanliness, dermatology-backed content.",
  "Design a luxury home automation tech store for smart home enthusiasts in Silicon Valley, with sleek metallics, futuristic layout, technical deep-dives, and integration guides.",
  "Generate a bohemian home textiles store for artistic souls in Austin, with warm terracottas and natural whites, handmade aesthetics, cultural storytelling.",
  "Build a premium denim and sustainable fashion store for conscious consumers in Amsterdam, with classic blues and neutrals, heritage narrative, sustainable sourcing details.",
  "Create a luxury candle and aromatherapy store for relaxation seekers in Copenhagen, with creams and soft golds, spa-like ambiance, wellness messaging.",
];

export const templates: Array<{
  key: TemplateKey;
  title: string;
  description: string;
  gradient: string;
}> = [
  {
    key: "luxury-fashion",
    title: "Luxury Fashion",
    description:
      "Dark editorial layout with premium cards and refined contrast.",
    gradient: "from-zinc-950 via-zinc-800 to-amber-400",
  },
  {
    key: "beauty-modern",
    title: "Beauty Modern",
    description:
      "Soft-glow design with rounded sections and aspirational imagery.",
    gradient: "from-rose-200 via-fuchsia-100 to-zinc-100",
  },
  {
    key: "minimal-tech",
    title: "Minimal Tech",
    description:
      "Sharp, clean product-first composition for electronics and gadgets.",
    gradient: "from-slate-950 via-slate-800 to-cyan-400",
  },
  {
    key: "organic-grocery",
    title: "Organic Grocery",
    description:
      "Fresh lifestyle layout with ingredient-led storytelling and wellness cues.",
    gradient: "from-emerald-700 via-lime-500 to-amber-200",
  },
  {
    key: "home-furniture",
    title: "Home Furniture",
    description: "Warm, spacious catalog layout for elevated interior brands.",
    gradient: "from-amber-950 via-stone-700 to-orange-200",
  },
  {
    key: "custom",
    title: "Custom Template",
    description:
      "Open the builder and create a store-specific template from scratch.",
    gradient: "from-slate-950 via-slate-700 to-emerald-400",
  },
];

export const fontFamilyOptions = [
  // --- SYSTEM DEFAULTS & STACKS ---
  { label: "System UI", value: "system-ui, sans-serif" },
  { label: "Sans Serif", value: "sans-serif" },
  { label: "Serif", value: "serif" },
  { label: "Monospace", value: "monospace" },
  {
    label: "Apple System (San Francisco)",
    value:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  {
    label: "Segoe UI (Windows)",
    value: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  },

  // --- POPULAR SANS-SERIF (Modern / Clean) ---
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Roboto", value: "Roboto, sans-serif" },
  { label: "Open Sans", value: '"Open Sans", sans-serif' },
  { label: "Lato", value: "Lato, sans-serif" },
  { label: "Montserrat", value: "Montserrat, sans-serif" },
  { label: "Poppins", value: "Poppins, sans-serif" },
  { label: "DM Sans", value: '"DM Sans", sans-serif' },
  { label: "Nunito", value: "Nunito, sans-serif" },
  { label: "Raleway", value: "Raleway, sans-serif" },
  { label: "Work Sans", value: '"Work Sans", sans-serif' },
  { label: "Manrope", value: "Manrope, sans-serif" },
  { label: "Outfit", value: "Outfit, sans-serif" },
  { label: "Sora", value: "Sora, sans-serif" },
  { label: "Space Grotesk", value: '"Space Grotesk", sans-serif' },
  { label: "Plus Jakarta Sans", value: '"Plus Jakarta Sans", sans-serif' },
  { label: "Archivo", value: "Archivo, sans-serif" },
  { label: "IBM Plex Sans", value: '"IBM Plex Sans", sans-serif' },
  { label: "Noto Sans", value: '"Noto Sans", sans-serif' },
  { label: "Geist Sans", value: '"Geist Sans", sans-serif' },
  { label: "Rubik", value: "Rubik, sans-serif" },
  { label: "Urbanist", value: "Urbanist, sans-serif" },
  { label: "Cabin", value: "Cabin, sans-serif" },
  { label: "Quicksand", value: "Quicksand, sans-serif" },
  { label: "Heebo", value: "Heebo, sans-serif" },
  { label: "Karla", value: "Karla, sans-serif" },
  { label: "Ubuntu", value: "Ubuntu, sans-serif" },
  { label: "Josefin Sans", value: '"Josefin Sans", sans-serif' },
  { label: "Arimo", value: "Arimo, sans-serif" },
  { label: "Public Sans", value: '"Public Sans", sans-serif' },
  { label: "Asap", value: "Asap, sans-serif" },

  // --- ELEGANT SERIF (Editorial / Classic) ---
  { label: "Playfair Display", value: '"Playfair Display", serif' },
  { label: "Merriweather", value: "Merriweather, serif" },
  { label: "Libre Baskerville", value: '"Libre Baskerville", serif' },
  { label: "Cormorant Garamond", value: '"Cormorant Garamond", serif' },
  { label: "Cinzel", value: "Cinzel, serif" },
  { label: "DM Serif Display", value: '"DM Serif Display", serif' },
  { label: "IBM Plex Serif", value: '"IBM Plex Serif", serif' },
  { label: "Lora", value: "Lora, serif" },
  { label: "PT Serif", value: '"PT Serif", serif' },
  { label: "Crimson Text", value: '"Crimson Text", serif' },
  { label: "EB Garamond", value: '"EB Garamond", serif' },
  { label: "Bitter", value: "Bitter, serif" },
  { label: "Arvo", value: "Arvo, serif" },
  { label: "Domine", value: "Domine, serif" },
  { label: "Cardo", value: "Cardo, serif" },
  { label: "Noto Serif", value: '"Noto Serif", serif' },
  { label: "Prata", value: "Prata, serif" },
  { label: "Fraunces", value: "Fraunces, serif" },
  { label: "Spectral", value: "Spectral, serif" },

  // --- MONOSPACE (Code / Tech) ---
  { label: "JetBrains Mono", value: '"JetBrains Mono", monospace' },
  { label: "Fira Code", value: '"Fira Code", monospace' },
  { label: "Source Code Pro", value: '"Source Code Pro", monospace' },
  { label: "Roboto Mono", value: '"Roboto Mono", monospace' },
  { label: "Inconsolata", value: "Inconsolata, monospace" },
  { label: "Space Mono", value: '"Space Mono", monospace' },
  { label: "Ubuntu Mono", value: '"Ubuntu Mono", monospace' },
  { label: "Geist Mono", value: '"Geist Mono", monospace' },
  { label: "IBM Plex Mono", value: '"IBM Plex Mono", monospace' },
  { label: "Share Tech Mono", value: '"Share Tech Mono", monospace' },
  { label: "Courier Prime", value: '"Courier Prime", monospace' },
  { label: "Anonymous Pro", value: '"Anonymous Pro", monospace' },

  // --- DISPLAY & DECORATIVE (Headlines / Branding) ---
  { label: "Bebas Neue", value: '"Bebas Neue", display' },
  { label: "Oswald", value: "Oswald, sans-serif" },
  { label: "Syne", value: "Syne, sans-serif" },
  { label: "Clash Display", value: '"Clash Display", sans-serif' },
  { label: "Righteous", value: "Righteous, display" },
  { label: "Lobster", value: "Lobster, display" },
  { label: "Pacifico", value: "Pacifico, handwriting" },
  { label: "Abril Fatface", value: '"Abril Fatface", serif' },
  { label: "Cinzel Decorative", value: '"Cinzel Decorative", serif' },
  { label: "Comfortaa", value: "Comfortaa, display" },
  { label: "Permanent Marker", value: '"Permanent Marker", handwriting' },
  { label: "Sacramento", value: "Sacramento, handwriting" },
  { label: "Great Vibes", value: '"Great Vibes", handwriting' },
  { label: "Monoton", value: "Monoton, display" },
  { label: "Bungee", value: "Bungee, display" },
];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
