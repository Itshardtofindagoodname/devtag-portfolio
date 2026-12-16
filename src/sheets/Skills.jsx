import { memo, useEffect, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { SKILLS } from '../lib/data.js';
import { gsap, $$, onView } from '../lib/fx.js';
import { RM, FINE } from '../lib/env.js';

/* Skills as a keyboard: each group is a row, its name the wide modifier key at the start, each
   skill a keycap. Typing a letter anywhere on the page presses the keys that start with it. */
const ICONS = ['#i-lang', '#i-ui', '#i-srv', '#i-ai', '#i-cloud', '#i-ease'];
const ROWS = Object.entries(SKILLS).map(([g, list]) => [g, list.split(', ')]);

function Skills() {
  const [hit, setHit] = useState('');
  const board = useRef(null);

  useEffect(() => {
    let t = 0;
    const on = e => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (e.ctrlKey || e.metaKey || e.altKey || tag === 'input' || tag === 'textarea' || !/^[a-z]$/i.test(e.key)) return;
      const r = board.current.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return; // only while the keyboard is on screen
      setHit(e.key.toLowerCase());
      clearTimeout(t); t = setTimeout(() => setHit(''), 650);
    };
    addEventListener('keydown', on);
    return () => { removeEventListener('keydown', on); clearTimeout(t); };
  }, []);

  // the keys drop onto the board row by row
  useEffect(() => {
    if (RM) return;
    const caps = $$('.kc, .kmod', board.current);
    gsap.set(caps, { y: -14, opacity: 0 });
    onView(board.current, () => gsap.to(caps, { y: 0, opacity: 1, duration: .45, stagger: .018, ease: 'back.out(2.2)' }), 'top 80%');
  }, []);

  return (
    <Sheet id="s04" n="04" title="Skills" className="skills">
      <Wrap n="04" title="Skills">
        <header className="shead"><h2><span className="num">04</span><span className="scr">Skills</span></h2><p className="note">{FINE ? 'press any letter' : 'tap a key'}<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14" /></svg></p></header>
        <div className="keys" ref={board}>
          {ROWS.map(([g, list], i) => (
            <div className="krow" key={g} role="group" aria-label={`${g}: ${list.join(', ')}`} style={{ '--row': i }}>
              <span className="kmod"><svg viewBox="0 0 24 24" aria-hidden="true"><use href={ICONS[i]} /></svg><b>{g}</b><small className="mono">{list.length}</small></span>
              <ul>
                {list.map(s => <li key={s}><kbd className={`kc${hit && s.toLowerCase().startsWith(hit) ? ' down' : ''}`}>{s}</kbd></li>)}
              </ul>
            </div>
          ))}
          <div className="krow kspace" aria-hidden="true"><span className="kc">space for whatever comes next</span></div>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Skills);
