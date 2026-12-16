import { useEffect, useRef, useState } from 'react';
import { EXPERIENCE } from '../lib/data.js';
import { onView } from '../lib/fx.js';

/* Experience as a punched time card: one row per role, one slot per month, punched for every month
   worked. Point at (or tap) a column to read who I was working for that month. */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const Y0 = 2023, NOW = new Date(), YEARS = Array.from({ length: NOW.getFullYear() - Y0 + 1 }, (_, i) => Y0 + i);
const COLS = YEARS.length * 12, LAST = (NOW.getFullYear() - Y0) * 12 + NOW.getMonth();
const idx = ym => { const [y, m] = ym.split('-').map(Number); return (y - Y0) * 12 + m - 1; };
const ROWS = EXPERIENCE.map(r => ({ name: r.short, from: idx(r.span[0]), to: r.span[1] ? idx(r.span[1]) : LAST, live: !r.span[1] }));
const name = c => `${MON[c % 12]} ${Y0 + Math.floor(c / 12)}`;

export default function TimeCard() {
  const [col, setCol] = useState(LAST);
  const [row, setRow] = useState(0);
  const card = useRef(null);
  useEffect(() => { onView(card.current, () => card.current.classList.add('in'), 'top 80%'); }, []);

  // follow the role being read: its row lights up and the cursor jumps to its last month
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const i = +e.target.dataset.i;
      setRow(i); setCol(ROWS[i].to);
    }), { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.exp .role').forEach(r => io.observe(r));
    return () => io.disconnect();
  }, []);

  const pick = e => {
    const b = e.currentTarget.getBoundingClientRect();
    const c = Math.max(0, Math.min(COLS - 1, Math.floor((e.clientX - b.left) / b.width * COLS)));
    setCol(c);
    const k = ROWS.findIndex(r => c >= r.from && c <= r.to);
    if (k >= 0) setRow(k);
  };
  const key = e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); setCol(c => Math.max(0, Math.min(COLS - 1, c + d))); }
  };
  const at = ROWS.filter(r => col >= r.from && col <= r.to);

  return (
    <figure className="tcard" ref={card}>
      <header className="tc-head mono"><b>Time card</b><span>D. Thakur · {Y0}–{YEARS.at(-1)}</span></header>
      <div className="tc-years mono" aria-hidden="true" style={{ "--yn": YEARS.length }}>{YEARS.map(y => <span key={y}>{y}</span>)}</div>
      <div className="tc-body">
        {ROWS.map((r, i) => (
          <div className={`tc-row${i === row ? ' on' : ''}`} key={r.name}>
            <span className="tc-name mono">{r.name}</span>
            <span className="tc-n mono">{r.to - r.from + 1} mo</span>
            <div className="tc-slots" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${COLS},1fr)` }}>
              {Array.from({ length: COLS }, (_, c) => (
                <i key={c} className={c >= r.from && c <= r.to ? (r.live && c === r.to ? 'p live' : 'p') : c > LAST ? 'f' : ''} style={{ '--d': `${(c - r.from) * 12 + i * 90}ms` }} />
              ))}
            </div>
          </div>
        ))}
        <div className="tc-hit" role="slider" tabIndex={0} aria-label="Month on the time card" aria-valuemin={0} aria-valuemax={COLS - 1} aria-valuenow={col}
          aria-valuetext={`${name(col)}: ${at.map(r => r.name).join(' and ') || 'nothing punched'}`}
          onPointerMove={e => e.pointerType === 'mouse' && pick(e)} onPointerDown={pick} onKeyDown={key}>
          <i className="tc-cur" style={{ '--c': col, '--n': COLS }} />
        </div>
      </div>
      <figcaption className="tc-read mono" aria-live="polite">
        <b>{name(col)}</b>
        <span>{at.length ? at.map(r => r.name).join(' + ') : col > LAST ? 'not punched yet' : 'between jobs'}</span>
      </figcaption>
    </figure>
  );
}
