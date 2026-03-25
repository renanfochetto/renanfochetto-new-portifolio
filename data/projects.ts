import { getLocaleContent, type Locale } from "../lib/i18n";

export interface Project {
  id: string;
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

export function getProjects(locale: Locale): Project[] {
  const content = getLocaleContent(locale);

  return [
    {
      id: "caiofochetto",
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
      id: "tratotech",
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
      id: "aluroni",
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
      id: "organo",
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
  ];
}
