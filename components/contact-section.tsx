"use client";

import { Mail, ArrowUpRight, Github, Linkedin, Zap } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-sm font-mono text-primary mb-2">{"// Contact"}</p>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-balance">
            Let's build something{" "}
            <span className="text-primary">great together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {/* Email card — primary CTA */}
          <a
            href="mailto:self@renanfochetto.dev"
            className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-card transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <p className="text-sm text-muted-foreground mb-1">Email</p>
            <p className="text-lg font-medium group-hover:text-primary transition-colors">
              self@renanfochetto.dev
            </p>
          </a>

          {/* Availability card */}
          <div className="group p-6 rounded-2xl border border-border bg-card hover:border-border transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-secondary text-muted-foreground">
                <Zap className="w-5 h-5" />
              </div>
              <span className="relative flex h-2 w-2 mt-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Status</p>
            <p className="text-lg font-medium">Open to new projects</p>
            <p className="text-sm text-muted-foreground mt-1">
              Freelance &amp; full-time opportunities
            </p>
          </div>
        </div>

        {/* Social links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl border border-border bg-card">
          <p className="text-muted-foreground">Find me on social media</p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/renanfochetto"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all group"
            >
              <Github className="w-4 h-4" />
              <span className="text-sm">GitHub</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="https://linkedin.com/in/renanfochetto"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all group"
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-sm">LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
