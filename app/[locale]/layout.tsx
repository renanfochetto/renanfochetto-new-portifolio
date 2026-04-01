import type {Metadata, Viewport} from "next";
import {notFound} from "next/navigation";
import {ThemeProvider} from "@/components/providers/theme-provider";
import {Footer} from "@/components/layout/footer";
import {getLocaleContent, type Locale, locales} from "@/lib/i18n";
import {UmamiAnalytics} from "@/components/analytics/umami";
import {ScrollTracker} from "@/components/analytics/scroll-tracker";
import {jetbrainsMono, spaceGrotesk} from "@/app/fonts";
import "../globals.css";

const SITE_URL = "https://renanfochetto.dev";

type Props = { params: Promise<{ locale: string }> };

export async function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const content = getLocaleContent(locale as Locale);

  return {
    title: {
      default: content.metadata.title,
      template: `%s | ${content.metadata.title}`,
    },
    icons: {
      icon: [
        {url: "/favicon.svg", type: 'image/svg+xml'},
        {url: "/favicon.ico", sizes: '32x32'},
      ],
    },
    description: content.metadata.description,
    keywords: content.metadata.keywords,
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

    robots: {index: true, follow: true},
  };
}

export const viewport: Viewport = {
  themeColor: [
    {media: "(prefers-color-scheme: light)", color: "#ffffff"},
    {media: "(prefers-color-scheme: dark)", color: "#0a0a0a"},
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
  const {locale} = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const content = getLocaleContent(locale as Locale);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Renan Fochetto",
    jobTitle: content.metadata.title,
    description: content.metadata.description,
    url: SITE_URL,
    email: "self@renanfochetto.dev",
    sameAs: [
      "https://www.linkedin.com/in/renanfochetto/",
      "https://github.com/renanfochetto",
    ],
  }

  return (
    <html lang={locale} suppressHydrationWarning>
    <head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(schemaData)}}
      />
    </head>
    <body
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background`}
      suppressHydrationWarning
    >
    <ThemeProvider>
      {children}
      <Footer/>
    </ThemeProvider>
    <UmamiAnalytics/>
    <ScrollTracker/>
    </body>
    </html>
  );
}
