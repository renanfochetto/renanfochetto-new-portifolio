"use client";

import { Mail, Zap, ArrowUpRight, Share2 } from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { Reveal } from "@/components/ui/reveal";
import { getLocaleContent, type Locale } from "@/lib/i18n";
import { EmailLink } from "@/components/ui/email-link";

type ContactSectionProps = {
  locale: Locale;
};

export function ContactSection({ locale }: ContactSectionProps) {
  const content = getLocaleContent(locale);
  const { contact } = content;

  return (
    <section
      id="contact"
      className="py-16 px-6 md:px-12 lg:px-24 relative mb-16"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal animation="fadeUp" threshold={0.2}>
          <div className="mb-12">
            <p className="text-sm font-mono text-primary mb-2">
              {contact.tag}
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-balance">
              {contact.title}{" "}
              <span className="text-primary">{contact.titleHighlight}</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              {contact.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          <Reveal animation="fadeUp" delay={200} threshold={0.2}>
            <EmailLink
              email={contact.email.address}
              className="group block p-6 rounded-2xl border border-border bg-card transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] hover:border-primary/50 dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] dark:hover:border-[rgba(0,255,227,0.5)] active:scale-[0.98] active:duration-100"
            >
              <div className="flex items-start justify-between mb-4">
                <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
                <ArrowUpRight
                  className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                {contact.email.label}
              </p>
              <p className="text-lg font-medium text-foreground group-hover:text-primary">
                {contact.email.address}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {contact.email.subtext}
              </p>
            </EmailLink>
          </Reveal>

          <Reveal animation="fadeUp" delay={350} threshold={0.2}>
            <div className="p-6 rounded-2xl border border-border bg-card transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] hover:border-primary/50 dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] dark:hover:border-[rgba(0,255,227,0.5)]">
              <div className="flex items-start justify-between mb-4">
                <Zap className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="relative flex h-2 w-2 mt-1" aria-hidden="true">
                  <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                {contact.status.label}
              </p>
              <p className="text-lg font-medium text-foreground transition-none">
                {contact.status.text}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {contact.status.subtext}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal animation="fadeUp" delay={500} threshold={0.2}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-2xl border border-border bg-card transition-all duration-300 shadow-[0_0_12px_rgba(0,0,0,0.15)] hover:shadow-[0_0_20px_rgba(0,0,0,0.25)] hover:border-primary/50 dark:shadow-[0_0_12px_rgba(0,255,227,0.08)] dark:hover:shadow-[0_0_20px_rgba(0,255,227,0.15)] dark:hover:border-[rgba(0,255,227,0.5)]">
            <div className="flex items-center gap-3">
              <Share2
                className="w-5 h-5 text-primary flex-shrink-0"
                aria-hidden="true"
              />
              <p className="text-foreground">{contact.social.text}</p>
            </div>
            <SocialLinks variant="default" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
