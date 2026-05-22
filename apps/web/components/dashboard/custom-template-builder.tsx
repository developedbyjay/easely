"use client";

import { useEffect, useState } from "react";
import {
  GripVertical,
  LayoutTemplate,
  Palette,
  WandSparkles,
} from "lucide-react";
import { useStoreBuilder } from "@/store/store-builder";
import { useStore } from "@/hooks/use-queries";
import { useUpdateCustomTemplate } from "@/hooks/use-mutation";
import { Button, Card, Input, Select, Textarea } from "../ui";
import { fontFamilyOptions } from "@/lib/utils";
import type {
  CustomTemplateConfig,
  CustomTemplateContent,
  HomeSection,
  TemplateFeature,
} from "@autostore/shared-types";

const templateStyleOptions: Array<{
  value: CustomTemplateConfig["layout"]["templateStyle"];
  label: string;
  description: string;
}> = [
  {
    value: "editorial",
    label: "Editorial",
    description: "Bright, airy, and product-led.",
  },
  {
    value: "split",
    label: "Split screen",
    description: "A bold two-column storefront with contrast.",
  },
  {
    value: "gallery",
    label: "Gallery",
    description: "A more immersive, magazine-like layout.",
  },
];

const sectionOptions: Array<{ value: HomeSection; label: string }> = [
  { value: "hero", label: "Hero" },
  { value: "categories", label: "Brand blocks" },
  { value: "featuredProducts", label: "Featured products" },
  { value: "testimonials", label: "Testimonials" },
  { value: "newsletter", label: "Newsletter" },
  { value: "faq", label: "Social proof" },
];

function buildDefaultContent(): CustomTemplateContent {
  return {
    featuredProductsEyebrow: "Featured products",
    featuredProductsTitle: "Shaped around the custom template structure",
    categoriesEyebrow: "Built by the merchant",
    categoriesFeatures: [
      {
        title: "Built by the merchant",
        description:
          "Store owners can shape the template name, palette, and layout to match their brand.",
      },
      {
        title: "Editable sections",
        description:
          "Choose which content blocks appear in the storefront before publishing.",
      },
      {
        title: "Saved for reuse",
        description:
          "The configuration stays attached to the store record for later edits.",
      },
      {
        title: "Same product catalog",
        description:
          "Switching to a custom template does not change the underlying products.",
      },
    ],
    testimonialsEyebrow: "Merchant feedback",
    testimonialsTitle: "A warmer, more premium feel for storefronts",
    newsletterTitle: "Keep shoppers coming back with your custom storefront",
    faqEyebrow: "FAQ",
    faqTitle: "Answers for shoppers before they buy",
  };
}

function buildDefaultTemplate(data?: {
  businessName?: string;
  hero?: CustomTemplateConfig["hero"];
  theme?: CustomTemplateConfig["theme"];
  layout?: CustomTemplateConfig["layout"];
}): CustomTemplateConfig {
  const content = buildDefaultContent();

  return {
    name: `${data?.businessName ?? "Store"} custom template`,
    description: `A store-specific layout for ${data?.businessName ?? "your storefront"}.`,
    hero: data?.hero ?? {
      title: `Discover ${data?.businessName ?? "your brand"}`,
      subtitle: "A custom storefront designed directly by the store owner.",
      ctaText: "Shop Now",
    },
    theme: data?.theme ?? {
      primaryColor: "#0f172a",
      secondaryColor: "#f8fafc",
      accentColor: "#d97706",
      fontFamily: "Inter, sans-serif",
      borderRadius: "md",
    },
    content,
    layout: {
      templateStyle: data?.layout?.templateStyle || "editorial",
      sections: data?.layout?.sections || [
        "hero",
        "categories",
        "featuredProducts",
        "newsletter",
      ],
      productCardStyle: data?.layout?.productCardStyle || "classic",
    },
  };
}

function normalizeTemplate(
  storeName: string,
  template?: Partial<CustomTemplateConfig> | null,
  fallback?: {
    hero?: CustomTemplateConfig["hero"];
    theme?: CustomTemplateConfig["theme"];
    layout?: CustomTemplateConfig["layout"];
    content?: CustomTemplateConfig["content"];
  },
): CustomTemplateConfig {
  const base = buildDefaultTemplate({
    businessName: storeName,
    hero: fallback?.hero,
    theme: fallback?.theme,
    layout: fallback?.layout,
  });

  const fallbackContent =
    fallback?.content ?? base.content ?? buildDefaultContent();
  const templateContent = template?.content;

  return {
    name: template?.name?.trim() || base.name,
    description: template?.description?.trim() || base.description,
    hero: {
      title: template?.hero?.title?.trim() || base.hero.title,
      subtitle: template?.hero?.subtitle?.trim() || base.hero.subtitle,
      ctaText: template?.hero?.ctaText?.trim() || base.hero.ctaText,
    },
    theme: {
      primaryColor: template?.theme?.primaryColor || base.theme.primaryColor,
      secondaryColor:
        template?.theme?.secondaryColor || base.theme.secondaryColor,
      accentColor: template?.theme?.accentColor || base.theme.accentColor,
      fontFamily: template?.theme?.fontFamily || base.theme.fontFamily,
      borderRadius: template?.theme?.borderRadius || base.theme.borderRadius,
    },
    content: {
      featuredProductsEyebrow:
        templateContent?.featuredProductsEyebrow?.trim() ||
        fallbackContent.featuredProductsEyebrow,
      featuredProductsTitle:
        templateContent?.featuredProductsTitle?.trim() ||
        fallbackContent.featuredProductsTitle,
      categoriesEyebrow:
        templateContent?.categoriesEyebrow?.trim() ||
        fallbackContent.categoriesEyebrow,
      categoriesFeatures: templateContent?.categoriesFeatures?.length
        ? templateContent.categoriesFeatures
        : fallbackContent.categoriesFeatures,
      testimonialsEyebrow:
        templateContent?.testimonialsEyebrow?.trim() ||
        fallbackContent.testimonialsEyebrow,
      testimonialsTitle:
        templateContent?.testimonialsTitle?.trim() ||
        fallbackContent.testimonialsTitle,
      newsletterTitle:
        templateContent?.newsletterTitle?.trim() ||
        fallbackContent.newsletterTitle,
      faqEyebrow:
        templateContent?.faqEyebrow?.trim() || fallbackContent.faqEyebrow,
      faqTitle: templateContent?.faqTitle?.trim() || fallbackContent.faqTitle,
    },
    layout: {
      templateStyle:
        template?.layout?.templateStyle || base.layout.templateStyle,
      sections: template?.layout?.sections?.length
        ? template.layout.sections
        : base.layout.sections,
      productCardStyle:
        template?.layout?.productCardStyle || base.layout.productCardStyle,
    },
  };
}

export function CustomTemplateBuilder() {
  const activeStoreId = useStoreBuilder((state) => state.activeStoreId);
  const { data: { data: store = {} } = {} } = useStore(activeStoreId || "");
  const saveTemplate = useUpdateCustomTemplate(activeStoreId || "");
  const [template, setTemplate] = useState<CustomTemplateConfig | null>(null);
  const [draggingSection, setDraggingSection] = useState<HomeSection | null>(
    null,
  );
  const [dragOverSection, setDragOverSection] = useState<HomeSection | null>(
    null,
  );

  useEffect(() => {
    if (!store) return;

    setTemplate(
      normalizeTemplate(store.businessName, store.customTemplate, {
        hero: store.hero,
        theme: store.theme,
        layout: store.layout,
      }),
    );
  }, [store]);

  if (!activeStoreId || !store || !template) return null;

  const toggleSection = (section: HomeSection) => {
    setTemplate((current) => {
      if (!current) return current;

      const sections = current.layout.sections.includes(section)
        ? current.layout.sections.filter((value) => value !== section)
        : [...current.layout.sections, section];

      return {
        ...current,
        layout: {
          ...current.layout,
          sections,
        },
      };
    });
  };

  const reorderSections = (
    fromSection: HomeSection,
    toSection: HomeSection,
  ) => {
    setTemplate((current) => {
      if (!current || fromSection === toSection) return current;

      const sections = [...current.layout.sections];
      const fromIndex = sections.indexOf(fromSection);
      const toIndex = sections.indexOf(toSection);

      if (fromIndex === -1 || toIndex === -1) return current;

      sections.splice(fromIndex, 1);
      const adjustedIndex = fromIndex < toIndex ? toIndex - 1 : toIndex;
      sections.splice(adjustedIndex, 0, fromSection);

      return {
        ...current,
        layout: {
          ...current.layout,
          sections,
        },
      };
    });
  };

  const activeSections = template.layout.sections.filter((section) =>
    sectionOptions.some((option) => option.value === section),
  );

  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-700">
          <WandSparkles className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            Custom template builder
          </h3>
          <p className="text-sm text-slate-500">
            Build a store-specific layout by shaping the hero, palette, and
            section order.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Template name
            </label>
            <Input
              value={template.name}
              onChange={(event) =>
                setTemplate({ ...template, name: event.target.value })
              }
              placeholder="My custom storefront"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Description
            </label>
            <Textarea
              rows={3}
              value={template.description}
              onChange={(event) =>
                setTemplate({ ...template, description: event.target.value })
              }
              placeholder="Describe the visual direction and audience."
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">
                Hero title
              </label>
              <Input
                value={template.hero.title}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    hero: { ...template.hero, title: event.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">
                Hero subtitle
              </label>
              <Textarea
                rows={4}
                value={template.hero.subtitle}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    hero: { ...template.hero, subtitle: event.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">
                CTA text
              </label>
              <Input
                value={template.hero.ctaText}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    hero: { ...template.hero, ctaText: event.target.value },
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <h4 className="text-sm font-semibold text-slate-950">
                Section copy
              </h4>
              <p className="text-xs text-slate-500">
                Edit the predefined text that appears inside the custom
                template.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Featured products eyebrow
                </label>
                <Input
                  value={template.content?.featuredProductsEyebrow ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        featuredProductsEyebrow: event.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Featured products title
                </label>
                <Textarea
                  rows={3}
                  value={template.content?.featuredProductsTitle ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        featuredProductsTitle: event.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Categories eyebrow
                </label>
                <Input
                  value={template.content?.categoriesEyebrow ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        categoriesEyebrow: event.target.value,
                      },
                    })
                  }
                />
              </div>
              {(
                (
                  template.content?.categoriesFeatures ??
                  buildDefaultContent().categoriesFeatures
                ).slice(0, 4) as TemplateFeature[]
              ).map((feature, index) => (
                <div
                  key={`${feature.title}-${index}`}
                  className="space-y-2 md:col-span-2 rounded-2xl border border-slate-200 bg-white p-3"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Category feature {index + 1}
                  </div>
                  <label className="block text-sm font-medium text-slate-700">
                    Title
                  </label>
                  <Input
                    value={feature.title}
                    onChange={(event) => {
                      const categoriesFeatures = [
                        ...(template.content?.categoriesFeatures ??
                          buildDefaultContent().categoriesFeatures),
                      ];
                      categoriesFeatures[index] = {
                        ...categoriesFeatures[index],
                        title: event.target.value,
                      };

                      setTemplate({
                        ...template,
                        content: {
                          ...(template.content ?? buildDefaultContent()),
                          categoriesFeatures,
                        },
                      });
                    }}
                  />
                  <label className="block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <Textarea
                    rows={3}
                    value={feature.description}
                    onChange={(event) => {
                      const categoriesFeatures = [
                        ...(template.content?.categoriesFeatures ??
                          buildDefaultContent().categoriesFeatures),
                      ];
                      categoriesFeatures[index] = {
                        ...categoriesFeatures[index],
                        description: event.target.value,
                      };

                      setTemplate({
                        ...template,
                        content: {
                          ...(template.content ?? buildDefaultContent()),
                          categoriesFeatures,
                        },
                      });
                    }}
                  />
                </div>
              ))}
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Testimonials eyebrow
                </label>
                <Input
                  value={template.content?.testimonialsEyebrow ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        testimonialsEyebrow: event.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Testimonials title
                </label>
                <Textarea
                  rows={2}
                  value={template.content?.testimonialsTitle ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        testimonialsTitle: event.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Newsletter title
                </label>
                <Input
                  value={template.content?.newsletterTitle ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        newsletterTitle: event.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  FAQ eyebrow
                </label>
                <Input
                  value={template.content?.faqEyebrow ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        faqEyebrow: event.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  FAQ title
                </label>
                <Textarea
                  rows={2}
                  value={template.content?.faqTitle ?? ""}
                  onChange={(event) =>
                    setTemplate({
                      ...template,
                      content: {
                        ...(template.content ?? buildDefaultContent()),
                        faqTitle: event.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Primary color
              </label>
              <Input
                type="color"
                className="h-12 rounded-2xl p-1"
                value={template.theme.primaryColor}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    theme: {
                      ...template.theme,
                      primaryColor: event.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Secondary color
              </label>
              <Input
                type="color"
                className="h-12 rounded-2xl p-1"
                value={template.theme.secondaryColor}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    theme: {
                      ...template.theme,
                      secondaryColor: event.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Accent color
              </label>
              <Input
                type="color"
                className="h-12 rounded-2xl p-1"
                value={template.theme.accentColor}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    theme: {
                      ...template.theme,
                      accentColor: event.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Font family
              </label>
              <Select
                value={template.theme.fontFamily}
                onChange={(event) =>
                  setTemplate({
                    ...template,
                    theme: {
                      ...template.theme,
                      fontFamily: event.target.value,
                    },
                  })
                }
              >
                {fontFamilyOptions.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Corner radius
            </label>
            <div className="flex flex-wrap gap-3">
              {(["sm", "md", "lg"] as const).map((radius) => (
                <button
                  key={radius}
                  type="button"
                  onClick={() =>
                    setTemplate({
                      ...template,
                      theme: { ...template.theme, borderRadius: radius },
                    })
                  }
                  className={`rounded-full px-4 py-2 text-sm font-medium ${template.theme.borderRadius === radius ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700"}`}
                >
                  {radius.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <LayoutTemplate className="h-4 w-4" />
              Sections order
            </div>
            <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-3">
              {sectionOptions.map((section) => {
                const isActive = template.layout.sections.includes(
                  section.value,
                );

                return (
                  <div
                    key={section.value}
                    draggable={isActive}
                    onDragStart={() => {
                      if (isActive) setDraggingSection(section.value);
                    }}
                    onDragOver={(event) => {
                      if (!isActive || !draggingSection) return;
                      event.preventDefault();
                      setDragOverSection(section.value);
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      if (draggingSection && isActive) {
                        reorderSections(draggingSection, section.value);
                      }
                      setDraggingSection(null);
                      setDragOverSection(null);
                    }}
                    onDragEnd={() => {
                      setDraggingSection(null);
                      setDragOverSection(null);
                    }}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-3 py-2 transition ${isActive ? "cursor-grab bg-white" : "bg-slate-100 opacity-80"} ${dragOverSection === section.value ? "border-emerald-400 ring-2 ring-emerald-200" : "border-slate-200"}`}
                  >
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleSection(section.value)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${isActive ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-700"}`}
                      >
                        {isActive ? "Remove" : "Add"}
                      </button>
                      <div>
                        <div className="text-sm font-medium text-slate-900">
                          {section.label}
                        </div>
                        <div className="text-xs text-slate-500">
                          {isActive
                            ? "Drag to reorder"
                            : "Click to add to preview"}
                        </div>
                      </div>
                    </div>
                    {isActive ? (
                      <div className="flex items-center gap-2 text-slate-400">
                        <GripVertical className="h-4 w-4" />
                        <span className="text-xs uppercase tracking-[0.18em]">
                          Drag
                        </span>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Product card style
            </label>
            <Select
              value={template.layout.productCardStyle}
              onChange={(event) =>
                setTemplate({
                  ...template,
                  layout: {
                    ...template.layout,
                    productCardStyle: event.target
                      .value as CustomTemplateConfig["layout"]["productCardStyle"],
                  },
                })
              }
            >
              <option value="minimal">Minimal</option>
              <option value="classic">Classic</option>
              <option value="premium">Premium</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Template style
            </label>
            <Select
              value={template.layout.templateStyle}
              onChange={(event) =>
                setTemplate({
                  ...template,
                  layout: {
                    ...template.layout,
                    templateStyle: event.target
                      .value as CustomTemplateConfig["layout"]["templateStyle"],
                  },
                })
              }
            >
              {templateStyleOptions.map((style) => (
                <option key={style.value} value={style.value}>
                  {style.label}
                </option>
              ))}
            </Select>
            <p className="text-xs text-slate-500">
              {templateStyleOptions.find(
                (style) => style.value === template.layout.templateStyle,
              )?.description ?? "Choose the storefront shell before saving."}
            </p>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={() => saveTemplate.mutate(template)}
              disabled={saveTemplate.isPending}
            >
              Save Custom Template
            </Button>
          </div>
        </div>

        <div className="xl:sticky xl:top-6">
          <div
            className="rounded-[28px] border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_30px_80px_-45px_rgba(15,23,42,0.8)]"
            style={{ fontFamily: template.theme.fontFamily }}
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3 text-emerald-300">
                <Palette className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.2em] text-white/50">
                  Live preview canvas
                </div>
                <div className="text-lg font-semibold">{template.name}</div>
              </div>
            </div>

            <div className="overflow-hidden rounded-4xl border border-white/10 bg-white/5">
              <div
                className="border-b border-white/10 px-4 py-3"
                style={{
                  background:
                    "linear-gradient(90deg, color-mix(in srgb, var(--primary) 30%, #0f172a), color-mix(in srgb, var(--secondary) 15%, #0f172a))",
                }}
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/50">
                  <span>Storefront preview</span>
                  <span>Desktop canvas</span>
                </div>
              </div>

              <div className="space-y-5 p-5">
                <div
                  className="rounded-[28px] border border-white/10 p-5"
                  style={{
                    background:
                      "radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 30%, transparent), transparent 34%), linear-gradient(180deg, color-mix(in srgb, var(--primary) 18%, #111827), #0f172a)",
                  }}
                >
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/50">
                    <span>Hero</span>
                    <span>•</span>
                    <span>
                      {template.theme.borderRadius.toUpperCase()} corners
                    </span>
                  </div>
                  <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                    <div>
                      <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/70">
                        {template.description}
                      </div>
                      <h4 className="mt-4 text-3xl font-semibold leading-tight">
                        {template.hero.title}
                      </h4>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                        {template.hero.subtitle}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <span
                          className="rounded-full px-4 py-2 text-sm font-semibold text-slate-950"
                          style={{
                            backgroundColor: template.theme.accentColor,
                          }}
                        >
                          {template.hero.ctaText}
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80">
                          Save draft
                        </span>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                      {[
                        ["Primary", template.theme.primaryColor],
                        ["Accent", template.theme.accentColor],
                        ["Secondary", template.theme.secondaryColor],
                      ].map(([label, color]) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-white/10 p-3"
                          style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                        >
                          <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/40">
                            <span>{label}</span>
                            <span>{color}</span>
                          </div>
                          <div
                            className="mt-3 h-10 rounded-xl"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Sections order
                    </div>
                    <div className="mt-3 space-y-2">
                      {activeSections.map((section, index) => {
                        const label = sectionOptions.find(
                          (option) => option.value === section,
                        )?.label;

                        return (
                          <div
                            key={section}
                            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                          >
                            <span className="text-white/80">{label}</span>
                            <span className="text-white/35">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Product cards
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                      {Array.from({ length: 3 }).map((_, index) => (
                        <div
                          key={index}
                          className="rounded-2xl border border-white/10 bg-white/5 p-3"
                        >
                          <div
                            className="h-28 rounded-xl"
                            style={{
                              background:
                                index === 0
                                  ? `linear-gradient(180deg, ${template.theme.primaryColor}, ${template.theme.secondaryColor})`
                                  : index === 1
                                    ? `linear-gradient(180deg, ${template.theme.accentColor}, ${template.theme.primaryColor})`
                                    : `linear-gradient(180deg, ${template.theme.secondaryColor}, ${template.theme.accentColor})`,
                            }}
                          />
                          <div className="mt-3 text-sm font-semibold text-white/85">
                            Preview product {index + 1}
                          </div>
                          <div className="mt-1 text-xs text-white/45">
                            {template.layout.productCardStyle} style
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Theme
                    </div>
                    <div className="mt-2 text-sm text-white/80">
                      {template.theme.fontFamily}
                    </div>
                    <div className="mt-1 text-sm text-white/60">
                      Radius: {template.theme.borderRadius.toUpperCase()}
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Saved scope
                    </div>
                    <div className="mt-2 text-sm text-white/80">
                      Current store only
                    </div>
                    <div className="mt-1 text-sm text-white/60">
                      Changes update the storefront immediately after save.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
