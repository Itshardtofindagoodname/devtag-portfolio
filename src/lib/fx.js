import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(ScrollTrigger, Draggable);
export { gsap, ScrollTrigger, Draggable };

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export const typeIn = (el, delay = 0) => {
  const t = el.dataset.t || '', o = { n: 0 };
  gsap.to(o, { n: t.length, duration: Math.min(1.1, .2 + t.length * .03), delay, ease: 'none',
    onUpdate() { el.textContent = t.slice(0, Math.round(o.n)); } });
};

const CH = '+-/\\|<>_=#0123456789ABCXZ';
export const scramble = (el, { dur = 1.1, delay = 0 } = {}) => {
  const t = el.dataset.t || (el.dataset.t = el.textContent), o = { p: 0 };
  gsap.to(o, { p: 1, duration: dur, delay, ease: 'power2.out',
    onStart() { el.style.visibility = 'visible'; },
    onUpdate() {
      let s = '';
      for (let i = 0; i < t.length; i++) s += t[i] === ' ' || i / t.length < o.p ? t[i] : CH[(Math.random() * CH.length) | 0];
      el.textContent = s;
    },
    onComplete() { el.textContent = t; } });
};

// run fn once when el is reached (also when the page was restored below it)
export const onView = (el, fn, start = 'top 76%') => {
  let done = false;
  const run = () => { if (!done) { done = true; fn(); } };
  ScrollTrigger.create({ trigger: el, start, once: true, onEnter: run, onRefresh: s => { if (s.progress > 0) run(); } });
};

/* line-draw prep: strokes get a dash-offset, everything else fades */
const SHAPES = 'path,line,rect,circle,ellipse,polyline,polygon';
const KEEP = '.leader,.slash,.rf,.wave,.bar,.blink,.cm,.hit,.keep,.keep *';
const FADE = '.nd,.hid,.hf,.hf2,.node,.of,[marker-end],[marker-start]';
export const prep = svg => {
  const draw = [], fade = [];
  $$(SHAPES, svg).forEach(el => {
    if (el.matches(KEEP)) return;
    if (el.matches(FADE)) { fade.push(el); return; }
    let L = 0; try { L = el.getTotalLength(); } catch { /* not a geometry element */ }
    if (L < 1) return;
    el.style.strokeDasharray = L; el.style.strokeDashoffset = L; draw.push(el);
  });
  $$('text:not(.cn)', svg).forEach(t => { if (!t.closest('.keep')) fade.push(t); });
  gsap.set(fade, { opacity: 0 });
  return { draw, fade };
};
export const drawIn = (P, { dur = 1.5, amount = 1.1, delay = 0 } = {}) => {
  const tl = gsap.timeline({ delay });
  tl.to(P.draw, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut', stagger: { amount },
      onComplete() { gsap.set(P.draw, { clearProps: 'strokeDasharray,strokeDashoffset' }); } }, 0)
    .to(P.fade, { opacity: 1, duration: .7, stagger: { amount: .7 }, clearProps: 'opacity' }, dur * .45);
  return tl;
};
