"use client";

import { useEffect, useMemo, useState } from "react";
import { GripVertical, Save } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, Input, Select, Textarea } from "@/components/ui";
import { useStoreBuilder } from "@/store/store-builder";
import { useThemeBuilder } from "@/store/theme-builder";
import { useUploadThemeAsset } from "@/hooks/use-mutation";
import type {
  ThemePageConfig,
  ThemeSectionConfig,
} from "@autostore/shared-types";

const sectionSchemas: Record<
  string,
  {
    label: string;
    fields: Array<
      | {
          key: string;
          label: string;
          type: "text" | "textarea" | "color" | "number" | "range";
          min?: number;
          max?: number;
          step?: number;
        }
      | {
          key: string;
          label: string;
          type: "image";
          assetType: "logo" | "hero-banner" | "promo-banner" | "asset";
        }
      | {
          key: string;
          label: string;
          type: "select";
          options: Array<{ label: string; value: string | number }>;
        }
    >;
  }
> = {
  HeroSection: {
    label: "Hero section",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "textarea" },
      { key: "ctaText", label: "CTA text", type: "text" },
      { key: "backgroundColor", label: "Background", type: "color" },
      { key: "textColor", label: "Text color", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  ProductGrid: {
    label: "Product grid",
    fields: [
      { key: "title", label: "Heading", type: "text" },
      {
        key: "columns",
        label: "Columns",
        type: "select",
        options: [
          { label: "2", value: 2 },
          { label: "3", value: 3 },
          { label: "4", value: 4 },
        ],
      },
      { key: "backgroundColor", label: "Background", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  B2BWidget: {
    label: "B2B widget",
    fields: [
      { key: "headline", label: "Headline", type: "text" },
      { key: "body", label: "Body", type: "textarea" },
      { key: "accentColor", label: "Accent", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  LogoBar: {
    label: "Logo bar",
    fields: [
      {
        key: "logoUrl",
        label: "Logo image",
        type: "image",
        assetType: "logo",
      },
      { key: "logoAlt", label: "Alt text", type: "text" },
      {
        key: "alignment",
        label: "Alignment",
        type: "select",
        options: [
          { label: "Left", value: "left" },
          { label: "Center", value: "center" },
        ],
      },
      {
        key: "logoHeight",
        label: "Logo height",
        type: "range",
        min: 24,
        max: 96,
        step: 4,
      },
      { key: "backgroundColor", label: "Background", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 12,
        max: 80,
        step: 4,
      },
    ],
  },
  HeroBanner: {
    label: "Hero banner",
    fields: [
      { key: "headline", label: "Headline", type: "text" },
      { key: "subhead", label: "Subhead", type: "textarea" },
      { key: "ctaText", label: "CTA text", type: "text" },
      {
        key: "imageUrl",
        label: "Banner image",
        type: "image",
        assetType: "hero-banner",
      },
      { key: "overlayColor", label: "Overlay", type: "color" },
      { key: "textColor", label: "Text color", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 40,
        max: 160,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 96,
        step: 4,
      },
    ],
  },
  PromoBanner: {
    label: "Promo banner",
    fields: [
      { key: "headline", label: "Headline", type: "text" },
      { key: "body", label: "Body", type: "textarea" },
      { key: "ctaText", label: "CTA text", type: "text" },
      {
        key: "imageUrl",
        label: "Banner image",
        type: "image",
        assetType: "promo-banner",
      },
      { key: "backgroundColor", label: "Background", type: "color" },
      { key: "textColor", label: "Text color", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 120,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 96,
        step: 4,
      },
    ],
  },
  FeatureList: {
    label: "Feature list",
    fields: [
      { key: "title", label: "Heading", type: "text" },
      { key: "items", label: "Items (one per line)", type: "textarea" },
      { key: "backgroundColor", label: "Background", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  Testimonials: {
    label: "Testimonials",
    fields: [
      { key: "title", label: "Heading", type: "text" },
      {
        key: "testimonials",
        label: "Quotes (Name — Quote per line)",
        type: "textarea",
      },
      { key: "backgroundColor", label: "Background", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  FAQ: {
    label: "FAQ",
    fields: [
      { key: "title", label: "Heading", type: "text" },
      {
        key: "items",
        label: "Items (Question - Answer per line)",
        type: "textarea",
      },
      { key: "backgroundColor", label: "Background", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  Newsletter: {
    label: "Newsletter",
    fields: [
      { key: "title", label: "Heading", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "textarea" },
      { key: "buttonText", label: "Button text", type: "text" },
      { key: "backgroundColor", label: "Background", type: "color" },
      { key: "textColor", label: "Text color", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
  CustomSection: {
    label: "Custom section",
    fields: [
      { key: "title", label: "Heading", type: "text" },
      {
        key: "format",
        label: "Format",
        type: "select",
        options: [
          { label: "Plain text", value: "plain" },
          { label: "Markdown", value: "markdown" },
          { label: "HTML", value: "html" },
        ],
      },
      { key: "content", label: "Content", type: "textarea" },
      { key: "backgroundColor", label: "Background", type: "color" },
      {
        key: "paddingY",
        label: "Padding Y",
        type: "range",
        min: 24,
        max: 140,
        step: 4,
      },
      {
        key: "paddingX",
        label: "Padding X",
        type: "range",
        min: 16,
        max: 80,
        step: 4,
      },
    ],
  },
};

type SectionRendererProps = {
  section: ThemeSectionConfig;
};

const resolveSpacing = (value: unknown, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const resolveString = (value: unknown, fallback: string) => {
  return typeof value === "string" && value.trim() ? value : fallback;
};

const parseLines = (value: unknown, fallback: string[]) => {
  if (typeof value !== "string") return fallback;
  const items = value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return items.length ? items : fallback;
};

const parseTestimonials = (value: unknown) => {
  const lines = parseLines(value, [
    "Taylor — Premium feel",
    "Jordan — Fast ship",
  ]);
  return lines.map((line) => {
    const [name, quote] = line.split(" — ");
    return {
      name: name?.trim() || "Customer",
      quote: (quote || line).trim(),
    };
  });
};

const parseFaq = (value: unknown) => {
  const lines = parseLines(value, [
    "Shipping - 2 to 4 business days",
    "Returns - 30 day returns",
  ]);
  return lines.map((line) => {
    const [question, answer] = line.split(" - ");
    return {
      question: question?.trim() || "Question",
      answer: (answer || "Answer").trim(),
    };
  });
};

const renderMarkdown = (value: string) => {
  const withStrong = value.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const withEmphasis = withStrong.replace(/\*(.+?)\*/g, "<em>$1</em>");
  return withEmphasis.replace(/\n/g, "<br />");
};

const HeroSection = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 80);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "Welcome to our store");
  const subtitle = resolveString(
    settings.subtitle,
    "Describe your value in a sentence.",
  );
  const ctaText = resolveString(settings.ctaText, "Shop now");
  const backgroundColor = resolveString(settings.backgroundColor, "#0f172a");
  const textColor = resolveString(settings.textColor, "#ffffff");

  return (
    <section
      className="rounded-[28px]"
      style={{
        padding: `${paddingY}px ${paddingX}px`,
        background: backgroundColor,
        color: textColor,
      }}
    >
      <div className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] opacity-70">
          Hero section
        </p>
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
          {title}
        </h2>
        <p className="text-base/7 opacity-80">{subtitle}</p>
        <button
          className="rounded-full bg-white/90 px-6 py-2.5 text-sm font-semibold text-slate-900"
          type="button"
        >
          {ctaText}
        </button>
      </div>
    </section>
  );
};

const ProductGrid = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 64);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "Featured products");
  const backgroundColor = resolveString(settings.backgroundColor, "#f8fafc");
  const columns = Number(settings.columns) || 3;

  return (
    <section
      className="rounded-[28px]"
      style={{
        padding: `${paddingY}px ${paddingX}px`,
        background: backgroundColor,
      }}
    >
      <div className="mb-6 text-xl font-semibold text-slate-900">{title}</div>
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: Math.min(columns * 2, 6) }).map((_, index) => (
          <div
            key={index}
            className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="h-28 rounded-2xl bg-slate-100" />
            <div className="mt-4 text-sm font-semibold text-slate-900">
              Product {index + 1}
            </div>
            <div className="mt-1 text-xs text-slate-500">$38.00</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const B2BWidget = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 56);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const headline = resolveString(
    settings.headline,
    "Wholesale pricing for teams",
  );
  const body = resolveString(
    settings.body,
    "Offer bulk pricing, custom quotes, and gated catalogs with a few clicks.",
  );
  const accentColor = resolveString(settings.accentColor, "#22c55e");

  return (
    <section
      className="rounded-[28px] border border-slate-200 bg-white"
      style={{ padding: `${paddingY}px ${paddingX}px` }}
    >
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        B2B widget
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-900">
        {headline}
      </div>
      <p className="mt-2 text-sm text-slate-600">{body}</p>
      <div
        className="mt-4 h-1.5 w-20 rounded-full"
        style={{ backgroundColor: accentColor }}
      />
    </section>
  );
};

const LogoBar = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 24);
  const logoHeight = resolveSpacing(settings.logoHeight, 36);
  const backgroundColor = resolveString(settings.backgroundColor, "#ffffff");
  const alignment = resolveString(settings.alignment, "left");
  const logoUrl = typeof settings.logoUrl === "string" ? settings.logoUrl : "";
  const logoAlt = resolveString(settings.logoAlt, "Store logo");

  return (
    <section
      className="rounded-[28px]"
      style={{ padding: `${paddingY}px 24px`, backgroundColor }}
    >
      <div
        className={`flex ${alignment === "center" ? "justify-center" : "justify-start"}`}
      >
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={logoAlt}
            style={{ height: `${logoHeight}px` }}
            className="object-contain"
          />
        ) : (
          <div className="rounded-full border border-dashed border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Upload logo
          </div>
        )}
      </div>
    </section>
  );
};

const HeroBanner = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 96);
  const paddingX = resolveSpacing(settings.paddingX, 32);
  const headline = resolveString(
    settings.headline,
    "Make it unmistakably yours",
  );
  const subhead = resolveString(
    settings.subhead,
    "Upload a hero banner, adjust the overlay, and publish instantly.",
  );
  const ctaText = resolveString(settings.ctaText, "Shop the collection");
  const imageUrl =
    typeof settings.imageUrl === "string" ? settings.imageUrl : "";
  const overlayColor = resolveString(
    settings.overlayColor,
    "rgba(15, 23, 42, 0.6)",
  );
  const textColor = resolveString(settings.textColor, "#ffffff");

  return (
    <section
      className="relative overflow-hidden rounded-[28px]"
      style={{ padding: `${paddingY}px ${paddingX}px`, color: textColor }}
    >
      <div
        className="absolute inset-0"
        style={
          imageUrl
            ? { backgroundImage: `url(${imageUrl})`, backgroundSize: "cover" }
            : { backgroundColor: "#0f172a" }
        }
      />
      <div className="absolute inset-0" style={{ background: overlayColor }} />
      <div className="relative max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] opacity-70">
          Hero banner
        </p>
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
          {headline}
        </h2>
        <p className="text-base/7 opacity-80">{subhead}</p>
        <button
          className="rounded-full bg-white/90 px-6 py-2.5 text-sm font-semibold text-slate-900"
          type="button"
        >
          {ctaText}
        </button>
      </div>
    </section>
  );
};

const PromoBanner = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 48);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const headline = resolveString(settings.headline, "Limited drop now live");
  const body = resolveString(
    settings.body,
    "New seasonal releases just landed.",
  );
  const ctaText = resolveString(settings.ctaText, "Explore now");
  const backgroundColor = resolveString(settings.backgroundColor, "#0f172a");
  const textColor = resolveString(settings.textColor, "#ffffff");
  const imageUrl =
    typeof settings.imageUrl === "string" ? settings.imageUrl : "";

  return (
    <section
      className="rounded-[28px]"
      style={{
        padding: `${paddingY}px ${paddingX}px`,
        backgroundColor,
        color: textColor,
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl space-y-2">
          <div className="text-xs uppercase tracking-[0.3em] opacity-70">
            Promo banner
          </div>
          <div className="text-2xl font-semibold">{headline}</div>
          <p className="text-sm opacity-80">{body}</p>
          <button
            className="rounded-full bg-white/90 px-5 py-2 text-xs font-semibold text-slate-900"
            type="button"
          >
            {ctaText}
          </button>
        </div>
        <div className="h-28 w-44 overflow-hidden rounded-2xl bg-white/10">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt="Promo"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.3em] text-white/60">
              Banner
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const FeatureList = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 56);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "Why shoppers love us");
  const backgroundColor = resolveString(settings.backgroundColor, "#f8fafc");
  const items = parseLines(settings.items, [
    "Fast delivery",
    "Secure checkout",
    "Premium materials",
  ]);

  return (
    <section
      className="rounded-[28px]"
      style={{ padding: `${paddingY}px ${paddingX}px`, backgroundColor }}
    >
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Feature list
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-900">{title}</div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 56);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "Loved by shoppers");
  const backgroundColor = resolveString(settings.backgroundColor, "#ffffff");
  const quotes = parseTestimonials(settings.testimonials);

  return (
    <section
      className="rounded-[28px]"
      style={{ padding: `${paddingY}px ${paddingX}px`, backgroundColor }}
    >
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Testimonials
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-900">{title}</div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {quotes.map((quote) => (
          <div
            key={quote.name + quote.quote}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
          >
            <div className="text-sm text-slate-700">“{quote.quote}”</div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {quote.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const FAQ = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 56);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "FAQ");
  const backgroundColor = resolveString(settings.backgroundColor, "#f8fafc");
  const items = parseFaq(settings.items);

  return (
    <section
      className="rounded-[28px]"
      style={{ padding: `${paddingY}px ${paddingX}px`, backgroundColor }}
    >
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        FAQ
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-900">{title}</div>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
          >
            <div className="text-sm font-semibold text-slate-900">
              {item.question}
            </div>
            <div className="mt-1 text-sm text-slate-600">{item.answer}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Newsletter = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 56);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "Stay in the loop");
  const subtitle = resolveString(
    settings.subtitle,
    "New drops, early access, and member-only offers.",
  );
  const buttonText = resolveString(settings.buttonText, "Join the list");
  const backgroundColor = resolveString(settings.backgroundColor, "#0f172a");
  const textColor = resolveString(settings.textColor, "#ffffff");

  return (
    <section
      className="rounded-[28px]"
      style={{
        padding: `${paddingY}px ${paddingX}px`,
        backgroundColor,
        color: textColor,
      }}
    >
      <div className="text-xs uppercase tracking-[0.3em] opacity-70">
        Newsletter
      </div>
      <div className="mt-3 text-2xl font-semibold">{title}</div>
      <p className="mt-2 text-sm opacity-80">{subtitle}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <input
          className="w-full max-w-sm rounded-full bg-white/90 px-4 py-2 text-sm text-slate-900"
          placeholder="Email address"
        />
        <button
          className="rounded-full bg-white/90 px-5 py-2 text-xs font-semibold text-slate-900"
          type="button"
        >
          {buttonText}
        </button>
      </div>
    </section>
  );
};

const CustomSection = ({ section }: SectionRendererProps) => {
  const settings = section.settings ?? {};
  const paddingY = resolveSpacing(settings.paddingY, 56);
  const paddingX = resolveSpacing(settings.paddingX, 24);
  const title = resolveString(settings.title, "Custom section");
  const format = resolveString(settings.format, "plain");
  const content = resolveString(
    settings.content,
    "Add your own content, markdown, or HTML here.",
  );
  const backgroundColor = resolveString(settings.backgroundColor, "#ffffff");

  return (
    <section
      className="rounded-[28px]"
      style={{ padding: `${paddingY}px ${paddingX}px`, backgroundColor }}
    >
      <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Custom
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-900">{title}</div>
      {format === "html" ? (
        <div
          className="mt-3 text-sm text-slate-700"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : format === "markdown" ? (
        <div
          className="mt-3 text-sm text-slate-700"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
      ) : (
        <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
          {content}
        </p>
      )}
    </section>
  );
};

const componentRegistry: Record<
  string,
  (props: SectionRendererProps) => JSX.Element
> = {
  LogoBar,
  HeroSection,
  HeroBanner,
  PromoBanner,
  FeatureList,
  ProductGrid,
  B2BWidget,
  Testimonials,
  FAQ,
  Newsletter,
  CustomSection,
};

const sectionDefaults: Record<string, Record<string, unknown>> = {
  LogoBar: {
    logoUrl: "",
    logoAlt: "Store logo",
    alignment: "left",
    backgroundColor: "#ffffff",
    paddingY: 24,
    logoHeight: 36,
  },
  HeroSection: {
    title: "Welcome to our store",
    subtitle: "Describe your value in a sentence.",
    ctaText: "Shop now",
    backgroundColor: "#0f172a",
    textColor: "#ffffff",
    paddingY: 80,
    paddingX: 24,
  },
  HeroBanner: {
    headline: "Make it unmistakably yours",
    subhead: "Upload a banner, adjust the overlay, and publish instantly.",
    ctaText: "Shop the collection",
    imageUrl: "",
    overlayColor: "rgba(15, 23, 42, 0.6)",
    textColor: "#ffffff",
    paddingY: 96,
    paddingX: 32,
  },
  PromoBanner: {
    headline: "Limited drop now live",
    body: "New seasonal releases just landed.",
    ctaText: "Explore now",
    imageUrl: "",
    backgroundColor: "#0f172a",
    textColor: "#ffffff",
    paddingY: 48,
    paddingX: 24,
  },
  FeatureList: {
    title: "Why shoppers love us",
    items: "Fast delivery\nSecure checkout\nPremium materials",
    backgroundColor: "#f8fafc",
    paddingY: 56,
    paddingX: 24,
  },
  ProductGrid: {
    title: "Featured products",
    columns: 3,
    backgroundColor: "#f8fafc",
    paddingY: 64,
    paddingX: 24,
  },
  B2BWidget: {
    headline: "Wholesale pricing for teams",
    body: "Offer bulk pricing, custom quotes, and gated catalogs.",
    accentColor: "#22c55e",
    paddingY: 56,
    paddingX: 24,
  },
  Testimonials: {
    title: "Loved by shoppers",
    testimonials:
      "Taylor — Premium feel\nJordan — Fast ship\nCasey — Beautiful packaging",
    backgroundColor: "#ffffff",
    paddingY: 56,
    paddingX: 24,
  },
  FAQ: {
    title: "FAQ",
    items: "Shipping - 2 to 4 business days\nReturns - 30 day returns",
    backgroundColor: "#f8fafc",
    paddingY: 56,
    paddingX: 24,
  },
  Newsletter: {
    title: "Stay in the loop",
    subtitle: "New drops, early access, and member-only offers.",
    buttonText: "Join the list",
    backgroundColor: "#0f172a",
    textColor: "#ffffff",
    paddingY: 56,
    paddingX: 24,
  },
  CustomSection: {
    title: "Custom section",
    format: "plain",
    content: "Add your content here.",
    backgroundColor: "#ffffff",
    paddingY: 56,
    paddingX: 24,
  },
};

const createSectionConfig = (type: string): ThemeSectionConfig => ({
  id: `${type.toLowerCase()}-${Date.now().toString(36)}`,
  type,
  settings: sectionDefaults[type] ?? {},
});

const renderSection = (section: ThemeSectionConfig) => {
  const Component = componentRegistry[section.type];
  if (!Component) {
    return (
      <div className="rounded-[20px] border border-dashed border-slate-300 bg-white/80 p-6 text-sm text-slate-500">
        Unknown section type: {section.type}
      </div>
    );
  }
  return <Component section={section} />;
};

export function ThemeLayoutBuilder() {
  const activeStoreId = useStoreBuilder((state) => state.activeStoreId);
  const {
    themeConfig,
    activeSectionId,
    setActiveSectionId,
    updateSectionSettings,
    addSection,
    removeSection,
    reorderSections,
    loadThemeFromDatabase,
    saveThemeToDatabase,
  } = useThemeBuilder();
  const uploadThemeAsset = useUploadThemeAsset(activeStoreId || "");
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [newSectionType, setNewSectionType] = useState<string>("HeroSection");
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  useEffect(() => {
    if (!activeStoreId) return;
    loadThemeFromDatabase().catch((error) => {
      console.error("Failed to load theme config", error);
    });
  }, [activeStoreId, loadThemeFromDatabase]);

  const page = useMemo<ThemePageConfig | null>(() => {
    return themeConfig?.pages?.[0] ?? null;
  }, [themeConfig]);

  useEffect(() => {
    if (!page?.sections?.length) return;
    if (!activeSectionId) {
      setActiveSectionId(page.sections[0].id);
    }
  }, [activeSectionId, page, setActiveSectionId]);

  if (!activeStoreId || !page) return null;

  const activeSection = page.sections.find(
    (section) => section.id === activeSectionId,
  );
  const schema = activeSection ? sectionSchemas[activeSection.type] : null;

  const handleSave = async () => {
    try {
      await saveThemeToDatabase();
      toast.success("Theme layout saved");
    } catch (error) {
      toast.error("Failed to save theme layout");
      console.error(error);
    }
  };

  const handleAddSection = () => {
    if (!newSectionType) return;
    const nextSection = createSectionConfig(newSectionType);
    addSection(nextSection);
  };

  const handleRemoveSection = () => {
    if (!activeSection) return;
    removeSection(activeSection.id);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)_320px] xl:h-[calc(100vh-6rem)] xl:items-start">
      <Card className="h-full p-5 xl:sticky xl:top-6 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
        <div className="mb-4">
          <div className="text-sm font-semibold text-slate-900">
            Structure tree
          </div>
          <div className="mt-3 space-y-2">
            <Select
              value={newSectionType}
              onChange={(event) => setNewSectionType(event.target.value)}
            >
              {Object.entries(sectionSchemas).map(([key, schemaItem]) => (
                <option key={key} value={key}>
                  {schemaItem.label}
                </option>
              ))}
            </Select>
            <Button
              className="w-full bg-slate-950 text-white hover:bg-slate-900"
              onClick={handleAddSection}
              type="button"
            >
              Add section
            </Button>
          </div>
        </div>
        <div className="space-y-3">
          {page.sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragOver={(event) => {
                event.preventDefault();
                setDragOverIndex(index);
              }}
              onDrop={() => {
                if (dragIndex === null || dragOverIndex === null) return;
                reorderSections(dragIndex, dragOverIndex);
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onClick={() => setActiveSectionId(section.id)}
              className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition cursor-grab ${
                section.id === activeSectionId
                  ? "border-emerald-300 bg-emerald-50/70"
                  : "border-slate-200 bg-white/90 hover:border-emerald-200"
              }`}
            >
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {section.type}
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {section.id}
                </div>
              </div>
              <GripVertical className="h-4 w-4 text-slate-400" />
            </button>
          ))}
        </div>
      </Card>

      <div className="space-y-6 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto xl:pr-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-slate-500">
              Live preview
            </div>
            <h2 className="text-2xl font-semibold text-slate-950">
              Home page canvas
            </h2>
          </div>
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save layout
          </Button>
        </div>
        <div className="space-y-6">
          {page.sections.map((section) => (
            <div
              key={section.id}
              className={`rounded-[30px] p-2 transition ${
                section.id === activeSectionId
                  ? "ring-2 ring-emerald-200"
                  : "ring-1 ring-slate-200"
              }`}
              onClick={() => setActiveSectionId(section.id)}
            >
              {renderSection(section)}
            </div>
          ))}
        </div>
      </div>

      <Card className="h-full p-5 xl:sticky xl:top-6 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-slate-900">
            Settings inspector
          </div>
          {activeSection ? (
            <Button
              className="bg-white/90 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
              onClick={handleRemoveSection}
              type="button"
            >
              Remove
            </Button>
          ) : null}
        </div>
        {!activeSection || !schema ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 p-4 text-sm text-slate-500">
            Select a section to start editing its settings.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-400">
              {schema.label}
            </div>
            {schema.fields.map((field) => {
              const value = activeSection.settings?.[field.key];

              if (field.type === "select") {
                return (
                  <label key={field.key} className="space-y-2 text-sm">
                    <span className="text-sm font-medium text-slate-700">
                      {field.label}
                    </span>
                    <Select
                      value={String(value ?? field.options[0]?.value ?? "")}
                      onChange={(event) =>
                        updateSectionSettings(activeSection.id, {
                          [field.key]: Number.isNaN(Number(event.target.value))
                            ? event.target.value
                            : Number(event.target.value),
                        })
                      }
                    >
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </label>
                );
              }

              if (field.type === "image") {
                const imageValue = typeof value === "string" ? value : "";
                const isUploading = uploadingField === field.key;

                return (
                  <label key={field.key} className="space-y-2 text-sm">
                    <span className="text-sm font-medium text-slate-700">
                      {field.label}
                    </span>
                    <div className="space-y-3">
                      {imageValue ? (
                        <div className="overflow-hidden rounded-2xl border border-slate-200">
                          <img
                            src={imageValue}
                            alt={field.label}
                            className="h-32 w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 px-4 py-6 text-center text-xs text-slate-500">
                          Upload an image to preview here.
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-3">
                        <Input
                          value={imageValue}
                          onChange={(event) =>
                            updateSectionSettings(activeSection.id, {
                              [field.key]: event.target.value,
                            })
                          }
                          placeholder="Paste image URL"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (event) => {
                              const file = event.target.files?.[0];
                              if (!file) return;
                              setUploadingField(field.key);
                              try {
                                const response =
                                  await uploadThemeAsset.mutateAsync({
                                    file,
                                    assetType: field.assetType,
                                  });
                                updateSectionSettings(activeSection.id, {
                                  [field.key]: response.data.url,
                                });
                              } catch (error) {
                                toast.error("Failed to upload asset");
                              } finally {
                                setUploadingField(null);
                                event.target.value = "";
                              }
                            }}
                            className="w-52 text-xs"
                            disabled={isUploading}
                          />
                          <span className="text-xs text-slate-500">
                            {isUploading ? "Uploading..." : ""}
                          </span>
                        </div>
                      </div>
                    </div>
                  </label>
                );
              }

              if (field.type === "textarea") {
                return (
                  <label key={field.key} className="space-y-2 text-sm">
                    <span className="text-sm font-medium text-slate-700">
                      {field.label}
                    </span>
                    <Textarea
                      rows={4}
                      value={String(value ?? "")}
                      onChange={(event) =>
                        updateSectionSettings(activeSection.id, {
                          [field.key]: event.target.value,
                        })
                      }
                    />
                  </label>
                );
              }

              if (field.type === "range") {
                return (
                  <label key={field.key} className="space-y-2 text-sm">
                    <span className="text-sm font-medium text-slate-700">
                      {field.label}
                    </span>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={Number(value ?? field.min ?? 0)}
                        onChange={(event) =>
                          updateSectionSettings(activeSection.id, {
                            [field.key]: Number(event.target.value),
                          })
                        }
                        className="w-full accent-emerald-500"
                      />
                      <span className="w-12 text-xs text-slate-500">
                        {Number(value ?? field.min ?? 0)}
                      </span>
                    </div>
                  </label>
                );
              }

              if (field.type === "color") {
                return (
                  <label key={field.key} className="space-y-2 text-sm">
                    <span className="text-sm font-medium text-slate-700">
                      {field.label}
                    </span>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={String(value ?? "#000000")}
                        onChange={(event) =>
                          updateSectionSettings(activeSection.id, {
                            [field.key]: event.target.value,
                          })
                        }
                        className="h-10 w-12 rounded-lg border border-slate-200"
                      />
                      <Input
                        value={String(value ?? "")}
                        onChange={(event) =>
                          updateSectionSettings(activeSection.id, {
                            [field.key]: event.target.value,
                          })
                        }
                      />
                    </div>
                  </label>
                );
              }

              return (
                <label key={field.key} className="space-y-2 text-sm">
                  <span className="text-sm font-medium text-slate-700">
                    {field.label}
                  </span>
                  <Input
                    type={field.type}
                    value={String(value ?? "")}
                    onChange={(event) =>
                      updateSectionSettings(activeSection.id, {
                        [field.key]:
                          field.type === "number"
                            ? Number(event.target.value)
                            : event.target.value,
                      })
                    }
                  />
                </label>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
