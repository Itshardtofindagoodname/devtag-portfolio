import { useEffect, useRef } from 'react';
import Rich from '../components/Rich.jsx';
import { gsap, $$, prep, drawIn } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { ART } from './projectArt.jsx';

/* The architecture breakdown, on a sheet of tracing paper laid over the prototype: the part
   diagram plots itself, then pulls apart (hover or tap puts it back together and apart again). */
export default function Arch({ i, p, onClose }) {
  const ref = useRef(null), art = useRef(null);
  const a = ART[i];

  useEffect(() => {
    const el = ref.current, fig = art.current, svg = fig.querySelector('svg');
    el.focus({ preventScroll: true });
    // a small, repeatable scatter for each part and its pieces when the drawing comes apart
    $$('.part', svg).forEach((part, k) => {
      const r = n => ((Math.sin(k * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1 - .5;
      part.style.setProperty('--r', (r(1) * 4.5).toFixed(1) + 'deg');
      [...part.children].forEach((c, j) => {
        c.style.setProperty('--jx', (r(j + 2) * 9).toFixed(1) + 'px'); c.style.setProperty('--jy', (r(j + 9) * 9).toFixed(1) + 'px'); c.style.setProperty('--jr', (r(j + 5) * 3.5).toFixed(1) + 'deg');
      });
    });
    // Cairn and hpt: results flow back along the fan-out lines
    if (!RM && svg.hasAttribute('data-pulse')) $$('.flow', svg).forEach((f, k) => {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('r', 3.4); dot.setAttribute('class', 'flow-dot');
      dot.style.offsetPath = `path('${f.getAttribute('d')}')`;
      dot.style.setProperty('--dl', `${(k * .43).toFixed(2)}s`);
      f.parentNode.appendChild(dot);
    });
    if (RM) { fig.classList.add('is-open'); return; }
    const tl = drawIn(prep(svg), { dur: 1.1, amount: .8, delay: .25 });
    const t = setTimeout(() => fig.classList.add('is-open'), 1500);
    gsap.from($$('.arch-text > *', el), { opacity: 0, y: 14, duration: .6, stagger: .06, delay: .3, ease: 'power3.out' });
    return () => { tl.kill(); clearTimeout(t); };
  }, []);

  return (
    <div className="arch" ref={ref} tabIndex={-1} role="region" aria-label={`${p.name} architecture`} onKeyDown={e => e.key === 'Escape' && onClose()}>
      <div className="fig-art" ref={art} onClick={() => art.current.classList.toggle('is-open')}>
        {a.svg}
        <p className="figcap mono"><b>{a.cap}</b><i /><span>{a.note}</span></p>
      </div>
      <div className="arch-text">
        <p className="sub">{p.sub}</p>
        {p.cs
          ? <dl className="cs">{p.cs.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd><Rich text={v} /></dd></div>)}</dl>
          : <p className="arch-p"><Rich text={p.text} /></p>}
        <ul className="stack" aria-label={p.label}>{p.stack.map((s, n) => <li key={s} data-n={n + 1}>{s}</li>)}</ul>
      </div>
    </div>
  );
}
