"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui";
import { useLogout } from "@/hooks/use-mutation";
import { Menu } from "lucide-react";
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
  const { user, token } = useAuthStore((s) => s);
  const storeId = useStoreBuilder((s) => s.activeStoreId);
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!user || !token) {
      router.push("/login");
    } else {
      setIsAuthorized(true);
      
    }
  }, [user, token, router]);



  if (!isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="text-sm text-slate-500">Verifying access...</span>
      </div>
    );
  }
  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-slate-50 via-emerald-50/20 to-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200/50 bg-white/70 backdrop-blur-sm px-4 py-4 shadow-sm sm:px-6 sm:py-6">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wide sm:text-sm">
              Dashboard
            </div>
            <h1 className="mt-1 truncate text-xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back{user ? `, ${transformName(user.name)}` : ""}
            </h1>
          </div>
          <Button
            className="ml-2 whitespace-nowrap bg-gradient-to-r from-slate-900 to-slate-800 text-xs text-white shadow-lg hover:shadow-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-200 sm:ml-6 sm:text-base"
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
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Content area */}
        <main className="flex-1 overflow-auto">
          <div className="min-h-full bg-gradient-to-br from-white/50 via-emerald-50/10 to-transparent px-4 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-10">
            <div className="mx-auto max-w-6xl">
              <div className="animate-in fade-in duration-300">
                {/* Overview section */}
                {activeSection === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Get Started
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Create and manage your online stores
                      </p>
                    </div>
                    <StoreGenerationForm />
                    <StoreList />
                  </div>
                )}

                {/* Publish Store section */}
                {activeSection === "publish-store" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Publish Store
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Make your store live and accessible
                      </p>
                    </div>
                    <PublishControls />
                  </div>
                )}

                {/* Products section */}
                {activeSection === "products" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Products
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Manage your product catalog and inventory
                      </p>
                    </div>
                    <ProductManagement />
                  </div>
                )}

                {/* Analytics section */}
                {activeSection === "analytics" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Analytics
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Track your store performance and insights
                      </p>
                    </div>
                    <AnalyticsPanel />
                  </div>
                )}

                {/* Templates section */}
                {activeSection === "templates" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Templates
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Choose from our collection of beautiful templates
                      </p>
                    </div>
                    <TemplateLibrary />
                  </div>
                )}

                {/* Theme section */}
                {activeSection === "theme" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Theme
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Customize the look and feel of your store
                      </p>
                    </div>
                    <ThemePage />
                  </div>
                )}

                {/* Content section */}
                {activeSection === "content" && storeId && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Content
                      </h2>
                      <p className="mt-1 text-sm text-slate-600 sm:text-base">
                        Edit and manage your store content
                      </p>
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
                          Please select or create a store first to access this
                          section.
                        </p>
                        <Button
                          className="mt-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white hover:from-slate-800 hover:to-slate-700 transition-all duration-200"
                          onClick={() => setActiveSection("overview")}
                        >
                          Go to Store List
                        </Button>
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
