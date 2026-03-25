import { BrandLogo } from "@/components/ui/brand-logo";
import { SocialLinks } from "@/components/ui/social-links";
import { Reveal } from "@/components/ui/reveal";
import type { Locale } from "@/lib/i18n";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="py-6 px-6 md:px-12 lg:px-24 border-t border-border">
      <Reveal animation="fadeIn" threshold={0.5}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <BrandLogo size="md" />
          <SocialLinks variant="icon-only" />
        </div>
      </Reveal>
    </footer>
  );
}
