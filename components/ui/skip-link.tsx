"use client";

import { getLocaleContent, type Locale } from "@/lib/i18n";

// TODO i18n: Substituir por useLocale() hook
const CURRENT_LOCALE: Locale = "en";

export function SkipLink() {
  const content = getLocaleContent(CURRENT_LOCALE);
  const { a11y } = content;

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-foreground dark:focus:text-black focus:rounded-lg focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
    >
      {a11y.skipToContent}
    </a>
  );
}
