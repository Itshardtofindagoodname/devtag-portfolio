import { memo, useEffect, useRef } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { ACHIEVEMENTS } from '../lib/data.js';
import { onView } from '../lib/fx.js';

/* Achievements as honour plates: each figure is drawn in outline, like the sheet numbers, and fills
   with ink when the plates come into view. The first plate shows its field: one dot per 100 teams. */
const DOTS = 500;

const Plate = ({ a: [rev, year, event, result, note, fig], i, big }) => (
  <article className={`hon${big ? ' big' : ''}`} style={{ '--i': i }}>
    <p className="hon-k mono"><span>{rev}</span>{year !== '—' && <span>{year}</span>}</p>
    <b className="hon-fig" aria-hidden="true">{fig}</b>
    <h3>{event}</h3>
    {result && <p className="hon-r mono">{result}</p>}
    <p className="hon-n">{note}.</p>
    {big && (
      <figure className="hon-field">
        <div className="hon-dots" aria-hidden="true">{Array.from({ length: DOTS }, (_, k) => <i key={k} style={{ '--k': k }} />)}</div>
        <figcaption className="mono">50,000+ teams · one dot is 100 teams · we were in the first one</figcaption>
      </figure>
    )}
  </article>
);

function Achievements() {
  const wall = useRef(null);
  useEffect(() => { onView(wall.current, () => wall.current.classList.add('in'), 'top 75%'); }, []);
  const [first, ...rest] = ACHIEVEMENTS;

  return (
    <Sheet id="s05" n="05" title="Achievements" className="ach">
      <Wrap n="05" title="Achievements">
        <header className="shead"><h2><span className="num">05</span><span className="scr">Achievements</span></h2><p className="shead-sub">Hackathons, contests and a community I grew.</p></header>
        <div className="honors" ref={wall}>
          <Plate a={first} i={0} big />
          <div className="hon-rest">{rest.map((a, i) => <Plate a={a} i={i + 1} key={a[0]} />)}</div>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Achievements);
