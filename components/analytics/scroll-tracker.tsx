"use client";

import { useEffect, useRef } from 'react';
import { useUmami } from '@/hooks/use-umami';

export function ScrollTracker() {
  const { track } = useUmami();
  const trackedDepths = useRef(new Set<number>());

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const scrollPercent = Math.round((scrolled / documentHeight) * 100);

      // Trackeia em 25%, 50%, 75%, 100%
      [25, 50, 75, 100].forEach((depth) => {
        if (scrollPercent >= depth && !trackedDepths.current.has(depth)) {
          trackedDepths.current.add(depth);
          track('scroll_depth', { depth: `${depth}%` });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [track]);

  return null;
}
