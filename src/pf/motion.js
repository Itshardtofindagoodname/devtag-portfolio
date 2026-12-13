import { gsap, ScrollTrigger } from '../lib/fx.js';
import { RM } from '../lib/env.js';

/* Scroll motion for the whole page, driven by data attributes so the markup stays plain:
   [data-reveal]  a heading rises out of its own line · [data-rule] a hairline draws left to right
   [data-bar]     a bar grows to --w                  · [data-count] a number counts up */
export function pfMotion(root) {
  if (RM) return () => {};
  const ctx = gsap.context(() => {
    const once = (el, fn, start = 'top 85%') => ScrollTrigger.create({ trigger: el, start, once: true, onEnter: fn });

    root.querySelectorAll('[data-reveal]').forEach(h => {
      const inner = document.createElement('span');
      inner.className = 'pf-rv'; inner.append(...h.childNodes); h.append(inner);
      gsap.set(inner, { yPercent: 105 });
      once(h, () => gsap.to(inner, { yPercent: 0, duration: 1.1, ease: 'expo.out' }));
    });

    root.querySelectorAll('[data-rule]').forEach(r => {
      gsap.set(r, { scaleX: 0, transformOrigin: 'left center' });
      once(r, () => gsap.to(r, { scaleX: 1, duration: 1.2, ease: 'expo.inOut' }), 'top 92%');
    });

    root.querySelectorAll('[data-bar]').forEach(b => {
      gsap.set(b, { scaleX: 0 });
      once(b, () => gsap.to(b, { scaleX: Number(getComputedStyle(b).getPropertyValue('--w')) || 1, duration: 1.3, ease: 'power3.out' }), 'top 92%');
    });

    root.querySelectorAll('[data-count]').forEach(c => {
      const end = parseFloat(c.dataset.count), dec = (c.dataset.count.split('.')[1] || '').length, o = { v: 0 };
      if (Number.isNaN(end)) return;
      const keep = c.textContent;
      c.textContent = (0).toFixed(dec);
      once(c, () => gsap.to(o, { v: end, duration: 1.3, ease: 'power3.out', onUpdate: () => { c.textContent = o.v.toFixed(dec); }, onComplete: () => { c.textContent = keep; } }), 'top 92%');
    });
  }, root);
  return () => ctx.revert();
}
