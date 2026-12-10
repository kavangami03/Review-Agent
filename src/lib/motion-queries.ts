/**
 * Media queries every kavan animation branches on (use with gsap.matchMedia()).
 * - motion: the user allows animation           - reduce: the user asked for less motion
 * - pointer: a real mouse/trackpad (hover works) - touch: phones and tablets
 */
export const mq = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  pointer: "(hover: hover) and (pointer: fine)",
  touch: "(hover: none), (pointer: coarse)",
  desktop: "(min-width: 992px)",
  mobile: "(max-width: 991px)",
  phone: "(max-width: 767px)",
} as const;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(mq.reduce).matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia(mq.pointer).matches;
