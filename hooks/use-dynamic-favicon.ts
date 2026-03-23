// hooks/use-dynamic-favicon.ts
'use client';

import { useEffect } from 'react';
import { useTheme } from '@/components/providers/theme-provider'; // ← Path correto?

export function useDynamicFavicon() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {

    if (!resolvedTheme) {
      return;
    }

    const updateFavicon = (isDark: boolean) => {
      const favicon = document.querySelector<HTMLLinkElement>(
        'link[rel="icon"][type="image/svg+xml"]'
      );

      if (!favicon) {
        console.warn('❌ Dynamic favicon: <link rel="icon"> not found');
        return;
      }

      const newHref = isDark ? '/favicon-dark.svg' : '/favicon-light.svg';
      favicon.href = newHref;
    };

    updateFavicon(resolvedTheme === 'dark');
  }, [resolvedTheme]);
}
