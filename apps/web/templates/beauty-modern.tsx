import type { StorefrontProps } from "./types";
import {
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  TestimonialCards,
} from "./shared";

export function BeautyModernTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);

  return (
    <div
      className="min-h-screen text-slate-900"
      style={{
        ...themeStyle,
        background:
          "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 18%, white), #fff, color-mix(in srgb, var(--primary) 18%, white))",
      }}
    >
      {sections.includes("hero") ? (
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 30%, transparent), transparent 42%), radial-gradient(circle at bottom right, color-mix(in srgb, var(--secondary) 30%, transparent), transparent 45%)",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
            <div className="flex flex-col justify-center">
              <div
                className="mb-5 inline-flex w-fit rounded-full border bg-white/90 px-4 py-2 text-xs uppercase tracking-[0.25em]"
                style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
              >
                Glow ritual
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
                {store.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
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
                  Discover routine
                </button>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div
                className="rounded-[calc(var(--radius)+0.75rem)] bg-white p-6"
                style={{
                  boxShadow:
                    "0 30px 80px -30px color-mix(in srgb, var(--primary) 45%, transparent)",
                }}
              >
                <div
                  className="h-96 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 40%, white), color-mix(in srgb, var(--primary) 55%, white))",
                  }}
                />
                <div className="mt-5 text-lg font-semibold">
                  Soft luxury presentation
                </div>
                <div className="mt-2 text-sm text-slate-500">
                  High-whitespace design with an editorial beauty feel.
                </div>
              </div>
              <div
                className="mt-10 rounded-[calc(var(--radius)+0.75rem)] p-6 text-white"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 35%, #111), #111)",
                  boxShadow:
                    "0 30px 80px -30px color-mix(in srgb, var(--secondary) 35%, transparent)",
                }}
              >
                <div
                  className="h-72 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--primary), var(--secondary))",
                  }}
                />
                <div className="mt-5 text-lg font-semibold">
                  Routine-first merchandising
                </div>
                <div className="mt-2 text-sm text-white/65">
                  Perfect for skincare, cosmetics, and premium fragrance
                  catalogs.
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.includes("featuredProducts") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8">
            <div
              className="text-sm uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              Best sellers
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              Curated essentials for a refined everyday routine
            </h2>
          </div>
          <ProductGrid products={products} cardStyle={productCardStyle} />
        </section>
      ) : null}

      {sections.includes("categories") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              "Hydration-focused formulas and skin barrier support.",
              "Soft glam, elevated packaging, and campaign-ready display.",
              "Merchandising designed to spotlight bundles and hero SKUs.",
            ].map((text, index) => (
              <div
                key={index}
                className="rounded-[calc(var(--radius)+0.5rem)] border bg-white p-6 shadow-sm"
                style={{ borderColor: "var(--secondary)" }}
              >
                <div
                  className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]"
                  style={{ color: "var(--accent)" }}
                >
                  Why it works
                </div>
                <p className="text-sm leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {sections.includes("testimonials") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8">
            <div
              className="text-sm uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              Loved by merchants
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              Beauty storefronts with instant polish
            </h2>
          </div>
          <TestimonialCards />
        </section>
      ) : null}

      {sections.includes("newsletter") ? (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <NewsletterBlock title="Get new launches, rituals, and limited drops" />
        </section>
      ) : null}
    </div>
  );
}
