import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { DynamicFaviconProvider } from "@/components/providers/dynamic-favicon-provider";
import { SkipLink } from "@/components/ui/skip-link";
import { i18n, type Locale } from "@/config/i18n-config";
import { getLocaleContent } from "@/lib/i18n";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;  // ✅ Mudado para string
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  // ✅ Validação manual do locale
  const locale: Locale = (rawLocale === 'pt' || rawLocale === 'en' || rawLocale === 'es')
    ? rawLocale
    : 'en';

  const content = getLocaleContent(locale);

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    keywords: content.metadata.keywords,
    authors: [{ name: content.metadata.author }],
    icons: {
      icon: [
        { url: "/favicon-light.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "32x32" },
      ],
      apple: "/apple-touch-icon.png",
    },
    alternates: {
      canonical: `https://renanfochetto.dev/${locale}`,
      languages: {
        en: "https://renanfochetto.dev/en",
        "pt-BR": "https://renanfochetto.dev/pt",
        es: "https://renanfochetto.dev/es",
      },
    },
    openGraph: {
      title: content.metadata.title,
      description: content.metadata.description,
      url: `https://renanfochetto.dev/${locale}`,
      siteName: "Renan Fochetto",
      locale:
        locale === "pt"
          ? "pt_BR"
          : locale === "es"
            ? "es_ES"
            : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.description,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: rawLocale } = await params;

  // ✅ Validação manual do locale
  const locale: Locale = (rawLocale === 'pt' || rawLocale === 'en' || rawLocale === 'es')
    ? rawLocale
    : 'en';

  return (
    <html lang={locale} suppressHydrationWarning>
    <body
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background`}
      suppressHydrationWarning
    >
    <SkipLink />
    <ThemeProvider defaultTheme="dark" storageKey="rf-theme">
      <DynamicFaviconProvider>{children}</DynamicFaviconProvider>
    </ThemeProvider>
    </body>
    </html>
  );
}
