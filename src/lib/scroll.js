import Lenis from 'lenis';
import { gsap, ScrollTrigger, $, $$ } from './fx.js';
import { RM } from './env.js';
import { setActive } from './active.js';

let lenis = null;

let jumping = false;

/* An in-page jump is not a long scroll: a fresh sheet carrying the target's number slides up over
   the page, the page moves underneath it in one go, and the sheet carries on off the top. */
export function scrollToId(id) {
  const t = $(id);
  if (!t) return;
  history.replaceState(null, '', id);
  const go = () => { if (lenis) lenis.scrollTo(t, { immediate: true, force: true }); else t.scrollIntoView(); ScrollTrigger.update(); };
  if (RM || jumping || !document.body.animate) return go();
  jumping = true;
  const s = t.closest('.sheet') || t, cover = document.createElement('div');
  cover.className = 'jump';
  cover.setAttribute('aria-hidden', 'true');
  const b = document.createElement('b'), span = document.createElement('span');
  b.textContent = s.dataset.n || ''; span.textContent = s.dataset.title || '';
  cover.append(b, span);
  document.body.append(cover);
  const easing = 'cubic-bezier(.7,0,.25,1)';
  cover.animate({ transform: ['translateY(102%)', 'translateY(0)'] }, { duration: 560, easing, fill: 'forwards' }).finished
    .then(() => { go(); return cover.animate({ transform: ['translateY(0)', 'translateY(-102%)'] }, { duration: 640, delay: 220, easing, fill: 'forwards' }).finished; })
    .catch(go)
    .finally(() => { cover.remove(); jumping = false; });
}

/* Lenis inertial scroll feeding ScrollTrigger; also drives the grid parallax, progress bar,
   ruler marker and the active-sheet store. Returns a cleanup. */
export function startScroll() {
  const sheets = $$('.sheet');
  const grid = $('.bgrid'), prog = $('.prog'), mk = $('.rul-mk'), rulL = $$('.rul-sheets li');
  const roll = $('.roll');
  let tops = [], labY = [], activeI = -1, front = 0; // front: page y below which the paper is still rolled up

  const measure = () => {
    tops = sheets.map(s => s.getBoundingClientRect().top + scrollY);
    const ul = $('.rul-sheets');
    labY = rulL.map(l => ul.offsetTop + l.offsetTop + l.offsetHeight / 2);
  };
  const onScroll = y => {
    if (!RM) grid.style.transform = `translate3d(0,${(y * .07) % 24}px,0)`; // one dot pitch
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (roll) { // rolled up from the About sheet on, 90% down the screen; clears the page at the end and never rolls back
      const vh = innerHeight, tail = Math.max(0, max - y);
      const fr = .9 + .2 * Math.min(1, Math.max(0, 1 - tail / (vh * .6)));
      front = Math.max(front, tops[1] || 0, y + fr * vh);
      roll.style.top = `${front - y}px`;
    }
    if (!tops.length) return;
    const a = y + innerHeight * .4;
    let i = 0;
    for (let k = 0; k < tops.length; k++) if (tops[k] <= a) i = k;
    const p = i < tops.length - 1 ? Math.min(1, Math.max(0, (a - tops[i]) / (tops[i + 1] - tops[i]))) : 0;
    const my = labY[i] + (i < labY.length - 1 ? (labY[i + 1] - labY[i]) * p : 0);
    mk.style.transform = `translate3d(0,${my - 6}px,0)`;
    if (i !== activeI) {
      activeI = i; setActive(i);
      rulL.forEach((l, k) => l.classList.toggle('on', k === i));
    }
  };

  let tick = null, onNative = null;
  if (!RM) {
    lenis = new Lenis({ lerp: .085, wheelMultiplier: .95 });
    lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
    tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  } else { onNative = () => onScroll(scrollY); addEventListener('scroll', onNative, { passive: true }); }

  const onRefresh = () => { measure(); onScroll(scrollY); };
  ScrollTrigger.addEventListener('refresh', onRefresh);

  // any in-page anchor, wherever it is rendered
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
