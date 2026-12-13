import { gsap, ScrollTrigger, $, $$, typeIn, scramble, onView, prep, drawIn } from './fx.js';
import { RM, FINE } from './env.js';

let redrawFn = null;
// hide, then draw again, whatever sheet is in view (used after a paper change)
export const redraw = delay => redrawFn && redrawFn(delay);

/* Scroll choreography for the sheets that live as plain markup (00 chrome, 01–06).
   Transform/opacity everywhere except the stroke-dashoffset line drawing. */
export function sheetMotion() {
  const sheets = $$('.sheet');
  const grid = $('.bgrid');

  $$('h2').forEach(h => h.setAttribute('aria-label', ($('.scr', h) || h).textContent.replace(/\s+/g, ' ').trim()));
  $$('.type').forEach(el => { el.dataset.t = el.dataset.t || el.textContent; if (!RM) el.textContent = ''; });

  const ctx = gsap.context(() => {
    /* ── laid on the table: dimension line, registration marks, title block ── */
    gsap.set('.tblock', { clipPath: RM ? 'none' : 'inset(0 100% 0 0)' });
    if (!RM) gsap.set('.dim i', { scaleX: 0 });
    const reveal = s => {
      if (RM) return;
      gsap.to($$('.dim i', s), { scaleX: 1, duration: 1.2, ease: 'power3.out' });
      $$('.type', s).forEach((el, i) => typeIn(el, .25 + i * .06));
      gsap.fromTo($$('.reg', s), { scale: .3, opacity: 0 }, { scale: 1, opacity: .75, duration: .7, stagger: .08, ease: 'back.out(2)', transformOrigin: '50% 50%' });
      const h = $('h2 .scr', s); if (h) scramble(h, { dur: .9, delay: .15 });
      gsap.to($$('.tblock', s), { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power3.inOut', delay: .3 });
    };
    if (!RM) sheets.forEach(s => { if (s.id !== 's00') onView(s, () => reveal(s), 'top 70%'); });

    /* ── a new sheet was laid: the section in view is drawn again ── */
    redrawFn = delay => {
      if (RM) return;
      const s = sheets.filter(x => x.getBoundingClientRect().top <= innerHeight * .4).pop() || sheets[0];
      const copy = $$('[data-h]', s), ch = $$('.ch', s), rows = $$('.brow:not(.bhead),.lrow:not(.lhead)', s);
      const figs = $$('.fig', s).map(fig => ({ fig, P: prep($('.art', fig)), kids: $$('.fig-info > *', fig) }));
      gsap.set($$('.dim i', s), { scaleX: 0 });
      $$('.type', s).forEach(el => { el.textContent = ''; });
      gsap.set($$('.reg', s), { opacity: 0 });
      gsap.set($$('.tblock', s), { clipPath: 'inset(0 100% 0 0)' });
      gsap.set(copy, { opacity: 0, y: 22 }); gsap.set(ch, { yPercent: 115, rotate: 7 });
      gsap.set(rows, { opacity: 0, x: -26 });
      figs.forEach(f => gsap.set(f.kids, { opacity: 0, y: 22 }));
      gsap.delayedCall(delay, () => {
        reveal(s);
        gsap.to(ch, { yPercent: 0, rotate: 0, duration: .9, stagger: .045, ease: 'power4.out' });
        gsap.to(copy, { opacity: 1, y: 0, duration: .9, stagger: .12, ease: 'power3.out', delay: .5 });
        gsap.to(rows, { opacity: 1, x: 0, duration: .8, stagger: .09, ease: 'power3.out' });
        figs.forEach(({ P, kids }) => {
          drawIn(P, { dur: 1.6, amount: 1.2 });
          gsap.to(kids, { opacity: 1, y: 0, duration: .9, stagger: .09, ease: 'power3.out', delay: .2 });
        });
      });
    };

    /* ── drawings that plot themselves in on arrival ── */
    if (!RM) {
      $$('.fig').forEach(fig => {
        const P = prep($('.art', fig));
        const kids = $$('.fig-info > *', fig);
        gsap.set(kids, { opacity: 0, y: 22 });
        onView(fig, () => {
          drawIn(P, { dur: 1.6, amount: 1.2 });
          gsap.to(kids, { opacity: 1, y: 0, duration: .9, stagger: .09, ease: 'power3.out', delay: .2 });
        }, 'top 74%');
      });
      $$('.ghost').forEach(g => gsap.fromTo(g, { y: 60 }, { y: -80, ease: 'none',
        scrollTrigger: { trigger: g.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      // big outlined sheet numerals drift against the scroll
      $$('h2 .num').forEach(n => gsap.fromTo(n, { yPercent: 18 }, { yPercent: -18, ease: 'none',
        scrollTrigger: { trigger: n, start: 'top bottom', end: 'bottom top', scrub: .5 } }));
    }

    /* ── exploded views: tap on touch, auto-open once on arrival, tilt toward the pointer ── */
    $$('.fig-art .part').forEach((p, k) => {
      const r = n => ((Math.sin(k * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1 - .5;
      p.style.setProperty('--r', (r(1) * 4.5).toFixed(1) + 'deg');
      [...p.children].forEach((c, j) => {
        c.style.setProperty('--jx', (r(j + 2) * 9).toFixed(1) + 'px'); c.style.setProperty('--jy', (r(j + 9) * 9).toFixed(1) + 'px'); c.style.setProperty('--jr', (r(j + 5) * 3.5).toFixed(1) + 'deg');
      });
    });
    $$('.fig-art').forEach(a => {
      a.addEventListener('click', () => a.classList.toggle('is-open'));
      if (!FINE && !RM) onView(a, () => setTimeout(() => a.classList.add('is-open'), 1400), 'top 55%');
      if (FINE && !RM) {
        const rx = gsap.quickTo(a, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(a, 'rotationY', { duration: .6, ease: 'power3' });
        gsap.set(a, { transformPerspective: 1100 });
        a.addEventListener('pointermove', e => {
          const r = a.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - .5) * 9); rx(-((e.clientY - r.top) / r.height - .5) * 7);
        });
        a.addEventListener('pointerleave', () => { rx(0); ry(0); });
      }
    });
    if (/[?&]open/.test(location.search)) $$('.fig-art').forEach(a => a.classList.add('is-open'));

    /* Cairn: results stream back from the eight sources */
    if (!RM) $$('svg[data-pulse] .flow').forEach((p, i) => {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('r', 3.4); dot.setAttribute('class', 'flow-dot');
      dot.style.offsetPath = `path('${p.getAttribute('d')}')`;
      dot.style.setProperty('--dl', `${(i * .43).toFixed(2)}s`);
      p.parentNode.appendChild(dot);
    });

    /* ── experience: dimension-line timeline ── */
    if (!RM) {
      gsap.fromTo('.tl-rule', { scaleY: 0 }, { scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: .6 } });
      $$('.role').forEach(r => ScrollTrigger.create({ trigger: r, start: 'top 70%',
        onEnter: () => r.classList.add('on'), onLeaveBack: () => r.classList.remove('on'),
        onRefresh: s => { if (s.progress > 0) r.classList.add('on'); } }));
      $$('.role li').forEach(li => gsap.from(li, { opacity: 0, x: 18, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: li, start: 'top 88%', once: true } }));
    } else $$('.role').forEach(r => r.classList.add('on'));

    /* ── skills: bill of materials cascades in and the quantities count up ── */
    if (!RM) {
      const rows = $$('.brow:not(.bhead)');
      gsap.set(rows, { opacity: 0, x: -26 });
      onView($('.bom'), () => {
        gsap.to(rows, { opacity: 1, x: 0, duration: .8, stagger: .09, ease: 'power3.out' });
        $$('.bq').forEach((q, i) => {
          const to = +q.textContent, o = { v: 0 };
          gsap.to(o, { v: to, duration: 1.2, delay: .15 + i * .09, ease: 'power2.out', onUpdate() { q.textContent = String(Math.round(o.v)).padStart(2, '0'); } });
        });
      }, 'top 80%');
    }

    /* ── achievements: revision clouds ── */
    if (!RM) {
      const rows = $$('.lrow:not(.lhead)');
      gsap.set(rows, { opacity: 0, x: -26 });
      onView($('.revlog'), () => {
        gsap.to(rows, { opacity: 1, x: 0, duration: .8, stagger: .1, ease: 'power3.out' });
        $$('.cl').forEach((c, i) => gsap.delayedCall(.9 + i * .4, () => c.classList.add('on')));
      }, 'top 78%');
    }

    if (RM) $$('.cl').forEach(c => c.classList.add('on'));

    /* ── contact: handwriting ── */
    if (!RM) {
      const lis = $$('.addr li');
      gsap.set(lis, { opacity: 0, x: 18 });
      onView($('.post'), () => gsap.to(lis, { opacity: 1, x: 0, duration: .8, stagger: .09, ease: 'power3.out', delay: .5 }), 'top 75%');
    }

    /* ── load sequence: plot the grid, then lay the first sheet ── */
    if (!RM) {
      gsap.set('.ruler', { opacity: 0 });
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(grid, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut', clearProps: 'clipPath' }, 0)
        .to('.ruler', { opacity: 1, duration: .8 }, .5)
        .add(() => reveal($('#s00')), .35);
    }
  });

  return () => { redrawFn = null; ctx.revert(); };
}
