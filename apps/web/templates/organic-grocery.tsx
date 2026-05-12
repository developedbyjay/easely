import type { StorefrontProps } from "./types";
import { NewsletterBlock, ProductGrid, TestimonialCards } from "./shared";

export function OrganicGroceryTemplate({ store, products }: StorefrontProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f7fff6,#ffffff)] text-slate-900">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(132,204,22,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.14),transparent_30%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-28">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.22em] text-emerald-700">Fresh. Clean. Curated.</div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">{store.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{store.hero.subtitle}</p>
            <div className="mt-10 flex gap-4">
              <button className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white">{store.hero.ctaText}</button>
              <button className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800">Browse categories</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[2.5rem] bg-white p-5 shadow-xl shadow-emerald-100">
              <div className="h-72 rounded-[2rem] bg-[linear-gradient(180deg,#d9f99d,#86efac)]" />
              <div className="mt-4 text-lg font-semibold">Produce-first design</div>
            </div>
            <div className="mt-10 rounded-[2.5rem] bg-emerald-900 p-5 text-white shadow-xl shadow-emerald-900/20">
              <div className="h-96 rounded-[2rem] bg-[linear-gradient(180deg,#84cc16,#365314)]" />
              <div className="mt-4 text-lg font-semibold">Wellness and pantry storytelling</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            "Seasonal produce",
            "Nourishing pantry staples",
            "Small-batch healthy snacks",
            "Wellness-led essentials"
          ].map((item) => (
            <div key={item} className="rounded-[2rem] border border-emerald-100 bg-white p-5 text-sm font-medium text-slate-700 shadow-sm">{item}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.2em] text-emerald-700">Featured selection</div>
          <h2 className="mt-2 text-3xl font-semibold">Everyday grocery, merchandised with lifestyle appeal</h2>
        </div>
        <ProductGrid products={products} cardStyle="classic" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.2em] text-emerald-700">Merchant feedback</div>
          <h2 className="mt-2 text-3xl font-semibold">A warmer, more premium feel for grocery storefronts</h2>
        </div>
        <TestimonialCards />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <NewsletterBlock title="Fresh arrivals, pantry drops, and seasonal offers" />
      </section>
    </div>
  );
}
