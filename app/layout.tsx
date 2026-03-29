import type {ReactNode} from "react";
import "./fonts.css"; // ← ADICIONAR
import "./globals.css";
import {UmamiAnalytics} from "@/components/analytics/umami";
import {ScrollTracker} from "@/components/analytics/scroll-tracker";

export default function RootLayout({children}: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
    <head>
      {/* Preload critical fonts */}
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-Regular.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-Medium.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-SemiBold.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/space-grotesk/SpaceGrotesk-Bold.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    </head>
    <body
      className="font-sans antialiased bg-background"
      suppressHydrationWarning
    >
    {children}
    <UmamiAnalytics/>
    <ScrollTracker/>
    </body>
    </html>
  );
}
