export const ANIMATION_DURATIONS = {
  instant: 100,
  fast: 200,
  normal: 300,
  slow: 400,
  slower: 500,
  reveal: 700,
} as const;

export const ANIMATION_EASINGS = {
  default: "cubic-bezier(0.4, 0, 0.2, 1)",
  smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
} as const;

export const SCROLL_REVEAL_THRESHOLD = 0.1;
