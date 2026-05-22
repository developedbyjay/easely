import type { StorefrontProps } from "./types";
import {
  resolveTemplateContent,
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  SocialProofStrip,
  TestimonialCards,
} from "./shared";

const furnitureShell = {
  background:
    "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 22%, #faf7f2), #fff 58%, color-mix(in srgb, var(--primary) 16%, #f5efe7))",
};

export function HomeFurnitureTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);
  const content = resolveTemplateContent(store.content);

  return (
    <div
      className="min-h-screen text-stone-900"
      style={{
        ...themeStyle,
        background: furnitureShell.background,
      }}
    >
      {sections.includes("hero") ? (
        <section className="relative overflow-hidden border-b border-stone-200">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top right, color-mix(in srgb, var(--secondary) 30%, transparent), transparent 32%), radial-gradient(circle at bottom left, color-mix(in srgb, var(--primary) 25%, transparent), transparent 35%)",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-28">
            <div>
              <div
                className="mb-5 inline-flex rounded-full border bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.22em]"
                style={{
                  borderColor: "var(--secondary)",
                  color: "var(--secondary)",
                }}
              >
                Room story editorial
              </div>
              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
                {store.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
                {store.hero.subtitle}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button
                  className="rounded-full px-6 py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  {store.hero.ctaText}
                </button>
                <button
                  className="rounded-full border bg-white px-6 py-3 text-sm font-semibold"
                  style={{
                    borderColor: "var(--secondary)",
                    color: "var(--secondary)",
                  }}
                >
                  Explore room sets
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[calc(var(--radius)+0.75rem)] border border-white bg-white p-5 shadow-[0_24px_60px_-34px_rgba(68,52,38,0.22)]">
                <div
                  className="h-80 rounded-[calc(var(--radius)+0.2rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 35%, white), color-mix(in srgb, var(--primary) 45%, white))",
                  }}
                />
                <div className="mt-4 text-xs uppercase tracking-[0.22em] text-stone-400">
                  Living zone
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Spacious, lifestyle-led layout
                </div>
              </div>
              <div
                className="mt-10 rounded-[calc(var(--radius)+0.75rem)] border border-stone-900/10 p-5 text-white shadow-[0_24px_60px_-34px_rgba(68,52,38,0.3)]"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 42%, #111), #111)",
                }}
              >
                <div
                  className="h-96 rounded-[calc(var(--radius)+0.2rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--primary), var(--accent))",
                  }}
                />
                <div className="mt-4 text-xs uppercase tracking-[0.22em] text-white/55">
                  Material palette
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Built for premium furniture catalogs
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.includes("testimonials") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <SocialProofStrip />
        </section>
      ) : null}

      {sections.includes("featuredProducts") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8">
            <div className="text-sm uppercase tracking-[0.2em] text-stone-500">
              {content.featuredProductsEyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              {content.featuredProductsTitle}
            </h2>
          </div>
          <div className="mb-8">
            <div
              className="text-sm uppercase tracking-[0.2em]"
              style={{ color: "var(--secondary)" }}
            >
              {content.featuredProductsEyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              {content.featuredProductsTitle}
            </h2>
          </div>
          <ProductGrid products={products} cardStyle={productCardStyle} />
        </section>
      ) : null}

      {sections.includes("testimonials") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8">
            <div
              className="text-sm uppercase tracking-[0.2em]"
              style={{ color: "var(--secondary)" }}
            >
              {content.testimonialsEyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              {content.testimonialsTitle}
            </h2>
          </div>
          <TestimonialCards />
        </section>
      ) : null}

      {sections.includes("newsletter") ? (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <NewsletterBlock title={content.newsletterTitle} />
        </section>
      ) : null}
    </div>
  );
}
