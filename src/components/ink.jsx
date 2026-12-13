import rough from 'roughjs';
import { scribble } from '../lib/pencil.jsx';

/* The orange ink on the hero drawing. Every piece (dropped shape or recognised doodle) is one
   item {id,k,x,y,w,h,pts?} in the drawing's own 600x440 space, and is drawn twice: rough in
   pencil on the sketch, and as the finished component on the product. */

export const SIZE = { button: [96, 34], card: [120, 80], avatar: [46, 46], toggle: [56, 28], line: [120, 10] };
export const MIN = 14;

const gen = rough.generator();
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* turn a stroke (points in drawing space) into the component it was meant to be */
export function recognize(P) {
  if (P.length < 3) return null;
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  const diag = Math.hypot(w, h);
  if (diag < 14) return null;
  let len = 0; for (let i = 1; i < P.length; i++) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  const gap = Math.hypot(P.at(-1)[0] - P[0][0], P.at(-1)[1] - P[0][1]);
  if (h < 10 && w >= 24 && len < diag * 1.35) return { k: 'line', x, y: y + h / 2 - SIZE.line[1] / 2, w, h: SIZE.line[1] };
  if (gap < diag * .35 && Math.min(w, h) >= 16) {
    if (len / (2 * (w + h)) < .9) return { k: 'avatar', x, y, w, h };            // a loop is a circle (a square's walk is ~1.0 of its perimeter, a circle's ~.79)
    return { k: h > 56 && w > 70 ? 'card' : 'button', x, y, w, h };
  }
  const sw = Math.max(w, 1), sh = Math.max(h, 1);
  return { k: 'scribble', x, y, w: sw, h: sh, pts: P.map(([a, b]) => [(a - x) / sw, (b - y) / sh]) };
}

const dOf = it => it.pts.map(([u, v], i) => `${i ? 'L' : 'M'}${(it.x + u * it.w).toFixed(1)} ${(it.y + v * it.h).toFixed(1)}`).join('');

const rough1 = it => {
  const { id, k, x, y, w, h } = it, seed = id * 7 + 1, o = { roughness: 1.2, bowing: 1.1, strokeWidth: 1.4, seed };
  const hx = { ...o, fill: 'o', fillStyle: 'hachure', hachureGap: 4, fillWeight: .9 };
  const sc = (a, b, c, s) => gen.curve(scribble(a, b, Math.max(8, c), s), { ...o, roughness: .8 });
  let d = [];
  if (k === 'button') d = [gen.rectangle(x, y, w, h, hx)];
  else if (k === 'card') { const r = Math.min(w, h) * .12; d = [gen.rectangle(x, y, w, h, o), gen.circle(x + 12 + r, y + 12 + r, r * 2, hx), sc(x + 12, y + h - 22, w - 24, seed), sc(x + 12, y + h - 10, (w - 24) * .6, seed + 1)]; }
  else if (k === 'avatar') d = [gen.ellipse(x + w / 2, y + h / 2, w, h, hx)];
  else if (k === 'toggle') d = [gen.rectangle(x, y, w, h, o), gen.circle(x + w - h / 2, y + h / 2, h * .6, hx)];
  else if (k === 'line') d = [gen.line(x, y + h / 2, x + w, y + h / 2, o)];
  return d.flatMap(dr => gen.toPaths(dr)).map((p, i) => <path key={i} d={p.d} />);
};

// quadratic midpoints turn a jittery stroke into one smooth line
const smooth = it => {
  const P = it.pts.map(([u, v]) => [it.x + u * it.w, it.y + v * it.h]);
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 1; i < P.length - 1; i++) d += `Q${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${((P[i][0] + P[i + 1][0]) / 2).toFixed(1)} ${((P[i][1] + P[i + 1][1]) / 2).toFixed(1)}`;
  return d + `L${P.at(-1)[0].toFixed(1)} ${P.at(-1)[1].toFixed(1)}`;
};

function Done({ it }) {
  const { k, x, y, w, h } = it, cx = x + w / 2, cy = y + h / 2, r = Math.min(8, h / 2);
  if (k === 'button') return <g><rect className="f-o" x={x} y={y} width={w} height={h} rx={r} />{w >= 44 && <text x={cx} y={cy} dy=".35em" textAnchor="middle" fontSize={Math.max(8, Math.min(h * .38, w / 8))}>Let&apos;s talk</text>}</g>;
  if (k === 'card') { const d = Math.min(w, h) * .24; return (
    <g><rect className="f-c" x={x} y={y} width={w} height={h} rx="8" /><circle className="f-o" cx={x + 12 + d / 2} cy={y + 12 + d / 2} r={d / 2} />
      <rect className="f-m" x={x + 12} y={y + h - 24} width={Math.max(4, w - 24)} height="6" rx="3" /><rect className="f-m" x={x + 12} y={y + h - 12} width={Math.max(4, (w - 24) * .6)} height="5" rx="2.5" /></g>); }
  if (k === 'avatar') return <g><ellipse className="f-o" cx={cx} cy={cy} rx={w / 2} ry={h / 2} /><text x={cx} y={cy} dy=".35em" textAnchor="middle" fontSize={Math.min(w, h) * .36}>DT</text></g>;
  if (k === 'toggle') return <g><rect className="f-o" x={x} y={y} width={w} height={h} rx={h / 2} /><circle className="f-k" cx={x + w - h / 2} cy={cy} r={Math.max(2, h / 2 - 3)} /></g>;
  if (k === 'line') return <rect className="f-o" x={x} y={cy - 1.5} width={w} height="3" rx="1.5" />;
  return <path className="f-s" d={smooth(it)} />;
}

export const InkSketch = ({ items }) => <g className="ink-g">{items.map(it => <g key={it.id}>{it.k === 'scribble' ? <path d={dOf(it)} /> : rough1(it)}</g>)}</g>;
export const InkDone = ({ items }) => <g>{items.map(it => <Done key={it.id} it={it} />)}</g>;
export { clamp };
