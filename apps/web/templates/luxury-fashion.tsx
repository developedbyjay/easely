import type { StorefrontProps } from "./types";
import {
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
  SocialProofStrip,
} from "./shared";

const luxuryShell = {
  background:
    "linear-gradient(180deg, color-mix(in srgb, var(--primary) 36%, #050505), #050505 58%, color-mix(in srgb, var(--secondary) 18%, #050505))",
};

export function LuxuryFashionTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);

  return (
    <div
      className="min-h-screen text-white"
      style={{
        ...themeStyle,
        background: luxuryShell.background,
      }}
    >
      {sections.includes("hero") ? (
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top right, color-mix(in srgb, var(--accent) 25%, transparent), transparent 35%), radial-gradient(circle at left, color-mix(in srgb, var(--secondary) 25%, transparent), transparent 32%)",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:py-28">
            <div>
              <div
                className="mb-6 inline-flex rounded-full border bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70"
                style={{ borderColor: "var(--accent)" }}
              >
                Runway issue
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">
                {store.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                {store.hero.subtitle}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button
                  className="rounded-full px-6 py-3 text-sm font-semibold text-slate-950"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  {store.hero.ctaText}
                </button>
                <button
                  className="rounded-full border px-6 py-3 text-sm font-semibold text-white"
                  style={{ borderColor: "var(--secondary)" }}
                >
                  View lookbook
                </button>
              </div>
              <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8 text-sm">
                <div>
                  <div className="text-2xl font-semibold">120+</div>
                  <div className="mt-1 text-white/60">New season arrivals</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold">4.9/5</div>
                  <div className="mt-1 text-white/60">
                    Average merchant styling
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-semibold">24h</div>
                  <div className="mt-1 text-white/60">
                    Typical launch turnaround
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-[calc(var(--radius)+0.75rem)] border border-white/10 bg-white/8 p-5 backdrop-blur">
                <div
                  className="h-80 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 35%, #111), #111)",
                  }}
                />
                <div className="mt-4 text-xs uppercase tracking-[0.24em] text-white/45">
                  Lookbook page
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Editorial-ready styling
                </div>
                <div className="mt-2 text-sm text-white/60">
                  Large visual storytelling blocks and elevated product spacing.
                </div>
              </div>
              <div
                className="mt-12 rounded-[calc(var(--radius)+0.75rem)] border border-white/10 p-5"
                style={{
                  background:
                    "linear-gradient(180deg, color-mix(in srgb, var(--accent) 22%, transparent), color-mix(in srgb, var(--accent) 8%, transparent))",
                }}
              >
                <div
                  className="h-96 rounded-[calc(var(--radius)+0.25rem)]"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--accent), var(--primary))",
                  }}
                />
                <div className="mt-4 text-xs uppercase tracking-[0.24em] text-white/45">
                  Atelier card
                </div>
                <div className="mt-2 text-lg font-semibold text-white">
                  Premium visual rhythm
                </div>
                <div className="mt-2 text-sm text-white/70">
                  Designed for fashion, luxury, and curated capsule collections.
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {sections.includes("testimonials") ? (
        <section className="mx-auto max-w-7xl px-6 py-14">
          <SocialProofStrip />
        </section>
      ) : null}

      {sections.includes("featuredProducts") ? (
        <section className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div
                className="text-sm uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                Featured pieces
              </div>
              <h2 className="mt-2 text-3xl font-semibold">
                Modern silhouettes, premium finish
              </h2>
            </div>
            <div className="text-sm text-white/60">
              Curated for {store.targetAudience.toLowerCase()}
            </div>
          </div>
          <ProductGrid products={products} cardStyle={productCardStyle} />
        </section>
      ) : null}

      {sections.includes("categories") ? (
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="mb-6">
            <div className="text-sm uppercase tracking-[0.2em] text-white/45">
              Collections
            </div>
            <h2 className="mt-2 text-3xl font-semibold text-white">
              Curated wardrobe chapters
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {["Outerwear", "Essentials", "Statement Footwear"].map((item) => (
              <div
                key={item}
                className="rounded-[calc(var(--radius)+0.75rem)] border bg-white/5 p-8 backdrop-blur"
                style={{ borderColor: "var(--secondary)" }}
              >
                <div className="text-sm uppercase tracking-[0.22em] text-white/50">
                  Collection
                </div>
                <div className="mt-4 text-2xl font-semibold">{item}</div>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Elevated essentials designed to anchor a strong seasonal
                  storefront presentation.
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {sections.includes("newsletter") ? (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <NewsletterBlock title="Receive exclusive edits and private drops" />
        </section>
      ) : null}
    </div>
  );
}
