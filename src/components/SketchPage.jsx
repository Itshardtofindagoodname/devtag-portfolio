import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import rough from 'roughjs';
import { gsap, $$ } from '../lib/fx.js';
import { scribble, Pencil, pencilDraw } from '../lib/pencil.jsx';
import Hand from './Hand.jsx';
import Bp, { IC } from './Bp.jsx';
import { RM } from '../lib/env.js';
import { InkSketch, InkDone, SIZE, MIN, recognize, clamp } from './ink.jsx';

/* The hero drawing: a product page, first as a pencil sketch, then as the finished thing.
   A pencil draws the sketch on load. Drag the line to ship it. Orange ink (doodles and dropped
   shapes) turns into real components on the finished side: sketch it, then slide to build it. */

const W = 600, H = 440;
const CARDS = [[56, 'Fast', 'Core Web Vitals,', 'SEO and delivery.'], [220, 'AI-ready', 'LangChain, RAG,', 'fine-tuned models.'], [384, 'Polished', 'Motion that', 'explains itself.']];
const BARS = [38, 64, 50, 88, 112];

function buildSketch(rc, g, blank) {
  const O = { roughness: 1.35, bowing: 1.2, stroke: 'currentColor', strokeWidth: 1.2 };
  let s = 1;
  const add = (n, cls) => { if (cls) n.setAttribute('class', cls); g.appendChild(n); };
  const curve = (x, y, w, cls) => add(rc.curve(scribble(x, y, w, s++), { ...O, roughness: .8, seed: s }), cls);
  add(rc.rectangle(30, 30, 540, 380, { ...O, seed: 3 }));
  add(rc.line(30, 66, 570, 66, { ...O, seed: 4 }));
  [50, 66, 82].forEach((x, i) => add(rc.circle(x, 48, 9, { ...O, seed: 5 + i })));
  add(rc.rectangle(104, 40, 200, 16, { ...O, seed: 9 }));
  [400, 452, 500].forEach(x => curve(x, 52, 28));
  if (blank) return; // an empty page: just the browser frame
  curve(56, 124, 250); curve(56, 146, 160);
  curve(56, 168, 196); curve(56, 184, 150);
  add(rc.rectangle(56, 206, 104, 34, { ...O, seed: 12, fill: 'currentColor', fillStyle: 'hachure', hachureGap: 4, fillWeight: .9 }), 'o');
  add(rc.rectangle(172, 206, 92, 34, { ...O, seed: 13 }));
  add(rc.linearPath([[290, 224], [270, 224]], { ...O, roughness: .7, seed: 15 }), 'o'); add(rc.linearPath([[276, 218], [269, 224], [276, 230]], { ...O, roughness: .5, seed: 16 }), 'o');
  add(rc.rectangle(340, 92, 202, 150, { ...O, seed: 14 }));
  BARS.forEach((h, i) => add(rc.rectangle(360 + i * 32, 226 - h, 18, h, { ...O, seed: 20 + i, fill: 'currentColor', fillStyle: 'hachure', hachureGap: 5, fillWeight: .8 }), i === 4 ? 'o' : ''));
  add(rc.linearPath([[369, 190], [401, 164], [433, 176], [465, 138], [497, 114]], { ...O, seed: 30, roughness: .8 }), 'o');
  curve(356, 110, 70);
  CARDS.forEach(([x], i) => {
    add(rc.rectangle(x, 280, 150, 110, { ...O, seed: 40 + i }));
    add(rc.circle(x + 26, 306, 20, { ...O, seed: 50 + i, fill: 'currentColor', fillStyle: 'hachure', hachureGap: 4 }), 'o');
    curve(x + 16, 340, 52); curve(x + 16, 358, 100); curve(x + 16, 372, 78);
  });
}

function Product({ blank }) {
  return (
    <svg className="pc pc-prod" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <rect className="ui-bg" x="30" y="30" width="540" height="380" rx="10" />
      <path className="ui-bar" d="M30 66V40A10 10 0 0 1 40 30H560A10 10 0 0 1 570 40V66Z" />
      {[50, 66, 82].map((x, i) => <circle key={x} cx={x} cy="48" r="4.5" className={i === 0 ? 'ui-o' : 'ui-m'} />)}
      <rect className="ui-pill" x="104" y="40" width="200" height="16" rx="8" /><text className="ui-t ui-mut" x="116" y="52" fontSize="9">devtag.fun</text>
      {[['Work', 400], ['About', 452], ['Hire', 500]].map(([t, x]) => <text key={t} className="ui-t" x={x} y="52" fontSize="11">{t}</text>)}
      {!blank && <>
      <text className="ui-h" x="56" y="132" fontSize="31">Fast by design.</text>
      <text className="ui-t ui-mut" x="56" y="168" fontSize="12.5">A product that feels like</text><text className="ui-t ui-mut" x="56" y="185" fontSize="12.5">it was always here.</text>
      <rect className="ui-o" x="56" y="206" width="104" height="34" rx="6" /><text className="ui-t ui-on" x="108" y="227" fontSize="12" textAnchor="middle">View work</text>
      <rect className="ui-ol" x="172.5" y="206.5" width="91" height="33" rx="6" /><text className="ui-t" x="218" y="227" fontSize="12" textAnchor="middle">Resume</text>
      <rect className="ui-card" x="340" y="92" width="202" height="150" rx="8" /><text className="ui-t ui-mut" x="356" y="113" fontSize="10">Core Web Vitals</text>
      {BARS.map((h, i) => <rect key={i} className={i === 4 ? 'ui-o' : 'ui-bar2'} x={360 + i * 32} y={226 - h} width="18" height={h} rx="3" />)}
      <path className="ui-line" d="M369 190L401 164L433 176L465 138L497 114" />
      {CARDS.map(([x, t, a, b], i) => (
        <g key={t}>
          <rect className="ui-card" x={x} y="280" width="150" height="110" rx="8" />
          <circle className={i === 1 ? 'ui-fg' : 'ui-o'} cx={x + 26} cy="306" r="10" />
          <text className="ui-h" x={x + 16} y="344" fontSize="16">{t}</text>
          <text className="ui-t ui-mut" x={x + 16} y="362" fontSize="10.5">{a}</text><text className="ui-t ui-mut" x={x + 16} y="376" fontSize="10.5">{b}</text>
        </g>
      ))}
      </>}
    </svg>
  );
}

const TRAY = { button: 'Button', card: 'Card', avatar: 'Avatar', toggle: 'Toggle' };
const ICON = { button: <rect x="2" y="6" width="14" height="6" rx="2" />, card: <><rect x="2" y="3" width="14" height="12" rx="2" /><path d="M5 11h8" /></>, avatar: <circle cx="9" cy="9" r="6" />, toggle: <><rect x="1.5" y="5.5" width="15" height="7" rx="3.5" /><circle cx="12.5" cy="9" r="1.6" /></> };
const Chip = ({ k }) => <><svg className="sp-ic" viewBox="0 0 18 18" aria-hidden="true">{ICON[k]}</svg>{TRAY[k]}</>;

export default function SketchPage() {
  const stage = useRef(null), svgRef = useRef(null), gRef = useRef(null), prod = useRef(null), handle = useRef(null), dood = useRef(null), pos = useRef(100);
  useEffect(() => {
    const el = stage.current, f = () => el.style.setProperty('--k', (el.clientWidth / W).toFixed(3));
    f(); const ro = new ResizeObserver(f); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const apply = p => {
    pos.current = p;
    prod.current.style.clipPath = `inset(0 0 0 ${p}%)`;
    handle.current.style.left = p + '%';
    handle.current.setAttribute('aria-valuenow', Math.round(100 - p));
  };

  /* build the sketch, then let the pencil draw it and walk the slider in */
  const [blank, setBlank] = useState(false), [busy, setBusy] = useState(false), seen = useRef(false), eraser = useRef(null);
  const ERASED = '.pc-sk,.ink-sk,.sp-notes,.pc-prod,.ink-pd'; // everything the eraser takes off
  const unclip = () => stage.current.querySelectorAll(ERASED).forEach(e => { e.style.clipPath = ''; });
  useEffect(() => {
    const svg = svgRef.current, g = gRef.current, rc = rough.svg(svg), first = !seen.current, target = blank ? 66 : 54;
    seen.current = true;
    g.replaceChildren(); buildSketch(rc, g, blank);
    if (RM) { unclip(); apply(target); setBusy(false); return; }
    const o = { p: first ? 100 : pos.current }, kill = [];
    if (first) { // first load: the sketch fades in, then the slider walks in
      apply(100);
      const tl = gsap.timeline({ delay: .4 }); kill.push(tl);
      tl.from(g, { opacity: 0, duration: .7, ease: 'power1.out' });
      tl.to(o, { p: target, duration: 1.7, ease: 'power3.inOut', onUpdate: () => apply(o.p) }, '+=2.4');
    } else { // after the eraser: a pencil draws the page back, then the slider walks in
      apply(100);
      const slide = () => kill.push(gsap.to(o, { p: target, duration: 1, ease: 'power3.inOut', onUpdate: () => apply(o.p), onComplete: () => setBusy(false) }));
      kill.push(pencilDraw($$('path', g), $$('.pencil', svg)[0], { speed: 1500, maxSeconds: blank ? 2.2 : 4.2, delay: .15, onDone: slide }));
      unclip();
    }
    return () => kill.forEach(t => t.kill());
  }, [blank]); // eslint-disable-line react-hooks/exhaustive-deps

  /* an eraser rubs the page out in rows, then the page is swapped and redrawn */
  const erase = () => new Promise(done => {
    const ts = [...stage.current.querySelectorAll(ERASED)], R = 7, er = eraser.current, o = { t: 0 };
    gsap.set(er, { opacity: 1 });
    gsap.to(o, { t: 1, duration: 1.9, ease: 'none', onComplete: () => { gsap.to(er, { opacity: 0, duration: .25 }); done(); }, onUpdate: () => {
      const f = o.t * R, r = Math.min(R - 1, Math.floor(f)), u = f - r, ltr = r % 2 === 0, x = (ltr ? u : 1 - u) * 100, t0 = (r * 100) / R, b0 = ((r + 1) * 100) / R;
      const poly = ltr ? `polygon(${x}% ${t0}%,100% ${t0}%,100% 100%,0 100%,0 ${b0}%,${x}% ${b0}%)` : `polygon(0 ${t0}%,${x}% ${t0}%,${x}% ${b0}%,100% ${b0}%,100% 100%,0 100%)`;
      ts.forEach(e => { e.style.clipPath = poly; });
      er.style.left = x + '%'; er.style.top = (t0 + b0) / 2 + '%'; er.style.rotate = `${-9 + Math.sin(o.t * 90) * 4}deg`;
    } });
  });
  const swap = async () => {
    if (busy) return;
    setBusy(true); setSel(null);
    if (!RM) await erase();
    setItems([]); setBlank(b => !b);
  };

  /* the slider */
  const drag = e => {
    const r = stage.current.getBoundingClientRect();
    apply(Math.min(97, Math.max(3, ((e.clientX - r.left) / r.width) * 100)));
  };
  const hDown = e => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); gsap.killTweensOf(pos); drag(e); };
  const hMove = e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e); };
  const hKey = e => { if (e.key === 'ArrowLeft') apply(Math.max(3, pos.current - 4)); if (e.key === 'ArrowRight') apply(Math.min(97, pos.current + 4)); };

  /* orange ink: a stroke is recognised on release and becomes a component (see ink.jsx) */
  const [items, setItems] = useState([]), [sel, setSel] = useState(null), [ghost, setGhost] = useState(null), nid = useRef(1);
  const put = it => { setItems(a => [...a, { id: nid.current, ...it }]); setSel(nid.current++); };
  const patch = (id, f) => setItems(a => a.map(i => (i.id === id ? { ...i, ...f(i) } : i)));
  const drop = (k, x, y) => { const [w, h] = SIZE[k]; put({ k, w, h, x: clamp(x - w / 2, 0, W - w), y: clamp(y - h / 2, 0, H - h) }); };
  const track = (move, end) => {
    const up = ev => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); if (end) end(ev); };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  };

  const dDown = e => {
    if (e.button > 0 || busy) return;
    setSel(null);
    const svg = dood.current, r = svg.getBoundingClientRect(), P = [];
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('class', 'doodle'); svg.appendChild(path);
    let d = '';
    const move = ev => {
      const x = ((ev.clientX - r.left) / r.width) * W, y = ((ev.clientY - r.top) / r.height) * H, l = P[P.length - 1];
      if (l && Math.hypot(x - l[0], y - l[1]) < 2) return;
      P.push([x, y]); d += (P.length > 1 ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); path.setAttribute('d', d);
    };
    track(move, () => { path.remove(); const it = recognize(P); if (it) put(it); });
    move(e);
  };

  const iDown = (e, it, size) => {
    e.stopPropagation(); e.preventDefault(); setSel(it.id);
    const r = stage.current.getBoundingClientRect(), sx = W / r.width, sy = H / r.height, x0 = e.clientX, y0 = e.clientY;
    track(ev => {
      const dx = (ev.clientX - x0) * sx, dy = (ev.clientY - y0) * sy;
      patch(it.id, () => (size ? { w: clamp(it.w + dx, MIN, W - it.x), h: clamp(it.h + dy, MIN, H - it.y) } : { x: clamp(it.x + dx, 0, W - it.w), y: clamp(it.y + dy, 0, H - it.h) }));
    });
  };
  const iKey = (e, it) => {
    const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (m) { e.preventDefault(); patch(it.id, () => (e.shiftKey ? { w: clamp(it.w + m[0] * 4, MIN, W - it.x), h: clamp(it.h + m[1] * 4, MIN, H - it.y) } : { x: clamp(it.x + m[0] * 4, 0, W - it.w), y: clamp(it.y + m[1] * 4, 0, H - it.h) })); }
    else if (e.key === 'Delete' || e.key === 'Backspace') setItems(a => a.filter(i => i.id !== it.id));
  };

  /* drag a shape from the tray into the drawing (or press it to drop one in the middle) */
  const tDown = (e, k) => {
    e.preventDefault();
    const x0 = e.clientX, y0 = e.clientY; let moved = false;
    setGhost({ k, x: x0, y: y0 });
    track(ev => { moved = moved || Math.hypot(ev.clientX - x0, ev.clientY - y0) > 4; setGhost({ k, x: ev.clientX, y: ev.clientY }); }, ev => {
      setGhost(null);
      const r = stage.current.getBoundingClientRect();
      if (moved && ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) drop(k, ((ev.clientX - r.left) / r.width) * W, ((ev.clientY - r.top) / r.height) * H);
    });
  };

  return (
    <figure className="sp">
      <div className={`sp-stage${busy ? ' is-busy' : ''}`} ref={stage} onPointerDown={dDown} data-cur="DRAW">
        <svg ref={svgRef} className="pc pc-sk" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A product page drawn in pencil: a browser window with a headline, two buttons, a chart panel and three feature cards. Drag the line across it to turn the sketch into the finished design.">
          <g ref={gRef} className="sk-g" />
          <Pencil />
        </svg>
        <svg className="pc ink-sk" viewBox={`0 0 ${W} ${H}`} aria-hidden="true"><InkSketch items={items} /></svg>
        <div className="sp-notes" aria-hidden="true">
          {blank ? (
            <span className="sp-n sp-ask" key="ask" style={{ left: '7%', top: '24%', rotate: '-3deg' }}>
              <Hand text="show me what you want" size={22} stroke={1.6} delay={400} className="sp-wide" />
              <Hand text="and I'll show you" size={22} stroke={1.6} delay={1300} className="sp-wide" />
              <Hand text="what I can make" size={22} stroke={1.6} delay={2000} className="sp-wide" />
            </span>
          ) : (<>
            <span className="sp-n" style={{ left: '32.6%', top: '16%', rotate: '-4deg' }}><Hand text="make it fast" size={22} stroke={1.6} delay={500} /></span>
            <span className="sp-n" style={{ left: '49%', top: '46.5%' }}><Hand text="ship it" size={22} stroke={1.6} delay={1000} /></span>
            <span className="sp-n" style={{ left: '9.6%', top: '87%' }}><Hand text="built on an 8px grid" size={16} stroke={1.4} delay={1500} /></span>
          </>)}
        </div>
        <div className="sp-prod" ref={prod}><Product blank={blank} /><svg className="pc ink-pd" viewBox={`0 0 ${W} ${H}`} aria-hidden="true"><InkDone items={items} /></svg></div>
        <svg ref={dood} className="pc pc-dd" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" />
        <div className="sp-eraser" ref={eraser} aria-hidden="true" />
        <div className="sp-items">
          {items.map(it => (
            <div key={it.id} className={`sp-it ${sel === it.id ? 'on' : ''}`} tabIndex={0} role="group" data-cur="MOVE"
              aria-label={`Orange ${it.k === 'scribble' ? 'doodle' : it.k}. Arrow keys move it, Shift and arrows resize it, Delete removes it.`}
              style={{ left: `${(it.x / W) * 100}%`, top: `${(it.y / H) * 100}%`, width: `${(it.w / W) * 100}%`, height: `${(it.h / H) * 100}%` }}
              onPointerDown={e => iDown(e, it, false)} onFocus={() => setSel(it.id)} onKeyDown={e => iKey(e, it)}>
              <button type="button" className="sp-x" aria-label="Remove" onPointerDown={e => e.stopPropagation()} onClick={() => setItems(a => a.filter(i => i.id !== it.id))}>×</button>
              <i className="sp-rs" data-cur="SIZE" onPointerDown={e => iDown(e, it, true)} />
            </div>
          ))}
        </div>
        <div className="sp-h" ref={handle} role="slider" tabIndex={0} aria-label="Sketch to finished design" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"
          data-cur="SLIDE" onPointerDown={hDown} onPointerMove={hMove} onKeyDown={hKey}>
          <i /><b aria-hidden="true">‹ ›</b>
        </div>
      </div>
      <div className="sp-own">
        <Bp icon={blank ? IC.undo : IC.pen} disabled={busy} onClick={swap}>{blank ? 'Back to the original' : 'Try my own design'}</Bp>
      </div>
      <div className="sp-tray" role="group" aria-label="Shapes to drop into the drawing">
        <span className="mono">Drop in</span>
        {Object.keys(TRAY).map(k => (
          <button key={k} type="button" className="sp-chip" data-cur="DRAG" onPointerDown={e => tDown(e, k)} onClick={e => { if (!e.detail) drop(k, W / 2, H / 2); }}>
            <Chip k={k} />
          </button>
        ))}
        {items.length > 0 && <button type="button" className="sp-chip sp-clr" onClick={() => { setItems([]); setSel(null); }}>Clear</button>}
      </div>
      {ghost && createPortal(<div className="sp-ghost" style={{ left: ghost.x, top: ghost.y }}><Chip k={ghost.k} /></div>, document.body)}
      <figcaption className="mono">Drag the line to ship it. Sketch or drop orange shapes, then slide to build them.</figcaption>
    </figure>
  );
}
