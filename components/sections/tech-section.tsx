"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { TechConstellation } from "../ui/tech-constellation";
import { TechList } from "../ui/tech-list";
import { Reveal } from "@/components/ui/reveal";
import type { TechListProps } from "../ui/tech-list";
import { getLocaleContent, type Locale } from "@/lib/i18n";
import { ChevronDown } from "lucide-react";

// TODO: Substituir por Context/State quando implementar troca de idioma
const CURRENT_LOCALE: Locale = "en";

const InteractiveTechList = TechList as ComponentType<TechListProps>;

export function TechSection() {
  const content = getLocaleContent(CURRENT_LOCALE);
  const { tech } = content;

  const [showListOnDesktop, setShowListOnDesktop] = useState(false);
  const [selectedTechNames, setSelectedTechNames] = useState<string[]>([]);
  const [externalSelectionRequest, setExternalSelectionRequest] = useState<{
    techName: string;
    requestId: number;
  } | null>(null);
  const requestCounterRef = useRef(0);
  const constellationRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonElementRef = useRef<HTMLButtonElement | null>(null);

  const handleTechListClick = (techName: string) => {
    requestCounterRef.current += 1;
    setExternalSelectionRequest({ techName, requestId: requestCounterRef.current });
  };

  useEffect(() => {
    if (!showListOnDesktop) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const clickedConstellation = constellationRef.current?.contains(target) ?? false;
      const clickedList = listRef.current?.contains(target) ?? false;
      const clickedToggle = toggleButtonRef.current?.contains(target) ?? false;

      if (!clickedConstellation && !clickedList && !clickedToggle) {
        setShowListOnDesktop(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowListOnDesktop(false);
        toggleButtonElementRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showListOnDesktop]);

  // Keep list items out of tab order while collapsed
  useEffect(() => {
    if (!listRef.current) return;

    if (showListOnDesktop) {
      listRef.current.removeAttribute("inert");
      return;
    }

    listRef.current.setAttribute("inert", "");
  }, [showListOnDesktop]);

  return (
    <section id="tech" className="py-16 px-6 md:px-12 lg:px-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section header - COM REVEAL */}
        <Reveal animation="fadeUp" threshold={0.2}>
          <div className="mb-12">
            <p className="text-sm font-mono text-primary mb-2">{tech.tag}</p>
            <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-balance">
              {tech.title}{" "}
              <span className="text-primary">{tech.titleHighlight}</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              {tech.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Desktop: Constellation + Integrated List - REVEAL NO CONTAINER EXTERNO */}
        <Reveal animation="fadeUp" delay={200} threshold={0.2}>
          <div className="hidden md:block relative rounded-2xl border border-slate-700/60 bg-black overflow-hidden shadow-[0_0_12px_rgba(0,0,0,0.35)] hover:shadow-[0_0_20px_rgba(0,0,0,0.45)] hover:border-[rgba(0,255,227,0.4)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] dark:hover:border-[rgba(0,255,227,0.4)] transition-all duration-300">
            {/* Constellation */}
            <div ref={constellationRef} className="relative">
              <TechConstellation
                externalSelectionRequest={externalSelectionRequest}
                onSelectedTechsChange={setSelectedTechNames}
              />

              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-slate-600 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-slate-600 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-slate-600 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-slate-600 rounded-br-lg" />
            </div>

            {/* Collapsible List (abre acima do botão) */}
            <div
              ref={listRef}
              id="desktop-tech-list"
              aria-hidden={!showListOnDesktop}
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                showListOnDesktop
                  ? "max-h-[600px] opacity-100 pointer-events-auto"
                  : "max-h-0 opacity-0 pointer-events-none"
              }`}
            >
              <div className="border-t border-slate-700/60 px-8 py-8 bg-black">
                <InteractiveTechList
                  onTechClick={handleTechListClick}
                  selectedTechNames={selectedTechNames}
                />
              </div>
            </div>

            {/* Toggle Button (mantido no rodapé; desce quando a lista expande) */}
            <div ref={toggleButtonRef} className="border-t border-slate-700/60 bg-black">
              <button
                ref={toggleButtonElementRef}
                type="button"
                onClick={() => setShowListOnDesktop((prev) => !prev)}
                aria-expanded={showListOnDesktop}
                aria-controls="desktop-tech-list"
                className="w-full px-8 py-3 flex items-center justify-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 cursor-pointer focus:outline-none focus-visible:bg-slate-700 focus-visible:text-white"
              >
                <span>{showListOnDesktop ? "Hide" : "View"} tech list</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showListOnDesktop ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Mobile: List only - COM REVEAL */}
        <Reveal animation="fadeUp" delay={200} threshold={0.2}>
          <div className="md:hidden">
            <div className="rounded-2xl border border-slate-700/60 bg-black p-6">
              <InteractiveTechList
                onTechClick={handleTechListClick}
                selectedTechNames={selectedTechNames}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
