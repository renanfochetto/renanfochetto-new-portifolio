import React from "react";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { DynamicFaviconProvider } from "@/components/providers/dynamic-favicon-provider";
import { SkipLink } from "@/components/ui/skip-link";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

// ✅ metadata fica em Server Component (sem "use client")
export const metadata: Metadata = {
  title: "Renan Fochetto | Front-End Developer",
  description:
    "Front-End Developer specializing in creating intuitive and engaging digital experiences with clean, reliable, and efficient code.",
  icons: {
    icon: [
      { url: "/favicon-light.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

// ✅ FIX #1: Removido maximumScale para permitir zoom (WCAG 1.4.4)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
    <body
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background`}
      suppressHydrationWarning
    >
    {/* ✅ FIX #2: Skip Link (agora como componente separado) */}
    <SkipLink />

    <ThemeProvider defaultTheme="dark" storageKey="rf-theme">
      <DynamicFaviconProvider>{children}</DynamicFaviconProvider>
    </ThemeProvider>
    </body>
    </html>
  );
}
