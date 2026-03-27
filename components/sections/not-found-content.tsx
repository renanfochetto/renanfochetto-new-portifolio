"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { type Locale } from "@/config/i18n-config";

const CONTENT = {
  en: {
    code: "404: ROUTE_NOT_FOUND",
    title: "Lost in the void",
    subtitle: "This page doesn't exist in our constellation",
    description: "The path you're trying to access has drifted into uncharted territory. Let's get you back on course.",
    back: "Return Home",
    explore: "Explore Portfolio",
  },
  pt: {
    code: "404: ROTA_NÃO_ENCONTRADA",
    title: "Perdido no vazio",
    subtitle: "Esta página não existe em nossa constelação",
    description: "O caminho que você está tentando acessar se perdeu em território inexplorado. Vamos colocá-lo de volta no curso.",
    back: "Voltar ao Início",
    explore: "Explorar Portfólio",
  },
  es: {
    code: "404: RUTA_NO_ENCONTRADA",
    title: "Perdido en el vacío",
    subtitle: "Esta página no existe en nuestra constelación",
    description: "El camino que intenta acceder se ha extraviado en territorio inexplorado. Volvamos a ponerlo en camino.",
    back: "Volver al Inicio",
    explore: "Explorar Portafolio",
  },
};

export function NotFoundContent() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Extract locale from current URL pathname
    const pathname = window.location.pathname;
    const segments = pathname.split("/").filter(Boolean);
    const localeFromPath = segments[0] as Locale;
    
    if (localeFromPath && (localeFromPath === "pt" || localeFromPath === "en" || localeFromPath === "es")) {
      setLocale(localeFromPath);
    }
  }, []);

  const content = CONTENT[locale];

  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex items-center justify-center px-6 py-12">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large blur gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] animate-pulse" />

        {/* Floating code particles */}
        <div className="absolute top-1/4 left-1/4 text-primary/10 font-mono text-sm animate-float">
          {"<error>"}
        </div>
        <div className="absolute bottom-1/4 right-1/4 text-primary/10 font-mono text-sm animate-float" style={{ animationDelay: "1s" }}>
          {"console.log()"}
        </div>
        <div className="absolute top-1/3 right-1/3 text-primary/10 font-mono text-xs animate-float" style={{ animationDelay: "2s" }}>
          {"null"}
        </div>

        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-5" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="text-primary" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* Logo */}
        <div className="flex justify-center mb-12 opacity-0 animate-fadeInDown">
          <BrandLogo size="xl" />
        </div>

        {/* Code Block */}
        <div className="mb-12 opacity-0 animate-fadeInDown">
          <div className="inline-block rounded-lg border border-primary/30 bg-black/40 backdrop-blur-sm px-6 py-3 font-mono text-sm">
            <span className="text-primary">{content.code}</span>
          </div>
        </div>

        {/* 404 Number with animated lines */}
        <div className="relative mb-8 opacity-0 animate-fadeInUp">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
          <h1 className="text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/60 font-mono mb-4 relative">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mt-12" />
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-3 opacity-0 animate-fadeInUp">
          {content.title}
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-primary/80 mb-6 font-mono opacity-0 animate-fadeInUp">
          {content.subtitle}
        </p>

        {/* Description */}
        <p className="text-base text-muted-foreground mb-12 max-w-lg mx-auto leading-relaxed opacity-0 animate-fadeInUp">
          {content.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fadeInUp">
          <Link
            href={`/${locale}`}
            className="group relative flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-foreground dark:text-black text-base font-medium overflow-hidden transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] hover:scale-[1.02] active:scale-95 active:duration-75 whitespace-nowrap"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            <span className="relative">{content.back}</span>
            <ChevronRight className="w-4 h-4 relative group-hover:translate-x-1 transition-transform duration-300" />
          </Link>

          <Link
            href={`/${locale}#projects`}
            className="group relative flex items-center gap-2 px-8 py-3 rounded-lg border border-primary/50 text-foreground hover:bg-primary/10 text-base font-medium transition-all duration-300 active:scale-95 active:duration-75 whitespace-nowrap"
          >
            <span className="relative">{content.explore}</span>
            <ArrowRight className="w-4 h-4 relative group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </div>
  );
}

