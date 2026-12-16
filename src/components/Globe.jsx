import { useEffect, useRef } from 'react';
import { DOTS } from '../lib/globeDots.js';
import { PARTS } from '../lib/data.js';
import { RM, FINE } from '../lib/env.js';

/* About, as a dotted globe: land is a field of dots, Asansol and Dubai are joined by an arc, and
   the seven facts orbit it as satellites. Pick one (here or in the list) and it swings to the front.
   Drag to turn the globe. */
const RAD = Math.PI / 180;
const HOME = [23.68, 86.95], WORK = [25.2, 55.27]; // Asansol, Dubai
const TILT = 22 * RAD, ORBIT = 1.3, N = PARTS.length;

const vec = ([lat, lon]) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD)];

export default function Globe({ cur, onPick }) {
  const cv = useRef(null), st = useRef({ lon: 160, lat: -20, ring: 0, ringTo: 0, hits: [] }), pickRef = useRef(onPick);
  pickRef.current = onPick;

  // swing the picked satellite round to the front
  useEffect(() => {
    const s = st.current, want = Math.PI / 2 - (cur - 1) * 2 * Math.PI / N;
    let d = (want - s.ring) % (2 * Math.PI);
    if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
    s.ringTo = s.ring + d;
    s.cur = cur;
    s.kick?.();
  }, [cur]);

  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d'), s = st.current;
    const css = getComputedStyle(document.documentElement);
    const LINE = css.getPropertyValue('--line').trim(), OR = css.getPropertyValue('--or').trim(), INK = css.getPropertyValue('--ink').trim();
    let W = 0, H = 0, raf = 0, vis = true, drag = null, last = 0;

    const fit = () => {
      const r = Math.min(2, devicePixelRatio || 1), b = c.getBoundingClientRect();
      W = b.width; H = b.height; c.width = W * r; c.height = H * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
      draw();
    };
    // orthographic projection of a unit vector, after turning the globe by lon/lat
    const view = v => {
      const a = -s.lon * RAD, b = s.lat * RAD;
      const x1 = v[0] * Math.cos(a) - v[2] * Math.sin(a), z1 = v[0] * Math.sin(a) + v[2] * Math.cos(a);
      const y2 = v[1] * Math.cos(b) - z1 * Math.sin(b), z2 = v[1] * Math.sin(b) + z1 * Math.cos(b);
      return [x1, y2, z2]; // z2 < 0: facing us
    };

    function draw() {
      const R = Math.min(W / 2 / ORBIT - 14, H / 2 / 1.12), cx = W / 2, cy = H / 2;
      ctx.clearRect(0, 0, W, H);
      const sats = PARTS.map((p, k) => {
        const t = s.ring + k * 2 * Math.PI / N, x = Math.cos(t) * ORBIT, z0 = Math.sin(t) * ORBIT;
        return { k: p.k, x: cx + x * R, y: cy + z0 * Math.sin(TILT) * R * .9, z: z0 * Math.cos(TILT), p };
      });
      const ring = front => {
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const t = Math.PI * (front ? i / 64 : 1 + i / 64), x = cx + Math.cos(t) * ORBIT * R, y = cy + Math.sin(t) * ORBIT * Math.sin(TILT) * R * .9;
          ctx[i ? 'lineTo' : 'moveTo'](x, y);
        }
        ctx.strokeStyle = LINE; ctx.globalAlpha = front ? .5 : .22; ctx.setLineDash([3, 5]); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
      };
      const sat = q => {
        const on = q.k === s.cur, r = on ? 9 : 6, far = q.z < 0;
        ctx.globalAlpha = far ? .35 : 1;
        ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, 7);
        ctx.fillStyle = on ? OR : '#ffffff'; ctx.fill();
        ctx.lineWidth = 1.4; ctx.strokeStyle = on ? OR : LINE; ctx.stroke();
        ctx.fillStyle = on ? '#fff' : LINE; ctx.font = '500 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(q.k), q.x, q.y + .5);
        if (on && !far) {
          ctx.font = '600 22px Caveat, cursive'; ctx.fillStyle = OR; ctx.textAlign = q.x > cx ? 'left' : 'right';
          ctx.fillText(q.p.title.toLowerCase(), q.x + (q.x > cx ? 16 : -16), q.y + 20);
        }
      };

      // the far half of the orbit and its satellites, behind the globe
      ring(false);
      sats.filter(q => q.z < 0).forEach(sat);

      // globe: a disc of paper, its rim, and the land dots facing us
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7);
      const g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
      g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(220,228,243,.9)');
      ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = LINE; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = LINE;
      for (let i = 0; i < DOTS.length; i += 2) {
        const [x, y, z] = view(vec([DOTS[i], DOTS[i + 1]]));
        if (z > -.05) continue;
        ctx.globalAlpha = Math.min(1, .25 - z * .85);
        ctx.fillRect(cx + x * R - 1.1, cy - y * R - 1.1, 2.2, 2.2);
      }
      // Asansol to Dubai, lifted off the surface like a flight path
      const A = vec(HOME), B = vec(WORK), om = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
      ctx.beginPath(); let started = false;
      for (let i = 0; i <= 40; i++) {
        const t = i / 40, k1 = Math.sin((1 - t) * om) / Math.sin(om), k2 = Math.sin(t * om) / Math.sin(om), lift = 1 + .18 * Math.sin(Math.PI * t);
        const [x, y, z] = view([0, 1, 2].map(j => (A[j] * k1 + B[j] * k2) * lift));
        if (z > 0) { started = false; continue; }
        ctx[started ? 'lineTo' : 'moveTo'](cx + x * R, cy - y * R); started = true;
      }
      ctx.globalAlpha = 1; ctx.strokeStyle = OR; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
      [[HOME, 'Asansol'], [WORK, 'Dubai']].forEach(([pt, name]) => {
        const [x, y, z] = view(vec(pt));
        if (z > 0) return;
        const px = cx + x * R, py = cy - y * R;
        ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fillStyle = OR; ctx.fill();
        ctx.beginPath(); ctx.arc(px, py, 8, 0, 7); ctx.strokeStyle = OR; ctx.lineWidth = 1; ctx.stroke();
        ctx.font = '500 11px "JetBrains Mono", monospace'; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(name, px + 12, py);
      });

      // the near half of the orbit, in front
      ring(true);
      sats.filter(q => q.z >= 0).forEach(sat);
      ctx.globalAlpha = 1;
      s.hits = sats.sort((a, b) => b.z - a.z);
      s.R = R;
    }

    const loop = now => {
      raf = 0;
      if (!vis) return;
      const dt = last ? Math.min(3, (now - last) / 16.7) : 1; last = now;
      if (!drag && !RM) s.lon += .06 * dt;
      s.ring += (s.ringTo - s.ring) * Math.min(1, .08 * dt);
      draw();
      if (!RM || Math.abs(s.ringTo - s.ring) > .001) raf = requestAnimationFrame(loop);
    };
    s.kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };

    const at = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const hit = ([x, y]) => s.hits.find(q => Math.hypot(q.x - x, q.y - y) < 16);
    const down = e => { drag = { x: e.clientX, y: e.clientY, moved: false }; c.setPointerCapture?.(e.pointerId); };
    const move = e => {
      if (!drag) { if (FINE) c.style.cursor = hit(at(e)) ? 'pointer' : 'grab'; return; }
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
      s.lon -= dx * .35; s.lat = Math.max(-60, Math.min(60, s.lat - dy * .35));
      drag.x = e.clientX; drag.y = e.clientY;
      if (RM) draw();
    };
    const up = e => {
      if (drag && !drag.moved) { const q = hit(at(e)); if (q) pickRef.current(q.k); }
      drag = null;
    };
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', () => { drag = null; });
    const ro = new ResizeObserver(fit); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) s.kick(); });
    io.observe(c);
    document.fonts?.ready.then(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); s.kick = null; };
  }, []);

  return <canvas ref={cv} className="globe" role="img" aria-label="A dotted globe turning slowly, with an arc from Asansol in West Bengal to Dubai, and seven numbered satellites in orbit, one per fact in the list. Drag to turn it." />;
}
