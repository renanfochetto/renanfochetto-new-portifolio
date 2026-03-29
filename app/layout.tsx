import type {ReactNode} from "react";
import {Space_Grotesk, JetBrains_Mono} from "next/font/google";
import "./globals.css";
import {UmamiAnalytics} from "@/components/analytics/umami";
import {ScrollTracker} from "@/components/analytics/scroll-tracker";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({children}: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
    <body
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background`}
      suppressHydrationWarning
    >
    {children}
    <UmamiAnalytics/>
    <ScrollTracker/>
    </body>
    </html>
  );
}
