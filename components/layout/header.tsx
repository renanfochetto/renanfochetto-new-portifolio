"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/theme-provider";
import { Menu, X, Sun, Moon } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { NAV_ITEMS, CONTACT_EMAIL } from "@/lib/constants";
import { getLocaleContent, type Locale } from "@/lib/i18n";

// TODO: Substituir por Context/State quando implementar troca de idioma
const CURRENT_LOCALE: Locale = "en";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileDialogRef = useRef<HTMLDivElement | null>(null);

  const content = getLocaleContent(CURRENT_LOCALE);
  const { ui, a11y } = content;

  useEffect(() => {
    // Delay de 100ms para garantir que o DOM esteja pronto
    const timer = setTimeout(() => setMounted(true), 100);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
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
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 px-6 md:px-12 lg:px-24 z-50 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-md dark:shadow-[0_0_24px_rgba(0,255,227,0.18)]"
            : "bg-transparent"
        }`}
        style={{
          transform: mounted ? "translateY(0)" : "translateY(-32px)",
          opacity: mounted ? 1 : 0,
          transition: "transform 400ms cubic-bezier(0.4, 0, 0.2, 1), opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), background-color 300ms, border-color 300ms, box-shadow 300ms",
        }}
      >
        <nav className="max-w-6xl mx-auto h-20 flex items-center justify-between">
          {/* Logo */}
          <BrandLogo asLink size="xl" />

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item: { label: string; href: string }) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block text-base text-muted-foreground hover:text-foreground transition-all duration-200 relative group active:scale-95 active:duration-100"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* Theme toggle & CTA */}
          <div className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="group p-2.5 rounded-lg cursor-pointer text-muted-foreground transition-colors duration-300 hover:text-primary active:scale-95"
              aria-label={
                resolvedTheme === "dark" ? ui.switchToLight : ui.switchToDark
              }
              aria-pressed={resolvedTheme === "dark"}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              ) : (
                <Moon className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              )}
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="relative flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-foreground dark:text-black text-base font-medium overflow-hidden transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] hover:scale-[1.02] active:scale-95 active:duration-75"
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              {ui.getInTouch}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="md:hidden p-2 rounded-lg text-foreground transition-transform active:scale-95"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? a11y.closeMenu : a11y.openMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu-dialog"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu-dialog"
        ref={mobileDialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={a11y.mobileNavigation}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {NAV_ITEMS.map((item: { label: string; href: string }) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-block text-2xl font-medium text-foreground hover:text-primary transition-all duration-200 active:scale-95 active:duration-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="inline-flex items-center gap-2 text-xl font-medium text-foreground hover:text-primary transition-all duration-200 active:scale-95 active:duration-100"
            aria-label={
              resolvedTheme === "dark" ? ui.switchToLight : ui.switchToDark
            }
            aria-pressed={resolvedTheme === "dark"}
          >
            {resolvedTheme === "dark" ? (
              <>
                <Sun className="w-5 h-5" />
                {ui.lightMode}
              </>
            ) : (
              <>
                <Moon className="w-5 h-5" />
                {ui.darkMode}
              </>
            )}
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 px-6 py-3 rounded-lg bg-primary text-foreground dark:text-black text-lg font-medium shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.25)] transition-all duration-300 active:scale-95 active:duration-75"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {ui.getInTouch}
          </a>
        </nav>
      </div>
    </>
  );
}
