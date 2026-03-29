import Script from 'next/script';

export function UmamiAnalytics() {
  const umamiBaseUrl = process.env.NEXT_PUBLIC_UMAMI_URL;
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

  // Só carrega em produção
  if (process.env.NODE_ENV !== 'production') {
    return null;
  }

  // Não injeta analytics quando as variáveis não estiverem configuradas.
  if (!umamiBaseUrl || !websiteId) {
    return null;
  }

  const scriptSrc = umamiBaseUrl.endsWith('/')
    ? `${umamiBaseUrl}script.js`
    : `${umamiBaseUrl}/script.js`;

  return (
    <Script
      defer
      src={scriptSrc}
      data-website-id={websiteId}
      strategy="afterInteractive"
    />
  );
}
