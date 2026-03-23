import { HeroSection } from "@/components/sections/hero-section";
import { TechSection } from "@/components/sections/tech-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function Portfolio() {
  return (
    <>
      {/* Header fora do <main> - estrutura semântica correta */}
      <Header />

      {/* ✅ FIX #3: main com id="main-content" (alvo do skip link) */}
      {/* ✅ FIX #3: Removidos wrappers <div id="..."> (IDs duplicados) */}
      <main
        id="main-content"
        className="min-h-screen bg-background text-foreground overflow-x-hidden"
      >
        {/* Skip link aponta aqui - primeiro conteúdo da página! */}
        <HeroSection />

        {/* IDs #tech, #projects, #contact ficam DENTRO de cada <section> */}
        <TechSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer fora do <main> - estrutura semântica correta */}
      <Footer />
    </>
  );
}
