import { useEffect, useRef } from 'react';
import { PARTS } from '../lib/data.js';
import { RM, FINE } from '../lib/env.js';

/* About, as Saturn: a banded planet of dots inside a ring of rocks, and each fact about me is one of
   the bigger rocks. Pick one (here or in the list) and the ring carries it round to the front.
   Drag sideways to spin the ring, up and down to tilt it. */
const RAD = Math.PI / 180, N = PARTS.length, ROLL = -14 * RAD;
const IN = 1.32, OUT = 2.15, GAP = [1.62, 1.69], FACT = 1.86; // ring radii, in planet radii

// seeded, so the ring looks the same on every visit
const rnd = (s => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0) >>> 0) / 4294967296)(7);
const ROCKS = Array.from({ length: 560 }, () => {
  let r; do r = IN + (OUT - IN) * Math.sqrt(rnd()); while (r > GAP[0] && r < GAP[1]);
  return { r, t: rnd() * 2 * Math.PI, s: .5 + rnd() * 1.3 };
});
// the planet's surface as a Fibonacci field of dots: [lat, lon]
const SURF = Array.from({ length: 1500 }, (_, i) => [Math.asin(1 - 2 * (i + .5) / 1500), i * Math.PI * (3 - Math.sqrt(5))]);
// each fact rock gets its own lumpy outline
const LUMPS = PARTS.map(() => Array.from({ length: 9 }, () => .78 + rnd() * .36));

export default function Saturn({ cur, onPick }) {
  const cv = useRef(null), st = useRef({ spin: 0, tilt: 24, ring: 0, ringTo: 0, hits: [] }), pickRef = useRef(onPick);
  pickRef.current = onPick;

  // carry the picked rock round to the front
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
    const LINE = css.getPropertyValue('--line').trim(), OR = css.getPropertyValue('--or').trim();
    let W = 0, H = 0, raf = 0, vis = true, drag = null, last = 0;

    const fit = () => {
      const r = Math.min(2, devicePixelRatio || 1), b = c.getBoundingClientRect();
      W = b.width; H = b.height; c.width = W * r; c.height = H * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
      draw();
    };

    function draw() {
      const R = Math.min(W / 2 / (OUT + .12), H / 2 / 1.25), cx = W / 2, cy = H / 2;
      const ti = s.tilt * RAD, sT = Math.sin(ti), cT = Math.cos(ti), sR = Math.sin(ROLL), cR = Math.cos(ROLL);
      // world (x, up, z towards the front of the ring) to screen, seen from a little above, rolled
      const P = (x, up, z) => {
        const yd = z * sT - up * cT;
        return [cx + (x * cR - yd * sR) * R, cy + (x * sR + yd * cR) * R, z * cT + up * sT];
      };
      const onRing = (r, t) => P(Math.cos(t) * r, 0, Math.sin(t) * r);
      ctx.clearRect(0, 0, W, H);

      const facts = PARTS.map((p, k) => {
        const [x, y, z] = onRing(FACT, s.ring + k * 2 * Math.PI / N);
        return { k: p.k, x, y, z, p, lump: LUMPS[k] };
      });
      const edges = front => [IN, GAP[0], GAP[1], OUT].forEach((r, i) => {
        ctx.beginPath();
        for (let j = 0; j <= 48; j++) { const [x, y] = onRing(r, Math.PI * (front ? j / 48 : 1 + j / 48)); ctx[j ? 'lineTo' : 'moveTo'](x, y); }
        ctx.globalAlpha = (front ? .45 : .2) * (i % 3 ? .6 : 1); ctx.strokeStyle = LINE; ctx.lineWidth = 1; ctx.stroke();
      });
      const rocks = front => {
        ctx.fillStyle = LINE;
        for (const q of ROCKS) {
          const [x, y, z] = onRing(q.r, q.t + s.ring * (FACT / q.r) ** 1.5); // inner rocks lap the outer ones
          if ((z >= 0) !== front) continue;
          ctx.globalAlpha = front ? .75 : .35;
          ctx.fillRect(x - q.s / 2, y - q.s / 2, q.s, q.s);
        }
      };
      const fact = q => {
        const on = q.k === s.cur, r = on ? 12 : 8.5, far = q.z < 0;
        ctx.globalAlpha = far ? .4 : 1;
        ctx.beginPath();
        q.lump.forEach((m, i) => { const a = i / q.lump.length * 2 * Math.PI; ctx[i ? 'lineTo' : 'moveTo'](q.x + Math.cos(a) * r * m, q.y + Math.sin(a) * r * m); });
        ctx.closePath();
        ctx.fillStyle = on ? OR : '#ffffff'; ctx.fill();
        ctx.lineWidth = 1.4; ctx.strokeStyle = on ? OR : LINE; ctx.stroke();
        ctx.fillStyle = on ? '#fff' : LINE; ctx.font = '500 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(q.k), q.x, q.y + .5);
        if (on && !far) {
          const right = q.x >= cx - 4;
          ctx.font = '600 22px Caveat, cursive'; ctx.fillStyle = OR; ctx.textAlign = right ? 'left' : 'right';
          ctx.fillText(q.p.title.toLowerCase(), q.x + (right ? 18 : -18), q.y + 18);
        }
      };

      // the far half of the ring, behind the planet
      edges(false); rocks(false);
      facts.filter(q => q.z < 0).forEach(fact);

      // the planet: a paper disc, its rim, and banded dots on the side facing us
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7);
      const g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
      g.addColorStop(0, 'rgba(255,255,255,.97)'); g.addColorStop(1, 'rgba(220,228,243,.95)');
      ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = LINE; ctx.lineWidth = 1.2; ctx.stroke();
      for (const [lat, lon] of SURF) {
        const l = lon + s.spin, [x, y, z] = P(Math.cos(lat) * Math.cos(l), Math.sin(lat), Math.cos(lat) * Math.sin(l));
        if (z < .04) continue;
        const band = Math.floor((lat / RAD + 90) / 11) % 2, storm = Math.hypot(lat / RAD + 24, ((l / RAD % 360) + 360) % 360 - 90) < 9;
        ctx.globalAlpha = Math.min(1, z * (band ? .95 : .4));
        ctx.fillStyle = storm ? OR : LINE;
        const d = band || storm ? 2.1 : 1.5;
        ctx.fillRect(x - d / 2, y - d / 2, d, d);
      }

      // the near half of the ring, over the planet
      edges(true); rocks(true);
      facts.filter(q => q.z >= 0).forEach(fact);
      ctx.globalAlpha = 1;
      s.hits = facts.sort((a, b) => b.z - a.z);
    }

    const loop = now => {
      raf = 0;
      if (!vis) return;
      const dt = last ? Math.min(3, (now - last) / 16.7) : 1; last = now;
      if (!RM) s.spin += .004 * dt;
      if (!drag) s.ring += (s.ringTo - s.ring) * Math.min(1, .07 * dt);
      draw();
      if (!RM || Math.abs(s.ringTo - s.ring) > .001) raf = requestAnimationFrame(loop);
    };
    s.kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };

    const at = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const hit = ([x, y]) => s.hits.find(q => Math.hypot(q.x - x, q.y - y) < 18);
    const down = e => { drag = { x: e.clientX, y: e.clientY, moved: false }; c.setPointerCapture?.(e.pointerId); };
    const move = e => {
      if (!drag) { if (FINE) c.style.cursor = hit(at(e)) ? 'pointer' : 'grab'; return; }
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
      s.ring += dx * .008; s.ringTo = s.ring;
      s.tilt = Math.max(6, Math.min(48, s.tilt + dy * .25));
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

  return <canvas ref={cv} className="saturn" role="img" aria-label="Saturn drawn in dots, its ring made of small rocks. Seven bigger numbered rocks in the ring are the seven facts in the list. Drag to spin or tilt the ring." />;
}
