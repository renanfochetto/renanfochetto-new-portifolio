import { getLocaleContent, type Locale } from "@/lib/i18n";
import { ContactContent } from "@/components/sections/contact-content";

type ContactSectionProps = {
  locale: Locale;
};

export function ContactSection({ locale }: ContactSectionProps) {
  const content = getLocaleContent(locale);

  return (
    <section
      id="contact"
      className="py-16 px-6 md:px-12 lg:px-24 relative mb-16"
    >
      <div className="max-w-6xl mx-auto">
        <ContactContent contact={content.contact} />
      </div>
    </section>
  );
}
