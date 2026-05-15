import Image from "next/image";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import type { ProductDto } from "@ai-storefront/shared";

export function ProductGrid({
  products,
  cardStyle = "classic",
}: {
  products: ProductDto[];
  cardStyle?: "minimal" | "classic" | "premium";
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <article
          key={product._id}
          className={`group overflow-hidden rounded-[2rem] border bg-white/90 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${cardStyle === "premium" ? "border-zinc-200/80" : "border-slate-200/80"}`}
        >
          <div className="relative h-72 overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.title ?? product.subCategory ?? "Product image"}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            {product.badge ? (
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                {product.badge}
              </span>
            ) : null}
          </div>
          <div className="space-y-3 p-5">
            <div className="text-sm text-slate-500">{product.subCategory}</div>
            <h3 className="text-lg font-semibold text-slate-950">
              {product.title}
            </h3>
            <p className="line-clamp-2 text-sm text-slate-600">
              {product.description}
            </p>
            <div className="flex items-center justify-between pt-2">
              <div className="text-lg font-semibold text-slate-950">
                ${product.price}
              </div>
              <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                Add to cart
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function SocialProofStrip() {
  return (
    <div className="grid gap-4 rounded-[2rem] border border-slate-200/70 bg-white/70 p-6 shadow-sm backdrop-blur md:grid-cols-3">
      {[
        {
          title: "Fast setup",
          text: "Go from idea to publishable storefront in minutes.",
        },
        {
          title: "Modern templates",
          text: "Professionally styled layouts optimized for conversion.",
        },
        {
          title: "Catalog-ready",
          text: "Product matching and curation already connected to your data.",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="rounded-[1.5rem] border border-slate-200/70 bg-white p-5 shadow-sm"
        >
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-950">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> {item.title}
          </div>
          <p className="text-sm text-slate-600">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function TestimonialCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {[
        "The storefront looked premium from day one and needed only light edits.",
        "We launched a category-specific shop in a fraction of our normal time.",
        "The templates feel polished and the dashboard is easy to work with.",
      ].map((quote, index) => (
        <div
          key={index}
          className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="text-sm leading-7 text-slate-600">“{quote}”</p>
          <div className="mt-5 text-sm font-semibold text-slate-900">
            Merchant #{index + 1}
          </div>
        </div>
      ))}
    </div>
  );
}

export function NewsletterBlock({
  title = "Stay in the loop",
}: {
  title?: string;
}) {
  return (
    <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-2 text-sm uppercase tracking-[0.2em] text-white/60">
            Newsletter
          </div>
          <h3 className="text-3xl font-semibold">{title}</h3>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            Get launch offers, curated drops, and seasonal collections delivered
            to your inbox.
          </p>
        </div>
        <div className="flex w-full max-w-xl gap-3 rounded-full border border-white/10 bg-white/10 p-2">
          <input
            className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/40"
            placeholder="Email address"
          />
          <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950">
            Subscribe <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
