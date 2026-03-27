"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ArrowRight, ChevronRight } from "lucide-react";
import { type Locale } from "@/config/i18n-config";
import { getLocaleContent } from "@/lib/i18n";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function LocaleError({ error, reset }: Props) {
  const [locale, setLocale] = useState<Locale>("en");
  const [content, setContent] = useState<ReturnType<typeof getLocaleContent>["errors"]["error"]>();

  useEffect(() => {
    console.error("Error caught by error boundary:", error);

    if (typeof window === "undefined") return;

    const pathname = window.location.pathname;
    const segments = pathname.split("/").filter(Boolean);
    const localeFromPath = segments[0] as Locale;

    const validLocale =
      localeFromPath === "pt" || localeFromPath === "en" || localeFromPath === "es"
        ? localeFromPath
        : "en";

    setLocale(validLocale);
    setContent(getLocaleContent(validLocale).errors.error);
  }, [error]);

  if (!content) return null;

  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex items-center justify-center px-6 py-12">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large blur gradient - usando cor de erro */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-destructive/5 rounded-full blur-[150px] animate-pulse" />

        {/* Floating code particles */}
        <div className="absolute top-1/4 left-1/4 text-destructive/10 font-mono text-sm animate-float">
          {"<err>"}
        </div>
        <div
          className="absolute bottom-1/4 right-1/4 text-destructive/10 font-mono text-sm animate-float"
          style={{ animationDelay: "1s" }}
        >
          {"try...catch"}
        </div>
        <div
          className="absolute top-1/3 right-1/3 text-destructive/10 font-mono text-xs animate-float"
          style={{ animationDelay: "2s" }}
        >
          {"throw"}
        </div>

        {/* Grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid-error"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#grid-error)"
            className="text-destructive"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* Logo */}
        <div className="flex justify-center mb-12 opacity-0 animate-fadeInDown">
          <BrandLogo size="xl" />
        </div>

        {/* Code Block */}
        <div
          className="mb-12 opacity-0 animate-fadeInDown"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="inline-block rounded-lg border border-primary/30 bg-black/10 backdrop-blur-sm px-6 py-3 font-mono text-sm">
            <span className="text-primary font-bold">{content.code}</span>
          </div>
          {error.digest && (
            <div className="text-xs font-mono text-muted-foreground mt-2">
              Error ID: {error.digest}
            </div>
          )}
        </div>

        {/* Error Symbol with animated lines */}
        <div
          className="relative mb-8 opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-destructive to-transparent" />
          </div>
          <h1 className="text-7xl md:text-8xl font-bold text-destructive font-mono mb-4 relative">
            !
          </h1>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-destructive to-transparent mt-12" />
          </div>
        </div>

        {/* Main Heading */}
        <h2
          className="text-4xl md:text-5xl font-bold mb-3 opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.3s" }}
        >
          {content.title}
        </h2>

        {/* Subtitle */}
        <p
          className="text-lg text-destructive/80 mb-6 font-mono opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.4s" }}
        >
          {content.subtitle}
        </p>

        {/* Description */}
        <p
          className="text-base text-muted-foreground mb-12 max-w-lg mx-auto leading-relaxed opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.5s" }}
        >
          {content.description}
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.6s" }}
        >
          <button
            onClick={() => reset()}
            className="group relative flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-foreground dark:text-black text-base font-medium overflow-hidden transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.25)] hover:scale-[1.02] active:scale-95 active:duration-75 whitespace-nowrap"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            <span className="relative">{content.action}</span>
            <ChevronRight className="w-4 h-4 relative group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <Link
            href={`/${locale}`}
            className="group relative flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-foreground hover:bg-accent text-base font-medium transition-all duration-300 active:scale-95 active:duration-75 whitespace-nowrap"
          >
            <span className="relative">{content.actionHome}</span>
            <ArrowRight className="w-4 h-4 relative group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </div>
  );
}
