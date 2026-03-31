"use client";

import { useState } from "react";
import { ExternalLink, Github, ChevronDown } from "@/lib/icons";
import { getProjects } from "@/data/projects";
import { ProjectTag } from "@/components/ui/project-tag";
import { Reveal, RevealStagger } from "@/components/ui/reveal";
import { getLocaleContent, type Locale } from "@/lib/i18n";
import { useUmami } from "@/hooks/use-umami";

type ProjectsSectionProps = {
  locale: Locale;
};

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { track } = useUmami();

  const content = getLocaleContent(locale);
  const { projects: projectsContent, ui } = content;
  const PROJECTS = getProjects(locale);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);
  const visibleProjects = showAll ? PROJECTS : featuredProjects;

  return (
    <section id="projects" className="py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <Reveal animation="fadeUp" threshold={0.2}>
          <div className="mb-12">
            <p className="text-sm font-mono text-primary mb-2">
              {projectsContent.tag}
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-balance">
              {projectsContent.title}{" "}
              <span className="text-primary">
                {projectsContent.titleHighlight}
              </span>
            </h2>
            <div className="flex items-end justify-between">
              <p className="text-muted-foreground text-lg max-w-xl">
                {projectsContent.subtitle}
              </p>
              {otherProjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAll(!showAll)}
                  className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 active:scale-95 active:duration-100"
                  aria-expanded={showAll}
                >
                  {showAll ? ui.showFeatured : ui.viewAll(PROJECTS.length)}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      showAll ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          <RevealStagger staggerDelay={150} threshold={0.1}>
            {visibleProjects.map((project, index) => (
              <div key={project.id} className="group block relative">
                <div
                  className="absolute -bottom-0.4 left-4 right-4 h-0.5 bg-primary transition-[opacity,transform] duration-500 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100 group-focus-within:opacity-100 group-focus-within:scale-x-100"
                  style={{ transformOrigin: "left" }}
                  aria-hidden="true"
                />
                <div className="relative p-6 md:p-8 rounded-2xl border bg-card border-border transition-[border-color,box-shadow] duration-300 shadow-[0_0_14px_rgba(0,0,0,0.18)] hover:shadow-[0_0_22px_rgba(0,0,0,0.28)] dark:shadow-[0_0_14px_rgba(0,255,227,0.10)] dark:hover:shadow-[0_0_22px_rgba(0,255,227,0.17)] group-hover:border-primary/40 group-focus-within:border-primary/40 dark:group-hover:border-[rgba(0,255,227,0.4)] dark:group-focus-within:border-[rgba(0,255,227,0.4)]">
                  <span
                    className="absolute top-6 right-6 md:top-8 md:right-8 font-mono text-xs text-muted-foreground transition-colors duration-300 group-hover:text-primary group-focus-within:text-primary"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="absolute bottom-6 right-6 md:bottom-8 md:right-8 text-xs font-mono text-muted-foreground"
                    aria-hidden="true"
                  >
                    {project.year}
                  </span>

                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <ProjectTag variant="featured">
                            {projectsContent.featured}
                          </ProjectTag>
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4 max-w-2xl">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <ProjectTag key={tag} variant="tech">
                            {tag}
                          </ProjectTag>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/icon inline-block p-3 rounded-full border bg-secondary/50 border-border transition-[background-color,border-color] duration-300 hover:bg-primary hover:border-primary active:scale-95 active:duration-100 group-hover:bg-secondary group-focus-within:bg-secondary"
                          onClick={(e) => {
                            e.stopPropagation();
                            track('project_github_click', { project: project.title });
                          }}
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github
                            className="w-4 h-4 text-muted-foreground group-hover/icon:text-foreground dark:group-hover/icon:text-black transition-colors duration-300"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      {project.links.site && (
                        <a
                          href={project.links.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            track('project_demo_click', { project: project.title });
                          }}
                          className="group/icon inline-block p-3 rounded-full border bg-secondary/50 border-border transition-[background-color,border-color] duration-300 hover:bg-primary hover:border-primary active:scale-95 active:duration-100 group-hover:bg-primary group-hover:border-primary group-focus-within:bg-primary group-focus-within:border-primary"
                          aria-label={`Visit ${project.title} website`}
                        >
                          <ExternalLink
                            className="w-4 h-4 transition-colors duration-300 text-muted-foreground group-hover/icon:text-foreground dark:group-hover/icon:text-black group-hover:text-foreground group-focus-within:text-foreground dark:group-hover:text-black dark:group-focus-within:text-black"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </RevealStagger>
        </div>

        {otherProjects.length > 0 && (
          <Reveal animation="fadeUp" delay={300} threshold={0.2}>
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="md:hidden inline-flex items-center justify-center gap-2 mt-8 py-3 w-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 active:scale-95 active:duration-100"
              aria-expanded={showAll}
            >
              {showAll ? ui.showFeatured : ui.viewAll(PROJECTS.length)}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
