import { RM } from './env.js';
import { redraw } from './legacyMotion.js';

let busy = false, ox = innerWidth / 2, oy = innerHeight;
addEventListener('pointerdown', e => { ox = e.clientX; oy = e.clientY; }, true);

/* The new paper spreads out like ink from wherever you last clicked (View Transitions snapshot),
   and the section in view is drawn again on it. Browsers without it just swap. */
export function swapPaper(apply) {
  if (RM || busy || !document.startViewTransition) return apply();
  busy = true;
  const vt = document.startViewTransition(() => { apply(); redraw(.5); });
  vt.ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0px at ${ox}px ${oy}px)`, `circle(${Math.hypot(Math.max(ox, innerWidth - ox), Math.max(oy, innerHeight - oy))}px at ${ox}px ${oy}px)`] },
    { duration: 1000, easing: 'cubic-bezier(.65,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
  )).catch(() => {});
  vt.finished.finally(() => { busy = false; });
}
