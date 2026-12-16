import { memo, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { ACHIEVEMENTS } from '../lib/data.js';

/* Achievements as a sheet of postage stamps, one per win, its figure printed big. Pick one and it is
   postmarked, and its story is written on the postcard beside the sheet. */
const Postmark = ({ year }) => (
  <svg className="pmark" viewBox="0 0 120 80" aria-hidden="true">
    <defs><path id="pm-arc" d="M22 40A24 24 0 1 1 70 40A24 24 0 1 1 22 40" /></defs>
    <circle cx="46" cy="40" r="30" /><circle cx="46" cy="40" r="19" />
    <text><textPath href="#pm-arc" startOffset="3%">DEVTAG.FUN · RECEIVED ·</textPath></text>
    <text className="pm-y" x="46" y="44" textAnchor="middle">{year === '—' ? 'ON GOING' : year}</text>
    <path d="M78 26C86 21 92 31 100 26S112 21 118 26M78 40C86 35 92 45 100 40S112 35 118 40M78 54C86 49 92 59 100 54S112 49 118 54" />
  </svg>
);

function Achievements() {
  const [cur, setCur] = useState(0);
  const [rev, year, event, result, note, fig] = ACHIEVEMENTS[cur];

  return (
    <Sheet id="s05" n="05" title="Achievements" className="ach">
      <Wrap n="05" title="Achievements">
        <header className="shead"><h2><span className="num">05</span><span className="scr">Achievements</span></h2><p className="note">pick a stamp<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14" /></svg></p></header>
        <div className="ach-board">
          <ul className="pstamps" aria-label="Achievements">
            {ACHIEVEMENTS.map(([r, y, ev, res, , f], i) => (
              <li key={r} style={{ '--tilt': `${[-2, 1.5, -1, 2, -1.5][i % 5]}deg` }}>
                <button type="button" className={`pstamp${i % 2 ? ' inv' : ''}${cur === i ? ' on' : ''}`} aria-pressed={cur === i} onClick={() => setCur(i)}>
                  <span className="st-in">
                    <span className="st-top mono"><span>{r}</span><span>{y === '—' ? '' : y}</span></span>
                    <b className="st-fig">{f}</b>
                    <span className="st-ev">{ev}</span>
                    {res && <span className="st-res mono">{res}</span>}
                  </span>
                  {cur === i && <Postmark year={y} />}
                </button>
              </li>
            ))}
          </ul>
          <article className="ach-card" key={cur} aria-live="polite">
            <div className="card-msg">
              <p className="mono card-k">Rev {rev}{year !== '—' && ` · ${year}`}</p>
              <h3>{event}</h3>
              <p className="card-txt">{result && <>{result}. </>}{note}.</p>
            </div>
            <div className="card-to" aria-hidden="true">
              <span className="card-mini"><b>{fig}</b></span>
              <i /><i /><i />
              <span className="card-addr">to: whoever is hiring</span>
            </div>
          </article>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Achievements);
