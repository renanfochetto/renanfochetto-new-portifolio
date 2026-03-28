"use client";

import React, { useEffect, useRef, useState } from "react";
import { SCROLL_REVEAL_THRESHOLD } from "@/config/animation-config";

export interface UseScrollRevealOptions {
  threshold?: number;
  once?: boolean;
  delay?: number;
  rootMargin?: string;
}

export interface UseScrollRevealReturn {
  ref: React.RefObject<HTMLElement | null>;
  isVisible: boolean;
  hasBeenVisible: boolean;
}

export function useScrollReveal(
  options: UseScrollRevealOptions = {}
): UseScrollRevealReturn {
  const {
    threshold = SCROLL_REVEAL_THRESHOLD,
    once = true,
    delay = 0,
    rootMargin = "0px",
  } = options;

  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const shouldReduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (shouldReduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;

        if (delay > 0 && isIntersecting) {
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
