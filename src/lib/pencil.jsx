import { gsap } from './fx.js';

/* A pencil that actually draws. `paths` are SVG paths in the same coordinate space as `pencil`
   (so keep both in one group); each is stroked on in order while the pencil rides the tip. */

export function Pencil() {
  return (
    <g className="pencil" opacity="0" style={{ pointerEvents: 'none' }}>
      <g className="pencil-in">
        <path className="pt" d="M0 0L16 -4.5V4.5Z" />
        <path className="pw" d="M16 -4.5L30 -5.5V5.5L16 4.5" />
        <path className="pb" d="M30 -5.5H88V5.5H30Z" />
        <path className="pl" d="M30 0H88M54 -5.5V5.5" />
        <path className="pe" d="M88 -5.5H98Q101 0 98 5.5H88Z" />
      </g>
    </g>
  );
}

// where the pencil tip is, in the pencil's own space
const place = (pencil, x, y, t) => {
  const a = -46 + Math.sin(t * 9) * 2.4;
  pencil.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`);
};

export function pencilDraw(paths, pencil, { speed = 1500, maxSeconds = 5, delay = 0, onDone } = {}) {
  const items = paths.map(p => { let L = 0; try { L = p.getTotalLength(); } catch { /* not geometry */ } return { p, L }; }).filter(i => i.L > .5);
  const total = items.reduce((a, i) => a + i.L, 0);
  const sp = Math.max(speed, total / maxSeconds);
  items.forEach(({ p, L }) => { p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  const tl = gsap.timeline({ delay, onComplete: onDone });
  tl.set(pencil, { opacity: 1 });
  items.forEach(({ p, L }) => {
    const o = { t: 0 };
    tl.to(o, { t: 1, duration: Math.max(.03, L / sp), ease: 'none',
      onUpdate() { p.style.strokeDashoffset = L * (1 - o.t); const pt = p.getPointAtLength(L * o.t); place(pencil, pt.x, pt.y, performance.now() / 1000); },
      onComplete() { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; } });
  });
  tl.to(pencil, { opacity: 0, duration: .3 });
  tl.reset = () => { items.forEach(({ p }) => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); gsap.set(pencil, { opacity: 0 }); };
  return tl;
}

// hand-drawn squiggle standing in for a line of text in the sketch
export const scribble = (x, y, w, seed = 1, amp = 2.2) => {
  const n = Math.max(4, Math.round(w / 16)), pts = [];
  for (let i = 0; i <= n; i++) pts.push([x + (w * i) / n, y + Math.sin(i * 2.1 + seed * 5.3) * amp + Math.cos(i * 1.3 + seed) * amp * .6]);
  return pts;
};
