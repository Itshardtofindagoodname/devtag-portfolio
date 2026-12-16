import { memo, useEffect, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { SKILLS, PROJECTS, EXPERIENCE } from '../lib/data.js';
import { gsap, $$, onView } from '../lib/fx.js';
import { RM, FINE } from '../lib/env.js';

/* Skills as a keyboard: a row per group, its name on the wide key at the start, each skill a keycap.
   Type the start of a skill to press its key; press (or tap) a key and the space bar says where I used it. */
const ICONS = ['#i-lang', '#i-ui', '#i-srv', '#i-ai', '#i-cloud', '#i-ease'];
const ENDS = ['⌫', '\\', '↵', '⇧', 'pg up', 'pg dn']; // the keys at the right end of each row
const ROWS = Object.entries(SKILLS).map(([g, list]) => [g, list.split(', ')]);
const ALL = ROWS.flatMap(([g, list]) => list.map(s => ({ s, g })));
const FN = ['esc', ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`)];

// where each skill shows up in my work: the projects that list it, and the jobs that mention it
const SEEN = Object.fromEntries(ALL.map(({ s }) => {
  const re = new RegExp(`(^|[^a-z])${s.split(' (')[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`, 'i');
  const where = [...EXPERIENCE.filter(r => re.test(r.points.join(' '))).map(r => r.short), ...PROJECTS.filter(p => re.test(p.stack.join(', '))).map(p => p.name)];
  return [s, [...new Set(where)]];
}));

function Skills() {
  const [buf, setBuf] = useState(''), [pick, setPick] = useState('');
  const board = useRef(null), t = useRef(0);
  const hits = buf ? ALL.filter(({ s }) => s.toLowerCase().startsWith(buf)).map(x => x.s) : [];
  const shown = pick || hits[0];

  // type-ahead: letters typed while the board is on screen press the keys they spell the start of
  useEffect(() => {
    const on = e => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (e.ctrlKey || e.metaKey || e.altKey || tag === 'input' || tag === 'textarea' || document.querySelector('.pal') || !/^[a-z.+#/-]$/i.test(e.key)) return;
      const r = board.current.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      setPick('');
      setBuf(b => b + e.key.toLowerCase());
      clearTimeout(t.current); t.current = setTimeout(() => setBuf(''), 1100);
    };
    addEventListener('keydown', on);
    return () => { removeEventListener('keydown', on); clearTimeout(t.current); };
  }, []);

  // the keys drop onto the board row by row
  useEffect(() => {
    if (RM) return;
    const caps = $$('.kc, .kmod, .kx', board.current);
    gsap.set(caps, { y: -14, opacity: 0 });
    onView(board.current, () => gsap.to(caps, { y: 0, opacity: 1, duration: .45, stagger: .012, ease: 'back.out(2.2)' }), 'top 82%');
  }, []);

  return (
    <Sheet id="s04" n="04" title="Skills" className="skills">
      <Wrap n="04" title="Skills">
        <header className="shead"><h2><span className="num">04</span><span className="scr">Skills</span></h2><p className="shead-sub">{ALL.length} skills in {ROWS.length} groups. {FINE ? 'Type the start of one, or press a key, to see where I used it.' : 'Tap a key to see where I used it.'}</p></header>
          <div className="keys" ref={board}>
            <div className="krow kfn" aria-hidden="true">{FN.map(k => <span className="kx" key={k}>{k}</span>)}</div>
            {ROWS.map(([g, list], i) => (
              <div className="krow" key={g} role="group" aria-label={g} style={{ '--row': i }}>
                <span className="kmod"><svg viewBox="0 0 24 24" aria-hidden="true"><use href={ICONS[i]} /></svg><b>{g}</b><small className="mono">{list.length}</small></span>
                {list.map(s => (
                  <button type="button" key={s} className={`kc${shown === s ? ' down' : hits.includes(s) ? ' sug' : ''}`} aria-pressed={pick === s} onClick={() => setPick(p => (p === s ? '' : s))}>{s}</button>
                ))}
                <span className="kx kend" aria-hidden="true">{ENDS[i]}</span>
              </div>
            ))}
            <div className="krow kbot">
              {['ctrl', 'fn', 'alt'].map(k => <span className="kx" key={k} aria-hidden="true">{k}</span>)}
              <span className={`kc kspace${shown ? ' lit' : ''}`} aria-live="polite">
                {shown ? <span><b>{shown}</b>{SEEN[shown].length ? ` · used in ${SEEN[shown].join(', ')}` : ` · ${ALL.find(x => x.s === shown).g}`}</span> : 'space for whatever comes next'}
              </span>
              {['alt', '←', '→'].map((k, j) => <span className="kx" key={j} aria-hidden="true">{k}</span>)}
            </div>
          </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Skills);
