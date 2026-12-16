import { gsap, ScrollTrigger, $, $$, typeIn, scramble, onView } from './fx.js';
import { RM } from './env.js';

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
    /* each sheet arrives as a loading plate (skeleton lines, v3.css) that develops into the real one */
    if (!RM) sheets.forEach(s => {
      if (s.id === 's00') return;
      s.classList.add('loading');
      onView(s, () => gsap.delayedCall(.45, () => { s.classList.remove('loading'); reveal(s); }), 'top 88%');
    });

    /* ── drawings that plot themselves in on arrival ── */
    if (!RM) {
      $$('.ghost').forEach(g => gsap.fromTo(g, { y: 60 }, { y: -80, ease: 'none',
        scrollTrigger: { trigger: g.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      // big outlined sheet numerals drift against the scroll
      $$('h2 .num').forEach(n => gsap.fromTo(n, { yPercent: 18 }, { yPercent: -18, ease: 'none',
        scrollTrigger: { trigger: n, start: 'top bottom', end: 'bottom top', scrub: .5 } }));
    }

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

  return () => ctx.revert();
}
