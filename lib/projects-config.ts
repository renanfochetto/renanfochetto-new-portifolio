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

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  year: string;
  featured?: boolean;
  links: {
    site?: string;
    github?: string;
  };
}

// ============================================================================
// PROJECTS DATA
// ============================================================================

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Portfólio Caio Fochetto",
    description: content.projectDescriptions.caiofochetto,
    tags: ["React", "TypeScript", "Vite", "ESLint"],
    year: "2025",
    featured: true,
    links: {
      site: "https://caiofochetto.com.br",
      github: "https://github.com/renanfochetto/caiofochetto-portifolio",
    },
  },
  {
    id: 2,
    title: "TratoTech",
    description: content.projectDescriptions.tratotech,
    tags: ["React", "Redux", "SCSS"],
    year: "2025",
    featured: true,
    links: {
      site: "https://trato-tech-chi.vercel.app",
      github: "https://github.com/renanfochetto/react-redux-immer",
    },
  },
  {
    id: 3,
    title: "Aluroni",
    description: content.projectDescriptions.aluroni,
    tags: ["React", "TypeScript", "SCSS"],
    year: "2024",
    featured: true,
    links: {
      site: "https://aluroni-coral.vercel.app",
      github: "https://github.com/renanfochetto/react-performance-advanced",
    },
  },
  {
    id: 4,
    title: "Organo",
    description: content.projectDescriptions.organo,
    tags: ["React", "Vite", "JavaScript", "CSS"],
    year: "2025",
    featured: false,
    links: {
      site: "https://organo-ashen-nu.vercel.app",
      github: "https://github.com/renanfochetto/react-components-advanced",
    },
  },
  {
    id: 5,
    title: "Audiobook Dom Casmurro",
    description: content.projectDescriptions.domcasmurro,
    tags: ["Angular", "TypeScript", "HTML", "CSS"],
    year: "2024",
    featured: false,
    links: {
      site: "https://dom-casmurro-audiobook.vercel.app",
      github: "https://github.com/renanfochetto/dom-casmurro-audiobook",
    },
  },
];
