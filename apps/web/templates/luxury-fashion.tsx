import type { StorefrontProps } from "./types";
import { NewsletterBlock, ProductGrid, SocialProofStrip } from "./shared";

export function LuxuryFashionTemplate({ store, products }: StorefrontProps) {
  return (
    <div className="min-h-screen bg-[#0f0f10] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15),transparent_30%),radial-gradient(circle_at_left,rgba(255,255,255,0.06),transparent_22%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70">Luxury Edit</div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">{store.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{store.hero.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950">{store.hero.ctaText}</button>
              <button className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white">View lookbook</button>
            </div>
            <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8 text-sm">
              <div><div className="text-2xl font-semibold">120+</div><div className="mt-1 text-white/60">New season arrivals</div></div>
              <div><div className="text-2xl font-semibold">4.9/5</div><div className="mt-1 text-white/60">Average merchant styling</div></div>
              <div><div className="text-2xl font-semibold">24h</div><div className="mt-1 text-white/60">Typical launch turnaround</div></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-[2.5rem] bg-white/8 p-5 backdrop-blur">
              <div className="h-80 rounded-[2rem] bg-[linear-gradient(180deg,#2a2a2a,#151515)]" />
              <div className="mt-4 text-lg font-semibold">Editorial-ready styling</div>
              <div className="mt-2 text-sm text-white/60">Large visual storytelling blocks and elevated product spacing.</div>
            </div>
            <div className="mt-12 rounded-[2.5rem] bg-[linear-gradient(180deg,rgba(212,175,55,0.24),rgba(212,175,55,0.08))] p-5">
              <div className="h-96 rounded-[2rem] bg-[linear-gradient(180deg,#d4af37,#604510)]" />
              <div className="mt-4 text-lg font-semibold text-white">Premium visual rhythm</div>
              <div className="mt-2 text-sm text-white/70">Designed for fashion, luxury, and curated capsule collections.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <SocialProofStrip />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-amber-300">Featured pieces</div>
            <h2 className="mt-2 text-3xl font-semibold">Modern silhouettes, premium finish</h2>
          </div>
          <div className="text-sm text-white/60">Curated for {store.targetAudience.toLowerCase()}</div>
        </div>
        <ProductGrid products={products} cardStyle="premium" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-6 lg:grid-cols-3">
          {store.layout.sections.includes("categories") ? ["Outerwear", "Essentials", "Statement Footwear"].map((item) => (
            <div key={item} className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
              <div className="text-sm uppercase tracking-[0.22em] text-white/50">Collection</div>
              <div className="mt-4 text-2xl font-semibold">{item}</div>
              <p className="mt-3 text-sm leading-7 text-white/65">Elevated essentials designed to anchor a strong seasonal storefront presentation.</p>
            </div>
          )) : null}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <NewsletterBlock title="Receive exclusive edits and private drops" />
      </section>
    </div>
  );
}
