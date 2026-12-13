import Lenis from 'lenis';
import { gsap, ScrollTrigger, $, $$ } from './fx.js';
import { RM } from './env.js';
import { setActive } from './active.js';

let lenis = null;

export function scrollToId(id) {
  const t = $(id);
  if (!t) return;
  if (lenis) lenis.scrollTo(t, { duration: 1.4, easing: x => 1 - Math.pow(1 - x, 4) });
  else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  history.replaceState(null, '', id);
}

/* Lenis smooth scroll feeding ScrollTrigger; also moves the paper grid a little and tells the dock which section is in view. Returns a cleanup. */
export function startScroll() {
  const secs = $$('[data-pf]'), grid = $('.bgrid');
  let tops = [], cur = -1;
  const measure = () => { tops = secs.map(s => s.getBoundingClientRect().top + scrollY); };
  const onScroll = y => {
    if (grid && !RM) grid.style.transform = `translate3d(0,${(y * .05) % 64}px,0)`;
    const a = y + innerHeight * .4;
    let i = 0;
    for (let k = 0; k < tops.length; k++) if (tops[k] <= a) i = k;
    if (i !== cur) { cur = i; setActive(i); }
  };

  let tick = null, onNative = null;
  if (!RM) {
    lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
    tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  } else { onNative = () => onScroll(scrollY); addEventListener('scroll', onNative, { passive: true }); }

  const onRefresh = () => { measure(); onScroll(scrollY); };
  ScrollTrigger.addEventListener('refresh', onRefresh);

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
  measure(); onScroll(scrollY);

  return () => {
    document.removeEventListener('click', onClick);
    ScrollTrigger.removeEventListener('refresh', onRefresh);
    removeEventListener('load', refresh);
    if (onNative) removeEventListener('scroll', onNative);
    if (tick) gsap.ticker.remove(tick);
    if (lenis) { lenis.destroy(); lenis = null; }
  };
}
