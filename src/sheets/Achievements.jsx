import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';

function Achievements() {
  return (
    <Sheet id="s05" n="05" title="Achievements" className="ach">

  <svg className="ghost" style={{bottom:'8%',left:'-3%',width:'min(300px,34vw)'}} aria-hidden="true"><use href="#g-stair"/></svg>
  <Wrap n="05" title="Achievements">
    
    <header className="shead"><h2><span className="num">05</span><span className="scr">Achievements</span></h2><p className="note">revisions, marked up<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14"/></svg></p></header>
    <div className="revlog" role="table" aria-label="Revision log of achievements">
      <div className="lrow lhead mono" role="row"><span role="columnheader">Rev</span><span role="columnheader">Year</span><span role="columnheader">Event</span><span role="columnheader">Result</span></div>
      <div className="lrow" role="row"><span className="lr mono" role="cell">A</span><span className="ly mono" role="cell">2023</span><h3 className="le" role="cell">Smart India Hackathon</h3><p className="res" role="cell"><span className="cl sk">Runner-Up</span>Out of 2 lakh+ teams</p></div>
      <div className="lrow" role="row"><span className="lr mono" role="cell">B</span><span className="ly mono" role="cell">2023</span><h3 className="le" role="cell">AI Unite Hackathon</h3><p className="res" role="cell"><span className="cl sk">Top 5 nationally</span>With a Master’s scholarship and AI-track recognition</p></div>
      <div className="lrow" role="row"><span className="lr mono" role="cell">C</span><span className="ly mono" role="cell">2024</span><h3 className="le" role="cell">International Innovative Hardware Model Making Competition</h3><p className="res" role="cell"><span className="cl sk">Winner</span></p></div>
      <div className="lrow" role="row"><span className="lr mono" role="cell">D</span><span className="ly mono" role="cell">—</span><h3 className="le" role="cell">Other competitions</h3><p className="res" role="cell">10+ wins across software, AI and hardware</p></div>
      <div className="lrow" role="row"><span className="lr mono" role="cell">E</span><span className="ly mono" role="cell">—</span><h3 className="le" role="cell">Student developer community</h3><p className="res" role="cell">Lead, 3+ years</p></div>
    </div>
  </Wrap>

    </Sheet>
  );
}
export default memo(Achievements);
