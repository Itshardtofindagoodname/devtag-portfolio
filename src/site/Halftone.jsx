import { useEffect, useRef } from 'react';
import { gsap } from '../lib/fx.js';
import { RM } from '../lib/env.js';

/* The dt mark printed as halftone: dots whose size follows the shape, a slow light wave and the pointer.
   Ring in orange, stem and crossbar in blue, centre point in ink. The geometry is the logo's, in a 256 box. */
const sdBox = (x, y, x0, y0, x1, y1) => {
  const hx = (x1 - x0) / 2, hy = (y1 - y0) / 2, dx = Math.abs(x - (x0 + x1) / 2) - hx, dy = Math.abs(y - (y0 + y1) / 2) - hy;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
};
const sdRing = (x, y) => { const d = Math.hypot(x - 106, y - 164); return Math.max(40 - d, d - 64); };
const sdDot = (x, y) => Math.hypot(x - 106, y - 164) - 11;

export default function Halftone({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const ink = { ring: css.getPropertyValue('--or').trim(), stem: css.getPropertyValue('--blue').trim(), dot: css.getPropertyValue('--ink').trim() };
    const st = { bloom: RM ? 1 : 0, px: -1, py: -1, t: 0, size: 0, dpr: 1, on: true };

    const fit = () => {
      const r = cv.getBoundingClientRect();
      st.dpr = Math.min(devicePixelRatio || 1, 2); st.size = r.width;
      cv.width = Math.round(r.width * st.dpr); cv.height = Math.round(r.height * st.dpr);
    };

    const draw = () => {
      const S = st.size; if (!S) return;
      const cell = Math.max(9, S / 52), k = S / 256, n = Math.ceil(S / cell), cu = cell / k;
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      ctx.clearRect(0, 0, S, S);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = (i + .5) * cell, y = (j + .5) * cell, u = x / k, v = y / k;
        // the nearest part of the mark wins the cell
        const parts = [[sdRing(u, v), 'ring'], [sdBox(u, v, 146, 28, 170, 228), 'stem'], [sdBox(u, v, 170, 100, 214, 124), 'stem'], [sdDot(u, v), 'dot']];
        let best = parts[0]; for (const p of parts) if (p[0] < best[0]) best = p;
        const cov = Math.min(1, Math.max(0, .5 - best[0] / cu)); if (cov <= 0) continue;
        const wave = .5 + .5 * Math.sin((u + v) * .05 - st.t * .9);
        const grow = Math.min(1, Math.max(0, st.bloom * 1.6 - Math.hypot(u - 106, v - 164) / 150));
        let swell = 1;
        if (st.px >= 0) { const d = Math.hypot(x - st.px, y - st.py); swell += .55 * Math.exp(-(d * d) / (S * S * .02)); }
        const r = cell * .58 * Math.sqrt(cov) * (.62 + .38 * wave) * grow * swell;
        if (r < .3) continue;
        ctx.fillStyle = best[1] === 'dot' ? ink.dot : best[1] === 'ring' ? ink.ring : ink.stem;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      }
    };

    fit(); draw();
    if (RM) { const ro = new ResizeObserver(() => { fit(); draw(); }); ro.observe(cv); return () => ro.disconnect(); }

    const tween = gsap.to(st, { bloom: 1, duration: 2.4, delay: .5, ease: 'expo.out' });
    const move = e => { const r = cv.getBoundingClientRect(); st.px = e.clientX - r.left; st.py = e.clientY - r.top; };
    const leave = () => { st.px = -1; };
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    const io = new IntersectionObserver(([e]) => { st.on = e.isIntersecting; });
    io.observe(cv);
    const ro = new ResizeObserver(() => { fit(); draw(); }); ro.observe(cv);
    let last = 0;
    const tick = time => { if (!st.on || time - last < 1 / 30) return; last = time; st.t = time; draw(); };
    gsap.ticker.add(tick);

    return () => { tween.kill(); gsap.ticker.remove(tick); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); io.disconnect(); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
