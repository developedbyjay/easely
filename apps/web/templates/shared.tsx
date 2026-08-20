import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Star,
  Check,
  Award,
  Zap,
  Heart,
} from "lucide-react";
import type { CSSProperties } from "react";
import type {
  CustomTemplateContent,
  ProductCardStyle,
  ProductDto,
  Theme,
} from "@easely/shared-types";

const radiusMap = {
  sm: "0.75rem",
  md: "1.25rem",
  lg: "2rem",
} as const;

/**
 * Shown only when a store carries no copy of its own. It talks to shoppers
 * about the shop; the previous default described the template builder itself,
 * which read as filler text on a live storefront.
 */
export const defaultTemplateContent: CustomTemplateContent = {
  featuredProductsEyebrow: "Featured products",
  featuredProductsTitle: "This season's best sellers",
  categoriesEyebrow: "Why shop with us",
  categoriesFeatures: [
    {
      title: "Handpicked stock",
      description:
        "Every item is chosen and checked before it goes up for sale.",
    },
    {
      title: "Fair, clear pricing",
      description:
        "The price you see is the price you pay, with no surprises at checkout.",
    },
    {
      title: "Quick dispatch",
      description:
        "Orders are packed and sent out fast, with delivery updates along the way.",
    },
    {
      title: "Real people to talk to",
      description:
        "Questions about sizing, stock or delivery get a straight answer.",
    },
  ],
  testimonialsEyebrow: "Customer reviews",
  testimonialsTitle: "What our customers say",
  newsletterTitle: "Be first to hear about new arrivals",
  faqEyebrow: "FAQ",
  faqTitle: "Ordering, payment and delivery",
};

export function resolveTemplateContent(
  content?: Partial<CustomTemplateContent> | null,
): CustomTemplateContent {
  // Blank strings must not win over the defaults, which a plain spread allows.
  const provided = Object.fromEntries(
    Object.entries(content ?? {}).filter(
      ([, value]) => typeof value !== "string" || value.trim().length > 0,
    ),
  );

  return {
    ...defaultTemplateContent,
    ...provided,
    categoriesFeatures: content?.categoriesFeatures?.length
      ? content.categoriesFeatures
      : defaultTemplateContent.categoriesFeatures,
  };
}

/**
 * Renders a price in the store's own currency. Prices were hardcoded with "$",
 * so a shop that asked to sell in naira still showed dollars.
 */
export function formatPrice(value: number, currency?: string): string {
  const code = (currency ?? "USD").toUpperCase();
  const hasDecimals = !Number.isInteger(value);

  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    }).format(value);
  } catch {
    return `${code} ${value.toLocaleString("en")}`;
  }
}

/** Product images can be missing; next/image throws on an undefined src. */
export function productImageSrc(product: ProductDto): string {
  const image = product.images?.find((src) => Boolean(src?.trim()));

  return (
    image ??
    `https://placehold.co/800x800/eeeeee/8a8a8a?text=${encodeURIComponent(
      product.name ?? "Product",
    )}`
  );
}

export function getThemeStyle(theme: Theme): CSSProperties {
  return {
    "--primary": theme.primaryColor,
    "--secondary": theme.secondaryColor,
    "--accent": theme.accentColor,
    "--radius": radiusMap[theme.borderRadius] ?? radiusMap.md,
    fontFamily: theme.fontFamily || "ui-sans-serif, system-ui",
  } as CSSProperties;
}

export function resolveCardStyle(style?: string): ProductCardStyle {
  if (style === "minimal" || style === "classic" || style === "premium") {
    return style;
  }

  return "classic";
}

// Premium Product Card with rich interactivity
export function PremiumProductCard({
  product,
  isDark = false,
}: {
  product: ProductDto;
  isDark?: boolean;
}) {
  return (
    <article
      className={`group overflow-hidden rounded-[calc(var(--radius)+0.5rem)] border transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
        isDark
          ? "bg-white/5 border-white/10 backdrop-blur hover:bg-white/10"
          : "bg-white border-slate-200/80 shadow-sm"
      }`}
    >
      <div className="relative h-80 overflow-hidden">
        <Image
          src={productImageSrc(product)}
          alt={product.name ?? product.category ?? "Product image"}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        {product.badge?.[0] && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur ${
              isDark
                ? "bg-white/10 border border-white/30"
                : "bg-white/95 border border-white/50"
            }`}
            style={{
              color: isDark ? "var(--accent)" : "var(--primary)",
            }}
          >
            {product.badge[0]}
          </span>
        )}
        <button
          className={`absolute right-4 top-4 rounded-full p-2.5 transition-all ${
            isDark
              ? "bg-white/10 hover:bg-white/20"
              : "bg-white hover:bg-slate-100"
          } border ${isDark ? "border-white/20" : "border-white/30"}`}
        >
          <Heart
            className={`h-5 w-5 ${isDark ? "text-white" : "text-slate-900"}`}
          />
        </button>
      </div>
      <div
        className={`space-y-4 p-6 ${isDark ? "text-white" : "text-slate-900"}`}
      >
        <div
          className={`text-xs uppercase tracking-widest font-semibold ${isDark ? "text-white/60" : "text-slate-500"}`}
        >
          {product.category}
        </div>
        <h3 className="text-xl font-bold leading-tight line-clamp-2">
          {product.name}
        </h3>
        <p
          className={`text-sm leading-6 line-clamp-2 ${isDark ? "text-white/70" : "text-slate-600"}`}
        >
          {product.description}
        </p>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold">
            {formatPrice(product.price, product.currency)}
          </span>
          {product?.originalPrice && (
            <span
              className={`text-sm line-through ${isDark ? "text-white/50" : "text-slate-400"}`}
            >
              {formatPrice(product.originalPrice, product.currency)}
            </span>
          )}
        </div>
        <button
          className={`w-full rounded-full py-3 font-semibold transition-all duration-300 hover:shadow-lg ${
            isDark ? "text-slate-950" : "text-white"
          }`}
          style={{
            backgroundColor: isDark ? "var(--accent)" : "var(--primary)",
          }}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  cardStyle = "classic",
  isDark = false,
}: {
  products: ProductDto[];
  cardStyle?: "minimal" | "classic" | "premium";
  isDark?: boolean;
}) {
  if (cardStyle === "premium") {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <PremiumProductCard
            key={product._id}
            product={product}
            isDark={isDark}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <article
          key={product._id}
          className={`group overflow-hidden rounded-[var(--radius)] border shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
            isDark
              ? "bg-white/5 border-white/10 backdrop-blur"
              : "bg-white border-slate-200/80"
          }`}
        >
          <div className="relative h-72 overflow-hidden rounded-[calc(var(--radius)-0.25rem)]">
            <Image
              src={productImageSrc(product)}
              alt={product.name ?? product.category ?? "Product image"}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            {product.badge?.[0] ? (
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
                  isDark
                    ? "bg-white/10 border border-white/20 text-white"
                    : "bg-white/90 text-slate-900 border border-white/50"
                }`}
                style={{
                  color: isDark ? "var(--accent)" : "var(--accent)",
                }}
              >
                {product.badge[0]}
              </span>
            ) : null}
          </div>
          <div className={`space-y-3 p-5 ${isDark ? "text-white" : ""}`}>
            <div
              className={`text-sm ${isDark ? "text-white/60" : "text-slate-500"}`}
            >
              {product.category}
            </div>
            <h3
              className={`text-lg font-semibold ${isDark ? "text-white" : "text-slate-950"}`}
            >
              {product.name}
            </h3>
            <p
              className={`line-clamp-2 text-sm ${isDark ? "text-white/70" : "text-slate-600"}`}
            >
              {product.description}
            </p>
            <div className="flex items-center justify-between pt-2">
              <div
                className={`text-lg font-semibold ${isDark ? "text-white" : "text-slate-950"}`}
              >
                {formatPrice(product.price, product.currency)}
              </div>
              <button
                className="rounded-full px-4 py-2 text-sm font-semibold text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: "var(--primary)" }}
              >
                Add
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

// Features/Benefits Section
export function FeaturesGrid({
  features,
  isDark = false,
}: {
  features?: Array<{ title: string; description: string; icon?: string }>;
  isDark?: boolean;
}) {
  const defaultFeatures = features || [
    {
      title: "Handpicked stock",
      description:
        "A curated selection, sourced from suppliers we buy from ourselves.",
    },
    {
      title: "Fast delivery",
      description:
        "Quick delivery to your door, with updates at every step.",
    },
    {
      title: "Secure checkout",
      description: "Your payment details stay protected from start to finish.",
    },
    {
      title: "Real support",
      description:
        "Message us about sizing, stock or delivery and a person replies.",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {defaultFeatures.map((feature) => (
        <div
          key={feature.title}
          className={`rounded-[var(--radius)] border p-6 transition-all hover:shadow-lg ${
            isDark
              ? "border-white/10 bg-white/5 backdrop-blur"
              : "border-slate-200/80 bg-white/50"
          }`}
        >
          <div
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <Check className="h-6 w-6 text-white" />
          </div>
          <h3
            className={`mb-2 font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
          >
            {feature.title}
          </h3>
          <p
            className={`text-sm leading-6 ${isDark ? "text-white/70" : "text-slate-600"}`}
          >
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}

// Stats Section
export function StatsSection({
  stats,
  isDark = false,
}: {
  stats?: Array<{ label: string; value: string }>;
  isDark?: boolean;
}) {
  const defaultStats = stats || [
    { label: "Products Available", value: "1000+" },
    { label: "Happy Customers", value: "50K+" },
    { label: "Cities Served", value: "100+" },
    { label: "Years in Business", value: "5+" },
  ];

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      {defaultStats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div
            className="text-4xl md:text-5xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            {stat.value}
          </div>
          <div
            className={`mt-2 text-sm font-medium ${isDark ? "text-white/70" : "text-slate-600"}`}
          >
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

// Social Proof - Enhanced
/**
 * Reassurances a shopper cares about. These used to advertise the store
 * builder ("optimized for speed", "loved by merchants"), which is not something
 * a customer of the shop has any reason to read.
 */
export function SocialProofStrip({ isDark = false }: { isDark?: boolean }) {
  const features = [
    {
      icon: Zap,
      title: "Quick dispatch",
      text: "Orders are packed and sent out without the long wait.",
    },
    {
      icon: Award,
      title: "Checked before it ships",
      text: "Every item is inspected so you get what you ordered.",
    },
    {
      icon: Heart,
      title: "Shoppers come back",
      text: "Most of our orders come from repeat customers.",
    },
  ];

  return (
    <div
      className={`grid gap-4 rounded-[calc(var(--radius)+0.5rem)] border p-6 md:grid-cols-3 ${
        isDark
          ? "border-white/10 bg-white/5 backdrop-blur"
          : "border-slate-200/70 bg-white/70 shadow-sm"
      }`}
    >
      {features.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className={`rounded-[var(--radius)] border p-5 ${
              isDark
                ? "border-white/10 bg-white/5"
                : "border-slate-200/70 bg-white shadow-sm"
            }`}
          >
            <div
              className={`mb-3 flex items-center gap-3 ${isDark ? "text-white" : ""}`}
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ backgroundColor: "var(--accent)" }}
              >
                <Icon className="h-4 w-4 text-white" />
              </div>
              <div className="text-sm font-semibold">{item.title}</div>
            </div>
            <p
              className={`text-sm ${isDark ? "text-white/70" : "text-slate-600"}`}
            >
              {item.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}

// Testimonial Cards - Enhanced
/**
 * Customer reviews of the shop. The previous quotes were merchants reviewing
 * the store builder, which made every generated storefront read as a demo.
 */
export function TestimonialCards({ isDark = false }: { isDark?: boolean }) {
  const testimonials = [
    {
      quote:
        "Exactly what was shown on the site, and it arrived sooner than I expected.",
      author: "Amaka O.",
      role: "Verified buyer",
    },
    {
      quote:
        "They answered all my questions before I paid, so I knew what I was getting.",
      author: "Tunde A.",
      role: "Repeat customer",
    },
    {
      quote: "Good quality for the price. I have ordered three times now.",
      author: "Chinelo E.",
      role: "Verified buyer",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <div
          key={index}
          className={`rounded-[var(--radius)] border p-6 transition-all hover:shadow-lg ${
            isDark
              ? "border-white/10 bg-white/5 backdrop-blur"
              : "border-slate-200/80 bg-white shadow-sm"
          }`}
        >
          <div className="mb-4 flex gap-0.5" style={{ color: "var(--accent)" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p
            className={`mb-4 text-sm leading-7 ${isDark ? "text-white/80" : "text-slate-600"}`}
          >
            "{testimonial.quote}"
          </p>
          <div>
            <div
              className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
            >
              {testimonial.author}
            </div>
            <div
              className={`text-xs ${isDark ? "text-white/60" : "text-slate-500"}`}
            >
              {testimonial.role}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Newsletter Block - Enhanced
export function NewsletterBlock({
  title = "Stay in the loop",
  isDark = false,
}: {
  title?: string;
  isDark?: boolean;
}) {
  return (
    <div
      className={`rounded-[calc(var(--radius)+0.75rem)] p-8 shadow-2xl backdrop-blur ${
        isDark ? "text-white" : "text-white"
      }`}
      style={{
        background: isDark
          ? "linear-gradient(135deg, color-mix(in srgb, var(--primary) 40%, #000), color-mix(in srgb, var(--secondary) 30%, #000))"
          : "linear-gradient(135deg, var(--primary), var(--secondary))",
      }}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-2 text-sm uppercase tracking-[0.2em] text-white/60">
            Newsletter
          </div>
          <h3 className="text-3xl font-bold">{title}</h3>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            New arrivals, restocks and offers, sent straight to your inbox.
          </p>
        </div>
        <div className="flex w-full max-w-md gap-2 rounded-full border border-white/20 bg-white/10 p-2 backdrop-blur">
          <input
            className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/40 text-white"
            placeholder="your@email.com"
          />
          <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:shadow-lg transition-all">
            Subscribe <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// CTA Sections
export function CtaSection({
  title,
  description,
  ctaText = "Get Started",
  isDark = false,
}: {
  title: string;
  description: string;
  ctaText?: string;
  isDark?: boolean;
}) {
  return (
    <div
      className={`rounded-[calc(var(--radius)+1rem)] border p-8 text-center md:p-16 ${
        isDark
          ? "border-white/10 bg-white/5 backdrop-blur"
          : "border-slate-200/80 bg-gradient-to-br from-slate-50"
      }`}
    >
      <h2
        className={`text-4xl font-bold md:text-5xl ${isDark ? "text-white" : "text-slate-900"}`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 mx-auto max-w-2xl text-lg ${isDark ? "text-white/70" : "text-slate-600"}`}
      >
        {description}
      </p>
      <button
        className="mt-8 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all hover:shadow-lg"
        style={{ backgroundColor: "var(--accent)" }}
      >
        {ctaText}
      </button>
    </div>
  );
}
