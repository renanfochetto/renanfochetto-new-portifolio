import { BrandLogo } from "@/components/ui/brand-logo";
import { SocialLinks } from "@/components/ui/social-links";
import { Reveal } from "@/components/ui/reveal";

export function Footer() {
  return (
    <footer className="py-6 px-6 md:px-12 lg:px-24 border-t border-border">
      <Reveal animation="fadeIn" threshold={0.5}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <BrandLogo size="md" />

          {/* Social icons usando component */}
          <SocialLinks variant="icon-only" />
        </div>
      </Reveal>
    </footer>
  );
}
