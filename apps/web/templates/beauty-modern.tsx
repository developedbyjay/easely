import type { StorefrontProps } from "./types";
import {
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  TestimonialCards,
} from "./shared";

const beautyShell = {
  background:
    "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 16%, white), #fff 52%, color-mix(in srgb, var(--primary) 14%, white))",
};

export function BeautyModernTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);

  return (
    <div
      className="min-h-screen text-slate-900"
      style={{
        ...themeStyle,
        background: beautyShell.background,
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
          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:py-28">
            <div className="flex flex-col justify-center">
              <div
                className="mb-5 inline-flex w-fit rounded-full border bg-white/90 px-4 py-2 text-xs uppercase tracking-[0.25em]"
                style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
              >
                Beauty ritual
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
                      "radial-gradient(circle at top, color-mix(in srgb, var(--accent) 24%, white), transparent 34%), linear-gradient(180deg, color-mix(in srgb, var(--secondary) 38%, white), color-mix(in srgb, var(--primary) 45%, white))",
                  }}
                />
                <div className="mt-5 text-xs uppercase tracking-[0.22em] text-slate-400">
                  Skin story
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Soft luxury presentation
                </div>
                <div className="mt-2 text-sm text-slate-500">
                  High-whitespace editorial framing for beauty and fragrance.
                </div>
              </div>
              <div
                className="mt-10 rounded-[calc(var(--radius)+0.75rem)] border border-white/60 p-6 text-white"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 28%, #111), #0f172a)",
                }}
              >
                <div
                  className="h-72 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--primary), var(--accent))",
                  }}
                />
                <div className="mt-5 text-xs uppercase tracking-[0.22em] text-white/50">
                  Routine stack
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Routine-first merchandising
                </div>
                <div className="mt-2 text-sm text-white/65">
                  Perfect for skincare, cosmetics, and premium fragrance.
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
          <div className="mb-6">
            <div className="text-sm uppercase tracking-[0.2em] text-pink-500">
              Treatment zones
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              Soft-focus blocks for skin-first storytelling
            </h2>
          </div>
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
