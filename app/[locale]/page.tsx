import dynamic from "next/dynamic";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/sections/hero-section";
import type { Locale } from "@/lib/i18n";

// ← LAZY LOAD: Below-the-fold components (SSR mantido)
const TechSection = dynamic(
  () => import("@/components/sections/tech-section").then(mod => ({ default: mod.TechSection })),
  { ssr: true }
);

const ProjectsSection = dynamic(
  () => import("@/components/sections/projects-section").then(mod => ({ default: mod.ProjectsSection })),
  { ssr: true }
);

const ContactSection = dynamic(
  () => import("@/components/sections/contact-section").then(mod => ({ default: mod.ContactSection })),
  { ssr: true }
);

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header locale={locale as Locale} />
      <main id="main-content">
        <HeroSection locale={locale as Locale} />
        <TechSection locale={locale as Locale} />
        <ProjectsSection locale={locale as Locale} />
        <ContactSection locale={locale as Locale} />
      </main>
    </div>
  );
}
