import React from "react";
import Image from "next/image";

const TECH_ICONS: Record<string, string> = {
  html: "/icons/html.svg",
  css: "/icons/css.svg",
  javascript: "/icons/javascript.svg",
  typescript: "/icons/typescript.svg",
  react: "/icons/react.svg",
  nextjs: "/icons/nextjs.svg",
  vuejs: "/icons/vuejs.svg",
  angular: "/icons/angular.svg",
  react_native: "/icons/react_native.svg",
  tailwind: "/icons/tailwind.svg",
  sass_scss: "/icons/sass_scss.svg",
  jest: "/icons/jest.svg",
  cypress: "/icons/cypress.svg",
  nodejs: "/icons/nodejs.svg",
  postgres: "/icons/postgres.svg",
  rest_api: "/icons/rest_api.svg",
  docker: "/icons/docker.svg",
  nginx: "/icons/nginx.svg",
  vercel: "/icons/vercel.svg",
  n8n: "/icons/n8n.svg",
  analytics: "/icons/analytics.svg",
  figma: "/icons/figma.svg",
  github: "/icons/github.svg",
};

interface TechIconProps {
  name: string;
  className?: string;
  alt?: string;
  decorative?: boolean;
}

export function TechIcon({
                           name,
                           className = "h-5 w-auto",
                           alt,
                           decorative = false,
                         }: TechIconProps) {
  const iconPath = TECH_ICONS[name];

  if (!iconPath) {
    console.warn(`TechIcon: Ícone "${name}" não encontrado`);
    return null;
  }

  const isDecorative = decorative || !alt;

  return (
    <Image
      src={iconPath}
      alt={isDecorative ? "" : alt}
      aria-hidden={isDecorative ? "true" : undefined}
      className={className}
      width={20}
      height={20}
      loading="lazy"
      unoptimized
    />
  );
}

export function useTechIcon(name: string): boolean {
  return name in TECH_ICONS;
}

export const AVAILABLE_TECH_ICONS = Object.keys(TECH_ICONS);
