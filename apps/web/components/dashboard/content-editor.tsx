"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, Type } from "lucide-react";
import { Button, Card, Input, Textarea } from "../ui";
import { useStoreBuilder } from "@/store/store-builder";
import { useStore } from "@/hooks/use-queries";
import { CustomTemplateContent, Hero } from "@autostore/shared-types";
import { useUpdateContent, useUpdateHero } from "@/hooks/use-mutation";

function buildDefaultContent(): CustomTemplateContent {
  return {
    featuredProductsEyebrow: "Featured products",
    featuredProductsTitle: "Shaped around the template structure",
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
          "Switching to a different template does not change the underlying products.",
      },
    ],
    testimonialsEyebrow: "Merchant feedback",
    testimonialsTitle: "A warmer, more premium feel for storefronts",
    newsletterTitle: "Keep shoppers coming back with your storefront",
    faqEyebrow: "FAQ",
    faqTitle: "Answers for shoppers before they buy",
  };
}

export function ContentEditor() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStore(activeStoreId || "");
  const updateHero = useUpdateHero(activeStoreId || "");
  const updateContent = useUpdateContent(activeStoreId || "");
  const [hero, setHero] = useState<Hero | null>(null);
  const [content, setContent] = useState<CustomTemplateContent | null>(null);
  const [hideContent, setHideContent] = useState(false);

  useEffect(() => {
    if (data?.hero) setHero(data.hero);
    if (data?.content) setContent(data.content);
    else setContent(buildDefaultContent());
  }, [data]);

  if (!activeStoreId || !hero || !content) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
          <Type className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            Content editor
          </h3>
          <p className="text-sm text-slate-500">
            Refine the hero headline, supporting line, and CTA.
          </p>
        </div>
        <button
          type="button"
          aria-label={hideContent ? "Show content" : "Hide content"}
          onClick={() => setHideContent(!hideContent)}
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100"
        >
          {hideContent ? (
            <Plus className="h-4 w-4" />
          ) : (
            <Minus className="h-4 w-4" />
          )}
        </button>
      </div>
      <div className={`${hideContent ? "hidden" : ""}`}>
        <div className="space-y-4">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Hero title
          </label>
          <Input
            value={hero.title}
            onChange={(e) => setHero({ ...hero, title: e.target.value })}
          />
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Hero subtitle
          </label>
          <Textarea
            rows={4}
            value={hero.subtitle}
            onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
          />
          <label className="mb-1 block text-sm font-medium text-slate-700">
            CTA text
          </label>
          <Input
            value={hero.ctaText}
            onChange={(e) => setHero({ ...hero, ctaText: e.target.value })}
          />
          <div className="flex justify-end">
            <Button
              onClick={() => updateHero.mutate(hero)}
              disabled={updateHero.isPending}
            >
              Save Hero Copy
            </Button>
          </div>
        </div>
        <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-950">
              Predefined template copy
            </h4>
            <p className="text-xs text-slate-500">
              Edit the section text used by the built-in storefront templates.
            </p>
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Featured products eyebrow
          </label>
          <Input
            value={content.featuredProductsEyebrow}
            onChange={(e) =>
              setContent({
                ...content,
                featuredProductsEyebrow: e.target.value,
              })
            }
          />
          <label className="block text-sm font-medium text-slate-700">
            Featured products title
          </label>
          <Textarea
            rows={3}
            value={content.featuredProductsTitle}
            onChange={(e) =>
              setContent({ ...content, featuredProductsTitle: e.target.value })
            }
          />
          <label className="block text-sm font-medium text-slate-700">
            Categories eyebrow
          </label>
          <Input
            value={content.categoriesEyebrow}
            onChange={(e) =>
              setContent({ ...content, categoriesEyebrow: e.target.value })
            }
          />
          <div className="space-y-3">
            {content.categoriesFeatures.map((feature, index) => (
              <div
                key={`${feature.title}-${index}`}
                className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Category feature {index + 1}
                </div>
                <label className="block text-sm font-medium text-slate-700">
                  Title
                </label>
                <Input
                  value={feature.title}
                  onChange={(e) => {
                    const categoriesFeatures = [...content.categoriesFeatures];
                    categoriesFeatures[index] = {
                      ...categoriesFeatures[index],
                      title: e.target.value,
                    };
                    setContent({ ...content, categoriesFeatures });
                  }}
                />
                <label className="block text-sm font-medium text-slate-700">
                  Description
                </label>
                <Textarea
                  rows={3}
                  value={feature.description}
                  onChange={(e) => {
                    const categoriesFeatures = [...content.categoriesFeatures];
                    categoriesFeatures[index] = {
                      ...categoriesFeatures[index],
                      description: e.target.value,
                    };
                    setContent({ ...content, categoriesFeatures });
                  }}
                />
              </div>
            ))}
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Testimonials eyebrow
          </label>
          <Input
            value={content.testimonialsEyebrow}
            onChange={(e) =>
              setContent({ ...content, testimonialsEyebrow: e.target.value })
            }
          />
          <label className="block text-sm font-medium text-slate-700">
            Testimonials title
          </label>
          <Textarea
            rows={2}
            value={content.testimonialsTitle}
            onChange={(e) =>
              setContent({ ...content, testimonialsTitle: e.target.value })
            }
          />
          <label className="block text-sm font-medium text-slate-700">
            Newsletter title
          </label>
          <Input
            value={content.newsletterTitle}
            onChange={(e) =>
              setContent({ ...content, newsletterTitle: e.target.value })
            }
          />
          <label className="block text-sm font-medium text-slate-700">
            FAQ eyebrow
          </label>
          <Input
            value={content.faqEyebrow}
            onChange={(e) =>
              setContent({ ...content, faqEyebrow: e.target.value })
            }
          />
          <label className="block text-sm font-medium text-slate-700">
            FAQ title
          </label>
          <Textarea
            rows={2}
            value={content.faqTitle}
            onChange={(e) =>
              setContent({ ...content, faqTitle: e.target.value })
            }
          />
        </div>
        <div className="mt-6 flex justify-end">
          <Button
            onClick={() => updateContent.mutate(content)}
            disabled={updateContent.isPending}
          >
            Save Template Copy
          </Button>
        </div>
      </div>
    </Card>
  );
}
