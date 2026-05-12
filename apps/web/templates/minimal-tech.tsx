import type { StorefrontProps } from "./types";
import { NewsletterBlock, ProductGrid } from "./shared";

export function MinimalTechTemplate({ store, products }: StorefrontProps) {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_26%),radial-gradient(circle_at_right,rgba(255,255,255,0.06),transparent_24%)]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-300">Built for modern tech retail</div>
              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">{store.hero.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{store.hero.subtitle}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950">{store.hero.ctaText}</button>
                <button className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold">See featured devices</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="h-44 rounded-[1.5rem] bg-[linear-gradient(180deg,#1e293b,#0f172a)]" />
                <div className="mt-4 text-base font-semibold">Clean comparison zones</div>
              </div>
              <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-5">
                <div className="h-60 rounded-[1.5rem] bg-[linear-gradient(180deg,#22d3ee,#0ea5e9)]" />
                <div className="mt-4 text-base font-semibold text-cyan-50">High-clarity merchandising</div>
              </div>
            </div>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-4">
            {[
              ["Low clutter", "Streamlined product hierarchy"],
              ["Fast reading", "Strong typographic spacing"],
              ["High trust", "Review, FAQ, and support slots"],
              ["Modern", "Perfect for gadgets and accessories"]
            ].map(([title, text]) => (
              <div key={title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="text-sm font-semibold">{title}</div>
                <div className="mt-2 text-sm text-slate-400">{text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-300">Featured tech</div>
            <h2 className="mt-2 text-3xl font-semibold">Minimal storefront, maximum product clarity</h2>
          </div>
        </div>
        <ProductGrid products={products} cardStyle="minimal" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <div className="mb-6 text-sm uppercase tracking-[0.2em] text-cyan-300">FAQ</div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Can I switch templates later?", "Yes. Your store data stays intact while the presentation layer changes."],
              ["Can products be reseeded?", "Yes. You can rerun generation or add products manually in later iterations."],
              ["Is this production-ready?", "The architecture is solid, but you should still harden auth, payments, and validation before launch."]
            ].map(([q, a]) => (
              <div key={q} className="rounded-[1.75rem] border border-white/10 bg-slate-950/50 p-5">
                <div className="font-semibold">{q}</div>
                <p className="mt-3 text-sm leading-7 text-slate-300">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <NewsletterBlock title="Get launch alerts for the next generation of devices" />
      </section>
    </div>
  );
}
