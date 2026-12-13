import Lenis from 'lenis';
import { gsap, ScrollTrigger, $, $$ } from './fx.js';
import { RM } from './env.js';
import { setActive } from './active.js';

let lenis = null;

export function scrollToId(id) {
  const t = $(id);
  if (!t) return;
  if (lenis) lenis.scrollTo(t, { duration: 1.5, easing: x => 1 - Math.pow(1 - x, 4) });
  else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  history.replaceState(null, '', id);
}

/* Lenis smooth scroll feeding ScrollTrigger, in-page anchors, and the section in view for the nav. Returns a cleanup. */
export function startScroll() {
  let tick = null;
  if (!RM) {
    lenis = new Lenis({ lerp: .1 });
    lenis.on('scroll', ScrollTrigger.update);
    tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  // which section holds the reading line (40% down the screen)
  const secs = $$('[data-sec]');
  const marks = secs.map((s, i) => ScrollTrigger.create({
    trigger: s, start: 'top 40%', end: 'bottom 40%', onToggle: self => self.isActive && setActive(i),
  }));

  const onClick = e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length > 1 && $(id)) { e.preventDefault(); scrollToId(id); }
  };
  document.addEventListener('click', onClick);
  const refresh = () => ScrollTrigger.refresh();
  document.fonts && document.fonts.ready.then(refresh);
  addEventListener('load', refresh);

  return () => {
    document.removeEventListener('click', onClick);
    removeEventListener('load', refresh);
    marks.forEach(m => m.kill());
    if (tick) gsap.ticker.remove(tick);
    if (lenis) { lenis.destroy(); lenis = null; }
  };
}

/* the case-note sheet stops the page behind it */
export const lockScroll = on => { if (lenis) (on ? lenis.stop() : lenis.start()); };
