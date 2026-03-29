import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://renanfochetto.dev'),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
