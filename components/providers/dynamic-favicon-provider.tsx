'use client';

import { useDynamicFavicon } from '@/hooks/use-dynamic-favicon';

/**
 * Provider que ativa o dynamic favicon
 *
 * Deve ser usado DENTRO do ThemeProvider para ter
 * acesso ao contexto de tema via useTheme()
 */
export function DynamicFaviconProvider({ children }: { children: React.ReactNode }) {
  // Simplesmente chama o hook - ele faz todo o trabalho
  useDynamicFavicon();

  // Retorna children sem wrapper adicional
  return <>{children}</>;
}
