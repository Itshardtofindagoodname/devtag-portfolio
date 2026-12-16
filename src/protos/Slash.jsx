import { useEffect, useRef, useState } from 'react';

/* Slash, cut down: hexagons are thrown up, swipe through them before they fall. Three misses and
   the round is over. Plain canvas, like the real game. */
const COLS = ['#1c3a96', '#10205c', '#e4570c'];

const hex = (ctx, r) => {
  ctx.beginPath();
  for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k; ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  ctx.closePath();
};
// distance from point p to segment ab
const segDist = (p, a, b) => {
  const dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
};

export default function Slash({ onStep }) {
  const cv = useRef(null);
  const [state, setState] = useState('ready'); // ready | play | over
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const live = useRef({});

  useEffect(() => {
    if (state !== 'play') return;
    const c = cv.current, ctx = c.getContext('2d'), g = live.current;
    Object.assign(g, { shapes: [], halves: [], trail: [], next: 0, score: 0, lives: 3, swiped: false, vis: true });
    let raf = 0, last = performance.now();
    const size = () => { const r = devicePixelRatio || 1, b = c.getBoundingClientRect(); c.width = b.width * r; c.height = b.height * r; ctx.setTransform(r, 0, 0, r, 0, 0); g.W = b.width; g.H = b.height; };
    size();
    const ro = new ResizeObserver(size); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { g.vis = e.isIntersecting; });
    io.observe(c);

    const pos = e => { const b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now() }; };
    const down = e => { c.setPointerCapture?.(e.pointerId); g.drag = true; g.trail = [pos(e)]; };
    const move = e => {
      if (!g.drag) return;
      const p = pos(e), a = g.trail[g.trail.length - 1];
      g.trail.push(p);
      if (!g.swiped) { g.swiped = true; onStep(1); }
      g.shapes.forEach(s => {
        if (s.cut || segDist(s, a, p) > s.r) return;
        s.cut = true;
        const ang = Math.atan2(p.y - a.y, p.x - a.x), nx = -Math.sin(ang), ny = Math.cos(ang);
        [1, -1].forEach(side => g.halves.push({ ...s, ang, side, vx: s.vx + nx * side * 1.6, vy: s.vy + ny * side * 1.6, spin: side * .05, life: 70 }));
        g.score += 1; setScore(g.score);
        onStep(2); if (g.score >= 3) onStep(3);
      });
    };
    const up = () => { g.drag = false; };
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move);
    addEventListener('pointerup', up); addEventListener('pointercancel', up);

    const step = now => {
      raf = requestAnimationFrame(step);
      if (!g.vis) { last = now; return; }
      const dt = Math.min(2, (now - last) / 16.7); last = now;
      const { W, H } = g;
      if ((g.next -= dt) <= 0) {
        g.next = 50 + Math.random() * 40 - Math.min(30, g.score * 2);
        const x = W * (.2 + Math.random() * .6);
        g.shapes.push({ x, y: H + 30, vx: (W / 2 - x) / 90 + (Math.random() - .5), vy: -(H / 44 + Math.random() * 2.4), r: 20 + Math.random() * 12, rot: 0, spin: (Math.random() - .5) * .08, col: COLS[(Math.random() * 3) | 0] });
      }
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 2; ctx.lineJoin = 'round';
      g.shapes = g.shapes.filter(s => {
        s.x += s.vx * dt; s.y += s.vy * dt; s.vy += .14 * dt; s.rot += s.spin * dt;
        if (s.cut) return false;
        if (s.y > H + 40 && s.vy > 0) { g.lives -= 1; setLives(g.lives); if (g.lives <= 0) setState('over'); return false; }
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); hex(ctx, s.r);
        ctx.strokeStyle = s.col; ctx.fillStyle = s.col + '22'; ctx.fill(); ctx.stroke(); ctx.restore();
        return true;
      });
      g.halves = g.halves.filter(h => {
        h.x += h.vx * dt; h.y += h.vy * dt; h.vy += .2 * dt; h.rot += h.spin * dt; h.life -= dt;
        ctx.save(); ctx.globalAlpha = Math.max(0, h.life / 70); ctx.translate(h.x, h.y); ctx.rotate(h.ang);
        ctx.beginPath(); ctx.rect(-h.r - 4, h.side > 0 ? 0 : -h.r - 4, h.r * 2 + 8, h.r + 4); ctx.clip();
        ctx.rotate(h.rot - h.ang); hex(ctx, h.r); ctx.fillStyle = h.col + '55'; ctx.strokeStyle = h.col; ctx.fill(); ctx.stroke(); ctx.restore();
        return h.life > 0;
      });
      // the blade: a fading trail of the last few pointer positions
      g.trail = g.trail.filter(p => now - p.t < 160);
      if (g.trail.length > 1) {
        ctx.beginPath(); g.trail.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x, p.y));
        ctx.strokeStyle = '#e4570c'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      c.removeEventListener('pointerdown', down); c.removeEventListener('pointermove', move);
      removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    };
  }, [state, onStep]);

  const start = () => { setScore(0); setLives(3); setState('play'); onStep(0); };

  return (
    <div className="pp slash">
      <div className="pp-row slash-hud mono" aria-live="polite">
        <span>SCORE {String(score).padStart(5, '0')}</span>
        <span aria-label={`${lives} lives left`}>{[0, 1, 2].map(i => <i key={i} className={i < lives ? 'on' : ''} />)}</span>
      </div>
      <div className="slash-box">
        <canvas ref={cv} className={state === 'play' ? 'playing' : ''} aria-label="Game area: swipe across the hexagons to slice them" />
        {state !== 'play' && (
          <div className="slash-over">
            <p className="hand">{state === 'over' ? `${score} sliced. not bad.` : 'swipe to slice'}</p>
            <button type="button" className="pp-b pri" onClick={start}>{state === 'over' ? 'Play again' : 'Start'}</button>
          </div>
        )}
      </div>
    </div>
  );
}
