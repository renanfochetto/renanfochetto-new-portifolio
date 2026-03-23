/**
 * Animation Configuration - Design Tokens
 *
 * Centraliza durações, easings e delays para manter consistência
 * em todas as animações do site.
 */

export const ANIMATION_DURATIONS = {
  instant: 100,
  fast: 200,
  normal: 300,
  slow: 400,
  slower: 500,
  reveal: 700,
} as const;

export const ANIMATION_EASINGS = {
  // Padrão para maioria das animações
  default: 'cubic-bezier(0.4, 0, 0.2, 1)', // ease-out

  // Para animações mais suaves
  smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)', // ease-in-out

  // Para efeitos dramáticos
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', // bounce

  // Para entrada/saída
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
} as const;

export const STAGGER_DELAY = 100; // ms entre items em stagger

export const SCROLL_REVEAL_THRESHOLD = 0.1; // 10% do elemento visível para trigger
