import { getLocaleContent, type Locale } from "../lib/i18n";

// TODO i18n: Substituir por useLocale() hook
export const CURRENT_LOCALE: Locale = "en";

const content = getLocaleContent(CURRENT_LOCALE);

export type TechLevel = "working" | "solid" | "fluent";

export type TechCategory =
  | "core"
  | "framework"
  | "styling"
  | "mobile"
  | "testing"
  | "backend"
  | "devtools"
  | "infrastructure"
  | "automation";

export interface TechStack {
  id: string;
  name: string;
  category: TechCategory;
  level: TechLevel;
}

export const TECH_LEVELS: Record<TechLevel, { size: number; glow: number }> = {
  fluent: { size: 2, glow: 18 },
  solid: { size: 1.75, glow: 14 },
  working: { size: 1.5, glow: 10 },
};

export const TECH_CONFIG: TechStack[] = [
  { id: "html", name: "HTML", category: "core", level: "fluent" },
  { id: "css", name: "CSS", category: "core", level: "fluent" },
  { id: "javascript", name: "JavaScript", category: "core", level: "fluent" },
  { id: "typescript", name: "TypeScript", category: "core", level: "fluent" },
  { id: "react", name: "React", category: "framework", level: "fluent" },
  { id: "nextjs", name: "Next.js", category: "framework", level: "fluent" },
  { id: "angular", name: "Angular", category: "framework", level: "fluent" },
  { id: "vuejs", name: "Vue.js", category: "framework", level: "solid" },
  { id: "tailwind", name: "Tailwind", category: "styling", level: "solid" },
  {
    id: "sass_scss",
    name: "SASS/SCSS",
    category: "styling",
    level: "working",
  },
  {
    id: "react_native",
    name: "React Native",
    category: "mobile",
    level: "solid",
  },
  { id: "jest", name: "Jest", category: "testing", level: "solid" },
  { id: "cypress", name: "Cypress", category: "testing", level: "solid" },
  { id: "nodejs", name: "Node.js", category: "backend", level: "solid" },
  { id: "rest_api", name: "REST API", category: "backend", level: "solid" },
  {
    id: "postgres",
    name: "PostgreSQL",
    category: "backend",
    level: "solid",
  },
  { id: "github", name: "GitHub", category: "devtools", level: "fluent" },
  { id: "figma", name: "Figma", category: "devtools", level: "solid" },
  {
    id: "analytics",
    name: "Analytics",
    category: "devtools",
    level: "working",
  },
  {
    id: "docker",
    name: "Docker",
    category: "infrastructure",
    level: "working",
  },
  { id: "nginx", name: "Nginx", category: "infrastructure", level: "working" },
  {
    id: "vercel",
    name: "Vercel",
    category: "infrastructure",
    level: "working",
  },
  { id: "n8n", name: "N8N", category: "automation", level: "fluent" },
];

export const CATEGORY_COLORS: Record<TechCategory, string> = {
  core: "#60A5FA",
  framework: "#34D399",
  styling: "#FBBF24",
  mobile: "#F472B6",
  testing: "#FB923C",
  backend: "#2DD4BF",
  devtools: "#94A3B8",
  infrastructure: "#8B5CF6",
  automation: "#F43F5E",
};

export const CATEGORY_POSITIONS: Record<
  TechCategory,
  { cx: number; cy: number }
> = {
  framework: { cx: 0.25, cy: 0.22 },
  core: { cx: 0.5, cy: 0.3 },
  mobile: { cx: 0.62, cy: 0.28 },
  backend: { cx: 0.75, cy: 0.35 },
  testing: { cx: 0.36, cy: 0.55 },
  devtools: { cx: 0.52, cy: 0.7 },
  infrastructure: { cx: 0.88, cy: 0.67 },
  styling: { cx: 0.3, cy: 0.8 },
  automation: { cx: 0.2, cy: 0.62 },
};

export const CATEGORY_LABELS: Record<TechCategory, string> = {
  core: content.techCategories.core,
  framework: content.techCategories.framework,
  mobile: content.techCategories.mobile,
  styling: content.techCategories.styling,
  testing: content.techCategories.testing,
  backend: content.techCategories.backend,
  infrastructure: content.techCategories.infrastructure,
  devtools: content.techCategories.devtools,
  automation: content.techCategories.automation,
};
