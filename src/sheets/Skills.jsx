import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { SKILLS } from '../lib/data.js';

const ICONS = ['#i-lang', '#i-ui', '#i-srv', '#i-ai', '#i-cloud', '#i-ease', '#i-gauge'];
const pad = n => String(n).padStart(2, '0');

function Skills() {
  return (
    <Sheet id="s04" n="04" title="Skills" className="skills">

  <Wrap n="04" title="Skills">
    
    <header className="shead"><h2><span className="num">04</span><span className="scr">Skills</span></h2><p className="note">bill of materials<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14"/></svg></p></header>
    <div className="bom" role="table" aria-label="Bill of materials: skills by group">
      <div className="brow bhead mono" role="row"><span role="columnheader">Item</span><span role="columnheader">Group</span><span role="columnheader">Components</span><span role="columnheader">Qty</span></div>
      {Object.entries(SKILLS).map(([group, list], i) => {
        const items = list.split(', ');
        return (
          <div className="brow" role="row" key={group}>
            <span className="bi mono" role="cell">{pad(i + 1)}</span>
            <span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href={ICONS[i]} /></svg>{group}</span>
            <ul className="bc" role="cell">{items.map(s => <li key={s}>{s}</li>)}</ul>
            <span className="bq mono" role="cell">{pad(items.length)}</span>
          </div>
        );
      })}
      <div className="brow btotal mono" role="row"><span role="cell"></span><span role="cell">Total</span><span role="cell"></span><span className="bq" role="cell">{Object.values(SKILLS).join(', ').split(', ').length}</span></div>
    </div>
  </Wrap>

    </Sheet>
  );
}
export default memo(Skills);
