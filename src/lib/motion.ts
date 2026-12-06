/**
 * Shared motion tokens. Import from here instead of hard-coding curves so the
 * whole site moves with one personality.
 *
 * - EASE_OUT      → entrances, anything reacting to the user (fast start = feels responsive)
 * - EASE_IN_OUT   → things already on screen that move or morph
 * - Never use ease-in for UI; it feels sluggish.
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

export const DURATION = {
  press: 0.16,
  fast: 0.2,
  base: 0.35,
  slow: 0.6,
} as const;

/** Subtle spring for shared-layout indicators (nav pill, etc.). */
export const SPRING_SOFT = {
  type: "spring",
  duration: 0.45,
  bounce: 0.15,
} as const;
