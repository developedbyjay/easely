import type { StorefrontProps } from "./types";
import {
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  TestimonialCards,
} from "./shared";

export function OrganicGroceryTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);

  return (
    <div
      className="min-h-screen text-slate-900"
      style={{
        ...themeStyle,
        background:
          "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 20%, #f7fff6), #ffffff)",
      }}
    >
      {sections.includes("hero") ? (
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top left, color-mix(in srgb, var(--primary) 25%, transparent), transparent 30%), radial-gradient(circle at bottom right, color-mix(in srgb, var(--accent) 25%, transparent), transparent 35%)",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-28">
            <div>
              <div
                className="mb-5 inline-flex rounded-full border bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.22em]"
                style={{
                  borderColor: "var(--primary)",
                  color: "var(--primary)",
                }}
              >
                Fresh. Clean. Curated.
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
                {store.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                {store.hero.subtitle}
              </p>
              <div className="mt-10 flex gap-4">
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
                  Browse categories
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[calc(var(--radius)+0.75rem)] bg-white p-5">
                <div
                  className="h-72 rounded-[calc(var(--radius)+0.2rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 35%, white), color-mix(in srgb, var(--primary) 40%, white))",
                  }}
                />
                <div className="mt-4 text-lg font-semibold">
                  Produce-first design
                </div>
              </div>
              <div
                className="mt-10 rounded-[calc(var(--radius)+0.75rem)] p-5 text-white"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 50%, #0f172a), #0f172a)",
                }}
              >
                <div
                  className="h-96 rounded-[calc(var(--radius)+0.2rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--primary), var(--accent))",
                  }}
                />
                <div className="mt-4 text-lg font-semibold">
                  Wellness and pantry storytelling
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.includes("categories") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              "Seasonal produce",
              "Nourishing pantry staples",
              "Small-batch healthy snacks",
              "Wellness-led essentials",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[calc(var(--radius)+0.35rem)] border bg-white p-5 text-sm font-medium text-slate-700 shadow-sm"
                style={{ borderColor: "var(--secondary)" }}
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {sections.includes("featuredProducts") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8">
            <div
              className="text-sm uppercase tracking-[0.2em]"
              style={{ color: "var(--primary)" }}
            >
              Featured selection
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              Everyday grocery, merchandised with lifestyle appeal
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
              style={{ color: "var(--primary)" }}
            >
              Merchant feedback
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              A warmer, more premium feel for grocery storefronts
            </h2>
          </div>
          <TestimonialCards />
        </section>
      ) : null}

      {sections.includes("newsletter") ? (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <NewsletterBlock title="Fresh arrivals, pantry drops, and seasonal offers" />
        </section>
      ) : null}
    </div>
  );
}
