import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { DynamicFaviconProvider } from "@/components/providers/dynamic-favicon-provider";
import { SkipLink } from "@/components/ui/skip-link";
import { i18n, type Locale } from "@/config/i18n-config";
import { getLocaleContent } from "@/lib/i18n";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

const SITE_URL = "https://renanfochetto.dev";
const SITE_NAME = "Renan Fochetto";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  if (rawLocale !== "en" && rawLocale !== "pt" && rawLocale !== "es") {
    notFound();
  }

  const locale = rawLocale as Locale;
  const content = getLocaleContent(locale);

  const canonicalUrl = locale === "pt"
    ? SITE_URL
    : `${SITE_URL}/${locale}`;

  const ogImage = `${SITE_URL}/og-image.jpg`;

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      default: content.metadata.title,
      template: `%s | ${SITE_NAME}`,
    },

    description: content.metadata.description,
    keywords: content.metadata.keywords,
    authors: [
      {
        name: content.metadata.author,
        url: SITE_URL,
      }
    ],
    creator: content.metadata.author,
    publisher: content.metadata.author,

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    icons: {
      icon: [
        { url: "/favicon-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
        { url: "/favicon-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
        { url: "/favicon.ico", sizes: "32x32" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },

    alternates: {
      canonical: canonicalUrl,
      languages: {
        'pt-BR': SITE_URL,
        'en': `${SITE_URL}/en`,
        'es': `${SITE_URL}/es`,
      },
    },

    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: content.metadata.title,
      description: content.metadata.description,
      siteName: SITE_NAME,
      locale: locale === "pt" ? "pt_BR" : locale === "es" ? "es_ES" : "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: content.metadata.title,
          type: "image/jpeg",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.description,
      images: [ogImage],
    },

    // NOTA: Adicionar depois do deploy via Google Search Console
    // verification: {
    //   google: "seu-codigo-aqui",
    // },

    category: "technology",
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: rawLocale } = await params;

  if (rawLocale !== "en" && rawLocale !== "pt" && rawLocale !== "es") {
    notFound();
  }

  const locale = rawLocale as Locale;
  const content = getLocaleContent(locale);

  // JSON-LD Structured Data - Person + WebSite
  const jsonLd = [
    // Person Schema
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Renan Fochetto",
      url: SITE_URL,
      jobTitle: content.hero.title,
      description: content.hero.description,
      sameAs: [
        "https://github.com/renanfochetto",
        "https://linkedin.com/in/renanfochetto",
      ],
      knowsAbout: content.hero.keywords,
    },
    // WebSite Schema
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: content.metadata.description,
      inLanguage: locale === "pt" ? "pt-BR" : locale === "es" ? "es-ES" : "en-US",
      author: {
        "@id": `${SITE_URL}/#person`,
      },
      potentialAction: {
        "@type": "ReadAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: SITE_URL,
        },
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SkipLink />
      <ThemeProvider defaultTheme="dark" storageKey="rf-theme">
        <DynamicFaviconProvider>{children}</DynamicFaviconProvider>
      </ThemeProvider>
    </>
  );
}
