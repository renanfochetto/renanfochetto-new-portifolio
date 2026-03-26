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
      tags: ["React", "TypeScript", "Nextjs", "Tailwind"],
      year: "2025",
      featured: true,
      links: {
        site: "https://caiofochetto.com",
        github: "https://github.com/renanfochetto/caiofochetto-new-portifolio",
      },
    },
    {
      id: "tratotech",
      title: "TratoTech",
      description: content.projectDescriptions.tratotech,
      tags: ["React", "Redux", "SASS/SCSS"],
      year: "2025",
      featured: true,
      links: {
        site: "https://trato-tech-immer-main.vercel.app/",
        github: "https://github.com/renanfochetto/react-redux-immer",
      },
    },
    {
      id: "aluroni",
      title: "Aluroni",
      description: content.projectDescriptions.aluroni,
      tags: ["React", "TypeScript", "SASS/SCSS", "Jest"],
      year: "2024",
      featured: true,
      links: {
        site: "https://react-performance-aluroni.vercel.app/",
        github: "https://github.com/renanfochetto/react-performance-advanced",
      },
    },
    {
      id: "organo",
      title: "Organo",
      description: content.projectDescriptions.organo,
      tags: ["React", "JavaScript", "CSS", "Jest"],
      year: "2025",
      featured: false,
      links: {
        site: "https://organo-ashen-nu.vercel.app",
        github: "https://github.com/renanfochetto/react-components-advanced",
      },
    },
  ];
}
