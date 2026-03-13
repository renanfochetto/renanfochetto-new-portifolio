"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github, ChevronDown } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  year: string;
  link?: string;
  github?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Portfólio Caio Fochetto",
    description:
      "Portfólio profissional desenvolvido para um especialista em comunicação digital e marketing. Interface moderna e responsiva com foco em apresentação visual de trabalhos e experiências.",
    tags: ["React", "TypeScript", "Vite", "ESLint"],
    year: "2025",
    link: "https://caiofochetto.com.br",
    github: "https://github.com/renanfochetto/caiofochetto-portifolio",
    featured: true,
  },
  {
    id: 2,
    title: "TratoTech",
    description:
      "E-commerce completo com catálogo de produtos e carrinho de compras. Implementação de Redux com Immer para manipulação de estados imutáveis de forma eficiente e escalável.",
    tags: ["React", "Redux", "SCSS"],
    year: "2025",
    link: "https://trato-tech-chi.vercel.app",
    github: "https://github.com/renanfochetto/react-redux-immer",
    featured: true,
  },
  {
    id: 3,
    title: "Aluroni",
    description:
      "Cardápio digital interativo com filtros e busca avançada. Projeto focado em técnicas de alta performance em React, incluindo memoização, lazy loading e otimização de renderização.",
    tags: ["React", "TypeScript", "SCSS"],
    year: "2024",
    link: "https://aluroni-coral.vercel.app",
    github: "https://github.com/renanfochetto/react-performance-advanced",
    featured: true,
  },
  {
    id: 4,
    title: "Organo",
    description:
      "Aplicação para organização de equipes por áreas, demonstrando técnicas avançadas de criação e otimização de componentes React, incluindo gerenciamento de estado e componentização eficiente.",
    tags: ["React", "Vite", "JavaScript", "CSS"],
    year: "2025",
    link: "https://organo-ashen-nu.vercel.app",
    github: "https://github.com/renanfochetto/react-components-advanced",
  },
  {
    id: 5,
    title: "Audiobook Dom Casmurro",
    description:
      "Aplicação web para ouvir o clássico de Machado de Assis, com controles de reprodução intuitivos e acompanhamento do texto original. Experiência acessível e imersiva para literatura clássica.",
    tags: ["Angular", "TypeScript", "HTML", "CSS"],
    year: "2024",
    link: "https://dom-casmurro-audiobook.vercel.app",
    github: "https://github.com/renanfochetto/dom-casmurro-audiobook",
  },
];

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  const visibleProjects = showAll ? projects : featuredProjects;

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-sm font-mono text-primary mb-2">
              {"// Selected Work"}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold">Projects</h2>
          </div>
          {otherProjects.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="hidden md:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              {showAll ? "Show featured" : `View all (${projects.length})`}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </div>

        {/* Projects list */}
        <div className="space-y-4">
          {visibleProjects.map((project, index) => (
            <div
              key={project.id}
              className="group block relative"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Progress line on hover — fora do card, grudada na borda inferior */}
              <div
                className={`absolute -bottom-0.4 left-4 right-4 h-0.5 bg-primary transition-all duration-500 ${
                  hoveredId === project.id ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                }`}
                style={{ transformOrigin: "left" }}
              />
              <div
                className={`relative p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
                  hoveredId === project.id
                    ? "bg-card border-primary/40 shadow-sm"
                    : "bg-card border-border"
                }`}
              >
                {/* Project number */}
                <span
                  className={`absolute top-6 right-6 md:top-8 md:right-8 font-mono text-xs transition-colors ${
                    hoveredId === project.id
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  {/* Title and tags */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl md:text-2xl font-medium group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-primary/10 text-primary rounded">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4 max-w-xl">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono bg-secondary/50 text-muted-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Year and links */}
                  <div className="flex items-center gap-3 md:gap-4">
                    <span className="text-sm font-mono text-muted-foreground">
                      {project.year}
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-full border transition-all duration-300 hover:bg-primary hover:border-primary hover:text-primary-foreground ${
                          hoveredId === project.id
                            ? "bg-secondary border-border text-foreground"
                            : "bg-secondary/50 border-border text-muted-foreground"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-full border transition-all duration-300 ${
                          hoveredId === project.id
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-secondary/50 border-border text-muted-foreground hover:bg-primary hover:border-primary hover:text-primary-foreground"
                        }`}
                        aria-label={`Visit ${project.title} website`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile view all button */}
        {otherProjects.length > 0 && (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="md:hidden flex items-center justify-center gap-2 mt-8 py-3 w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {showAll ? "Show featured" : `View all projects (${projects.length})`}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>
    </section>
  );
}
