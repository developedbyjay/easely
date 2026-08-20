/* eslint-disable no-console */

import { generateStoreBlueprint } from "../src/services/store.blueprint";
import { generateProductsForStore } from "../src/services/product.blueprint";

const prompts = [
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

const only = process.argv[2] ? Number(process.argv[2]) : null;
const selected = only === null ? prompts : [prompts[only]];

async function main() {
  for (const prompt of selected) {
    const generated = await generateStoreBlueprint(prompt);
    const products = await generateProductsForStore(generated);
    const { blueprint, brief } = generated;

    console.log("\n" + "=".repeat(100));
    console.log("PROMPT  " + prompt);
    console.log("-".repeat(100));
    console.log(`NAME    ${blueprint.businessName}  (/${blueprint.slug})`);
    console.log(
      `SETUP   niche=${brief.niche.key} category=${blueprint.category} tone=${blueprint.tone} template=${blueprint.templateKey} currency=${blueprint.currency}`,
    );
    console.log(`AUDIENCE ${blueprint.targetAudience} | region=${brief.region}`);
    console.log(
      `THEME   ${blueprint.theme.primaryColor} / ${blueprint.theme.secondaryColor} / ${blueprint.theme.accentColor}  font=${blueprint.theme.fontFamily}`,
    );
    console.log(`HERO    "${blueprint.hero.title}" — ${blueprint.hero.subtitle} [${blueprint.hero.ctaText}]`);
    console.log(`COPY    ${blueprint.content?.featuredProductsTitle}`);
    console.log(`        ${blueprint.content?.categoriesEyebrow}`);
    console.log(`        ${blueprint.content?.categoriesFeatures[0]?.title}: ${blueprint.content?.categoriesFeatures[0]?.description}`);
    console.log(`        newsletter: ${blueprint.content?.newsletterTitle}`);
    console.log("PRODUCTS");
    for (const product of products) {
      console.log(
        `  - ${product.name} | ${product.currency} ${product.price} | ${product.category}/${product.productType} | stock ${product.stock} | ${product.badge.join(",") || "-"}`,
      );
      console.log(`      ${product.description}`);
      console.log(`      img: ${product.images[0]?.slice(0, 90)}`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
