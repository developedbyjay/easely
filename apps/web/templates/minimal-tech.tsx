import type { StorefrontProps } from "./types";
import {
  resolveTemplateContent,
  getThemeStyle,
  NewsletterBlock,
  ProductGrid,
  resolveCardStyle,
} from "./shared";

const techShell = {
  background:
    "radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 20%, transparent), transparent 34%), linear-gradient(180deg, color-mix(in srgb, var(--primary) 32%, #020617), #020617)",
};

export function MinimalTechTemplate({ store, products }: StorefrontProps) {
  const themeStyle = getThemeStyle(store.theme);
  const sections = store.layout?.sections ?? [];
  const productCardStyle = resolveCardStyle(store.layout?.productCardStyle);
  const content = resolveTemplateContent(store.content);

  return (
    <div
      className="min-h-screen text-white"
      style={{
        ...themeStyle,
        background: techShell.background,
      }}
    >
      {sections.includes("hero") ? (
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 30%, transparent), transparent 35%), radial-gradient(circle at right, color-mix(in srgb, var(--secondary) 25%, transparent), transparent 30%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <div
                  className="mb-5 inline-flex rounded-full border bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em]"
                  style={{
                    borderColor: "var(--accent)",
                    color: "var(--accent)",
                  }}
                >
                  {content.featuredProductsEyebrow}
                </div>
                <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
                  {store.hero.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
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
                    className="rounded-full border px-6 py-3 text-sm font-semibold"
                    style={{ borderColor: "var(--secondary)" }}
                  >
                    Browse all
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[calc(var(--radius)+0.25rem)] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div
                    className="h-44 rounded-[var(--radius)]"
                    style={{
                      background:
                        "linear-gradient(180deg, color-mix(in srgb, var(--secondary) 20%, #1e293b), #0f172a)",
                    }}
                  />
                  <div className="mt-4 text-xs uppercase tracking-[0.24em] text-white/45">
                    In stock now
                  </div>
                  <div className="mt-2 text-base font-semibold">
                    {store.businessName}
                  </div>
                </div>
                <div
                  className="rounded-[calc(var(--radius)+0.25rem)] border p-5"
                  style={{
                    borderColor: "var(--accent)",
                    background:
                      "color-mix(in srgb, var(--accent) 15%, transparent)",
                  }}
                >
                  <div
                    className="h-60 rounded-[var(--radius)]"
                    style={{
                      background:
                        "linear-gradient(180deg, var(--accent), var(--primary))",
                    }}
                  />
                  <div className="mt-4 text-xs uppercase tracking-[0.24em] text-cyan-50/70">
                    Why shop with us
                  </div>
                  <div className="mt-2 text-base font-semibold text-cyan-50">
                    {content.categoriesFeatures[0]?.title}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-4">
              {[
                ["Low clutter", "Streamlined product hierarchy"],
                ["Fast reading", "Strong typographic spacing"],
                ["High trust", "Review, FAQ, and support slots"],
                ["Modern", "Perfect for gadgets and accessories"],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-[calc(var(--radius)+0.15rem)] border border-white/10 bg-white/5 p-5"
                >
                  <div className="text-sm font-semibold">{title}</div>
                  <div className="mt-2 text-sm text-slate-400">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {sections.includes("featuredProducts") ? (
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <div
                className="text-sm uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                {content.featuredProductsEyebrow}
              </div>
              <h2 className="mt-2 text-3xl font-semibold">
                {content.featuredProductsTitle}
              </h2>
            </div>
          </div>
          <ProductGrid products={products} cardStyle={productCardStyle} />
        </section>
      ) : null}

      {sections.includes("faq") ? (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="rounded-[calc(var(--radius)+0.75rem)] border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div
              className="mb-6 text-sm uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              {content.faqEyebrow}
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                [
                  "Can I switch templates later?",
                  "Yes. Your store data stays intact while the presentation layer changes.",
                ],
                [
                  "Can products be reseeded?",
                  "Yes. You can rerun generation or add products manually in later iterations.",
                ],
                [
                  "Is this production-ready?",
                  "The architecture is solid, but you should still harden auth, payments, and validation before launch.",
                ],
              ].map(([q, a]) => (
                <div
                  key={q}
                  className="rounded-[calc(var(--radius)+0.15rem)] border border-white/10 bg-slate-950/50 p-5"
                >
                  <div className="font-semibold">{q}</div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{a}</p>
                </div>
              ))}
            </div>
          </div>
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
