/**
 * lib/easings.ts — the site's motion vocabulary, defined once.
 * Every animation pulls from here so the whole site eases the same way.
 */

/** CSS cubic-beziers (Framer Motion accepts the array form). */
export const EASE = {
  /** Fast start, long luxurious settle — the default reveal ease. */
  out: [0.16, 1, 0.3, 1] as const,
  /** Symmetric, heavy — for wipes/curtains and pinned transitions. */
  inOut: [0.83, 0, 0.17, 1] as const,
} as const;

/** Same curves as CSS strings, for plain CSS transitions. */
export const EASE_CSS = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.83, 0, 0.17, 1)",
} as const;

/** GSAP equivalents. */
export const GSAP_EASE = {
  out: "expo.out",
  inOut: "power4.inOut",
  text: "power3.out",
} as const;

/** Durations in seconds. */
export const DUR = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
  curtain: 1.0,
} as const;

/** Stagger steps in seconds. */
export const STAGGER = {
  lines: 0.09,
  words: 0.04,
  chars: 0.018,
  items: 0.12,
} as const;
