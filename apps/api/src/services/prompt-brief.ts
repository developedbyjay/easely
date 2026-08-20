import {
  ProductCategory,
  ProductType,
  StoreCategory,
  StoreTone,
  TemplateKey,
} from "@easely/shared-types";

/**
 * A single, deterministic reading of the merchant prompt.
 *
 * Both the store blueprint and the product catalogue are built from this brief,
 * so the storefront copy, palette, currency and products always describe the
 * same business. Nothing here needs a network call, which also makes it the
 * fallback when Groq is unavailable.
 */
export type PromptBrief = {
  prompt: string;
  niche: NicheProfile;
  storeCategory: StoreCategory;
  productCategory: ProductCategory;
  templateKey: TemplateKey;
  tone: StoreTone;
  audience: string;
  region: string | null;
  currency: string;
  colors: string[];
  mentionedGoods: string[];
};

export type NicheSeed = {
  /** Matches the merchant's own wording for this item. */
  match: RegExp;
  name: string;
  productType: ProductType;
  /** Price in USD; converted to the store currency by `scalePrice`. */
  basePrice: number;
  stock: number;
  /** Tight query used for stock photography — no marketing words. */
  imageQuery: string;
};

export type NicheProfile = {
  key: string;
  label: string;
  match: RegExp;
  storeCategory: StoreCategory;
  productCategory: ProductCategory;
  templateKey?: TemplateKey;
  /** Short, signboard-friendly noun used when building a shop name. */
  brandNoun: string;
  /** Broad photo subject, used when a per-product search comes back empty. */
  imageHint: string;
  seeds: NicheSeed[];
};

const nicheProfiles: NicheProfile[] = [
  {
    key: "hair",
    label: "hair and wigs",
    brandNoun: "Hair Studio",
    match:
      /(wig|frontal|closure|bundle|weave|human hair|hair extension|braid|ponytail)/,
    storeCategory: "beauty",
    productCategory: "beauty",
    templateKey: "beauty-modern",
    imageHint: "hair wig hairstyle",
    seeds: [
      {
        match: /frontal/,
        name: "HD Lace Frontal",
        productType: "haircare",
        basePrice: 120,
        stock: 24,
        imageQuery: "lace frontal wig",
      },
      {
        match: /wig/,
        name: "Straight Lace Wig",
        productType: "haircare",
        basePrice: 180,
        stock: 18,
        imageQuery: "long straight wig",
      },
      {
        match: /(bundle|weave|human hair)/,
        name: "Raw Hair Bundles",
        productType: "haircare",
        basePrice: 150,
        stock: 30,
        imageQuery: "hair bundles extensions",
      },
      {
        match: /(curl|body wave|deep wave)/,
        name: "Body Wave Wig",
        productType: "haircare",
        basePrice: 165,
        stock: 20,
        imageQuery: "curly wave wig",
      },
      {
        match: /(closure|braid|ponytail)/,
        name: "Bone Straight Closure",
        productType: "haircare",
        basePrice: 95,
        stock: 26,
        imageQuery: "hair closure weave",
      },
    ],
  },
  {
    key: "skincare",
    label: "natural skincare",
    brandNoun: "Skincare",
    match:
      /(skincare|skin care|shea butter|black soap|body oil|body butter|serum|moisturi[sz]er|sunscreen|lotion|cleanser|toner)/,
    storeCategory: "beauty",
    productCategory: "beauty",
    templateKey: "beauty-modern",
    imageHint: "skincare bottle cosmetics",
    seeds: [
      {
        match: /shea butter/,
        name: "Whipped Shea Butter",
        productType: "bodycare",
        basePrice: 18,
        stock: 80,
        imageQuery: "shea butter jar",
      },
      {
        match: /black soap/,
        name: "African Black Soap",
        productType: "bodycare",
        basePrice: 12,
        stock: 120,
        imageQuery: "black soap bar",
      },
      {
        match: /(body oil|body butter)/,
        name: "Glow Body Oil",
        productType: "bodycare",
        basePrice: 22,
        stock: 70,
        imageQuery: "body oil bottle",
      },
      {
        match: /(serum|vitamin c)/,
        name: "Brightening Face Serum",
        productType: "skincare",
        basePrice: 28,
        stock: 65,
        imageQuery: "face serum dropper",
      },
      {
        match: /(moisturi[sz]er|lotion|cleanser|toner|sunscreen)/,
        name: "Daily Face Moisturiser",
        productType: "skincare",
        basePrice: 24,
        stock: 75,
        imageQuery: "moisturiser cream jar",
      },
    ],
  },
  {
    key: "makeup",
    label: "makeup and cosmetics",
    brandNoun: "Beauty Bar",
    match:
      /(makeup|make-up|cosmetic|lipstick|lip gloss|foundation|eyeshadow|lash|mascara|concealer)/,
    storeCategory: "beauty",
    productCategory: "beauty",
    templateKey: "beauty-modern",
    imageHint: "makeup cosmetics",
    seeds: [
      {
        match: /(lipstick|lip gloss)/,
        name: "Matte Liquid Lipstick",
        productType: "makeup",
        basePrice: 16,
        stock: 90,
        imageQuery: "lipstick",
      },
      {
        match: /foundation/,
        name: "Full Coverage Foundation",
        productType: "makeup",
        basePrice: 26,
        stock: 60,
        imageQuery: "makeup foundation bottle",
      },
      {
        match: /(lash|mascara)/,
        name: "Volume Lash Set",
        productType: "makeup",
        basePrice: 14,
        stock: 110,
        imageQuery: "false eyelashes",
      },
      {
        match: /(eyeshadow|palette)/,
        name: "Nude Eyeshadow Palette",
        productType: "makeup",
        basePrice: 22,
        stock: 55,
        imageQuery: "eyeshadow palette",
      },
      {
        match: /(concealer|powder|brush)/,
        name: "Setting Powder",
        productType: "makeup",
        basePrice: 18,
        stock: 70,
        imageQuery: "makeup powder compact",
      },
    ],
  },
  {
    key: "fragrance",
    label: "perfume and fragrance",
    brandNoun: "Perfumes",
    match: /(perfume|oud|attar|cologne|fragrance|scent|body spray|eau de)/,
    storeCategory: "beauty",
    productCategory: "beauty",
    templateKey: "luxury-fashion",
    imageHint: "perfume bottle",
    seeds: [
      {
        match: /(oud|arabian)/,
        name: "Arabian Oud Oil",
        productType: "fragrance",
        basePrice: 85,
        stock: 30,
        imageQuery: "oud perfume oil bottle",
      },
      {
        match: /perfume/,
        name: "Signature Eau De Parfum",
        productType: "fragrance",
        basePrice: 70,
        stock: 35,
        imageQuery: "luxury perfume bottle",
      },
      {
        match: /(body spray|mist)/,
        name: "Layering Body Mist",
        productType: "fragrance",
        basePrice: 28,
        stock: 65,
        imageQuery: "body mist spray bottle",
      },
      {
        match: /(attar|oil)/,
        name: "Concentrated Attar Oil",
        productType: "fragrance",
        basePrice: 45,
        stock: 40,
        imageQuery: "attar oil vial",
      },
      {
        match: /(gift|set|collection)/,
        name: "Discovery Scent Set",
        productType: "bundle",
        basePrice: 95,
        stock: 22,
        imageQuery: "perfume gift set",
      },
    ],
  },
  {
    key: "apparel",
    label: "ready-to-wear fashion",
    brandNoun: "Styles",
    match:
      /(ankara|aso[- ]?ebi|senator|kaftan|agbada|gown|dress|ready[- ]to[- ]wear|owambe|plus size|t-?shirt|shirt|trouser|skirt|blouse|abaya|hijab)/,
    storeCategory: "fashion",
    productCategory: "fashion",
    templateKey: "luxury-fashion",
    imageHint: "clothing fashion outfit",
    seeds: [
      {
        match: /(ankara|aso[- ]?ebi|owambe)/,
        name: "Ankara Statement Dress",
        productType: "custom",
        basePrice: 75,
        stock: 25,
        imageQuery: "ankara african print dress",
      },
      {
        match: /(senator|kaftan|agbada)/,
        name: "Senator Two-Piece",
        productType: "custom",
        basePrice: 95,
        stock: 20,
        imageQuery: "african men kaftan outfit",
      },
      {
        match: /(gown|dress)/,
        name: "Tailored Midi Gown",
        productType: "custom",
        basePrice: 85,
        stock: 22,
        imageQuery: "elegant midi dress",
      },
      {
        match: /(shirt|blouse|t-?shirt)/,
        name: "Everyday Cotton Shirt",
        productType: "t-shirts",
        basePrice: 35,
        stock: 60,
        imageQuery: "cotton shirt clothing",
      },
      {
        match: /(trouser|skirt|abaya|hijab|set)/,
        name: "Co-ord Trouser Set",
        productType: "custom",
        basePrice: 65,
        stock: 30,
        imageQuery: "matching trouser set outfit",
      },
    ],
  },
  {
    key: "footwear",
    label: "shoes and sneakers",
    brandNoun: "Footwear",
    match:
      /(sneaker|shoe|heel|slipper|sandal|loafer|boot|okrika|thrift|palm slippers)/,
    storeCategory: "fashion",
    productCategory: "fashion",
    templateKey: "luxury-fashion",
    imageHint: "shoes footwear",
    seeds: [
      {
        match: /sneaker/,
        name: "Street Sneakers",
        productType: "sneakers",
        basePrice: 70,
        stock: 40,
        imageQuery: "sneakers shoes",
      },
      {
        match: /(heel|pump)/,
        name: "Block Heel Pumps",
        productType: "physical",
        basePrice: 55,
        stock: 35,
        imageQuery: "high heel shoes",
      },
      {
        match: /(loafer|boot|oxford)/,
        name: "Leather Loafers",
        productType: "physical",
        basePrice: 80,
        stock: 28,
        imageQuery: "leather loafers shoes",
      },
      {
        match: /(slipper|sandal|palm)/,
        name: "Comfort Slides",
        productType: "physical",
        basePrice: 32,
        stock: 70,
        imageQuery: "sandals slides footwear",
      },
      {
        match: /(thrift|okrika|vintage)/,
        name: "Vintage Trainer Pair",
        productType: "limited-edition",
        basePrice: 48,
        stock: 18,
        imageQuery: "vintage retro sneakers",
      },
    ],
  },
  {
    key: "bags",
    label: "bags and leather goods",
    brandNoun: "Leather Co",
    match: /(handbag|bag|purse|wallet|backpack|luggage|tote|leather goods|ariaria)/,
    storeCategory: "fashion",
    productCategory: "accessories",
    templateKey: "luxury-fashion",
    imageHint: "handbag leather bag",
    seeds: [
      {
        match: /(handbag|tote)/,
        name: "Structured Tote Bag",
        productType: "physical",
        basePrice: 90,
        stock: 25,
        imageQuery: "leather tote handbag",
      },
      {
        match: /(purse|clutch)/,
        name: "Evening Clutch Purse",
        productType: "physical",
        basePrice: 55,
        stock: 30,
        imageQuery: "clutch purse",
      },
      {
        match: /wallet/,
        name: "Slim Leather Wallet",
        productType: "physical",
        basePrice: 38,
        stock: 60,
        imageQuery: "leather wallet",
      },
      {
        match: /(backpack|luggage|travel)/,
        name: "Everyday Backpack",
        productType: "physical",
        basePrice: 75,
        stock: 32,
        imageQuery: "leather backpack",
      },
      {
        match: /(belt|accessor)/,
        name: "Woven Leather Belt",
        productType: "physical",
        basePrice: 30,
        stock: 55,
        imageQuery: "leather belt",
      },
    ],
  },
  {
    key: "jewelry",
    label: "jewellery and beads",
    brandNoun: "Jewellery",
    match:
      /(jewell?ery|jewelry|bracelet|waist bead|coral bead|necklace|\bring\b|earring|anklet|pendant|gold plated)/,
    storeCategory: "fashion",
    productCategory: "jewelry",
    templateKey: "luxury-fashion",
    imageHint: "jewellery gold accessories",
    seeds: [
      {
        match: /(coral bead|traditional|bridal)/,
        name: "Coral Bead Bridal Set",
        productType: "custom",
        basePrice: 220,
        stock: 12,
        imageQuery: "coral beads traditional jewellery",
      },
      {
        match: /necklace/,
        name: "Gold Plated Necklace",
        productType: "necklaces",
        basePrice: 65,
        stock: 40,
        imageQuery: "gold necklace jewellery",
      },
      {
        match: /bracelet/,
        name: "Layered Bracelet Stack",
        productType: "bracelets",
        basePrice: 45,
        stock: 50,
        imageQuery: "gold bracelet",
      },
      {
        match: /(waist bead|anklet)/,
        name: "Handmade Waist Beads",
        productType: "custom",
        basePrice: 25,
        stock: 80,
        imageQuery: "waist beads",
      },
      {
        match: /(earring|\bring\b|pendant|stud)/,
        name: "Statement Hoop Earrings",
        productType: "earrings",
        basePrice: 38,
        stock: 60,
        imageQuery: "gold hoop earrings",
      },
    ],
  },
  {
    key: "fabric",
    label: "fabrics and materials",
    brandNoun: "Fabrics",
    match:
      /(lace fabric|george|per yard|yards|material|fabric|textile|damask|ankara fabric|balogun)/,
    storeCategory: "fashion",
    productCategory: "fashion",
    templateKey: "luxury-fashion",
    imageHint: "fabric textile rolls",
    seeds: [
      {
        match: /lace/,
        name: "French Lace (5 Yards)",
        productType: "physical",
        basePrice: 120,
        stock: 25,
        imageQuery: "lace fabric textile",
      },
      {
        match: /george/,
        name: "Indian George Wrapper",
        productType: "physical",
        basePrice: 150,
        stock: 18,
        imageQuery: "george wrapper fabric",
      },
      {
        match: /ankara/,
        name: "Ankara Wax Print (6 Yards)",
        productType: "physical",
        basePrice: 45,
        stock: 60,
        imageQuery: "ankara wax print fabric",
      },
      {
        match: /(damask|senator material)/,
        name: "Senator Material (4 Yards)",
        productType: "physical",
        basePrice: 60,
        stock: 40,
        imageQuery: "plain fabric roll textile",
      },
      {
        match: /(chiffon|silk|satin|yard)/,
        name: "Silk Chiffon (5 Yards)",
        productType: "physical",
        basePrice: 70,
        stock: 35,
        imageQuery: "silk chiffon fabric",
      },
    ],
  },
  {
    key: "phone-accessories",
    label: "phone accessories",
    brandNoun: "Gadgets",
    match:
      /(charger|power ?bank|earbud|airpod|screen protector|phone case|\busb\b|phone accessor|computer village)/,
    storeCategory: "electronics",
    productCategory: "electronics",
    templateKey: "minimal-tech",
    imageHint: "phone accessories gadgets",
    seeds: [
      {
        match: /(charger|cable|\busb\b)/,
        name: "Fast Charging Kit",
        productType: "physical",
        basePrice: 22,
        stock: 90,
        imageQuery: "phone charger cable",
      },
      {
        match: /power ?bank/,
        name: "20,000mAh Power Bank",
        productType: "physical",
        basePrice: 35,
        stock: 70,
        imageQuery: "power bank",
      },
      {
        match: /(earbud|airpod|headphone|earphone)/,
        name: "Wireless Earbuds",
        productType: "headphones",
        basePrice: 45,
        stock: 65,
        imageQuery: "wireless earbuds",
      },
      {
        match: /screen protector/,
        name: "Tempered Screen Protector",
        productType: "physical",
        basePrice: 8,
        stock: 150,
        imageQuery: "phone screen protector",
      },
      {
        match: /(case|pouch|holder|stand)/,
        name: "Shockproof Phone Case",
        productType: "physical",
        basePrice: 12,
        stock: 120,
        imageQuery: "phone case",
      },
    ],
  },
  {
    key: "devices",
    label: "phones and computers",
    brandNoun: "Tech Store",
    match:
      /(laptop|macbook|smartphone|iphone|android|tablet|ipad|uk[- ]used|computer|desktop|monitor)/,
    storeCategory: "electronics",
    productCategory: "electronics",
    templateKey: "minimal-tech",
    imageHint: "laptop smartphone technology",
    seeds: [
      {
        match: /(laptop|macbook|computer|desktop)/,
        name: "UK-Used Business Laptop",
        productType: "laptops",
        basePrice: 420,
        stock: 12,
        imageQuery: "laptop computer",
      },
      {
        match: /(iphone|smartphone|phone|android)/,
        name: "Clean iPhone (Grade A)",
        productType: "smartphones",
        basePrice: 380,
        stock: 15,
        imageQuery: "smartphone phone",
      },
      {
        match: /(tablet|ipad)/,
        name: "Slim Tablet",
        productType: "physical",
        basePrice: 260,
        stock: 10,
        imageQuery: "tablet device",
      },
      {
        match: /(monitor|screen|display)/,
        name: "Full HD Monitor",
        productType: "physical",
        basePrice: 145,
        stock: 14,
        imageQuery: "computer monitor",
      },
      {
        match: /(watch|accessor|bundle|keyboard)/,
        name: "Workspace Starter Bundle",
        productType: "bundle",
        basePrice: 95,
        stock: 20,
        imageQuery: "desk keyboard mouse setup",
      },
    ],
  },
  {
    key: "power",
    label: "solar and power",
    brandNoun: "Power Solutions",
    match: /(solar|inverter|generator|batter(y|ies)|panel|load calculator)/,
    storeCategory: "electronics",
    productCategory: "electronics",
    templateKey: "minimal-tech",
    imageHint: "solar panel battery power",
    seeds: [
      {
        match: /(solar|panel)/,
        name: "Monocrystalline Solar Panel",
        productType: "physical",
        basePrice: 210,
        stock: 18,
        imageQuery: "solar panel",
      },
      {
        match: /inverter/,
        name: "3.5kVA Hybrid Inverter",
        productType: "physical",
        basePrice: 650,
        stock: 8,
        imageQuery: "power inverter unit",
      },
      {
        match: /batter(y|ies)/,
        name: "Deep Cycle Battery",
        productType: "physical",
        basePrice: 340,
        stock: 12,
        imageQuery: "battery power storage",
      },
      {
        match: /generator/,
        name: "Silent Home Generator",
        productType: "physical",
        basePrice: 480,
        stock: 6,
        imageQuery: "portable generator",
      },
      {
        match: /(install|service|solution|kit)/,
        name: "Home Backup Kit",
        productType: "bundle",
        basePrice: 890,
        stock: 5,
        imageQuery: "home solar installation",
      },
    ],
  },
  {
    key: "foodstuff",
    label: "foodstuff and provisions",
    brandNoun: "Foodstuff",
    match:
      /(foodstuff|ofada|garri|egusi|palm oil|\brice\b|beans|dry pepper|crayfish|semo|yam flour|provision|noodles|detergent|supermarket|spaghetti)/,
    storeCategory: "grocery",
    productCategory: "grocery",
    templateKey: "organic-grocery",
    imageHint: "grocery food ingredients",
    seeds: [
      {
        match: /(\brice\b|ofada)/,
        name: "Ofada Rice (5kg)",
        productType: "fresh produce",
        basePrice: 22,
        stock: 90,
        imageQuery: "rice grains bag",
      },
      {
        match: /garri/,
        name: "Ijebu Garri (4kg)",
        productType: "fresh produce",
        basePrice: 12,
        stock: 110,
        imageQuery: "cassava garri grains",
      },
      {
        match: /(palm oil|groundnut oil|\boil\b)/,
        name: "Pure Palm Oil (5L)",
        productType: "fresh produce",
        basePrice: 18,
        stock: 80,
        imageQuery: "cooking oil bottle",
      },
      {
        match: /(egusi|crayfish|pepper|spice|melon)/,
        name: "Ground Egusi & Pepper Pack",
        productType: "organic",
        basePrice: 15,
        stock: 95,
        imageQuery: "ground spices bowl",
      },
      {
        match: /(noodles|milk|detergent|provision|beans|semo|spaghetti)/,
        name: "Family Provisions Bundle",
        productType: "bundle",
        basePrice: 40,
        stock: 60,
        imageQuery: "grocery shopping basket",
      },
    ],
  },
  {
    key: "frozen",
    label: "frozen foods",
    brandNoun: "Cold Store",
    match: /(frozen|cold room|chicken|turkey|\bfish\b|sausage|ice cream|per kg)/,
    storeCategory: "grocery",
    productCategory: "grocery",
    templateKey: "organic-grocery",
    imageHint: "frozen food meat",
    seeds: [
      {
        match: /chicken/,
        name: "Whole Frozen Chicken (per kg)",
        productType: "frozen foods",
        basePrice: 6,
        stock: 200,
        imageQuery: "raw chicken meat",
      },
      {
        match: /turkey/,
        name: "Turkey Wings (per kg)",
        productType: "frozen foods",
        basePrice: 8,
        stock: 160,
        imageQuery: "turkey meat raw",
      },
      {
        match: /(\bfish\b|titus|croaker)/,
        name: "Frozen Titus Fish (per kg)",
        productType: "frozen foods",
        basePrice: 7,
        stock: 180,
        imageQuery: "frozen fish",
      },
      {
        match: /(sausage|gizzard|meat)/,
        name: "Chicken Gizzard Pack",
        productType: "frozen foods",
        basePrice: 9,
        stock: 120,
        imageQuery: "packaged meat",
      },
      {
        match: /(ice cream|bundle|carton)/,
        name: "Full Carton Deal",
        productType: "bundle",
        basePrice: 55,
        stock: 40,
        imageQuery: "frozen food carton",
      },
    ],
  },
  {
    key: "catering",
    label: "catering and small chops",
    brandNoun: "Kitchen",
    match:
      /(small chops|jollof|catering|party pack|finger food|\bcake\b|pastry|puff puff|shawarma|event food)/,
    storeCategory: "grocery",
    productCategory: "grocery",
    templateKey: "organic-grocery",
    imageHint: "party food catering platter",
    seeds: [
      {
        match: /small chops/,
        name: "Small Chops Party Tray",
        productType: "service",
        basePrice: 60,
        stock: 40,
        imageQuery: "party finger food platter",
      },
      {
        match: /jollof/,
        name: "Party Jollof (50 Plates)",
        productType: "service",
        basePrice: 180,
        stock: 20,
        imageQuery: "jollof rice party food",
      },
      {
        match: /(\bcake\b|pastry|puff)/,
        name: "Celebration Cake",
        productType: "custom",
        basePrice: 75,
        stock: 25,
        imageQuery: "celebration cake",
      },
      {
        match: /(shawarma|grill|suya|barbecue)/,
        name: "Grill & Shawarma Station",
        productType: "service",
        basePrice: 220,
        stock: 12,
        imageQuery: "grilled meat skewers",
      },
      {
        match: /(package|event|owambe|birthday|office)/,
        name: "Owambe Full Package",
        productType: "service",
        basePrice: 450,
        stock: 8,
        imageQuery: "event catering buffet",
      },
    ],
  },
  {
    key: "wellness",
    label: "wellness and herbal",
    brandNoun: "Wellness",
    match:
      /(moringa|herbal|honey|\btea\b|detox|nafdac|wellness|vitamin|immune|turmeric|ginger)/,
    storeCategory: "grocery",
    productCategory: "health",
    templateKey: "organic-grocery",
    imageHint: "herbal tea honey wellness",
    seeds: [
      {
        match: /moringa/,
        name: "Moringa Leaf Powder",
        productType: "organic",
        basePrice: 20,
        stock: 85,
        imageQuery: "moringa powder green",
      },
      {
        match: /honey/,
        name: "Raw Forest Honey",
        productType: "organic",
        basePrice: 26,
        stock: 70,
        imageQuery: "honey jar",
      },
      {
        match: /\btea\b/,
        name: "Herbal Detox Tea",
        productType: "beverages",
        basePrice: 16,
        stock: 100,
        imageQuery: "herbal tea leaves",
      },
      {
        match: /(ginger|turmeric|spice)/,
        name: "Ginger & Turmeric Blend",
        productType: "organic",
        basePrice: 18,
        stock: 90,
        imageQuery: "turmeric ginger powder",
      },
      {
        match: /(vitamin|supplement|immune|detox)/,
        name: "Daily Wellness Bundle",
        productType: "supplements",
        basePrice: 38,
        stock: 55,
        imageQuery: "wellness supplements bottle",
      },
    ],
  },
  {
    key: "fitness",
    label: "fitness and supplements",
    brandNoun: "Fitness",
    match:
      /(\bgym\b|protein|dumbbell|waist trainer|treadmill|fitness|workout|creatine|resistance band|sportswear)/,
    storeCategory: "fashion",
    productCategory: "sports",
    templateKey: "minimal-tech",
    imageHint: "gym fitness equipment",
    seeds: [
      {
        match: /protein/,
        name: "Whey Protein (2kg)",
        productType: "supplements",
        basePrice: 58,
        stock: 50,
        imageQuery: "protein powder tub",
      },
      {
        match: /dumbbell/,
        name: "Adjustable Dumbbell Set",
        productType: "dumbbells",
        basePrice: 120,
        stock: 22,
        imageQuery: "dumbbells gym weights",
      },
      {
        match: /waist trainer/,
        name: "Snatch Waist Trainer",
        productType: "sportswear",
        basePrice: 32,
        stock: 70,
        imageQuery: "waist trainer fitness",
      },
      {
        match: /(resistance|band|mat|yoga)/,
        name: "Resistance Band Kit",
        productType: "gym equipment",
        basePrice: 25,
        stock: 80,
        imageQuery: "resistance bands workout",
      },
      {
        match: /(sportswear|legging|gear|treadmill|creatine)/,
        name: "Performance Training Set",
        productType: "sportswear",
        basePrice: 48,
        stock: 60,
        imageQuery: "gym activewear clothing",
      },
    ],
  },
  {
    key: "baby",
    label: "baby and toddler",
    brandNoun: "Baby Store",
    match: /(diaper|baby|pram|feeding bottle|wipes|toddler|new mum|nursery|stroller)/,
    storeCategory: "fashion",
    productCategory: "toys",
    templateKey: "beauty-modern",
    imageHint: "baby products nursery",
    seeds: [
      {
        match: /diaper/,
        name: "Ultra-Dry Diapers (Jumbo)",
        productType: "physical",
        basePrice: 28,
        stock: 90,
        imageQuery: "baby diapers",
      },
      {
        match: /(baby clothes|onesie|cloth)/,
        name: "Cotton Onesie Set",
        productType: "physical",
        basePrice: 22,
        stock: 75,
        imageQuery: "baby clothes onesie",
      },
      {
        match: /(feeding bottle|bottle|wipes)/,
        name: "Anti-Colic Feeding Bottles",
        productType: "physical",
        basePrice: 18,
        stock: 100,
        imageQuery: "baby feeding bottle",
      },
      {
        match: /(pram|stroller)/,
        name: "Foldable Baby Pram",
        productType: "physical",
        basePrice: 165,
        stock: 15,
        imageQuery: "baby stroller pram",
      },
      {
        match: /(toy|nursery|care|kit)/,
        name: "Newborn Care Kit",
        productType: "bundle",
        basePrice: 55,
        stock: 40,
        imageQuery: "newborn baby essentials",
      },
    ],
  },
  {
    key: "homedecor",
    label: "home decor",
    brandNoun: "Interiors",
    match:
      /(curtain|\brug\b|throw pillow|home decor|wall art|lamp|mirror|bedding|duvet|interior)/,
    storeCategory: "furniture",
    productCategory: "home-decor",
    templateKey: "home-furniture",
    imageHint: "home decor interior",
    seeds: [
      {
        match: /curtain/,
        name: "Blackout Curtain Pair",
        productType: "decor",
        basePrice: 85,
        stock: 30,
        imageQuery: "curtains window interior",
      },
      {
        match: /\brug\b/,
        name: "Hand-Tufted Area Rug",
        productType: "decor",
        basePrice: 140,
        stock: 18,
        imageQuery: "area rug floor",
      },
      {
        match: /(throw pillow|cushion)/,
        name: "Textured Throw Pillows",
        productType: "decor",
        basePrice: 35,
        stock: 60,
        imageQuery: "throw pillows sofa",
      },
      {
        match: /(wall art|mirror|frame)/,
        name: "Arched Wall Mirror",
        productType: "decor",
        basePrice: 110,
        stock: 20,
        imageQuery: "wall mirror interior",
      },
      {
        match: /(lamp|light|bedding|duvet)/,
        name: "Warm Accent Lamp",
        productType: "decor",
        basePrice: 65,
        stock: 35,
        imageQuery: "table lamp interior",
      },
    ],
  },
  {
    key: "furniture",
    label: "furniture",
    brandNoun: "Furniture",
    match: /(sofa|couch|armchair|dining table|wardrobe|furniture|bed frame|shelf|desk)/,
    storeCategory: "furniture",
    productCategory: "furniture",
    templateKey: "home-furniture",
    imageHint: "furniture interior room",
    seeds: [
      {
        match: /(sofa|couch)/,
        name: "Three-Seater Lounge Sofa",
        productType: "sofas",
        basePrice: 620,
        stock: 8,
        imageQuery: "sofa living room",
      },
      {
        match: /(armchair|chair)/,
        name: "Upholstered Accent Chair",
        productType: "chairs",
        basePrice: 185,
        stock: 16,
        imageQuery: "accent armchair",
      },
      {
        match: /(dining table|table|desk)/,
        name: "Solid Wood Dining Table",
        productType: "tables",
        basePrice: 390,
        stock: 10,
        imageQuery: "wooden dining table",
      },
      {
        match: /(\bbed\b|mattress)/,
        name: "Padded Platform Bed",
        productType: "beds",
        basePrice: 470,
        stock: 9,
        imageQuery: "bed frame bedroom",
      },
      {
        match: /(wardrobe|shelf|storage|cabinet)/,
        name: "Open Shelf Wardrobe",
        productType: "physical",
        basePrice: 320,
        stock: 11,
        imageQuery: "wardrobe storage furniture",
      },
    ],
  },
  {
    key: "books",
    label: "books and stationery",
    brandNoun: "Bookshop",
    match: /(\bbook|jotter|stationery|notebook|textbook|school material|novel|bible)/,
    storeCategory: "fashion",
    productCategory: "books",
    templateKey: "minimal-tech",
    imageHint: "books stationery study",
    seeds: [
      {
        match: /(textbook|school material|department)/,
        name: "Departmental Textbook",
        productType: "paperbacks",
        basePrice: 24,
        stock: 80,
        imageQuery: "textbooks stack",
      },
      {
        match: /(jotter|notebook)/,
        name: "A5 Ruled Jotter (Pack)",
        productType: "physical",
        basePrice: 9,
        stock: 200,
        imageQuery: "notebook stationery",
      },
      {
        match: /(novel|\bbook)/,
        name: "Bestselling Paperback",
        productType: "paperbacks",
        basePrice: 15,
        stock: 120,
        imageQuery: "paperback book",
      },
      {
        match: /(\bpen\b|biro|marker|stationery)/,
        name: "Study Stationery Pack",
        productType: "bundle",
        basePrice: 12,
        stock: 150,
        imageQuery: "pens stationery desk",
      },
      {
        match: /(bible|guide|planner)/,
        name: "Semester Planner",
        productType: "guides",
        basePrice: 18,
        stock: 90,
        imageQuery: "planner journal desk",
      },
    ],
  },
  {
    key: "autoparts",
    label: "motor spare parts",
    brandNoun: "Auto Parts",
    match:
      /(spare part|motor part|car part|brake|tyre|tire|\bengine\b|mechanic|ladipo|shock absorber)/,
    storeCategory: "electronics",
    productCategory: "automotive",
    templateKey: "minimal-tech",
    imageHint: "car parts garage",
    seeds: [
      {
        match: /brake/,
        name: "Front Brake Pad Set",
        productType: "engine parts",
        basePrice: 55,
        stock: 45,
        imageQuery: "car brake pads",
      },
      {
        match: /(tyre|tire)/,
        name: "All-Season Tyre",
        productType: "tires",
        basePrice: 120,
        stock: 30,
        imageQuery: "car tire",
      },
      {
        match: /(\bengine\b|filter|plug)/,
        name: "Engine Filter Kit",
        productType: "engine parts",
        basePrice: 42,
        stock: 55,
        imageQuery: "car engine parts",
      },
      {
        match: /(shock absorber|suspension)/,
        name: "Shock Absorber Pair",
        productType: "engine parts",
        basePrice: 95,
        stock: 25,
        imageQuery: "car suspension parts",
      },
      {
        match: /(accessor|care|tool|mechanic)/,
        name: "Garage Tool Roll",
        productType: "tools",
        basePrice: 78,
        stock: 20,
        imageQuery: "mechanic tools garage",
      },
    ],
  },
  {
    key: "gifts",
    label: "corporate gifts",
    brandNoun: "Gift Company",
    match:
      /(corporate gift|souvenir|branded|hamper|customi[sz]ed|\bmug\b|promotional|giveaway)/,
    storeCategory: "fashion",
    productCategory: "art",
    templateKey: "minimal-tech",
    imageHint: "branded corporate gifts",
    seeds: [
      {
        match: /(\bmug\b|\bcup\b)/,
        name: "Branded Ceramic Mug",
        productType: "custom",
        basePrice: 14,
        stock: 200,
        imageQuery: "branded ceramic mug",
      },
      {
        match: /(notebook|diary|planner)/,
        name: "Executive Branded Diary",
        productType: "custom",
        basePrice: 22,
        stock: 150,
        imageQuery: "leather notebook diary",
      },
      {
        match: /(hamper|basket)/,
        name: "Premium Gift Hamper",
        productType: "bundle",
        basePrice: 95,
        stock: 40,
        imageQuery: "gift hamper basket",
      },
      {
        match: /(shirt|\bcap\b|apparel|wear)/,
        name: "Branded Polo Shirt",
        productType: "custom",
        basePrice: 26,
        stock: 180,
        imageQuery: "branded polo shirt",
      },
      {
        match: /(souvenir|giveaway|promotional|flask|\bpen\b)/,
        name: "Custom Vacuum Flask",
        productType: "custom",
        basePrice: 30,
        stock: 120,
        imageQuery: "vacuum flask bottle",
      },
    ],
  },
];

/** Never matches — these seeds are only reachable as padding. */
const neverMatches = /(?!)/;

/** Used when nothing in the prompt maps to a known niche. */
const genericNiche: NicheProfile = {
  key: "general",
  label: "curated goods",
  brandNoun: "Store",
  match: neverMatches,
  storeCategory: "fashion",
  productCategory: "fashion",
  imageHint: "retail product",
  seeds: [
    {
      match: neverMatches,
      name: "Signature Piece",
      productType: "physical",
      basePrice: 60,
      stock: 40,
      imageQuery: "retail product",
    },
    {
      match: neverMatches,
      name: "Everyday Essential",
      productType: "physical",
      basePrice: 35,
      stock: 65,
      imageQuery: "lifestyle product",
    },
    {
      match: neverMatches,
      name: "Bestselling Pick",
      productType: "physical",
      basePrice: 48,
      stock: 50,
      imageQuery: "shop product display",
    },
    {
      match: neverMatches,
      name: "Starter Bundle",
      productType: "bundle",
      basePrice: 85,
      stock: 30,
      imageQuery: "gift bundle box",
    },
    {
      match: neverMatches,
      name: "Limited Drop",
      productType: "limited-edition",
      basePrice: 110,
      stock: 15,
      imageQuery: "premium product packaging",
    },
  ],
};

const currencyRules: { match: RegExp; code: string }[] = [
  { match: /(naira|₦|\bngn\b|nigerian)/, code: "NGN" },
  { match: /(cedi|₵|\bghs\b|ghana)/, code: "GHS" },
  { match: /(\brand\b|\bzar\b|south africa)/, code: "ZAR" },
  { match: /(shilling|\bkes\b|ksh|kenya|nairobi)/, code: "KES" },
  { match: /(pound|£|\bgbp\b)/, code: "GBP" },
  { match: /(euro|€|\beur\b)/, code: "EUR" },
  { match: /(rupee|₹|\binr\b|india)/, code: "INR" },
  { match: /(dirham|\baed\b|dubai)/, code: "AED" },
  { match: /(dollar|\busd\b|\$)/, code: "USD" },
];

/** Places that imply a currency when the merchant does not name one. */
const regionRules: { match: RegExp; label: string; currency?: string }[] = [
  {
    match:
      /(ikeja|surulere|\byaba\b|lekki|mushin|ladipo|balogun|computer village|lagos island|victoria island|\bikoyi\b|\bajah\b|festac|gbagada|magodo|apapa|oshodi|\bvi\b|\blagos\b)/,
    label: "Lagos",
    currency: "NGN",
  },
  { match: /(abuja|wuse|garki)/, label: "Abuja", currency: "NGN" },
  { match: /port harcourt/, label: "Port Harcourt", currency: "NGN" },
  { match: /\bkano\b/, label: "Kano", currency: "NGN" },
  {
    match: /(onitsha|\baba\b|ariaria|enugu|nsukka|owerri)/,
    label: "the South East",
    currency: "NGN",
  },
  {
    match: /(ibadan|abeokuta|osogbo|akure)/,
    label: "the South West",
    currency: "NGN",
  },
  {
    match: /(benin city|asaba|warri)/,
    label: "the South South",
    currency: "NGN",
  },
  { match: /(nigeria|naija)/, label: "Nigeria", currency: "NGN" },
  { match: /(accra|ghana)/, label: "Ghana", currency: "GHS" },
  { match: /(nairobi|kenya)/, label: "Kenya", currency: "KES" },
  {
    match: /(johannesburg|cape town|south africa)/,
    label: "South Africa",
    currency: "ZAR",
  },
  { match: /(london|united kingdom)/, label: "the UK", currency: "GBP" },
];

const audienceRules: { match: RegExp; label: string }[] = [
  { match: /(bride|wedding)/, label: "Brides and wedding shoppers" },
  { match: /(new mum|new mom|\bbaby\b|toddler|nursery)/, label: "New mums" },
  { match: /(gen ?z|teenager)/, label: "Gen Z shoppers" },
  { match: /(student|campus|undergraduate)/, label: "Students" },
  {
    match: /(corporate|compan(y|ies)|business owner|\bb2b\b|office)/,
    label: "Businesses and offices",
  },
  {
    match: /(young professional|remote worker|career)/,
    label: "Young professionals",
  },
  { match: /(famil(y|ies)|household|busy mum)/, label: "Families" },
  { match: /(car owner|mechanic|driver)/, label: "Car owners and mechanics" },
  { match: /(tailor|designer|artisan)/, label: "Tailors and designers" },
  { match: /(homeowner|home owner|landlord)/, label: "Homeowners" },
  // Gender wins over occupation: "working class ladies" is a store for women.
  { match: /(plus size|ladies|women|female|mums)/, label: "Women" },
  { match: /(\bmen\b|gentlemen|\bguys\b|male)/, label: "Men" },
  { match: /(kids|children)/, label: "Kids and parents" },
];

/** Only consulted when no audience above is named. */
const weakAudienceRules: { match: RegExp; label: string }[] = [
  { match: /working class/, label: "Working class shoppers" },
  { match: /nationwide/, label: "Shoppers nationwide" },
];

const colorLexicon: { match: RegExp; hex: string }[] = [
  { match: /\bblack\b/, hex: "#111111" },
  { match: /\b(white|ivory)\b/, hex: "#fdfdfb" },
  { match: /\b(gold|golden)\b/, hex: "#c9a227" },
  { match: /\b(silver|chrome)\b/, hex: "#b8bcc2" },
  { match: /\b(navy|deep blue)\b/, hex: "#14243f" },
  { match: /\broyal blue\b/, hex: "#2545c4" },
  { match: /\b(sky blue|light blue|baby blue)\b/, hex: "#8ec5e8" },
  { match: /\bblue\b/, hex: "#1f4fd8" },
  { match: /\b(wine|burgundy|maroon)\b/, hex: "#6b1f36" },
  { match: /\bred\b/, hex: "#c62828" },
  { match: /\b(purple|violet)\b/, hex: "#5b2a86" },
  { match: /\b(lime|neon green)\b/, hex: "#a4d61c" },
  { match: /\b(forest green|dark green|deep green)\b/, hex: "#1f4d34" },
  { match: /\b(olive|khaki)\b/, hex: "#6b6b3a" },
  { match: /\b(mint|sage)\b/, hex: "#9dc3a8" },
  // Plain "green" only — the qualified greens above already claimed their own hue.
  { match: /(?<!lime |neon |forest |dark |deep |olive |mint |sage )\bgreen\b/, hex: "#2e7d4f" },
  { match: /\b(blush|rose|soft pink|baby pink)\b/, hex: "#e8b4c4" },
  { match: /\bpink\b/, hex: "#d95d8f" },
  { match: /\b(brown|chocolate|coffee)\b/, hex: "#5a3b25" },
  { match: /\b(beige|sand|nude)\b/, hex: "#e5d5c0" },
  { match: /\bcream\b/, hex: "#f6efe3" },
  { match: /\bterracotta\b/, hex: "#b5624a" },
  { match: /\borange\b/, hex: "#e07b39" },
  { match: /\b(yellow|mustard)\b/, hex: "#e0b93c" },
  { match: /\b(charcoal|slate)\b/, hex: "#33393f" },
  { match: /\b(grey|gray)\b/, hex: "#6d737a" },
  { match: /\b(teal|turquoise)\b/, hex: "#1d7a7a" },
  // "coral beads" is merchandise, not a palette choice.
  { match: /\bcoral\b(?!\s*(bead|reef))/, hex: "#e2725b" },
  { match: /\blavender\b/, hex: "#a89ad6" },
  { match: /\b(bronze|copper)\b/, hex: "#a9702f" },
  { match: /\bemerald\b/, hex: "#1f7a52" },
];

/**
 * Rough units of local currency per USD. These only shape seeded demo prices so
 * a naira store does not list a wig at "89.99" — they are not live FX rates.
 */
const currencyScale: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  NGN: 1500,
  GHS: 12,
  KES: 129,
  ZAR: 18,
  INR: 83,
  AED: 3.67,
  CAD: 1.36,
};

const zeroDecimalCurrencies = new Set(["NGN", "KES", "INR", "JPY", "XOF"]);

export function scalePrice(usdPrice: number, currency: string): number {
  const raw = usdPrice * (currencyScale[currency] ?? 1);

  if (raw >= 100000) return Math.round(raw / 5000) * 5000;
  if (raw >= 10000) return Math.round(raw / 500) * 500;
  if (raw >= 1000) return Math.round(raw / 50) * 50;
  if (raw >= 100) return Math.round(raw / 5) * 5;
  if (zeroDecimalCurrencies.has(currency)) return Math.round(raw);

  // Retail pricing reads better than a raw conversion: 14.22 -> 13.99.
  if (raw >= 10) return Math.round(raw) - 0.01;
  return Math.max(0.99, Math.round(raw * 2) / 2 - 0.01);
}

/**
 * A model-supplied price is only trusted when it sits near the seeded price for
 * the same item. Models routinely price in dollars however they are instructed,
 * so an order-of-magnitude gap is treated as a currency mix-up.
 */
export function isPlausiblePrice(
  value: number,
  expected: number,
  currency: string,
): boolean {
  if (!Number.isFinite(value) || value <= 0) return false;

  const scale = currencyScale[currency] ?? 1;
  const floor = scale >= 100 ? expected / 20 : expected / 12;

  return value >= floor && value <= expected * 12;
}

/**
 * Picks the niche with the most supporting evidence, not simply the first one
 * listed. A single shared keyword should not outrank a niche the prompt names
 * several times — "small chops and party jollof" is catering even though
 * "owambe" also appears in the apparel vocabulary.
 */
function matchNiche(lower: string): NicheProfile {
  const scored = nicheProfiles
    .map((niche) => ({
      niche,
      hits: niche.seeds.filter((seed) => seed.match.test(lower)).length,
      index: lower.search(niche.match),
    }))
    .filter((entry) => entry.index >= 0)
    .sort((a, b) => b.hits - a.hits || a.index - b.index);

  return scored[0]?.niche ?? genericNiche;
}

function detectTone(lower: string): StoreTone {
  if (
    /(luxur|premium|exclusive|elegant|classy|\brich\b|high[- ]end|sophisticat)/.test(
      lower,
    )
  )
    return "luxury";
  if (/(playful|\bfun\b|colou?rful|friendly|cheerful|vibrant|\bsoft\b)/.test(lower))
    return "playful";
  if (/(minimal|clean|simple|sleek|neat)/.test(lower)) return "minimal";
  if (/(bold|energetic|street|edgy|confident)/.test(lower)) return "bold";
  return "modern";
}

/**
 * The audience is whoever the merchant mentions first — they lead with who they
 * are selling to, and later words like "tailoring measurements" are detail, not
 * a change of target.
 */
function detectAudience(lower: string): string {
  const earliest = audienceRules
    .map((rule) => ({ rule, index: lower.search(rule.match) }))
    .filter((entry) => entry.index >= 0)
    .sort((a, b) => a.index - b.index)[0];

  if (earliest) return earliest.rule.label;

  return (
    weakAudienceRules.find((rule) => rule.match.test(lower))?.label ??
    "General shoppers"
  );
}

function detectRegion(
  lower: string,
): { label: string; currency?: string } | null {
  return regionRules.find((rule) => rule.match.test(lower)) ?? null;
}

function detectCurrency(
  lower: string,
  region: { currency?: string } | null,
): string {
  const explicit = currencyRules.find((rule) => rule.match.test(lower));
  if (explicit) return explicit.code;
  return region?.currency ?? "USD";
}

/**
 * Colour words that are part of a product name rather than a palette request.
 * "black soap" and "gold plated jewellery" describe stock, not brand colours.
 */
const merchandisePhrase =
  /\b(?:black|white|gold(?:en)?|silver|red|green|brown|cream|coral|rose|blue|purple|grey|gray)\s+(?:plated?|soap|butter|beads?|jewell?ery|jewel|chains?|oils?|pepper|rice|\btea\b|fish|meat|wine|card|market|wrapper|lace|hair|wig)\b/g;

/** Colours in the order the merchant wrote them — the first is the lead hue. */
function detectColors(lower: string): string[] {
  // Blanked rather than removed so the remaining colour positions stay accurate.
  const text = lower.replace(merchandisePhrase, (match) =>
    " ".repeat(match.length),
  );

  const found: { hex: string; index: number }[] = [];

  for (const entry of colorLexicon) {
    const index = text.search(entry.match);
    if (index < 0) continue;
    if (found.some((seen) => seen.hex === entry.hex)) continue;
    found.push({ hex: entry.hex, index });
  }

  return found
    .sort((a, b) => a.index - b.index)
    .slice(0, 3)
    .map((entry) => entry.hex);
}

/** Goods the merchant named, in the order they wrote them. */
function detectMentionedGoods(lower: string, niche: NicheProfile): string[] {
  return niche.seeds
    .map((seed) => ({ seed, index: lower.search(seed.match) }))
    .filter((entry) => entry.index >= 0)
    .sort((a, b) => a.index - b.index)
    .map((entry) => entry.seed.name);
}

/**
 * Orders a niche's seeds so the items the merchant actually named come first,
 * then pads with the rest of the niche so there are always five products.
 */
export function selectSeeds(
  prompt: string,
  niche: NicheProfile,
  count = 5,
): NicheSeed[] {
  const lower = prompt.toLowerCase();

  const matched = niche.seeds
    .map((seed, order) => ({ seed, order, index: lower.search(seed.match) }))
    .filter((entry) => entry.index >= 0)
    .sort((a, b) => a.index - b.index || a.order - b.order)
    .map((entry) => entry.seed);

  const rest = niche.seeds.filter((seed) => !matched.includes(seed));

  return [...matched, ...rest].slice(0, count);
}

export function analyzePrompt(prompt: string): PromptBrief {
  const lower = prompt.toLowerCase();
  const niche = matchNiche(lower);
  const region = detectRegion(lower);

  return {
    prompt,
    niche,
    storeCategory: niche.storeCategory,
    productCategory: niche.productCategory,
    templateKey: niche.templateKey ?? "luxury-fashion",
    tone: detectTone(lower),
    audience: detectAudience(lower),
    region: region?.label ?? null,
    currency: detectCurrency(lower, region),
    colors: detectColors(lower),
    mentionedGoods: detectMentionedGoods(lower, niche),
  };
}

export { nicheProfiles, genericNiche };
