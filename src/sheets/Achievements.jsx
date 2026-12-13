import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { ACHIEVEMENTS } from '../lib/data.js';

function Achievements() {
  return (
    <Sheet id="s05" n="05" title="Achievements" className="ach">

  <svg className="ghost" style={{bottom:'8%',left:'-3%',width:'min(300px,34vw)'}} aria-hidden="true"><use href="#g-stair"/></svg>
  <Wrap n="05" title="Achievements">
    
    <header className="shead"><h2><span className="num">05</span><span className="scr">Achievements</span></h2><p className="note">revisions, marked up<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14"/></svg></p></header>
    <div className="revlog" role="table" aria-label="Revision log of achievements">
      <div className="lrow lhead mono" role="row"><span role="columnheader">Rev</span><span role="columnheader">Year</span><span role="columnheader">Event</span><span role="columnheader">Result</span></div>
      {ACHIEVEMENTS.map(([rev, year, event, result, note]) => (
        <div className="lrow" role="row" key={rev}>
          <span className="lr mono" role="cell">{rev}</span><span className="ly mono" role="cell">{year}</span><h3 className="le" role="cell">{event}</h3>
          <p className="res" role="cell">{result && <span className="cl sk">{result}</span>}{note}</p>
        </div>
      ))}
    </div>
  </Wrap>

    </Sheet>
  );
}
export default memo(Achievements);
