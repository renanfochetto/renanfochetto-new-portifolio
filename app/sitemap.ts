import { MetadataRoute } from 'next';

const SITE_URL = 'https://renanfochetto.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['pt', 'en', 'es'];

  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 1.0,
    alternates: {
      languages: {
        'pt': `${SITE_URL}/pt`,
        'en': `${SITE_URL}/en`,
        'es': `${SITE_URL}/es`,
      },
    },
  }));
}
