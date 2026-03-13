"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Mail, Github, Linkedin } from "lucide-react";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24">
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
        {/* Gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl">
        {/* Status indicator */}
        <div
          className={`inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 shadow-[0_0_18px_rgba(0,0,0,0.04)] transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-sm text-primary font-mono font-medium tracking-wide">
            Available for new projects
          </span>
        </div>

        {/* Main heading */}
        <h1
          className={`text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-6 transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-muted-foreground">Hi, I'm</span>
          <br />
          <span className="text-foreground">Renan Fochetto</span>
        </h1>

        {/* Title */}
        <p
          className={`text-xl md:text-2xl text-primary font-medium mb-6 transition-all duration-700 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Front-End Developer
        </p>

        {/* Description */}
        <p
          className={`text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10 transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          I design, build, and improve user interfaces for web and mobile
          applications, focusing on{" "}
          <span className="text-foreground">performance</span>,{" "}
          <span className="text-foreground">accessibility</span>, and{" "}
          <span className="text-foreground">design</span>.
        </p>

        {/* Contact + Social Links */}
        <div
          className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-400 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="mailto:self@renanfochetto.dev"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span className="text-sm font-mono group-hover:underline underline-offset-4">
              self@renanfochetto.dev
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/renanfochetto"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/renanfochetto"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-500 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-xs text-muted-foreground font-mono">Scroll</span>
        <ArrowDown className="w-4 h-4 text-muted-foreground animate-bounce" />
      </div>
    </section>
  );
}
