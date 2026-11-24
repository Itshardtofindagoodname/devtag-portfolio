import { useEffect, useRef } from 'react';
import rough from 'roughjs';
import { gsap, $$, onView } from '../lib/fx.js';
import { Pencil, pencilDraw } from '../lib/pencil.jsx';
import Hand from './Hand.jsx';
import { RM } from '../lib/env.js';

/* "Study of proportions": a developer drawn the way da Vinci drew a man. Seven parts of the
   figure are hotspots; the pencil shades whichever one you point at. */

export const PARTS = [
  { k: 1, name: 'Head', title: 'Learns AI and ML', text: 'B.Tech CSE (AI & ML) at Asansol Engineering College, 2022–2026.' },
  { k: 2, name: 'Eyes', title: 'Sweats the details', text: 'Core Web Vitals, technical SEO and rendering. Helped Raen AI reach #1 on Google for its brand keyword.' },
  { k: 3, name: 'Heart', title: 'Runs a community', text: 'Leads a student developer community. 3+ years.' },
  { k: 4, name: 'Right hand', title: 'Ships products', text: 'CRM portals, auth flows and real-time interfaces. Led the GarageView CRM frontend at Raen AI, Sharjah.' },
  { k: 5, name: 'Left hand', title: 'Writes code', text: 'Python, TypeScript, JavaScript, Kotlin, SQL, Dart and Go, with React, Next.js and FastAPI.' },
  { k: 6, name: 'Legs', title: 'Competes nationally', text: 'Smart India Hackathon 2023 runner-up, AI Unite 2023 top 5, and 10+ wins across software, AI and hardware.' },
  { k: 7, name: 'Feet', title: 'Rooted in Bengal', text: 'West Bengal, India. Working globally.' },
];

// label text and where the leader line runs, per part
const LABEL = {
  1: { x: 160, y: 58, a: 'end', t: ['learns AI + ML'], lead: [[400, 108], [300, 58], [168, 58]] },
  2: { x: 700, y: 58, a: 'start', t: ['sweats details'], lead: [[446, 112], [560, 58], [692, 58]] },
  3: { x: 160, y: 238, a: 'end', t: ['runs a community'], lead: [[404, 218], [300, 238], [168, 238]] },
  4: { x: 700, y: 172, a: 'start', t: ['ships products'], lead: [[654, 190], [674, 172], [692, 172]] },
  5: { x: 160, y: 142, a: 'end', t: ['writes code'], lead: [[207, 190], [190, 142], [168, 142]] },
  6: { x: 160, y: 418, a: 'end', t: ['competes', 'nationally'], lead: [[412, 400], [220, 418], [168, 418]] },
  7: { x: 700, y: 518, a: 'start', t: ['rooted in', 'West Bengal'], lead: [[572, 478], [650, 518], [692, 518]] },
};
const HIT = {
  1: [['c', 430, 118, 36]], 2: [['r', 398, 100, 64, 28]], 3: [['c', 414, 218, 26]],
  4: [['c', 640, 190, 24], ['c', 595, 105, 24]], 5: [['c', 220, 190, 24], ['c', 265, 105, 24]],
  6: [['p', '392,334 468,334 452,484 408,484'], ['p', '392,334 402,342 318,478 296,466'], ['p', '468,334 458,342 542,478 564,466']],
  7: [['c', 300, 474, 24], ['c', 560, 474, 24], ['c', 410, 488, 16], ['c', 450, 488, 16]],
};
const HEART = 'M414 225C398 212 406 200 414 209C422 200 430 212 414 225Z';

function build(rc, g, gh) {
  const O = { roughness: 1.3, bowing: 1.1, stroke: 'currentColor', strokeWidth: 1.2 };
  const add = (n, to = g) => to.appendChild(n);
  const dash = { ...O, strokeLineDash: [7, 7], roughness: .6, strokeWidth: 1 };
  add(rc.rectangle(220, 60, 420, 420, { ...O, seed: 2 }));
  add(rc.circle(430, 330, 470, { ...O, seed: 3 }));
  add(rc.line(220, 330, 640, 330, { ...dash, seed: 4 })); add(rc.line(430, 60, 430, 480, { ...dash, seed: 5 }));
  add(rc.circle(430, 118, 62, { ...O, seed: 6 })); add(rc.line(430, 149, 430, 170, { ...O, seed: 7 }));
  add(rc.line(375, 175, 485, 175, { ...O, seed: 8 }));
  add(rc.linearPath([[375, 175], [392, 330], [468, 330], [485, 175]], { ...O, seed: 9 }));
  [[375, 175, 220, 190], [485, 175, 640, 190], [375, 175, 265, 105], [485, 175, 595, 105]].forEach((l, i) => add(rc.line(...l, { ...O, seed: 10 + i })));
  [[392, 330, 410, 480], [468, 330, 450, 480], [392, 330, 300, 470], [468, 330, 560, 470]].forEach((l, i) => add(rc.line(...l, { ...O, seed: 14 + i })));
  [[220, 190], [640, 190], [265, 105], [595, 105]].forEach(([x, y], i) => add(rc.ellipse(x, y, 22, 18, { ...O, seed: 18 + i })));
  [[398, 486, 422, 486], [438, 486, 462, 486], [288, 474, 312, 474], [548, 474, 572, 474]].forEach((l, i) => add(rc.line(...l, { ...O, seed: 22 + i })));
  add(rc.path(HEART, { ...O, seed: 26 }));
  add(rc.ellipse(418, 114, 10, 5, { ...O, seed: 27 })); add(rc.ellipse(442, 114, 10, 5, { ...O, seed: 28 }));
  add(rc.circle(430, 330, 7, { ...O, seed: 29 }));
  Object.values(LABEL).forEach((l, i) => add(rc.linearPath(l.lead, { ...O, roughness: .7, seed: 40 + i }), g));

  // the pencil shading each part
  const H = { fill: 'currentColor', fillStyle: 'hachure', hachureGap: 4, fillWeight: 1.1, stroke: 'none', roughness: 1 };
  const grp = k => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.dataset.k = k; e.setAttribute('opacity', '0'); gh.appendChild(e); return e; };
  let e = grp(1); add(rc.circle(430, 118, 60, { ...H, seed: 60 }), e);
  e = grp(2); add(rc.ellipse(418, 114, 11, 6, { ...H, hachureGap: 2, seed: 61 }), e); add(rc.ellipse(442, 114, 11, 6, { ...H, hachureGap: 2, seed: 62 }), e);
  e = grp(3); add(rc.path(HEART, { ...H, hachureGap: 3, seed: 63 }), e);
  e = grp(4); add(rc.ellipse(640, 190, 22, 18, { ...H, seed: 64 }), e); add(rc.ellipse(595, 105, 22, 18, { ...H, seed: 65 }), e);
  e = grp(5); add(rc.ellipse(220, 190, 22, 18, { ...H, seed: 66 }), e); add(rc.ellipse(265, 105, 22, 18, { ...H, seed: 67 }), e);
  e = grp(6); add(rc.polygon([[392, 330], [468, 330], [452, 484], [408, 484]], { ...H, seed: 68 }), e);
  add(rc.polygon([[392, 330], [404, 338], [318, 476], [296, 466]], { ...H, hachureGap: 3, seed: 69 }), e); add(rc.polygon([[468, 330], [456, 338], [542, 476], [564, 466]], { ...H, hachureGap: 3, seed: 70 }), e);
  e = grp(7); [[300, 474, 40, 12], [560, 474, 40, 12], [410, 488, 28, 8], [450, 488, 28, 8]].forEach(([x, y, w, h], i) => add(rc.ellipse(x, y, w, h, { ...H, hachureGap: 3, seed: 71 + i }), e));
}

export default function Vitruvian({ cur, onPick, done, onDone }) {
  const svg = useRef(null), g = useRef(null), gh = useRef(null), st = useRef({ tl: null, shown: 0 });

  const shade = k => {
    const s = st.current, pencil = $$('.pencil', svg.current)[0];
    const prev = s.shown && $$(`g[data-k="${s.shown}"]`, gh.current)[0];
    if (s.tl) { s.tl.kill(); s.tl.reset && s.tl.reset(); }
    if (prev) gsap.to(prev, { opacity: 0, duration: .35, overwrite: true });
    const grp = $$(`g[data-k="${k}"]`, gh.current)[0];
    s.shown = k;
    gsap.set(grp, { opacity: 1 });
    if (RM) return;
    s.tl = pencilDraw($$('path', grp), pencil, { speed: 1800, maxSeconds: 1.2 });
  };

  useEffect(() => {
    const rc = rough.svg(svg.current), s = st.current;
    build(rc, g.current, gh.current);
    let tl = null, started = false;
    const go = () => {
      if (started) return; started = true;
      if (RM) { onDone(); return; }
      tl = pencilDraw($$('path', g.current), $$('.pencil', svg.current)[0], { speed: 1900, maxSeconds: 5.2, delay: .2, onDone });
    };
    onView(svg.current, go, 'top 78%');
    return () => { if (tl) tl.kill(); if (s.tl) s.tl.kill(); g.current.replaceChildren(); gh.current.replaceChildren(); };
  }, [onDone]);

  useEffect(() => { if (done) shade(cur); }, [cur, done]); // eslint-disable-line react-hooks/exhaustive-deps

  const wrap = useRef(null);
  useEffect(() => {
    const el = wrap.current, f = () => el.style.setProperty('--k', (el.clientWidth / 860).toFixed(3));
    f(); const ro = new ResizeObserver(f); ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="vit-w" ref={wrap}>
    <svg ref={svg} className="pc vit" viewBox="0 0 860 600" role="group" aria-label="A figure inside a circle and a square, drawn in pencil in the manner of da Vinci. Seven parts of the body are buttons, each a fact about Debarjun.">
      <g ref={g} className="sk-g" />
      <g ref={gh} className="sk-h o" />
      {PARTS.map(p => {
        const L = LABEL[p.k];
        return (
          <g key={p.k} className={`hs ${cur === p.k ? 'on' : ''}`} tabIndex={0} role="button" data-cur="LOOK" aria-label={`${p.name}: ${p.title}. ${p.text}`}
            onPointerEnter={() => onPick(p.k)} onFocus={() => onPick(p.k)} onClick={() => onPick(p.k)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(p.k); } }}>
            {HIT[p.k].map((h, i) => h[0] === 'c' ? <circle key={i} className="hit" cx={h[1]} cy={h[2]} r={h[3]} /> : h[0] === 'r' ? <rect key={i} className="hit" x={h[1]} y={h[2]} width={h[3]} height={h[4]} /> : <polygon key={i} className="hit" points={h[1]} />)}
            <rect className="hit" x={L.a === 'end' ? 0 : 692} y={L.y - 26} width="168" height={L.t.length * 26 + 6} />
          </g>
        );
      })}
      <Pencil />
    </svg>
    <div className="vit-labels" aria-hidden="true">
      {PARTS.map((p, pi) => {
        const L = LABEL[p.k];
        return (
          <span key={p.k} className={`vlab ${cur === p.k ? 'on' : ''} ${L.a === 'end' ? 'end' : ''}`} style={{ left: `${(L.x / 860) * 100}%`, top: `${((L.y - 24) / 600) * 100}%` }}>
            {L.t.map((t, i) => <Hand key={t} text={t} size={19} stroke={1.5} delay={pi * 280 + i * 220} when={done} />)}
          </span>
        );
      })}
    </div>
    </div>
  );
}
