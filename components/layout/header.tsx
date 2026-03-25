"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/theme-provider";
import { Menu, X, Sun, Moon } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { CONTACT_EMAIL } from "@/data/constants";
import { getLocaleContent, type Locale } from "@/lib/i18n";

type HeaderProps = {
  locale: Locale;
};

export function Header({ locale }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileDialogRef = useRef<HTMLDivElement | null>(null);

  const content = getLocaleContent(locale);
  const { ui, a11y } = content;
  const navItems = [
    { label: content.nav.tech, href: "#tech" },
    { label: content.nav.projects, href: "#projects" },
    { label: content.nav.contact, href: "#contact" },
  ] as const;

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const dialog = mobileDialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.body.style.overflow = "hidden";

    const getFocusableElements = () => {
      if (!dialog) return [] as HTMLElement[];
      return Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    const focusableElements = getFocusableElements();
    focusableElements[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getFocusableElements();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement as HTMLElement | null;

      if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px)");

    const handleDesktopWidth = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };


    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", handleDesktopWidth);
      return () => media.removeEventListener("change", handleDesktopWidth);
    }

    media.addListener(handleDesktopWidth);
    return () => media.removeListener(handleDesktopWidth);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 px-6 md:px-8 lg:px-12 xl:px-24 z-50 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-md dark:shadow-[0_0_24px_rgba(0,255,227,0.18)]"
            : "bg-transparent"
        }`}
        style={{
          transform: mounted ? "translateY(0)" : "translateY(-32px)",
          opacity: mounted ? 1 : 0,
          transition:
            "transform 400ms cubic-bezier(0.4, 0, 0.2, 1), opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), background-color 300ms, border-color 300ms, box-shadow 300ms",
        }}
      >
        <nav className="max-w-6xl mx-auto h-20 flex items-center justify-between gap-4">
          {/* Logo com tamanho responsivo */}
          <div className="flex-shrink-0">
            <BrandLogo asLink size="md" className="lg:hidden" />
            <BrandLogo asLink size="xl" className="hidden lg:block" />
          </div>

          {/* Nav items com gap reduzido */}
          <ul className="header-desktop-only items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block text-sm lg:text-base text-muted-foreground hover:text-foreground transition-all duration-200 relative group active:scale-95 active:duration-100 whitespace-nowrap"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* Controles com gap reduzido e tamanhos responsivos */}
          <div className="header-desktop-only items-center gap-3 lg:gap-4 flex-shrink-0">
            <LanguageSwitcher currentLocale={locale} variant="desktop" />

            {mounted && (
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className="group p-2 lg:p-2.5 rounded-lg cursor-pointer text-muted-foreground transition-colors duration-300 hover:text-primary active:scale-95"
                aria-label={
                  resolvedTheme === "dark" ? ui.switchToLight : ui.switchToDark
                }
                aria-pressed={resolvedTheme === "dark"}
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                ) : (
                  <Moon className="w-4 h-4 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                )}
              </button>
            )}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="relative flex items-center gap-2 px-3 py-2 lg:px-5 lg:py-2.5 rounded-lg bg-primary text-foreground dark:text-black text-sm lg:text-base font-medium overflow-hidden transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] hover:scale-[1.02] active:scale-95 active:duration-75 whitespace-nowrap"
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              {ui.getInTouch}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="header-mobile-only relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-transform active:scale-95 flex-shrink-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? a11y.closeMenu : a11y.openMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu-dialog"
          >
            <Menu
              aria-hidden="true"
              className={`absolute w-5 h-5 transition-all duration-300 motion-reduce:transition-none ${
                isMobileMenuOpen
                  ? "opacity-0 scale-75 -rotate-90"
                  : "opacity-100 scale-100 rotate-0"
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute w-5 h-5 transition-all duration-300 motion-reduce:transition-none ${
                isMobileMenuOpen
                  ? "opacity-100 scale-100 rotate-0"
                  : "opacity-0 scale-75 rotate-90"
              }`}
            />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu-dialog"
        ref={mobileDialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={a11y.mobileNavigation}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`header-mobile-only fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transform-gpu transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-10"
        }`}
      >
        <nav className="flex h-full flex-col px-6 pb-8 pt-24">
          <div
            className={`mx-auto flex w-full flex-1 flex-col transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              isMobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-3"
            }`}
          >
            <div className="pt-4 pb-16">
              <div className="space-y-4 py-6">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group block rounded-lg px-2 py-3 text-2xl font-medium text-muted-foreground hover:text-foreground transition-all duration-200 active:scale-95 active:duration-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="relative inline-block">
                      {item.label}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="relative mx-auto mt-8 flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-base font-medium text-foreground shadow-[0_0_12px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:text-black dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.25)] active:scale-95 active:duration-75"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {ui.getInTouch}
              </a>
            </div>

            <div className="w-full border-t border-border/70 pt-5 pb-1">
              <div className="flex flex-col items-center gap-3">
                {mounted && (
                  <button
                    type="button"
                    onClick={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-primary active:scale-95"
                    aria-label={
                      resolvedTheme === "dark"
                        ? ui.switchToLight
                        : ui.switchToDark
                    }
                    aria-pressed={resolvedTheme === "dark"}
                  >
                    {resolvedTheme === "dark" ? (
                      <>
                        <Sun className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                        {ui.lightMode}
                      </>
                    ) : (
                      <>
                        <Moon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                        {ui.darkMode}
                      </>
                    )}
                  </button>
                )}

                <LanguageSwitcher currentLocale={locale} variant="mobile" />
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
