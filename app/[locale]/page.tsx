import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/sections/hero-section";
import { TechSection } from "@/components/sections/tech-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/layout/footer";
import type { Locale } from "@/config/i18n-config";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Portfolio({ params }: Props) {
  const { locale: rawLocale } = await params;

  // ✅ VALIDAÇÃO: Se locale não é válido, retorna 404
  if (rawLocale !== "en" && rawLocale !== "pt" && rawLocale !== "es") {
    notFound();
  }

  // ✅ AGORA locale é garantidamente válido
  const locale = rawLocale as Locale;

  return (
    <>
      <Header locale={locale} />
      <main
        id="main-content"
        className="min-h-screen bg-background text-foreground overflow-x-hidden"
      >
        <HeroSection locale={locale} />
        <TechSection locale={locale} />
        <ProjectsSection locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
