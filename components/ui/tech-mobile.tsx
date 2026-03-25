"use client";

import { useState } from "react";
import { TechIcon } from "@/components/ui/tech-icon";
import {
  TECH_CONFIG,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  type TechCategory,
} from "@/data/tech-stack";

const categoryOrder: TechCategory[] = [
  "core",
  "framework",
  "mobile",
  "styling",
  "testing",
  "backend",
  "devtools",
  "infrastructure",
  "automation",
];

export function TechMobile() {
  const [activeCategories, setActiveCategories] = useState<TechCategory[]>([]);

  const techByCategory = TECH_CONFIG.reduce(
    (acc, tech) => {
      if (!acc[tech.category]) {
        acc[tech.category] = [];
      }
      acc[tech.category].push(tech);
      return acc;
    },
    {} as Record<TechCategory, typeof TECH_CONFIG>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 justify-center">
        {categoryOrder.map((category) => {
          const techs = techByCategory[category];
          if (!techs || techs.length === 0) return null;

          const isActive = activeCategories.includes(category);

          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                if (isActive) {
                  setActiveCategories((prev) =>
                    prev.filter((c) => c !== category)
                  );
                } else {
                  setActiveCategories((prev) => [...prev, category]);
                }
              }}
              className={`group relative px-4 py-2 rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 ${
                isActive
                  ? "border-red-500 dark:border-[#00FFE3] bg-card shadow-md"
                  : "border-border/50 bg-card/50 hover:border-border/80 hover:bg-card hover:shadow-sm"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full transition-all"
                  style={{
                    backgroundColor: CATEGORY_COLORS[category],
                    boxShadow: isActive
                      ? `0 0 8px ${CATEGORY_COLORS[category]}80`
                      : "none",
                  }}
                  aria-hidden="true"
                />
                <span
                  className={`text-xs font-medium transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {CATEGORY_LABELS[category]}
                </span>
              </div>

              {isActive && (
                <div
                  className="absolute inset-0 rounded-xl opacity-5 pointer-events-none"
                  style={{ backgroundColor: CATEGORY_COLORS[category] }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-6 justify-center">
        {TECH_CONFIG.map((tech) => {
          const isHighlighted =
            activeCategories.length === 0 ||
            activeCategories.includes(tech.category);

          return (
            <div
              key={tech.id}
              className={`flex flex-col items-center gap-2 w-[70px] transition-opacity ${
                isHighlighted ? "opacity-100" : "opacity-20"
              }`}
            >
              <TechIcon
                name={tech.id}
                className="h-12 w-12 opacity-90 transition-transform hover:scale-110 dark:invert"
              />

              <span className="text-xs text-center leading-tight font-medium text-slate-800 dark:text-slate-300">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
