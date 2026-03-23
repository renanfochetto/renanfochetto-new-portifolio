"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Mail } from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { CONTACT_EMAIL } from "@/lib/constants";
import { getLocaleContent, type Locale } from "@/lib/i18n";

// TODO: Substituir por Context/State quando implementar troca de idioma
const CURRENT_LOCALE: Locale = "en";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const content = getLocaleContent(CURRENT_LOCALE);
  const { hero, ui } = content;

  useEffect(() => {
    // Timeout mínimo para garantir que o conteúdo crítico já renderizou
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gradient orbs - SEM animação para não afetar LCP */}
        <div className="absolute top-1/4 -left-40 w-[512px] h-[512px] bg-primary/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 -right-40 w-[512px] h-[512px] bg-accent/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Main heading - FADE IN RÁPIDO (300ms) sem translate para LCP */}
        <h1
          className={`text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] font-bold tracking-tight leading-[1.1] mb-6 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-muted-foreground">{hero.greeting}</span>
          <br />
          {/* Nome com scale sutil */}
          <span className="text-foreground inline-block hover:scale-105 transition-transform duration-300 cursor-default">
            {hero.name}
          </span>
        </h1>

        {/* Title - FADE IN com pequeno delay */}
        <p
          className={`text-[1rem] md:text-[1.2rem] lg:text-[1.4rem] text-primary font-semibold mb-8 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: mounted ? "100ms" : "0ms" }}
        >
          {hero.title}
        </p>

        {/* Description - FADE IN com delay maior */}
        <p
          className={`text-lg md:text-xl lg:text-[1.5rem] text-muted-foreground max-w-4xl leading-relaxed mb-10 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: mounted ? "200ms" : "0ms" }}
        >
          {hero.description}{" "}
          {hero.keywords.map((keyword, index) => (
            <span key={keyword}>
              <span className="text-foreground font-medium inline-block hover:scale-105 transition-transform duration-200 cursor-default">
                {keyword}
              </span>
              {index < hero.keywords.length - 1 && (index === hero.keywords.length - 2 ? ", and " : ", ")}
            </span>
          ))}
          .
        </p>

        {/* Contact + Social Links - FADE IN com delay final */}
        <div
          className={`flex flex-wrap items-center gap-6 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: mounted ? "300ms" : "0ms" }}
        >
          {/* Email com underline */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group inline-flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-all duration-200 relative active:scale-95 active:duration-100"
          >
            <Mail className="w-5 h-5" />
            <span className="text-base font-mono relative">
              {CONTACT_EMAIL}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
            </span>
          </a>

          {/* Separador */}
          <div className="h-px w-8 bg-border hidden md:block" />

          {/* GitHub + LinkedIn usando component */}
          <SocialLinks variant="default" />
        </div>
      </div>

      {/* Scroll indicator - FADE IN por último */}
      <a
        href="#tech"
        className={`group inline-block absolute bottom-8 left-1/2 -translate-x-1/2 z-10 active:scale-95 transition-all duration-300 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: mounted ? "400ms" : "0ms" }}
        aria-label="Scroll to next section"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground group-hover:text-foreground font-mono transition-colors duration-200">
            {ui.scroll}
          </span>
          <ArrowDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground animate-bounce motion-reduce:animate-none transition-colors duration-200" />
        </div>
      </a>
    </section>
  );
}
