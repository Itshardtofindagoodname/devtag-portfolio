import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { RESUME } from '../lib/data.js';
import Mark from './Mark.jsx';

const LINKS = [['Work', '#s01'], ['Experience', '#s03'], ['Stack', '#s04'], ['About', '#s06'], ['Contact', '#s07']];

/* Edge-aligned, in white with a difference blend so it reads on paper, orange and navy alike. It leaves on the way down and returns on the way up. */
export default function Nav({ go }) {
  const ref = useRef(null);
  useEffect(() => {
    if (RM) return;
    const hide = gsap.to(ref.current, { yPercent: -110, duration: .45, ease: 'power3.inOut', paused: true });
    const st = ScrollTrigger.create({ start: 120, end: 'max', onUpdate: s => { if (s.direction === 1) hide.play(); else hide.reverse(); } });
    return () => { st.kill(); hide.kill(); };
  }, []);

  return (
    <header className="nav" ref={ref}>
      <a className="nav-mark" href="#s00" aria-label="Debarjun Thakur, top of the page"><Mark /></a>
      <nav aria-label="Sections"><ul>{LINKS.map(([t, h]) => <li key={h}><a className="lnk" href={h}>{t}</a></li>)}</ul></nav>
      <p className="nav-r">
        <a className="lnk" href={RESUME} target="_blank" rel="noopener">Résumé</a>
        <button type="button" className="lnk" onClick={go}>Plain version</button>
      </p>
    </header>
  );
}
