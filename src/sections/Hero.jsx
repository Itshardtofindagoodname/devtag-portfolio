import { useEffect, useRef } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import SketchPage from '../components/SketchPage.jsx';
import { gsap, $$ } from '../lib/fx.js';
import { RM, FINE } from '../lib/env.js';
import { RESUME, PRY_URL, EMAIL, LINKS } from '../lib/data.js';
import Bp, { IC } from '../components/Bp.jsx';

// one-tap ways to reach me, for anyone who does not want to read the whole set
const GLYPH = {
  Email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6l9-6" /></>,
  GitHub: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></>,
  LinkedIn: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  Peerlist: <><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect x="2" y="6" width="20" height="14" rx="2" /></>,
  'Hugging Face': <><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></>,
};
const REACH = [['Email', `mailto:${EMAIL}`], ...LINKS.filter(([n]) => n !== 'Projects')];

const word = s => <span className="name-w" aria-hidden="true">{[...s].map((c, i) => <span key={i} className="ch">{c}</span>)}</span>;

export default function Hero() {
  const nameRef = useRef(null);

  /* the name is set in a variable font: letters near the pointer thin out, and a slow wave
     passes through when nobody is touching it (so phones get it too) */
  useEffect(() => {
    if (RM) return;
    const letters = $$('.ch', nameRef.current), w = letters.map(() => 800);
    let px = -1e4, py = -1e4, last = -1e9, raf = 0, vis = true;
    const move = e => { px = e.clientX; py = e.clientY; last = performance.now(); };
    if (FINE) addEventListener('pointermove', move, { passive: true });
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
    io.observe(nameRef.current);
    const loop = t => {
      raf = requestAnimationFrame(loop);
      if (!vis) return;
      const live = t - last < 2200;
      letters.forEach((el, i) => {
        let target;
        if (live) {
          const r = el.getBoundingClientRect();
          target = 800 - 560 * Math.max(0, 1 - Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)) / 220);
        } else target = 800 - 300 * (.5 + .5 * Math.sin(t / 700 - i * .6));
        w[i] += (target - w[i]) * .14;
        el.style.fontVariationSettings = `'wght' ${w[i].toFixed(0)}`;
      });
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); io.disconnect(); };
  }, []);

  /* load sequence for the copy; the stack builds itself */
  useEffect(() => {
    if (RM) return;
    const ctx = gsap.context(() => {
      const copy = $$('[data-h]'), side = $$('.revs tr');
      gsap.set(copy, { opacity: 0, y: 22 }); gsap.set(side, { opacity: 0, y: 14 });
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.ch', { yPercent: 115, rotate: 7, duration: .9, stagger: .045, ease: 'power4.out' }, .7)
        .to(copy, { opacity: 1, y: 0, duration: .9, stagger: .12 }, 1.5)
        .to(side, { opacity: 1, y: 0, duration: .7, stagger: .07 }, 2.2);
    });
    return () => ctx.revert();
  }, []);

  return (
    <Sheet id="s00" n="00" title="Title block" className="hero">
      <Wrap n="00" title="Title block">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="name" ref={nameRef} aria-label="Debarjun Thakur">{word('Debarjun')}{word('Thakur')}</h1>
            <p className="hero-role" data-h>Frontend Developer &amp; AI Systems Builder</p>
            <p className="loc mono" data-h>Asansol, West Bengal, India · working globally</p>
            <p className="tag" data-h>I build fast web experiences that feel like polished product work with a sketchbook soul.</p>
            <div className="ctas" data-h>
              <Bp pri icon={IC.down} href="#s03" data-mag>View projects</Bp>
              <a className="btn quiet sk" href={RESUME} target="_blank" rel="noopener" data-mag>Download Resume</a>
            </div>
            <ul className="reach" data-h aria-label="Contact links">
              {REACH.map(([n, href]) => (
                <li key={n}><a href={href} title={n} aria-label={n} data-mag {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}><svg viewBox="0 0 24 24" aria-hidden="true">{GLYPH[n]}</svg></a></li>
              ))}
            </ul>
            <a className="subd"href={PRY_URL} target="_blank" rel="noopener" data-h data-mag>
              <span className="mono subd-k">$ dig projects.devtag.fun</span>
              <span className="subd-t">Open codebases, deployed with my own thing. Start by exploring <span className="sk on">Pry</span> &rarr;</span>
            </a>
          </div>

          <figure className="hero-art">
            <SketchPage />
          </figure>

          <table className="revs mono">
            <caption>Revisions</caption>
            <thead><tr><th scope="col">Rev</th><th scope="col">Date</th><th scope="col">Description</th></tr></thead>
            <tbody>
              <tr className="now"><td>A</td><td>2024</td><td>Raen AI, Frontend Developer</td></tr>
              <tr><td>0</td><td>2023</td><td>Freelance Software Developer</td></tr>
            </tbody>
          </table>
        </div>
      </Wrap>
    </Sheet>
  );
}
