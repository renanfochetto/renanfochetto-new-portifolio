"use client";

import "@/app/globals.css";
import { useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/brand-logo";
import { XCircle } from "@/lib/icons";
import { getLocaleContent, type Locale } from "@/lib/i18n";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

const SUPPORTED_LOCALES: readonly Locale[] = ["pt", "en", "es"];

function resolveLocaleFromPathname(pathname: string): Locale {
  const localeFromPath = pathname.split("/").filter(Boolean)[0] as Locale;
  return SUPPORTED_LOCALES.includes(localeFromPath) ? localeFromPath : "en";
}

export default function GlobalError({ error, reset }: Props) {
  const pathname = usePathname();
  const locale = useMemo(
    () => resolveLocaleFromPathname(pathname ?? ""),
    [pathname]
  );
  const content = getLocaleContent(locale).errors.globalError;

  useEffect(() => {
    console.error("Global error caught:", error);
  }, [error]);

  return (
    <html lang={locale}>
      <head>
        <title>{content.title}</title>
      </head>
      <body className="font-sans antialiased relative min-h-screen bg-background overflow-hidden flex items-center justify-center px-6 py-12">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] animate-pulse" />

          <div className="absolute top-1/4 left-1/4 text-primary/10 font-mono text-sm animate-float">
            {"<critical>"}
          </div>
          <div
            className="absolute bottom-1/4 right-1/4 text-primary/10 font-mono text-sm animate-float"
            style={{ animationDelay: "1s" }}
          >
            {"system.crash"}
          </div>
          <div
            className="absolute top-1/3 right-1/3 text-primary/10 font-mono text-xs animate-float"
            style={{ animationDelay: "2s" }}
          >
            {"fatal"}
          </div>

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
              className="text-primary"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-2xl w-full text-center">
          <div className="flex justify-center mb-12 opacity-0 animate-fadeInDown">
            <BrandLogo size="xl" />
          </div>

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

          <div
            className="relative mb-8 opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
            </div>
            <div className="relative">
              <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full" />
              <XCircle className="w-24 h-24 text-primary relative mx-auto" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mt-32" />
            </div>
          </div>

          <h2
            className="text-4xl md:text-5xl font-bold mb-3 opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.3s" }}
          >
            {content.title}
          </h2>

          <p
            className="text-lg text-primary/80 mb-6 font-mono opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.4s" }}
          >
            {content.subtitle}
          </p>

          <p
            className="text-base text-muted-foreground mb-12 max-w-lg mx-auto leading-relaxed opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.5s" }}
          >
            {content.description}
          </p>

          <div
            className="opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.6s" }}
          >
            <button
              onClick={() => reset()}
              className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-foreground dark:text-black text-base font-medium overflow-hidden transition-[box-shadow,transform] duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.25)] hover:scale-[1.02] active:scale-95 active:duration-75"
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
