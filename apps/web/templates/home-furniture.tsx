import type { StorefrontProps } from "./types";
import { NewsletterBlock, ProductGrid, SocialProofStrip, TestimonialCards } from "./shared";

export function HomeFurnitureTemplate({ store, products }: StorefrontProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#faf7f2,#fff,#f5efe7)] text-stone-900">
      <section className="relative overflow-hidden border-b border-stone-200 bg-[radial-gradient(circle_at_top_right,rgba(184,140,90,0.2),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(120,113,108,0.1),transparent_30%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-28">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-stone-200 bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.22em] text-stone-600">Warm modern interiors</div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">{store.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">{store.hero.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white">{store.hero.ctaText}</button>
              <button className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800">Explore room sets</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[2.5rem] bg-white p-5 shadow-xl shadow-stone-200/70">
              <div className="h-80 rounded-[2rem] bg-[linear-gradient(180deg,#e7d7c6,#b88c5a)]" />
              <div className="mt-4 text-lg font-semibold">Spacious, lifestyle-led layout</div>
            </div>
            <div className="mt-10 rounded-[2.5rem] bg-stone-900 p-5 text-white shadow-xl shadow-stone-900/20">
              <div className="h-96 rounded-[2rem] bg-[linear-gradient(180deg,#4b3621,#1c140b)]" />
              <div className="mt-4 text-lg font-semibold">Built for premium furniture catalogs</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <SocialProofStrip />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.2em] text-stone-500">Featured collection</div>
          <h2 className="mt-2 text-3xl font-semibold">Timeless forms for better everyday spaces</h2>
        </div>
        <ProductGrid products={products} cardStyle="premium" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.2em] text-stone-500">Why merchants like it</div>
          <h2 className="mt-2 text-3xl font-semibold">Warm, believable, and high-end without visual clutter</h2>
        </div>
        <TestimonialCards />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <NewsletterBlock title="Get new arrivals for living, dining, and workspace updates" />
      </section>
    </div>
  );
}
