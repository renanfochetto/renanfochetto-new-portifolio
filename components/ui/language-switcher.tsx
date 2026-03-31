"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "@/lib/icons";
import { i18n, type Locale } from "@/config/i18n-config";
import { useUmami } from "@/hooks/use-umami";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  variant?: "desktop" | "mobile";
};

const LOCALE_LABELS: Record<Locale, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
};

function getLocaleLabel(locale: Locale) {
  return LOCALE_LABELS[locale] ?? LOCALE_LABELS.en;
}

export function LanguageSwitcher({
                                   currentLocale,
                                   variant = "desktop",
                                 }: LanguageSwitcherProps) {
  if (variant === "mobile") {
    return <MobileSwitcher currentLocale={currentLocale} />;
  }

  return <DesktopSwitcher currentLocale={currentLocale} />;
}

function DesktopSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { track } = useUmami();

  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-foreground/90 transition-colors duration-300 hover:text-primary active:scale-95"
        aria-label="Language selector"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{getLocaleLabel(currentLocale)}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      <div
        role="listbox"
        aria-label="Language options"
        className={`absolute right-0 top-full mt-2 min-w-32 rounded-md border border-border/60 bg-card/90 p-1 backdrop-blur-sm shadow-[0_4px_12px_rgba(0,0,0,0.1)] dark:shadow-[0_0_10px_rgba(0,255,227,0.08)] transition-[opacity,transform] duration-200 origin-top-right ${
          isOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {i18n.locales.map((locale) => {
          const isActive = locale === currentLocale;

          return (
            <Link
              key={locale}
              href={`/${locale}`}
              onClick={() => {
                setIsOpen(false);
                track('language_change', { from: currentLocale, to: locale });
              }}
              className={`flex w-full items-center rounded-[8px] px-2 py-1 text-sm font-medium transition-colors duration-200 active:scale-95 ${
                isActive
                  ? "bg-primary text-black"
                  : "text-foreground/70 hover:bg-secondary hover:text-foreground"
              }`}
              role="option"
              aria-selected={isActive}
            >
              {getLocaleLabel(locale)}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function MobileSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const { track } = useUmami();
  const currentLocaleIndex = i18n.locales.indexOf(currentLocale);
  const safeLocaleIndex = currentLocaleIndex >= 0 ? currentLocaleIndex : 0;
  const mobileLocaleIndicatorClass =
    safeLocaleIndex === 0
      ? "translate-x-0"
      : safeLocaleIndex === 1
        ? "translate-x-full"
        : "translate-x-[200%]";

  return (
    <div className="w-full max-w-[320px] rounded-lg border border-border/60 p-1.5 shadow-[0_0_10px_rgba(0,0,0,0.12)] transition-shadow duration-300 hover:shadow-[0_0_16px_rgba(0,0,0,0.18)] dark:shadow-[0_0_10px_rgba(0,255,227,0.07)] dark:hover:shadow-[0_0_16px_rgba(0,255,227,0.18)]">
      <div className="relative grid grid-cols-3 gap-1">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 rounded-md bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileLocaleIndicatorClass}`}
        />
        {i18n.locales.map((locale) => {
          const isActive = locale === currentLocale;

          return (
            <Link
              key={locale}
              href={`/${locale}`}
              onClick={() => track('language_change', { from: currentLocale, to: locale })}
              className={`relative z-10 inline-flex items-center justify-center rounded-md px-2.5 py-2 text-center text-sm leading-none font-semibold whitespace-nowrap transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
                isActive
                  ? "text-black [text-shadow:none]"
                  : "text-foreground/70 hover:-translate-y-0.5 hover:text-foreground"
              }`}
              aria-pressed={isActive}
              aria-label={`Switch language to ${getLocaleLabel(locale)}`}
            >
              {getLocaleLabel(locale)}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
