"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui";
import { useLogout } from "@/hooks/use-mutation";
import {
  AnalyticsPanel,
  ContentEditor,
  ProductManagement,
  PublishControls,
  StoreGenerationForm,
  StoreList,
  TemplateLibrary,
  ThemeEditor,
  ThemePage,
  DashboardSidebar,
} from "@/components/dashboard";
import { useStoreBuilder } from "@/store/store-builder";

function transformName(name: string) {
  if (!name) return "";
  const parts = name.trim().split(" ");
  return parts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export default function DashboardPage() {
  const logout = useLogout();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const storeId = useStoreBuilder((s) => s.activeStoreId);
  const [activeSection, setActiveSection] = useState("overview");

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-slate-50 via-emerald-50/20 to-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200/50 bg-white/70 backdrop-blur-sm px-6 py-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
              Dashboard
            </div>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Welcome back{user ? `, ${transformName(user.name)}` : ""}
            </h1>
          </div>
          <Button
            className="ml-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg hover:shadow-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-200"
            onClick={async () => {
              await logout.mutateAsync();
              router.push("/");
            }}
          >
            Logout
          </Button>
        </div>
      </header>

      {/* Main content with sidebar */}
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        {/* Content area */}
        <main className="flex-1 overflow-auto">
          <div className="min-h-full bg-gradient-to-br from-white/50 via-emerald-50/10 to-transparent px-6 py-8 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="animate-in fade-in duration-300">
                {/* Overview section */}
                {activeSection === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Get Started</h2>
                      <p className="mt-1 text-slate-600">Create and manage your online stores</p>
                    </div>
                    <StoreGenerationForm />
                    <StoreList />
                  </div>
                )}

                {/* Store Generation section */}
                {activeSection === "store-generation" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Publish Store</h2>
                      <p className="mt-1 text-slate-600">Make your store live and accessible</p>
                    </div>
                    <PublishControls />
                  </div>
                )}

                {/* Products section */}
                {activeSection === "products" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Products</h2>
                      <p className="mt-1 text-slate-600">Manage your product catalog and inventory</p>
                    </div>
                    <ProductManagement />
                  </div>
                )}

                {/* Analytics section */}
                {activeSection === "analytics" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Analytics</h2>
                      <p className="mt-1 text-slate-600">Track your store performance and insights</p>
                    </div>
                    <AnalyticsPanel />
                  </div>
                )}

                {/* Templates section */}
                {activeSection === "templates" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Templates</h2>
                      <p className="mt-1 text-slate-600">Choose from our collection of beautiful templates</p>
                    </div>
                    <TemplateLibrary />
                  </div>
                )}

                {/* Theme section */}
                {activeSection === "theme" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Theme</h2>
                      <p className="mt-1 text-slate-600">Customize the look and feel of your store</p>
                    </div>
                    <ThemePage />
                  </div>
                )}

                {/* Content section */}
                {activeSection === "content" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Content</h2>
                      <p className="mt-1 text-slate-600">Edit and manage your store content</p>
                    </div>
                    <ContentEditor />
                  </div>
                )}

                {/* Message when no store is selected */}
                {!storeId &&
                  activeSection !== "overview" &&
                  activeSection !== "store-generation" && (
                    <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white/60 backdrop-blur-sm py-16">
                      <div className="text-center">
                        <p className="text-slate-600 font-medium">
                          Please select or create a store first to access this section.
                        </p>
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
