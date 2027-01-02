/**
 * Every movement is a spring. Five feels:
 *  base   340/37   general entrances
 *  snappy 520/46   presses, toggles, the selected pill
 *  bouncy 420/41   checks and badges (the name stays; since v0.65 it doesn't bounce)
 *  soft   240/31   panels and dialogs
 *  size   260/33   anything that changes height or width
 * v0.65: every one is critically damped (damping ≥ 2·√stiffness), so nothing overshoots or wobbles.
 * With Settings → Animations → Off (or 'Like Windows' with Windows animations off) only opacity changes.
 */
import type { Transition } from 'motion/react';

export const SPRING = {
  base: { type: 'spring', stiffness: 340, damping: 37 },
  snappy: { type: 'spring', stiffness: 520, damping: 46 },
  bouncy: { type: 'spring', stiffness: 420, damping: 41 },
  soft: { type: 'spring', stiffness: 240, damping: 31 },
  size: { type: 'spring', stiffness: 260, damping: 33 },
} as const satisfies Record<string, Transition>;

export const reducedMotion = () =>
  typeof document !== 'undefined' && document.documentElement.getAttribute('data-motion') === 'off';

/** Enter at opacity 0 / y+6, spring in; exit at opacity 0 / y−6 quickly. */
export function enterExit(kind: keyof typeof SPRING = 'base') {
  if (reducedMotion()) return { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.12 } }, exit: { opacity: 0, transition: { duration: 0.1 } } };
  return { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0, transition: SPRING[kind] }, exit: { opacity: 0, y: -6, transition: { duration: 0.13 } } };
}
export const spring = (kind: keyof typeof SPRING = 'base'): Transition => (reducedMotion() ? { duration: 0 } : SPRING[kind]);

