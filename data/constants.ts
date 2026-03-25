import { getLocaleContent, type Locale } from "../lib/i18n";

// TODO i18n: Substituir por useLocale() hook
export const CURRENT_LOCALE: Locale = "en";

const content = getLocaleContent(CURRENT_LOCALE);

export const NAV_ITEMS = [
  { label: content.nav.tech, href: "#tech" },
  { label: content.nav.projects, href: "#projects" },
  { label: content.nav.contact, href: "#contact" },
] as const;

export const CONTACT_EMAIL = "self@renanfochetto.dev" as const;

export const SOCIAL_LINKS = [
  {
    name: content.social.github,
    icon: "github",
    href: "https://github.com/renanfochetto",
  },
  {
    name: content.social.linkedin,
    icon: "linkedin",
    href: "https://www.linkedin.com/in/renanfochetto",
  },
] as const;
