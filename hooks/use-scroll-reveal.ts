'use client';

import { useEffect, useRef, useState } from 'react';
import { SCROLL_REVEAL_THRESHOLD } from '@/lib/animation-config';

export interface UseScrollRevealOptions {
  /**
   * Porcentagem do elemento que deve estar visível para trigger (0-1)
   * @default 0.1 (10%)
   */
  threshold?: number;

  /**
   * Se true, anima apenas uma vez (não volta ao estado inicial)
   * @default true
   */
  once?: boolean;

  /**
   * Delay em ms antes de iniciar animação após trigger
   * @default 0
   */
  delay?: number;

  /**
   * Root margin para trigger antes/depois do viewport
   * @default '0px'
   * @example '-100px' (trigger 100px antes de entrar)
   */
  rootMargin?: string;
}

export interface UseScrollRevealReturn {
  /**
   * Ref para anexar ao elemento que será observado
   */
  ref: React.RefObject<HTMLElement | null>;

  /**
   * Se o elemento está visível (trigger ativado)
   */
  isVisible: boolean;

  /**
   * Se o elemento já foi visto pelo menos uma vez
   */
  hasBeenVisible: boolean;
}

/**
 * Hook para revelar elementos conforme scroll usando Intersection Observer
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
 *
 *   return (
 *     <div
 *       ref={ref}
 *       className={`transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`}
 *     >
 *       Content
 *     </div>
 *   );
 * }
 * ```
 */
export function useScrollReveal(options: UseScrollRevealOptions = {}): UseScrollRevealReturn {
  const {
    threshold = SCROLL_REVEAL_THRESHOLD,
    once = true,
    delay = 0,
    rootMargin = '0px',
  } = options;

  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const shouldReduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (shouldReduceMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;

        if (delay > 0 && isIntersecting) {
          // Aplicar delay se especificado
          setTimeout(() => {
            setIsVisible(true);
            setHasBeenVisible(true);
          }, delay);
        } else {
          setIsVisible(isIntersecting);
          if (isIntersecting) {
            setHasBeenVisible(true);
          }
        }

        // Se once=true, desconectar após primeira visualização
        if (once && isIntersecting) {
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, once, delay, rootMargin]);

  return {
    ref,
    isVisible: prefersReducedMotion ? true : isVisible,
    hasBeenVisible: prefersReducedMotion ? true : hasBeenVisible,
  };
}
