import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { EMAIL, INTRO, LINKS, RESUME } from '../lib/data.js';
import Mark from './Mark.jsx';
import Race from './Race.jsx';

const split = s => <span className="pf-nm" aria-hidden="true">{[...s].map((c, i) => <span key={i} className="pf-ch"><i>{c}</i></span>)}</span>;
const REACH = [['Email', `mailto:${EMAIL}`], ...LINKS.filter(([n]) => ['GitHub', 'LinkedIn'].includes(n))];

export default function Hero() {
  const root = useRef(null);

  /* one load sequence: the mark is drawn, the name rises out of its line, the facts settle, the race starts */
  useLayoutEffect(() => {
    if (RM) return;
    const ctx = gsap.context(() => {
      const strokes = ['.pf-m-ring', '.pf-m-stem', '.pf-m-bar'];
      strokes.forEach(s => { const el = root.current.querySelector(s); const L = el.getTotalLength(); gsap.set(el, { strokeDasharray: L, strokeDashoffset: L }); });
      gsap.set('.pf-m-dot', { scale: 0, transformOrigin: '50% 50%' });
      gsap.set('.pf-hero-in', { opacity: 0, y: 14 });
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .to(strokes.map(s => root.current.querySelector(s)), { strokeDashoffset: 0, duration: 1.1, stagger: .12 }, .1)
        .to('.pf-m-dot', { scale: 1, duration: .6, ease: 'back.out(3)' }, .95)
        .from('.pf-ch i', { yPercent: 105, duration: 1.1, stagger: .04 }, .35)
        .to('.pf-hero-in', { opacity: 1, y: 0, duration: .9, stagger: .09 }, .9);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="s00" className="pf-sec pf-hero" data-pf ref={root} aria-label="Home">
      <div className="pf-w">
        <a className="pf-hero-mark" href="#s00" aria-label="Debarjun Thakur, home"><Mark /></a>
        <h1 className="pf-hero-name" aria-label="Debarjun Thakur">{split('Debarjun')}{split('Thakur')}</h1>
        <div className="pf-hero-grid">
          <div className="pf-hero-copy">
            <p className="pf-hero-role pf-hero-in">{INTRO.role}</p>
            <p className="pf-hero-sum pf-hero-in">{INTRO.tag}</p>
            <p className="pf-hero-where pf-hero-in">Full Stack Developer at Raen AI, Dubai. Based in {INTRO.loc}.</p>
            <p className="pf-hero-cta pf-hero-in">
              <a className="pf-btn pf-solid" href="#s01" data-mag>See the work</a>
              <a className="pf-btn" href={RESUME} target="_blank" rel="noopener" data-mag>Résumé</a>
              {REACH.map(([n, h]) => <a key={n} className="pf-lnk" href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} data-mag>{n}</a>)}
            </p>
          </div>
          <Race delay={1.3} />
        </div>
      </div>
    </section>
  );
}
