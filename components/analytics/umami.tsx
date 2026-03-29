import Script from 'next/script';

export function UmamiAnalytics() {
  // Só carrega em produção
  if (process.env.NODE_ENV !== 'production') {
    return null;
  }

  return (
    <Script
      defer
      src="https://analytics.renanfochetto.dev/script.js"
      data-website-id="53b7f928-d83a-40ff-ad76-ddddaffc6543"
      strategy="afterInteractive"
    />
  );
}
