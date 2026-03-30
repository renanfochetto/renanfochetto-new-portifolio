import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { getLocaleContent, type Locale, locales } from "@/lib/i18n";
import { UmamiAnalytics } from "@/components/analytics/umami";
import { ScrollTracker } from "@/components/analytics/scroll-tracker";
import "../fonts.css";
import "../globals.css";

const SITE_URL = "https://renanfochetto.dev";

type Props = { params: Promise<{ locale: string }> };

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const content = getLocaleContent(locale as Locale);

  return {
    title: {
      default: content.metadata.title,
      template: `%s | ${content.metadata.title}`,
    },
    description: content.metadata.description,

    alternates: {
      canonical: `/${locale}`,
      languages: {
        "pt-BR": "/pt",
        "en-US": "/en",
      },
    },

    openGraph: {
      title: content.metadata.title,
      description: content.metadata.description,
      url: `${SITE_URL}/${locale}`,
      siteName: "Renan Fochetto",
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },

    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.description,
    },

    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
                                             children,
                                             params,
                                           }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <html lang={locale} suppressHydrationWarning>
    <head>
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-Medium.woff2"
        as="font"
        type="font/woff2" crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-SemiBold.woff2"
        as="font"
        type="font/woff2" crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-Bold.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/jetbrains-mono/JetBrainsMono-Regular.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    </head>
    <body className="font-sans antialiased bg-background" suppressHydrationWarning>
    <ThemeProvider>
      {children}
    </ThemeProvider>
    <UmamiAnalytics />
    <ScrollTracker />
    </body>
    </html>
  );
}
