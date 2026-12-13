import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/fx.js';
import { RM, FINE } from '../lib/env.js';
import { INTRO, RESUME } from '../lib/data.js';
import Halftone from './Halftone.jsx';

const word = s => (
  <span className="nm">{[...s].map((c, i) => <span key={i} className="nc"><i>{c}</i></span>)}</span>
);

/* The first screen: the name printed in two plates (ink, then orange, a hair out of register) over a halftone dt. */
export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const name = root.current.querySelector('.hero-ink');
      const pos = { x: 0, y: 0 };
      const apply = () => { name.style.setProperty('--mx', `${pos.x.toFixed(1)}px`); name.style.setProperty('--my', `${pos.y.toFixed(1)}px`); };
      if (!RM) {
        gsap.set('.hero-fade', { opacity: 0, y: 16 });
        gsap.set(name, { '--s': 0 });
        gsap.timeline({ defaults: { ease: 'expo.out' } })
          .from('.nc i', { yPercent: 108, duration: 1.2, stagger: .045 }, .15)
          .to(name, { '--s': 1, duration: 1.4, ease: 'expo.inOut' }, .7)
          .to('.hero-fade', { opacity: 1, y: 0, duration: .9, stagger: .1 }, 1);
        if (FINE) {
          const qx = gsap.quickTo(pos, 'x', { duration: .8, ease: 'power3', onUpdate: apply }), qy = gsap.quickTo(pos, 'y', { duration: .8, ease: 'power3', onUpdate: apply });
          const move = e => { qx((e.clientX / innerWidth - .5) * -14); qy((e.clientY / innerHeight - .5) * -10); };
          addEventListener('pointermove', move, { passive: true });
          return () => removeEventListener('pointermove', move);
        }
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="s00" className="hero" data-sec ref={root} aria-label="Home">
      <Halftone className="hero-art" />
      <div className="wrap hero-in">
        <h1 className="hero-name" aria-label="Debarjun Thakur">
          <span className="hero-ink" aria-hidden="true">{word('Debarjun')}{word('Thakur')}</span>
        </h1>
        <p className="hero-line hero-fade">{INTRO.role}. {INTRO.line}</p>
        <p className="hero-cta hero-fade">
          <a className="btn solid" href="#s02">See the work</a>
          <a className="btn" href={RESUME} target="_blank" rel="noopener">Résumé</a>
        </p>
      </div>
    </section>
  );
}
