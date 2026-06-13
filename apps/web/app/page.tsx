"use client";
import { Shell } from "@/components/shell";
import Link from "next/link";
import {
  ArrowRight,
  LayoutTemplate,
  Palette,
  Sparkles,
  Store,
} from "lucide-react";
import { JSX } from "react/jsx-dev-runtime";
import { Card } from "@/components/ui";
import { useEffect } from "react";
import { apiClient } from "@/lib/request";

const features = [
  {
    icon: Sparkles,
    title: "Prompt to blueprint",
    text: "Describe the store in plain English. The backend turns it into a structured storefront blueprint.",
  },
  {
    icon: LayoutTemplate,
    title: "Template-driven rendering",
    text: "Switch among modern templates while keeping products, hero copy, and analytics intact.",
  },
  {
    icon: Palette,
    title: "Live customization",
    text: "Use the dashboard to refine theme colors, typography feel, hero copy, and publishing state.",
  },
];

export default function Home(): JSX.Element {
  useEffect(() => {
    const healthCheck = async () => {
      try {
        const response: { data: [] } = await apiClient.get("/");
        console.log("API Health Check Response:", response.data);
      } catch (error) {
        console.log("Api is initializing:", error);
      }
    };

    healthCheck();
  }, []);
  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
              AI COMMERCE BUILDER
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 md:text-7xl">
              Build merchant storefronts from a prompt, then polish them in a
              modern dashboard.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Create stunning e-commerce experiences with the power of AI and
              effortless design. Our platform transforms your ideas into
              polished storefronts, ready to captivate customers and drive
              sales.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-950/20"
              >
                Start now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-slate-200/70 bg-white/90 px-6 py-3 text-sm font-semibold text-slate-800"
              >
                Open dashboard
              </Link>
            </div>
          </div>
          <Card className="overflow-hidden p-0">
            <div className="h-full bg-[linear-gradient(135deg,#0f172a,#1e293b,#0f766e)] p-8 text-white">
              <div className="rounded-4xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                <div className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/70">
                  Prompt example
                </div>
                <div className="text-lg leading-8 text-white/90">
                  Create a premium skincare store for women in Lagos with blush
                  and charcoal colors, elegant typography, and featured
                  hydration products.
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-4xl bg-white p-5 text-slate-900 shadow-xl">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Store className="h-4 w-4" /> Generated blueprint
                  </div>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div>Category: Beauty</div>
                    <div>Template: Beauty Modern</div>
                    <div>Products seeded: 8</div>
                  </div>
                </div>
                <div className="rounded-4xl border border-white/10 bg-white/10 p-5 text-sm text-white/75">
                  Then edit the theme, hero, and publishing settings from the
                  dashboard
                </div>
              </div>
            </div>
          </Card>
        </section>
        <section className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="p-6">
                <div className="mb-4 inline-flex rounded-4xl bg-slate-100 p-3 text-slate-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-semibold text-slate-950">
                  {feature.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.text}
                </p>
              </Card>
            );
          })}
        </section>
      </main>
    </Shell>
  );
}
