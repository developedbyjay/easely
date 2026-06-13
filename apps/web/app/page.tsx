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
    const wakeUpBackend = async () => {
      try {
        await apiClient.get("/");
        console.log("API connection established.");
      } catch (error) {
        console.log("API is initializing...");
      }
    };

    wakeUpBackend();
  }, []);

  return (
    <Shell>
     
      <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-20 pt-12 md:pt-20">
        <section className="grid gap-12 lg:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            <div className="mb-6 w-fit inline-flex rounded-full border border-emerald-200/60 bg-emerald-50/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700 backdrop-blur-sm shadow-sm">
              AI COMMERCE BUILDER
            </div>

         
            <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-950 leading-[1.1]">
              Build merchant storefronts from a prompt, then polish them in a
              modern dashboard.
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-8 text-slate-600 md:mt-8">
              Create stunning e-commerce experiences with the power of AI and
              effortless design. Our platform transforms your ideas into
              polished storefronts, ready to captivate customers and drive
              sales.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
              <Link
                href="/register"
                className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-slate-950 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-950/20 transition-all duration-300 hover:scale-105 hover:bg-slate-800 hover:shadow-xl active:scale-95"
              >
                Start now
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/dashboard"
                className="flex w-full sm:w-auto items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:bg-slate-50 hover:border-slate-300 active:scale-95"
              >
                Open dashboard
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Demo Card */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 ease-out">
            {/* Decorative background blur to make the card pop */}
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-emerald-500/20 to-slate-900/20 opacity-50 blur-2xl transition-opacity duration-500 hover:opacity-70"></div>

            <Card className="relative overflow-hidden p-0 rounded-[2rem] border-0 shadow-2xl transition-transform duration-500 hover:-translate-y-2">
              <div className="h-full bg-[linear-gradient(135deg,#0f172a,#1e293b,#0f766e)] p-6 sm:p-8 text-white">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 backdrop-blur-md shadow-inner">
                  <div className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                    Prompt example
                  </div>
                  <div className="text-base sm:text-lg leading-relaxed text-white/95 font-medium">
                    "Create a premium skincare store for women in Lagos with
                    blush and charcoal colors, elegant typography, and featured
                    hydration products."
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl transform transition-transform duration-300 hover:scale-[1.02]">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                      <Store className="h-4 w-4 text-emerald-600" />
                      Generated blueprint
                    </div>
                    <div className="space-y-2 text-sm font-medium text-slate-600">
                      <div className="flex justify-between border-b border-slate-100 pb-1">
                        <span className="text-slate-400">Category</span>
                        <span>Beauty</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 pb-1">
                        <span className="text-slate-400">Theme</span>
                        <span>Minimal Blush</span>
                      </div>
                      <div className="flex justify-between pb-1">
                        <span className="text-slate-400">Products</span>
                        <span>8 Seeded</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-center leading-relaxed text-emerald-50/80 backdrop-blur-sm">
                    Ready for live customization in the dashboard.
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <section className="mt-20 md:mt-32 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="group relative overflow-hidden p-6 sm:p-8 border-slate-200/60 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200/60 cursor-default"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/0 to-emerald-50/0 transition-colors duration-300 group-hover:from-emerald-50/50 group-hover:to-transparent"></div>

                <div className="relative z-10 mb-5 inline-flex rounded-2xl bg-slate-100 p-3 text-slate-700 transition-all duration-300 group-hover:bg-emerald-100 group-hover:text-emerald-700 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="relative z-10 text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-emerald-950">
                  {feature.title}
                </h2>
                <p className="relative z-10 mt-3 text-sm leading-relaxed text-slate-600">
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
