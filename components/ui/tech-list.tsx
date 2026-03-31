"use client";

import React, { useState } from "react";
import { TechIcon } from "@/components/ui/tech-icon";
import {
  TECH_CONFIG,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  type TechCategory,
} from "@/data/tech-stack";

export interface TechListProps {
  className?: string;
  onTechClick?: (techName: string) => void;
  selectedTechNames?: string[];
}

export function TechList({
                           className = "",
                           onTechClick,
                           selectedTechNames = [],
                         }: TechListProps) {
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

  return (
    <div className={`${className}`}>
      <div className="hidden md:block md:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 md:[column-gap:1.25rem] lg:[column-gap:1.5rem] xl:[column-gap:1.75rem]">
        {categoryOrder.map((category) => {
          const techs = techByCategory[category];
          if (!techs || techs.length === 0) return null;

          return (
            <div key={category} className="mb-5 break-inside-avoid">
              <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 border-b border-slate-700/60 pb-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[category] }}
                />
                {CATEGORY_LABELS[category]}
              </h3>

              <ul className="space-y-2">
                {techs.map((tech) => {
                  const isSelected = selectedTechNames.includes(tech.name);

                  return (
                    <li key={tech.id} className="list-none">
                      <button
                        type="button"
                        onClick={() => onTechClick?.(tech.name)}
                        disabled={!onTechClick}
                        className={`w-full flex items-center justify-between gap-3 text-left text-slate-300 transition-colors ${
                          onTechClick
                            ? "cursor-pointer hover:text-white active:scale-[0.99] active:duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 rounded-md"
                            : ""
                        } ${isSelected ? "text-white" : ""}`}
                        aria-pressed={isSelected}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <TechIcon
                            name={tech.id}
                            className="h-4 w-auto opacity-60 invert flex-shrink-0"
                          />
                          <span className="text-sm">{tech.name}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-2.5 w-2.5 rounded-full shrink-0 transition-[opacity,transform] duration-200 ${
                            isSelected
                              ? "opacity-100 scale-110"
                              : "opacity-20 scale-100"
                          }`}
                          style={{
                            backgroundColor: CATEGORY_COLORS[tech.category],
                            boxShadow: isSelected
                              ? `0 0 8px ${CATEGORY_COLORS[tech.category]}`
                              : "none",
                          }}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="md:hidden space-y-6">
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
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full whitespace-nowrap transition-[background-color,color] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 ${
                  isActive
                    ? "shadow-md"
                    : "bg-slate-800/50 dark:bg-slate-800/50 bg-slate-200/50 text-slate-400 dark:text-slate-400 text-slate-600 hover:bg-slate-800/70 dark:hover:bg-slate-800/70 hover:bg-slate-300/70"
                }`}
                style={
                  isActive
                    ? {
                      backgroundColor: `${CATEGORY_COLORS[category]}20`,
                      color: CATEGORY_COLORS[category],
                      borderColor: `${CATEGORY_COLORS[category]}40`,
                      borderWidth: "1px",
                    }
                    : {}
                }
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[category] }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium">
                  {CATEGORY_LABELS[category]}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="grid gap-4 justify-items-center"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(70px, 1fr))",
          }}
        >
          {TECH_CONFIG.map((tech) => {
            const isSelected = selectedTechNames.includes(tech.name);
            const isHighlighted =
              activeCategories.length === 0 ||
              activeCategories.includes(tech.category);

            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => onTechClick?.(tech.name)}
                disabled={!onTechClick}
                className={`group flex flex-col items-center gap-2 transition-opacity ${
                  onTechClick
                    ? "cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 rounded-lg"
                    : ""
                } ${isHighlighted ? "opacity-100" : "opacity-30"}`}
                aria-pressed={isSelected}
              >
                <div className="relative">
                  <TechIcon
                    name={tech.id}
                    className="h-12 w-12 opacity-90 transition-transform group-hover:scale-110 dark:invert"
                  />
                  {isSelected && (
                    <div
                      className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full"
                      style={{
                        backgroundColor: CATEGORY_COLORS[tech.category],
                        boxShadow: `0 0 8px ${CATEGORY_COLORS[tech.category]}`,
                      }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <span className="text-xs text-center leading-tight font-medium text-slate-800 dark:text-slate-300">
                  {tech.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
