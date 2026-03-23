import React from 'react';
import Image from 'next/image';

/**
 * Mapeamento de nomes de tecnologias para seus arquivos SVG
 */
const TECH_ICONS: Record<string, string> = {
  // Core
  html: '/icons/html.svg',
  css: '/icons/css.svg',
  javascript: '/icons/javascript.svg',
  typescript: '/icons/typescript.svg',

  // Frameworks
  react: '/icons/react.svg',
  nextjs: '/icons/nextjs.svg',
  vuejs: '/icons/vuejs.svg',
  angular: '/icons/angular.svg',

  // Mobile
  react_native: '/icons/react_native.svg',

  // Styling
  tailwind: '/icons/tailwind.svg',
  sass_scss: '/icons/sass_scss.svg',

  // Testing
  jest: '/icons/jest.svg',
  cypress: '/icons/cypress.svg',

  // Backend/Tools
  nodejs: '/icons/nodejs.svg',
  postgres: '/icons/postgres.svg',
  rest_api: '/icons/rest_api.svg',

  // DevOps/Infrastructure
  docker: '/icons/docker.svg',
  nginx: '/icons/nginx.svg',
  vercel: '/icons/vercel.svg',

  // Automation/Analytics
  n8n: '/icons/n8n.svg',
  analytics: '/icons/analytics.svg',

  // Design/Misc
  figma: '/icons/figma.svg',
  github: '/icons/github.svg',
};

interface TechIconProps {
  /**
   * Nome da tecnologia (deve corresponder a uma chave em TECH_ICONS)
   */
  name: string;

  /**
   * Classes Tailwind adicionais
   * @default "h-5 w-auto"
   */
  className?: string;

  /**
   * Texto alternativo para acessibilidade
   *
   * **IMPORTANTE:** Use apenas quando o ícone transmite informação essencial
   * que não está presente em texto adjacente.
   *
   * Se houver texto ao lado (ex: "React" ao lado do ícone),
   * deixe `alt` undefined e o ícone será marcado como decorativo.
   *
   * @default undefined (decorativo)
   */
  alt?: string;

  /**
   * Forçar ícone decorativo (aria-hidden)
   * Útil quando você quer garantir que o ícone seja ignorado por screen readers
   *
   * @default false (auto-detecta baseado em `alt`)
   */
  decorative?: boolean;
}

/**
 * Componente para renderizar ícones de tecnologias
 *
 * Usa Next/Image para carregar SVGs otimizados sob demanda.
 * Os SVGs têm cores em #000 (preto) e podem ser invertidos
 * no dark mode usando `dark:invert` no className.
 *
 * **Acessibilidade:**
 * - Se `alt` não for fornecido ou `decorative={true}`, o ícone é marcado como decorativo
 * - Ícones decorativos têm `alt=""` e `aria-hidden="true"`
 * - Use `alt` apenas quando o ícone transmite informação única
 *
 * @example
 * // Ícone decorativo (tem texto "React" ao lado)
 * <TechIcon name="react" className="h-6 w-auto dark:invert" />
 *
 * @example
 * // Ícone com significado (sem texto adjacente)
 * <TechIcon name="react" alt="Built with React" className="h-6 w-auto" />
 *
 * @example
 * // Forçar decorativo
 * <TechIcon name="react" decorative className="h-6 w-auto" />
 */
export function TechIcon({
                           name,
                           className = 'h-5 w-auto',
                           alt,
                           decorative = false
                         }: TechIconProps) {
  const iconPath = TECH_ICONS[name];

  if (!iconPath) {
    console.warn(`TechIcon: Ícone "${name}" não encontrado`);
    return null;
  }

  // Determina se é decorativo
  const isDecorative = decorative || !alt;

  return (
    <Image
      src={iconPath}
      alt={isDecorative ? '' : alt}
      aria-hidden={isDecorative ? 'true' : undefined}
      className={className}
      width={20}
      height={20}
      loading="lazy"
      unoptimized
    />
  );
}

/**
 * Hook para validar se um nome de tecnologia tem ícone disponível
 */
export function useTechIcon(name: string): boolean {
  return name in TECH_ICONS;
}

/**
 * Lista de todas as tecnologias com ícones disponíveis
 */
export const AVAILABLE_TECH_ICONS = Object.keys(TECH_ICONS);
