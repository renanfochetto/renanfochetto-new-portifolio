import { getLocaleContent, type Locale } from "./i18n";

// ============================================================================
// LOCALE CONFIGURATION
// ============================================================================

// TODO: Substituir por Context/State quando implementar troca de idioma
export const CURRENT_LOCALE: Locale = "en";

const content = getLocaleContent(CURRENT_LOCALE);

// ============================================================================
// NAVIGATION
// ============================================================================

export const NAV_ITEMS = [
  { label: content.nav.tech, href: "#tech" },
  { label: content.nav.projects, href: "#projects" },
  { label: content.nav.contact, href: "#contact" },
] as const;

// ============================================================================
// CONTACT
// ============================================================================

export const CONTACT_EMAIL = "self@renanfochetto.dev" as const;

// ============================================================================
// SOCIAL LINKS
// ============================================================================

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
