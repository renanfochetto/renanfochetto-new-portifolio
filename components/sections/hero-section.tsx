"use client";

import {useEffect, useState} from "react";
import {ArrowDown, Mail} from "lucide-react";
import {SocialLinks} from "@/components/ui/social-links";
import {CONTACT_EMAIL} from "@/data/constants";
import {getLocaleContent, type Locale} from "@/lib/i18n";
import {EmailLink} from "@/components/ui/email-link";

type HeroSectionProps = {
  locale: Locale;
};

export function HeroSection({locale}: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);
  const [gridOpacity, setGridOpacity] = useState(1);
  const content = getLocaleContent(locale);
  const {hero, ui, a11y} = content;

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const fadeRange = window.innerHeight * 0.65;
      const progress = Math.min(window.scrollY / fadeRange, 1);
      setGridOpacity(1 - progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, {passive: true});
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative isolate min-h-[85vh] md:min-h-screen flex flex-col justify-center px-8 md:px-12 lg:px-24 py-16 md:py-0 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15, 23, 42, 0.09) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15, 23, 42, 0.09) 1px, transparent 1px)
            `,
            backgroundSize: "36px 36px",
            opacity: 0.34 * gridOpacity,
            transition: "opacity 120ms linear",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 227, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 227, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "36px 36px",
            opacity: 0.28 * gridOpacity,
            transition: "opacity 120ms linear",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/4 -left-40 w-[512px] h-[512px] bg-primary/10 rounded-full blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 -right-40 w-[512px] h-[512px] bg-accent/10 rounded-full blur-[140px]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <h1
          className={`text-[2.5rem] sm:text-[3rem] md:text-[4rem] lg:text-[4.5rem] font-bold tracking-tight leading-[1.15] md:leading-[1.1] mb-4 md:mb-6 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-muted-foreground">{hero.greeting}</span>
          <br/>
          <span
            className="text-foreground inline-block hover:scale-105 transition-transform duration-300 cursor-default">
            {hero.name}
          </span>
        </h1>

        <p
          className={`text-base sm:text-lg md:text-xl lg:text-[1.4rem] text-primary font-semibold mb-6 md:mb-8 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{transitionDelay: mounted ? "100ms" : "0ms"}}
        >
          {hero.title}
        </p>

        <p
          className={`text-base sm:text-lg md:text-xl lg:text-[1.5rem] text-muted-foreground max-w-4xl leading-relaxed mb-8 md:mb-10 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{transitionDelay: mounted ? "200ms" : "0ms"}}
        >
          {hero.description}{" "}
          {hero.keywords.map((keyword, index) => (
            <span key={keyword}>
              <span
                className="text-foreground font-medium inline-block hover:scale-105 transition-transform duration-200 cursor-default">
                {keyword}
              </span>
              {index < hero.keywords.length - 1 &&
                (index === hero.keywords.length - 2 ? `, ${ui.and} ` : ", ")}
            </span>
          ))}
          .
        </p>

        <div
          className={`flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-6 transition-opacity duration-300 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{transitionDelay: mounted ? "300ms" : "0ms"}}
        >
          <EmailLink
            email={CONTACT_EMAIL}
            className="group inline-flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-all duration-200 relative active:scale-95 active:duration-100"
          >
            <Mail className="w-5 h-5" aria-hidden="true"/>
            <span className="text-sm sm:text-base font-mono relative">
              {CONTACT_EMAIL}
              <span
                className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300"/>
  </span>
          </EmailLink>

          <div
            className="h-px w-8 bg-border hidden sm:block"
            aria-hidden="true"
          />

          <SocialLinks variant="default"/>
        </div>
      </div>

      <a
        href="#tech"
        className={`group inline-block absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 active:scale-95 transition-all duration-300 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
        style={{transitionDelay: mounted ? "400ms" : "0ms"}}
        aria-label={a11y.scrollToNextSection}
      >
        <div className="flex flex-col items-center gap-2">
          <span
            className="text-xs text-muted-foreground group-hover:text-foreground font-mono transition-colors duration-200">
            {ui.scroll}
          </span>
          <ArrowDown
            className="w-4 h-4 text-muted-foreground group-hover:text-foreground animate-bounce motion-reduce:animate-none transition-colors duration-200"
            aria-hidden="true"
          />
        </div>
      </a>
    </section>
  );
}
