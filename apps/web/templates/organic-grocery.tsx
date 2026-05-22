import type { StorefrontProps } from "./types";
import {
  resolveTemplateContent,
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  TestimonialCards,
} from "./shared";

const groceryShell = {
  background:
    "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 24%, #f7fff6), #ffffff 60%, color-mix(in srgb, var(--primary) 10%, #f8fff7))",
};

export function OrganicGroceryTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);
  const content = resolveTemplateContent(store.content);

  return (
    <div
      className="min-h-screen text-slate-900"
      style={{
        ...themeStyle,
        background: groceryShell.background,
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
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
            <div>
              <div
                className="mb-5 inline-flex rounded-full border bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.22em]"
                style={{
                  borderColor: "var(--primary)",
                  color: "var(--primary)",
                }}
              >
                Fresh market editorial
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
              <div className="rounded-[calc(var(--radius)+0.75rem)] border border-white bg-white p-5 shadow-[0_24px_60px_-34px_rgba(22,101,52,0.25)]">
                <div
                  className="h-72 rounded-[calc(var(--radius)+0.2rem)]"
                  style={{
                    background:
                      "radial-gradient(circle at top, color-mix(in srgb, var(--primary) 18%, white), transparent 34%), linear-gradient(180deg, color-mix(in srgb, var(--secondary) 35%, white), color-mix(in srgb, var(--primary) 40%, white))",
                  }}
                />
                <div className="mt-4 text-xs uppercase tracking-[0.22em] text-emerald-600">
                  Pantry card
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Produce-first design
                </div>
              </div>
              <div
                className="mt-10 rounded-[calc(var(--radius)+0.75rem)] border border-emerald-950/10 p-5 text-white shadow-[0_24px_60px_-34px_rgba(22,101,52,0.35)]"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 52%, #0f172a), #0f172a)",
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
                  Weekly basket
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Wellness and pantry storytelling
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.includes("categories") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-6">
            <div className="text-sm uppercase tracking-[0.2em] text-emerald-600">
              {content.categoriesEyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-semibold">
              A lighter grid built for grocery browsing
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {content.categoriesFeatures.map((item) => (
              <div
                key={item.title}
                className="rounded-[calc(var(--radius)+0.35rem)] border bg-white p-5 text-sm font-medium text-slate-700 shadow-sm"
                style={{ borderColor: "var(--secondary)" }}
              >
                <div className="font-semibold text-slate-900">{item.title}</div>
                <div className="mt-2 text-sm font-normal leading-6 text-slate-600">
                  {item.description}
                </div>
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
              style={{ color: "var(--primary)" }}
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
