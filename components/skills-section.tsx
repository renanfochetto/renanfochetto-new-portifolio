"use client";

import { SkillsConstellation } from "./skills-constellation";

export function SkillsSection() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <div className="text-center mb-8">
          <p className="text-sm font-mono text-primary mb-2">
            {"// Tech Universe"}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore my tech stack. Hover over the constellation to discover the
            tools I work with daily. Connected nodes represent technologies that
            are frequently used together.
          </p>
        </div>

        {/* Constellation visualization */}
        <div className="relative rounded-2xl border border-border bg-card overflow-hidden">
          <SkillsConstellation />

          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/30 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/30 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/30 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/30 rounded-br-lg" />
        </div>

        {/* Interactive hint */}
        <p className="text-center text-xs text-muted-foreground mt-4 font-mono">
          Move your cursor to interact with the constellation
        </p>
      </div>
    </section>
  );
}
