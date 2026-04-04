import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "pt", "es"] as const;
const defaultLocale = "pt";

function getPreferredLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    const languages = acceptLanguage
      .split(",")
      .map((lang) => {
        const [code, qValue] = lang.split(";");
        const locale = code.trim().split("-")[0];
        const quality = qValue ? parseFloat(qValue.replace("q=", "")) : 1.0;
        return { locale, quality };
      })
      .sort((a, b) => b.quality - a.quality);

    for (const { locale } of languages) {
      if (locales.includes(locale as any)) {
        return locale;
      }
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // ✅ SÓ processa raiz
  if (pathname === "/") {
    const preferredLocale = getPreferredLocale(request);
    return NextResponse.redirect(new URL(`/${preferredLocale}`, request.url), 301);
  }

  return NextResponse.next();
}

// ✅ MATCHER MÍNIMO
export const config = {
  matcher: ["/"],
};
