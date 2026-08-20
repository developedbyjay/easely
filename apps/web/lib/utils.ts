import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { TemplateKey } from "@easely/shared-types";

export const examplePrompts = [
  "I sell human hair, wigs and frontals in Ikeja. Build me a store for working class ladies in Lagos, black and gold colours, classy feel, prices in naira and a WhatsApp order button.",
  "Create a store for my ready-to-wear Ankara and aso-ebi business in Surulere. Target ladies between 25 and 40, use rich purple and gold, bold headline copy and a section for owambe styles.",
  "I run a thrift and okrika sneaker plug in Yaba. Design a store for Gen Z with street style, black and orange, sizes for each pair and a clear delivery fee for outside Lagos.",
  "Build an online shop for my phone accessories business in Computer Village Ikeja. Chargers, power banks, earbuds and screen protectors, clean blue and white design, prices in naira with warranty info.",
  "I make shea butter, black soap and body oils for Nigerian skin. Create a natural skincare store for Abuja women, brown and cream palette, calm tone and ingredient details for each product.",
  "Create a store for my small chops and party jollof catering in Port Harcourt. Red and cream colours, appetising photos, packages for owambe, birthdays and office events, plus a booking form.",
  "I sell foodstuff like ofada rice, garri, egusi, palm oil and dry pepper. Build a simple store for busy families in Lagos with green and white colours, bulk sizes and same day dispatch rider delivery.",
  "Design an online shop for my perfume and Arabian oud oils in Kano. Deep navy with gold accents, luxurious feel, scent descriptions and a note that I do free delivery within Kano metro.",
  "I sell senator wear, kaftan and cap for men in Abuja. Create a store with a rich, respectable look, dark green and gold, tailoring measurements and a made-to-order option.",
  "Build a store for my Aba made shoes and bags from Ariaria market. Target young professionals nationwide, brown and black leather look, size chart and pay on delivery option.",
  "I sell solar inverters, batteries and small generators in Lagos. Create a store for homeowners and small business owners, blue and yellow, technical specs, load calculator and installation service.",
  "Create a baby store for new mums in Onitsha selling diapers, baby clothes, feeding bottles and prams. Soft pink and baby blue, friendly tone and simple care tips for each item.",
  "I sell gold plated jewellery, bracelets and waist beads in Abuja. Design a classy store for stylish ladies, black background with gold, elegant fonts and gift wrapping option.",
  "Build a store for my gym supplements and fitness gear shop in Lekki. Protein, waist trainers, dumbbells, bold black and lime green, energetic copy and delivery within 48 hours.",
  "I sell lace, ankara and george materials in Balogun market, Lagos Island. Create a store for tailors and party people, purple and gold, sold per yard with wholesale prices for 5 yards and above.",
  "Create a home decor store for my curtains, rugs and throw pillows business in Abuja. Warm beige and terracotta, cosy feel, room inspiration photos and free measurement visit within Abuja.",
  "I run a mini supermarket in Ibadan and want to sell provisions online. Simple, clean store with green and white, everyday items like noodles, milk, detergent, POS and transfer payment.",
  "Build a store for my UK-used laptops and phones business in Computer Village. Target students and remote workers, sleek grey and blue, honest condition grading, battery health and 7 day warranty.",
  "I sell books, jotters and school materials for students in Nsukka. Create a simple bookstore with navy and white, category by department and cheap campus delivery.",
  "Create a wellness store for my moringa, herbal tea and honey business in Ibadan. Earthy green and cream, health benefits for each product, calm trustworthy tone and NAFDAC number display.",
  "I do corporate gifts and branded souvenirs for companies in Victoria Island. Build a professional store, navy and silver, bulk order form, branding mockup request and invoice for company payment.",
  "Design a fashion store for plus size ladies in Enugu. Bold, confident look with wine and gold, sizes from 16 to 26, styling tips and honest measurement chart.",
  "I run a cold room in Abeokuta selling frozen chicken, turkey and fish. Create a store with blue and white, prices per kg, minimum order for delivery and a note that I deliver in the morning.",
  "Build a store for my motor spare parts business in Ladipo market, Mushin. Target car owners and mechanics, dark grey and red, search by car make and model, and genuine versus aftermarket labels.",
  "I make coral beads and traditional wedding accessories in Benin City. Create an elegant store for brides, deep red and gold, cultural storytelling and rental option for full bridal sets.",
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
