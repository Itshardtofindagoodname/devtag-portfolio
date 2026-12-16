import { RM } from './env.js';
import { along, clip, curlPoint } from './curlGeo.js';

/* Full-screen page turn from the top right corner. View Transitions holds the two pages (the old one
   clipped at the fold line, the new one underneath); only the curled paper is drawn, on a canvas.
   shortcut: the narrow strip still facing up on the roll is blank paper, not page text; drawing the
   text there would need a DOM screenshot. */

const MS = 1500, SLABS = 60;
let busy = false;
const LEAF = [240, 238, 231]; // the folded corner's own colour (.corner in switcher.css)

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const css = c => `rgb(${c.join(',')})`;
const WHITE = [255, 255, 255], BLACK = [0, 0, 0];

const trace = (ctx, pts) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
};
const grad = (ctx, d, a, b, stops) => {
  const g = ctx.createLinearGradient(d[0] * a, d[1] * a, d[0] * b, d[1] * b);
  stops.forEach(([at, col]) => g.addColorStop(at, col));
  return g;
};

/* draws one frame and returns what is left flat of the old page.
   ear: how far along the top edge the folded corner reaches; the turn starts on that crease, at 45 degrees */
function frame(ctx, W, H, t, paper, ear) {
  const e = .5 - .5 * Math.cos(Math.PI * t);
  // the fold starts across the corner and swings towards upright as the page goes over
  const k = 1 - .8 * e, len = Math.hypot(1, k), d = [-1 / len, k / len];
  const page = [[0, 0], [W, 0], [W, H], [0, H]];
  const proj = page.map(p => along(p, d)), from = Math.min(...proj), to = Math.max(...proj);
  const r = Math.max(.5, Math.min(W, H) * .13 * Math.min(1, e * 3));
  const crease = ear / Math.SQRT2;
  const f = from + crease + e * (to + r + 90 - from - crease);
  // a turn that starts from the dog-ear starts in its colour
  const sheet = mix(paper, WHITE, .16), back = ear ? mix(LEAF, sheet, Math.min(1, e * 4)) : sheet;
  ctx.clearRect(0, 0, W, H);

  // shadow the roll throws on the page being uncovered
  const sh = clip(clip(page, d, f - r - 90, 1), d, f, -1);
  if (sh.length > 2) {
    trace(ctx, sh);
    ctx.fillStyle = grad(ctx, d, f - r - 90, f - r * .4, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.42)']]);
    ctx.fill();
  }

  // the roll, lowest slab first so higher paper paints over it
  const du = Math.PI * r / SLABS;
  for (let k = 0; k < SLABS; k++) {
    const slab = clip(clip(page, d, f - (k + 1) * du, 1), d, f - k * du, -1);
    if (slab.length < 3) continue;
    const a = (k + .5) * du / r; // angle round the roll: past a right angle we see the back
    let c = a < Math.PI / 2
      ? mix(paper, BLACK, .38 * Math.sin(a) ** 2)
      : mix(back, BLACK, .45 * (1 - Math.abs(Math.cos(a))) ** 1.5);
    c = mix(c, WHITE, .24 * Math.exp(-(((a - 2.45) / .3) ** 2))); // light catching the bend
    trace(ctx, slab.map(p => curlPoint(p, d, f, r)));
    ctx.fillStyle = ctx.strokeStyle = css(c);
    ctx.lineWidth = 1;
    ctx.fill(); ctx.stroke(); // the stroke closes the hairline between slabs
  }

  // the part already lying back over the page
  const flat = clip(page, d, f - Math.PI * r, -1);
  if (flat.length > 2) {
    trace(ctx, flat.map(p => curlPoint(p, d, f, r)));
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 10;
    ctx.fillStyle = grad(ctx, d, f, f + 320, [[0, css(back)], [.5, css(mix(back, WHITE, .07))], [1, css(mix(back, BLACK, .08))]]);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1; ctx.stroke();
  }
  return clip(page, d, f, 1);
}

/* frames for MS milliseconds; returns a stop function */
function play(draw, done) {
  let t0 = 0, raf = 0;
  const step = now => {
    t0 ||= now;
    const t = Math.min(1, (now - t0) / MS);
    draw(t);
    if (t < 1) raf = requestAnimationFrame(step); else done();
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

/* apply must change the DOM synchronously; colour is the hex paper colour of the page being turned */
export function pageTurn(apply, colour, ear = 0) {
  if (busy) return;
  if (RM) return apply();
  busy = true;
  const root = document.documentElement, W = root.clientWidth, H = innerHeight, // the page, not its scrollbar
    ratio = Math.min(2, devicePixelRatio);
  const cv = document.createElement('canvas');
  cv.className = 'curl-cv'; cv.setAttribute('aria-hidden', 'true');
  cv.width = W * ratio; cv.height = H * ratio;
  cv.style.width = `${W}px`; cv.style.height = `${H}px`;
  const ctx = cv.getContext('2d');
  ctx.scale(ratio, ratio);
  const paper = rgb(colour);
  let stop = () => {};
  const unclip = () => { root.classList.remove('curling', 'curl-ear'); root.style.removeProperty('--curl-clip'); };
  const end = () => { stop(); cv.remove(); unclip(); busy = false; };
  const draw = t => {
    const left = frame(ctx, W, H, t, paper, ear);
    root.style.setProperty('--curl-clip', `polygon(${left.length > 2 ? left.map(([x, y]) => `${x}px ${y}px`).join(',') : '0 0,0 0,0 0'})`);
  };
  /* no View Transitions (Firefox), or the browser dropped one: the new page is already in place,
     and a blank sheet of the old paper is peeled off it instead of the page itself */
  const peel = () => {
    unclip();
    if (!cv.isConnected) document.body.append(cv);
    stop = play(t => {
      const left = frame(ctx, W, H, t, paper, ear);
      if (left.length < 3) return;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-over';
      trace(ctx, left);
      ctx.fillStyle = css(paper);
      ctx.fill();
      ctx.restore();
    }, end);
  };
  if (!document.startViewTransition) { apply(); peel(); return; }

  root.classList.add('curling');
  if (ear) root.classList.add('curl-ear'); // keeps the real dog-ear out of the old page's snapshot
  draw(0);
  const vt = document.startViewTransition(() => { root.classList.remove('curl-ear'); apply(); document.body.append(cv); });
  vt.ready.then(() => {
    // a do-nothing animation that keeps the transition open while the frames are drawn
    root.animate({ opacity: [1, 1] }, { duration: MS, pseudoElement: '::view-transition-old(root)' });
    stop = play(draw, () => {});
    vt.finished.finally(end);
  }, () => (document.hidden ? end() : peel())); // skipped: the DOM is already swapped
}
