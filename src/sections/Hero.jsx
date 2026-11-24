import { useEffect, useRef } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import SketchPage from '../components/SketchPage.jsx';
import { gsap, $$ } from '../lib/fx.js';
import { RM, FINE } from '../lib/env.js';
import { RESUME, PRY_URL } from '../lib/data.js';
import Bp, { IC } from '../components/Bp.jsx';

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
            <a className="subd" href={PRY_URL} target="_blank" rel="noopener" data-h data-mag>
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
