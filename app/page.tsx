import { HeroSection } from "@/components/sections/hero-section";
import { TechSection } from "@/components/sections/tech-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function Portfolio() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        className="min-h-screen bg-background text-foreground overflow-x-hidden"
      >
        <HeroSection />
        <TechSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
