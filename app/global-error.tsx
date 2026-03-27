"use client";

import "@/app/globals.css";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { XCircle } from "lucide-react";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { getLocaleContent, type Locale } from "@/lib/i18n";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: Props) {
  const [locale, setLocale] = useState<Locale>("en");
  const [content, setContent] = useState<ReturnType<typeof getLocaleContent>["errors"]["globalError"]>();

  useEffect(() => {
    console.error("Global error caught:", error);

    if (typeof window === "undefined") return;

    const pathname = window.location.pathname;
    const segments = pathname.split("/").filter(Boolean);
    const localeFromPath = segments[0] as Locale;

    const validLocale =
      localeFromPath === "pt" || localeFromPath === "en" || localeFromPath === "es"
        ? localeFromPath
        : "en";

    setLocale(validLocale);
    setContent(getLocaleContent(validLocale).errors.globalError);
  }, [error]);

  if (!content) {
    return (
      <html lang={locale}>
      <body className="min-h-screen bg-background flex items-center justify-center">
      <div>Loading...</div>
      </body>
      </html>
    );
  }

  return (
    <html lang={locale}>
    <head>
      <title>{content.title}</title>
    </head>
    <body
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased relative min-h-screen bg-background overflow-hidden flex items-center justify-center px-6 py-12`}
    >
    {/* Animated Background Elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large blur gradient - usando cor de erro crítico */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-[150px] animate-pulse" />

      {/* Floating code particles */}
      <div className="absolute top-1/4 left-1/4 text-red-500/10 font-mono text-sm animate-float">
        {"<critical>"}
      </div>
      <div
        className="absolute bottom-1/4 right-1/4 text-red-500/10 font-mono text-sm animate-float"
        style={{ animationDelay: "1s" }}
      >
        {"system.crash"}
      </div>
      <div
        className="absolute top-1/3 right-1/3 text-red-500/10 font-mono text-xs animate-float"
        style={{ animationDelay: "2s" }}
      >
        {"fatal"}
      </div>

      {/* Grid pattern */}
      <svg
        className="absolute inset-0 w-full h-full opacity-5"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="grid-global-error"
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
          fill="url(#grid-global-error)"
          className="text-red-500"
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
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent" />
        </div>
        <div className="relative">
          <div className="absolute inset-0 blur-3xl bg-red-500/20 rounded-full" />
          <XCircle className="w-24 h-24 text-red-500 relative mx-auto" strokeWidth={1.5} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent mt-32" />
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
        className="text-lg text-red-500/80 mb-6 font-mono opacity-0 animate-fadeInUp"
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

      {/* CTA Button */}
      <div
        className="opacity-0 animate-fadeInUp"
        style={{ animationDelay: "0.6s" }}
      >
        <button
          onClick={() => reset()}
          className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-foreground dark:text-black text-base font-medium overflow-hidden transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.25)] hover:scale-[1.02] active:scale-95 active:duration-75"
        >
          <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
          <span className="relative">{content.action}</span>
        </button>
      </div>
    </div>
    </body>
    </html>
  );
}
