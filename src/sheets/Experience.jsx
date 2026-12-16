import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import TimeCard from '../components/TimeCard.jsx';
import { EXPERIENCE } from '../lib/data.js';

function Experience() {
  return (
    <Sheet id="s02" n="02" title="Experience" className="exp">
      <svg className="ghost" style={{ top: '14%', left: '-2%', width: 'min(220px,30vw)' }} aria-hidden="true"><use href="#g-win" /></svg>
      <Wrap n="02" title="Experience">
        <header className="shead"><h2><span className="num">02</span><span className="scr">Experience</span></h2></header>
        <div className="exp-grid">
          <div className="tl">
            <i className="tl-rule" />
            {EXPERIENCE.map(r => (
              <article className="role" key={r.when}>
                <p className="when mono">{r.when}</p>
                <h3>{r.title}</h3>
                <p className="org">{r.org}</p>
                <ul>
                  {r.points.map((p, i) => <li key={p}>{p}{r.note?.[0] === i && <span className="note">{r.note[1]}</span>}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <TimeCard />
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Experience);
