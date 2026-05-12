import type { StorefrontProps } from "./types";
import { NewsletterBlock, ProductGrid, TestimonialCards } from "./shared";

export function BeautyModernTemplate({ store, products }: StorefrontProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fff8fb,#fff,#fff2f7)] text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(217,106,167,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,215,230,0.65),transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit rounded-full border border-rose-200 bg-white/90 px-4 py-2 text-xs uppercase tracking-[0.25em] text-rose-500">Glow ritual</div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">{store.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{store.hero.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white">{store.hero.ctaText}</button>
              <button className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800">Discover routine</button>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[2.75rem] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(236,72,153,0.3)]">
              <div className="h-96 rounded-[2.1rem] bg-[linear-gradient(180deg,#ffe1ef,#f7b3d0)]" />
              <div className="mt-5 text-lg font-semibold">Soft luxury presentation</div>
              <div className="mt-2 text-sm text-slate-500">High-whitespace design with an editorial beauty feel.</div>
            </div>
            <div className="mt-10 rounded-[2.75rem] bg-[linear-gradient(180deg,#2a2a2a,#1b1b1b)] p-6 text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.5)]">
              <div className="h-72 rounded-[2rem] bg-[linear-gradient(180deg,#d96aa7,#78445c)]" />
              <div className="mt-5 text-lg font-semibold">Routine-first merchandising</div>
              <div className="mt-2 text-sm text-white/65">Perfect for skincare, cosmetics, and premium fragrance catalogs.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.2em] text-rose-500">Best sellers</div>
          <h2 className="mt-2 text-3xl font-semibold">Curated essentials for a refined everyday routine</h2>
        </div>
        <ProductGrid products={products} cardStyle="classic" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            "Hydration-focused formulas and skin barrier support.",
            "Soft glam, elevated packaging, and campaign-ready display.",
            "Merchandising designed to spotlight bundles and hero SKUs."
          ].map((text, index) => (
            <div key={index} className="rounded-[2.25rem] border border-rose-100 bg-white p-6 shadow-sm">
              <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">Why it works</div>
              <p className="text-sm leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.2em] text-rose-500">Loved by merchants</div>
          <h2 className="mt-2 text-3xl font-semibold">Beauty storefronts with instant polish</h2>
        </div>
        <TestimonialCards />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <NewsletterBlock title="Get new launches, rituals, and limited drops" />
      </section>
    </div>
  );
}
