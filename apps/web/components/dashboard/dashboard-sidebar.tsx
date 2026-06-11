"use client";

import { cn } from "@/lib/utils";
import {
  Package,
  BarChart3,
  Layout,
  Edit3,
  Send,
  LayoutTemplate,
  Home,
  ShoppingBag,
} from "lucide-react";

interface DashboardSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sections = [
  { id: "overview", label: "Overview", icon: Home, color: "bg-blue-100 text-blue-600" },
  { id: "store-generation", label: "Store Generation", icon: Send, color: "bg-emerald-100 text-emerald-600" },
  { id: "products", label: "Products", icon: Package, color: "bg-purple-100 text-purple-600" },
  { id: "analytics", label: "Analytics", icon: BarChart3, color: "bg-orange-100 text-orange-600" },
  { id: "templates", label: "Templates", icon: LayoutTemplate, color: "bg-pink-100 text-pink-600" },
  { id: "theme", label: "Theme", icon: Layout, color: "bg-indigo-100 text-indigo-600" },
  { id: "content", label: "Content", icon: Edit3, color: "bg-cyan-100 text-cyan-600" },
];

export function DashboardSidebar({
  activeSection,
  onSectionChange,
}: DashboardSidebarProps) {
  return (
    <aside className="w-64 border-r border-slate-200 bg-gradient-to-b from-white to-slate-50">
      {/* Branding */}
      <div className="border-b border-slate-200 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 p-2 text-white shadow-lg">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Easelyfront</p>
            <p className="text-xs text-slate-500">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col space-y-2 p-4">
        <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Navigation
        </p>
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-md"
                  : "text-slate-700 hover:bg-slate-100"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center rounded-lg p-2 transition-all duration-200",
                  isActive
                    ? "bg-white/20 text-white"
                    : section.color
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span>{section.label}</span>
              {isActive && (
                <div className="absolute right-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-white" />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
