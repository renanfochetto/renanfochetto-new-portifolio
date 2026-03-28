import { MetadataRoute } from 'next';

const SITE_URL = 'https://renanfochetto.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['pt', 'en', 'es'];
  const defaultLocale = 'pt';

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Para cada locale, adiciona a home
  locales.forEach((locale) => {
    const url = locale === defaultLocale
      ? SITE_URL
      : `${SITE_URL}/${locale}`;

    sitemapEntries.push({
      url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
      alternates: {
        languages: {
          'pt': SITE_URL,
          'en': `${SITE_URL}/en`,
          'es': `${SITE_URL}/es`,
        },
      },
    });
  });

  return sitemapEntries;
}
