import { memo, useEffect, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { ACHIEVEMENTS } from '../lib/data.js';
import { onView } from '../lib/fx.js';
import { RM } from '../lib/env.js';

/* Achievements as a split-flap results board: when it comes into view every tile spins through
   letters and settles, row by row. Pick a row to read the story behind it. */
const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+#–';
const COLS = [['Year', 4], ['Event', 24], ['Result', 5]];
const ROWS = ACHIEVEMENTS.map(([, y, ev, , , fig]) => [y === '—' ? '' : y, ev, fig].map((t, i) => t.toUpperCase().padEnd(COLS[i][1]).slice(0, COLS[i][1])));
const settle = (r, c, j) => r * 5 + (c ? COLS.slice(0, c).reduce((n, [, w]) => n + w, 0) : 0) * .9 + j * .9 + 8;
const END = Math.ceil(settle(ROWS.length - 1, 2, 5)) + 1;

function Achievements() {
  const [tick, setTick] = useState(RM ? END : 0);
  const [open, setOpen] = useState(0);
  const board = useRef(null);

  useEffect(() => {
    if (RM) return;
    let id = 0;
    onView(board.current, () => { id = setInterval(() => setTick(t => (t >= END ? (clearInterval(id), t) : t + 1)), 45); }, 'top 78%');
    return () => clearInterval(id);
  }, []);

  const tile = (ch, r, c, j) => {
    const done = tick >= settle(r, c, j) || ch === ' ';
    const show = done ? ch : tick === 0 ? ' ' : CH[(tick * 7 + j * 13 + r * 5) % CH.length];
    return <i key={j} className={done && ch !== ' ' ? 'set' : ''}><span key={show}>{show}</span></i>;
  };

  return (
    <Sheet id="s05" n="05" title="Achievements" className="ach">
      <Wrap n="05" title="Achievements">
        <header className="shead"><h2><span className="num">05</span><span className="scr">Achievements</span></h2><p className="note">pick a row<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14" /></svg></p></header>
        <div className="flapb" ref={board}>
          <p className="fb-top mono" aria-hidden="true"><span>Results</span><span>{ACHIEVEMENTS.length} entries</span></p>
          <div className="fb-head mono" aria-hidden="true">{COLS.map(([k]) => <span key={k}>{k}</span>)}</div>
          <ul className="fb-rows">
            {ACHIEVEMENTS.map(([rev, year, event, result, note], r) => (
              <li key={rev} className={open === r ? 'on' : ''}>
                <button type="button" aria-expanded={open === r} onClick={() => setOpen(o => (o === r ? -1 : r))}>
                  <span className="sr-only">{event}{year !== '—' ? `, ${year}` : ''}{result ? `: ${result}` : ''}</span>
                  {ROWS[r].map((t, c) => <span className={`fb-cell c${c}`} key={c} aria-hidden="true">{[...t].map((ch, j) => tile(ch, r, c, j))}</span>)}
                </button>
                {open === r && <p className="fb-note">{result && <b>{result}. </b>}{note}.</p>}
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Achievements);
