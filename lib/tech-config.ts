import { getLocaleContent, type Locale } from "./i18n";

// ============================================================================
// LOCALE CONFIGURATION
// ============================================================================

// TODO: Substituir por Context/State quando implementar troca de idioma
export const CURRENT_LOCALE: Locale = "en";

const content = getLocaleContent(CURRENT_LOCALE);

// ============================================================================
// TYPES
// ============================================================================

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

export interface TechConfig {
  id: string; // Corresponde ao nome do arquivo SVG (ex: "react", "react_native")
  name: string; // Nome de exibição (ex: "React", "React Native")
  category: TechCategory;
  level: TechLevel;
}

// ============================================================================
// TECH LEVELS
// ============================================================================

export const TECH_LEVELS: Record<TechLevel, { size: number; glow: number }> = {
  fluent: { size: 2, glow: 18 },
  solid: { size: 1.75, glow: 14 },
  working: { size: 1.5, glow: 10 },
};

// ============================================================================
// TECHS DATA
// ============================================================================

export const TECH_CONFIG: TechConfig[] = [
  // Core Languages (4) - FLUENT
  { id: "html", name: "HTML", category: "core", level: "fluent" },
  { id: "css", name: "CSS", category: "core", level: "fluent" },
  { id: "javascript", name: "JavaScript", category: "core", level: "fluent" },
  { id: "typescript", name: "TypeScript", category: "core", level: "fluent" },

  // Frameworks (4) - 3 Fluent, 1 Solid
  { id: "react", name: "React", category: "framework", level: "fluent" },
  { id: "nextjs", name: "Next.js", category: "framework", level: "fluent" },
  { id: "angular", name: "Angular", category: "framework", level: "fluent" },
  { id: "vuejs", name: "Vue.js", category: "framework", level: "solid" },

  // Styling (2) - 1 Solid, 1 Working
  { id: "tailwind", name: "Tailwind", category: "styling", level: "solid" },
  { id: "sass_scss", name: "SASS/SCSS", category: "styling", level: "working" },

  // Mobile (1) - Solid
  { id: "react_native", name: "React Native", category: "mobile", level: "solid" },

  // Testing (2) - Solid
  { id: "jest", name: "Jest", category: "testing", level: "solid" },
  { id: "cypress", name: "Cypress", category: "testing", level: "solid" },

  // Backend & APIs (3) - Solid
  { id: "nodejs", name: "Node.js", category: "backend", level: "solid" },
  { id: "rest_api", name: "REST API", category: "backend", level: "solid" },
  { id: "postgres", name: "PostgreSQL", category: "backend", level: "solid" },

  // Dev Tools (3) - 1 Fluent, 1 Solid, 1 Working
  { id: "github", name: "GitHub", category: "devtools", level: "fluent" },
  { id: "figma", name: "Figma", category: "devtools", level: "solid" },
  { id: "analytics", name: "Analytics", category: "devtools", level: "working" },

  // Infrastructure (3) - Working
  { id: "docker", name: "Docker", category: "infrastructure", level: "working" },
  { id: "nginx", name: "Nginx", category: "infrastructure", level: "working" },
  { id: "vercel", name: "Vercel", category: "infrastructure", level: "working" },

  // Automation (1) - Fluent
  { id: "n8n", name: "N8N", category: "automation", level: "fluent" },
];

// ============================================================================
// CATEGORY COLORS
// ============================================================================

export const CATEGORY_COLORS: Record<TechCategory, string> = {
  core: "#60A5FA", // Blue
  framework: "#34D399", // Green
  styling: "#FBBF24", // Yellow
  mobile: "#F472B6", // Pink
  testing: "#FB923C", // Orange
  backend: "#2DD4BF", // Teal
  devtools: "#94A3B8", // Slate
  infrastructure: "#8B5CF6", // Violet
  automation: "#F43F5E", // Rose
};

// ============================================================================
// CATEGORY POSITIONS (Widescreen Layout)
// ============================================================================

export const CATEGORY_POSITIONS: Record<TechCategory, { cx: number; cy: number }> = {
  // LINHA SUPERIOR
  framework: { cx: 0.25, cy: 0.22 },
  core: { cx: 0.5, cy: 0.3 },
  mobile: { cx: 0.62, cy: 0.28 },
  backend: { cx: 0.75, cy: 0.35 },

  // LINHA MEIO
  testing: { cx: 0.36, cy: 0.55 },
  devtools: { cx: 0.52, cy: 0.7 },
  infrastructure: { cx: 0.8, cy: 0.81 },

  // LINHA INFERIOR
  styling: { cx: 0.3, cy: 0.8 },
  automation: { cx: 0.7, cy: 0.82 },
};

// ============================================================================
// CATEGORY LABELS (TRADUZIDOS via i18n)
// ============================================================================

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
