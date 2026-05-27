import type { StorefrontProps } from "./types";
import {
  FeaturesGrid,
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  SocialProofStrip,
  TestimonialCards,
} from "./shared";
import type { CustomTemplateContent } from "@autostore/shared-types";

const templateStyleMap = {
  editorial: {
    wrapper: "min-h-screen text-slate-950",
    background:
      "radial-gradient(circle at top left, color-mix(in srgb, var(--secondary) 18%, white), transparent 32%), radial-gradient(circle at top right, color-mix(in srgb, var(--primary) 14%, white), transparent 26%), linear-gradient(180deg, #fff, color-mix(in srgb, var(--secondary) 10%, white))",
    heroGrid: "lg:grid-cols-[1.05fr_0.95fr]",
    heroCard:
      "rounded-[calc(var(--radius)+0.75rem)] border border-white/70 bg-white/90 p-5 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur",
    accentCard:
      "mt-10 rounded-[calc(var(--radius)+0.75rem)] p-5 text-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)]",
    calloutTone: "bg-white/85 text-slate-950",
  },
  split: {
    wrapper: "min-h-screen text-white",
    background:
      "linear-gradient(135deg, color-mix(in srgb, var(--primary) 34%, #0f172a), #020617 55%, color-mix(in srgb, var(--secondary) 18%, #0f172a))",
    heroGrid: "lg:grid-cols-[0.9fr_1.1fr]",
    heroCard:
      "rounded-[calc(var(--radius)+0.75rem)] border border-white/10 bg-white/8 p-5 backdrop-blur",
    accentCard:
      "rounded-[calc(var(--radius)+0.75rem)] p-5 text-white shadow-[0_24px_70px_-36px_rgba(15,23,42,0.6)]",
    calloutTone: "bg-white/10 text-white",
  },
  gallery: {
    wrapper: "min-h-screen text-slate-950",
    background:
      "radial-gradient(circle at top right, color-mix(in srgb, var(--accent) 18%, white), transparent 28%), linear-gradient(180deg, #fff, color-mix(in srgb, var(--secondary) 8%, white))",
    heroGrid: "lg:grid-cols-[0.95fr_1.05fr]",
    heroCard:
      "rounded-[calc(var(--radius)+0.75rem)] border border-slate-200 bg-white p-5 shadow-[0_28px_72px_-42px_rgba(15,23,42,0.35)]",
    accentCard:
      "rounded-[calc(var(--radius)+0.75rem)] p-5 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.24)]",
    calloutTone: "bg-slate-950 text-white",
  },
} as const;

const defaultContent: CustomTemplateContent = {
  featuredProductsEyebrow: "Featured products",
  featuredProductsTitle: "Shaped around the custom template structure",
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
        "Switching to a custom template does not change the underlying products.",
    },
  ],
  testimonialsEyebrow: "Merchant feedback",
  testimonialsTitle: "A warmer, more premium feel for storefronts",
  newsletterTitle: "Keep shoppers coming back with your custom storefront",
  faqEyebrow: "FAQ",
  faqTitle: "Answers for shoppers before they buy",
};

function resolveTemplateStyle(style?: string | null) {
  if (style === "split" || style === "gallery") return style;

  return "editorial";
}

function resolveCustomTemplateContent(
  content?: CustomTemplateContent,
): CustomTemplateContent {
  return {
    ...defaultContent,
    ...content,
    categoriesFeatures: content?.categoriesFeatures?.length
      ? content.categoriesFeatures
      : defaultContent.categoriesFeatures,
  };
}

export function CustomStoreTemplate({ store, products }: StorefrontProps) {
  const template = store.customTemplate ?? {
    name: `${store.businessName} custom template`,
    description: `A tailored storefront created by ${store.businessName}.`,
    hero: store.hero,
    theme: store.theme,
    content: defaultContent,
    layout: store.layout,
  };
  const content = resolveCustomTemplateContent(template.content);

  const themeStyle = getThemeStyle(template.theme);
  const sections = template.layout?.sections ?? store.layout?.sections ?? [];
  const templateStyle = resolveTemplateStyle(template.layout?.templateStyle);
  const styleVariant = templateStyleMap[templateStyle];
  const productCardStyle = resolveCardStyle(
    template.layout?.productCardStyle ?? store.layout?.productCardStyle,
  );

  return (
    <div
      className={styleVariant.wrapper}
      style={{
        ...themeStyle,
        background: styleVariant.background,
      }}
    >
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-72"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--primary) 18%, transparent), transparent)",
          }}
        />
        <div
          className={`relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:items-center lg:py-28 ${styleVariant.heroGrid}`}
        >
          <div className="space-y-6">
            <div
              className="inline-flex w-fit rounded-full border bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              {template.name}
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              {template.hero.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              {template.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--primary)" }}
              >
                {template.hero.ctaText}
              </button>
              <button
                className="rounded-full border bg-white px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                style={{
                  borderColor: "var(--secondary)",
                  color: "var(--secondary)",
                }}
              >
                Edit this template
              </button>
            </div>
            <p className="max-w-2xl text-sm text-slate-500">
              {template.description}
            </p>
          </div>

          {templateStyle === "editorial" ? (
            <div className="grid gap-5 md:grid-cols-2">
              <div className={styleVariant.heroCard}>
                <div
                  className="h-80 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 35%, white), color-mix(in srgb, var(--primary) 45%, white))",
                  }}
                />
                <div className="mt-4 text-lg font-semibold">Brand system</div>
                <div className="mt-1 text-sm text-slate-500">
                  Theme, layout, and hero copy are all saved as part of the
                  template.
                </div>
              </div>
              <div
                className={styleVariant.accentCard}
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 42%, #0f172a), #0f172a)",
                }}
              >
                <div
                  className="h-96 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--accent), var(--secondary))",
                  }}
                />
                <div className="mt-4 text-lg font-semibold">
                  Reusable for the current store only
                </div>
                <div className="mt-1 text-sm text-white/70">
                  The saved configuration is applied to this merchant’s
                  storefront.
                </div>
              </div>
            </div>
          ) : templateStyle === "split" ? (
            <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
              <div
                className={styleVariant.accentCard}
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 38%, #0f172a), #020617)",
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={styleVariant.heroCard}>
                    <div className="text-xs uppercase tracking-[0.2em] text-white/55">
                      Storefront mood
                    </div>
                    <div className="mt-4 text-2xl font-semibold">
                      Contrast-driven layouts for premium focus
                    </div>
                  </div>
                  <div className={styleVariant.heroCard}>
                    <div className="text-xs uppercase tracking-[0.2em] text-white/55">
                      Editable blocks
                    </div>
                    <div className="mt-4 text-2xl font-semibold">
                      Change the sections without losing the look
                    </div>
                  </div>
                </div>
                <div
                  className="mt-5 h-72 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, color-mix(in srgb, var(--accent) 70%, #fff), color-mix(in srgb, var(--secondary) 42%, #0f172a))",
                  }}
                />
              </div>
              <div className={styleVariant.heroCard}>
                <div className="text-xs uppercase tracking-[0.22em] text-white/55">
                  Split-screen canvas
                </div>
                <div className="mt-4 text-lg font-semibold text-white">
                  Built to feel more cinematic, with stronger contrast and
                  spacing.
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["Primary", "Accent", "Secondary", "Radius"].map((label) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                        {label}
                      </div>
                      <div className="mt-3 h-10 rounded-xl bg-white/10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className={styleVariant.heroCard}>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Gallery view
                </div>
                <div className="mt-4 text-2xl font-semibold">
                  A more magazine-like, modular presentation
                </div>
                <div className="mt-3 text-sm leading-6 text-slate-500">
                  Better for stores that want a curated content wall instead of
                  a standard landing page.
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Layout
                    </div>
                    <div className="mt-2 text-sm font-semibold text-slate-900">
                      Flexible section ordering
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Cards
                    </div>
                    <div className="mt-2 text-sm font-semibold text-slate-900">
                      Premium product surfaces
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className={styleVariant.heroCard}>
                  <div
                    className="h-56 rounded-[calc(var(--radius)+0.25rem)]"
                    style={{
                      background:
                        "linear-gradient(180deg, color-mix(in srgb, var(--accent) 38%, white), color-mix(in srgb, var(--primary) 50%, white))",
                    }}
                  />
                  <div className="mt-4 text-lg font-semibold">Feature one</div>
                </div>
                <div className={styleVariant.heroCard}>
                  <div
                    className="h-56 rounded-[calc(var(--radius)+0.25rem)]"
                    style={{
                      background:
                        "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 38%, white), color-mix(in srgb, var(--accent) 35%, white))",
                    }}
                  />
                  <div className="mt-4 text-lg font-semibold">Feature two</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {sections
        .filter((section) => section !== "hero")
        .map((section) => {
          switch (section) {
            case "featuredProducts":
              return (
                <section key={section} className="mx-auto max-w-7xl px-6 py-12">
                  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div
                        className="text-sm uppercase tracking-[0.2em]"
                        style={{ color: "var(--accent)" }}
                      >
                        {content.featuredProductsEyebrow}
                      </div>
                      <h2 className="mt-2 text-3xl font-semibold">
                        {templateStyle === "split"
                          ? "A sharper split-screen product block"
                          : templateStyle === "gallery"
                            ? "A gallery-style product wall"
                            : content.featuredProductsTitle}
                      </h2>
                    </div>
                    <div
                      className={`rounded-full px-4 py-2 text-sm font-medium ${styleVariant.calloutTone}`}
                    >
                      {template.layout?.templateStyle ?? "editorial"} style
                    </div>
                  </div>
                  <ProductGrid
                    products={products}
                    cardStyle={productCardStyle}
                  />
                </section>
              );

            case "categories":
              return (
                <section key={section} className="mx-auto max-w-7xl px-6 py-12">
                  <FeaturesGrid features={[...content.categoriesFeatures]} />
                </section>
              );

            case "testimonials":
              return (
                <section key={section} className="mx-auto max-w-7xl px-6 py-12">
                  <div className="mb-8">
                    <div
                      className="text-sm uppercase tracking-[0.2em]"
                      style={{ color: "var(--accent)" }}
                    >
                      {content.testimonialsEyebrow}
                    </div>
                    <h2 className="mt-2 text-3xl font-semibold">
                      {content.testimonialsTitle}
                    </h2>
                  </div>
                  <TestimonialCards />
                </section>
              );

            case "newsletter":
              return (
                <section key={section} className="mx-auto max-w-7xl px-6 py-16">
                  <NewsletterBlock title={content.newsletterTitle} />
                </section>
              );

            case "faq":
              return (
                <section key={section} className="mx-auto max-w-7xl px-6 py-12">
                  <div className="mb-8">
                    <div
                      className="text-sm uppercase tracking-[0.2em]"
                      style={{ color: "var(--accent)" }}
                    >
                      {content.faqEyebrow}
                    </div>
                    <h2 className="mt-2 text-3xl font-semibold">
                      {content.faqTitle}
                    </h2>
                  </div>
                  <SocialProofStrip />
                </section>
              );

            default:
              return null;
          }
        })}
    </div>
  );
}
