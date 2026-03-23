'use client';

import React from 'react';
import { TechIcon } from '@/components/ui/tech-icon';
import { TECH_CONFIG, CATEGORY_LABELS, CATEGORY_COLORS, type TechCategory } from '@/lib/tech-config';

export interface TechListProps {
  /**
   * Classes adicionais para o container
   */
  className?: string;
  /**
   * Callback opcional para sincronizar clique da lista com outros componentes (ex.: constelação)
   */
  onTechClick?: (techName: string) => void;
  /**
   * Lista de techs atualmente acesas/selecionadas na constelação
   */
  selectedTechNames?: string[];
}

/**
 * Lista de tecnologias organizada por categorias
 *
 * Desktop: Lista limpa com ícones pequenos
 * Mobile: Tags inline compactas
 *
 * Não mostra levels (esses estão no TechConstellation)
 */
export function TechList({ className = '', onTechClick, selectedTechNames = [] }: TechListProps) {
  // Agrupar tecnologias por categoria
  const techByCategory = TECH_CONFIG.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = [];
    }
    acc[tech.category].push(tech);
    return acc;
  }, {} as Record<TechCategory, typeof TECH_CONFIG>);

  // Ordem de exibição das categorias
  const categoryOrder: TechCategory[] = [
    'core',
    'mobile',
    'styling',
    'framework',
    'testing',
    'backend',
    'devtools',
    'infrastructure',
    'automation',
  ];

  return (
    <div className={`${className}`}>
      {/* Desktop: Colunas independentes (masonry), com densidade maior em telas largas */}
      <div className="hidden md:block md:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 md:[column-gap:1.25rem] lg:[column-gap:1.5rem] xl:[column-gap:1.75rem]">
        {categoryOrder.map((category) => {
          const techs = techByCategory[category];
          if (!techs || techs.length === 0) return null;

          return (
            <div key={category} className="mb-5 break-inside-avoid">
              {/* Category header */}
              <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 border-b border-slate-700/60 pb-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[category] }}
                />
                {CATEGORY_LABELS[category]}
              </h3>

              {/* Tech list */}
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
                          onTechClick ? 'cursor-pointer hover:text-white active:scale-[0.99] active:duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 rounded-md' : ''
                        } ${isSelected ? 'text-white' : ''}`}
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
                          className={`h-2.5 w-2.5 rounded-full shrink-0 transition-all duration-200 ${
                            isSelected ? 'opacity-100 scale-110' : 'opacity-20 scale-100'
                          }`}
                          style={{
                            backgroundColor: CATEGORY_COLORS[tech.category],
                            boxShadow: isSelected ? `0 0 8px ${CATEGORY_COLORS[tech.category]}` : 'none',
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

      {/* Mobile: Inline tags */}
      <div className="md:hidden space-y-6">
        {categoryOrder.map((category) => {
          const techs = techByCategory[category];
          if (!techs || techs.length === 0) return null;

          return (
            <div key={category}>
              {/* Category header */}
              <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[category] }}
                />
                {CATEGORY_LABELS[category]}
              </h3>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {techs.map((tech) => {
                  const isSelected = selectedTechNames.includes(tech.name);

                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => onTechClick?.(tech.name)}
                      disabled={!onTechClick}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/70 text-slate-200 text-sm transition-colors ${
                        onTechClick ? 'cursor-pointer hover:bg-slate-800/80 active:scale-[0.99] active:duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40' : ''
                      } ${isSelected ? 'ring-1 ring-emerald-400/50' : ''}`}
                      aria-pressed={isSelected}
                    >
                      <TechIcon
                        name={tech.id}
                        className="h-3.5 w-auto opacity-70 invert"
                      />
                      {tech.name}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
