import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { SKILLS, PROJECTS, EXPERIENCE } from '../lib/data.js';
import { gsap, $$, onView } from '../lib/fx.js';
import { RM, FINE } from '../lib/env.js';

/* Skills as a desk: a keyboard with a row per group (its name on the wide key at the start, each
   skill a keycap) and a monitor above it that suggests skills as you type. Typing anywhere while
   the desk is on screen goes to the monitor; tapping a keycap looks that skill up. */
const ICONS = ['#i-lang', '#i-ui', '#i-srv', '#i-ai', '#i-cloud', '#i-ease'];
const ENDS = ['⌫', '\\', '↵', '⇧', 'pg up', 'pg dn']; // the keys at the right end of each row; ⌫ and ↵ work
const ROWS = Object.entries(SKILLS).map(([g, list]) => [g, list.split(', ')]);
const ALL = ROWS.flatMap(([g, list]) => list.map(s => ({ s, g })));
const FN = ['esc', ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`)];

// where each skill shows up in my work: the projects that list it, and the jobs that mention it
const SEEN = Object.fromEntries(ALL.map(({ s }) => {
  const re = new RegExp(`(^|[^a-z])${s.split(' (')[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`, 'i');
  const where = [...EXPERIENCE.filter(r => re.test(r.points.join(' '))).map(r => r.short), ...PROJECTS.filter(p => re.test(p.stack.join(', '))).map(p => p.name)];
  return [s, [...new Set(where)]];
}));

const find = q => {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  const hits = ALL.filter(({ s }) => s.toLowerCase().includes(t));
  return [...hits.filter(({ s }) => s.toLowerCase().startsWith(t)), ...hits.filter(({ s }) => !s.toLowerCase().startsWith(t))].slice(0, 6);
};
const Mark = ({ s, q }) => {
  const i = s.toLowerCase().indexOf(q.trim().toLowerCase()), n = q.trim().length;
  return i < 0 || !n ? s : <>{s.slice(0, i)}<b>{s.slice(i, i + n)}</b>{s.slice(i + n)}</>;
};

function Skills() {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [tap, setTap] = useState('');
  const desk = useRef(null), board = useRef(null), live = useRef({});
  const list = useMemo(() => find(q), [q]);
  const pick = list[Math.min(sel, list.length - 1)];

  const type = v => { setQ(v); setSel(0); };
  const press = k => { setTap(k); clearTimeout(live.current.t); live.current.t = setTimeout(() => setTap(''), 160); };
  const move = d => list.length && setSel(i => (Math.min(i, list.length - 1) + d + list.length) % list.length);
  const enter = () => pick && type(pick.s);
  live.current = { ...live.current, q, move, enter };

  // keys typed anywhere on the page land on the monitor while the desk is on screen
  useEffect(() => {
    const on = e => {
      const tag = (e.target.tagName || '').toLowerCase(), { q, move, enter } = live.current;
      if (e.ctrlKey || e.metaKey || e.altKey || tag === 'input' || tag === 'textarea' || document.querySelector('.pal')) return;
      const r = desk.current.getBoundingClientRect();
      if (r.bottom < 80 || r.top > innerHeight - 80) return;
      const k = e.key;
      if (/^[a-z.+#/&-]$/i.test(k) || (k === ' ' && q)) type(q + k);
      else if (k === 'Backspace' && q) type(q.slice(0, -1));
      else if (k === 'Escape' && q) type('');
      else if ((k === 'ArrowDown' || k === 'ArrowUp') && q) move(k === 'ArrowDown' ? 1 : -1);
      else if (k === 'Enter' && q) enter();
      else return;
      e.preventDefault();
      press(k.length === 1 ? k.toLowerCase() : k);
    };
    addEventListener('keydown', on);
    return () => { removeEventListener('keydown', on); clearTimeout(live.current.t); };
  }, []);

  // the keys drop onto the board row by row
  useEffect(() => {
    if (RM) return;
    const caps = $$('.kc, .kmod, .kx', board.current);
    gsap.set(caps, { y: -14, opacity: 0 });
    onView(board.current, () => gsap.to(caps, { y: 0, opacity: 1, duration: .45, stagger: .012, ease: 'back.out(2.2)' }), 'top 82%');
  }, []);

  const onInput = e => {
    const k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); move(k === 'ArrowDown' ? 1 : -1); }
    else if (k === 'Enter') { e.preventDefault(); enter(); }
    else if (k === 'Escape' && q) { e.stopPropagation(); type(''); }
  };
  const hot = new Set(list.map(x => x.s));

  return (
    <Sheet id="s04" n="04" title="Skills" className="skills">
      <Wrap n="04" title="Skills">
        <header className="shead"><h2><span className="num">04</span><span className="scr">Skills</span></h2><p className="note">{FINE ? 'just start typing' : 'tap a key'}<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14" /></svg></p></header>
        <div className="desk" ref={desk}>
          <div className="mon">
            <div className="mon-screen">
              <p className="mon-bar mono"><span>~/skills</span><span>{ALL.length} skills · {ROWS.length} groups</span></p>
              <label className="mon-q mono">
                <span aria-hidden="true">find ›</span>
                <input value={q} onChange={e => type(e.target.value)} onKeyDown={onInput} placeholder={FINE ? 'start typing…' : 'type, or tap a key'} spellCheck="false" autoComplete="off"
                  role="combobox" aria-label="Search my skills" aria-expanded={list.length > 0} aria-controls="sk-sug" aria-activedescendant={pick ? `sk-${ALL.indexOf(pick)}` : undefined} />
              </label>
              <ul className="mon-sug" id="sk-sug" role="listbox" aria-label="Suggestions">
                {list.map(x => (
                  <li key={x.s} id={`sk-${ALL.indexOf(x)}`} role="option" aria-selected={x === pick} className={x === pick ? 'on' : ''} onPointerDown={e => { e.preventDefault(); type(x.s); }}>
                    <span className="mono"><Mark s={x.s} q={q} /></span><small>{x.g}</small>
                  </li>
                ))}
              </ul>
              <p className="mon-info" aria-live="polite">
                {pick ? <><b>{pick.s}</b> · {pick.g}{SEEN[pick.s].length ? <> · used in {SEEN[pick.s].join(', ')}</> : null}</>
                  : q ? <>nothing matches “{q}”. Yet.</> : <>Try <i>rea</i>, <i>lang</i> or <i>go</i>. ↑ ↓ to move, ↵ to pick.</>}
              </p>
            </div>
            <i className="mon-neck" aria-hidden="true" /><i className="mon-foot" aria-hidden="true" />
          </div>

          <div className="keys" ref={board}>
            <div className="krow kfn" aria-hidden="true">{FN.map(k => <span className={`kx${k === 'esc' && tap === 'Escape' ? ' down' : ''}`} key={k}>{k}</span>)}</div>
            {ROWS.map(([g, list], i) => (
              <div className="krow" key={g} role="group" aria-label={g} style={{ '--row': i }}>
                <span className="kmod"><svg viewBox="0 0 24 24" aria-hidden="true"><use href={ICONS[i]} /></svg><b>{g}</b><small className="mono">{list.length}</small></span>
                {list.map(s => (
                  <button type="button" key={s} className={`kc${pick?.s === s ? ' down' : hot.has(s) ? ' sug' : ''}`} onClick={() => type(s)}>{s}</button>
                ))}
                {i === 0 || i === 2
                  ? <button type="button" className={`kx kend${(i ? 'Enter' : 'Backspace') === tap ? ' down' : ''}`} aria-label={i ? 'Pick the suggestion' : 'Delete a letter'} onClick={() => (i ? enter() : type(q.slice(0, -1)))}>{ENDS[i]}</button>
                  : <span className="kx kend" aria-hidden="true">{ENDS[i]}</span>}
              </div>
            ))}
            <div className="krow kbot">
              {['ctrl', 'fn', 'alt'].map(k => <span className="kx" key={k} aria-hidden="true">{k}</span>)}
              <span className={`kc kspace${tap === ' ' ? ' down' : ''}`} aria-hidden="true">space for whatever comes next</span>
              <span className="kx" aria-hidden="true">alt</span>
              <span className="karrows">
                <button type="button" className={`kx${tap === 'ArrowUp' ? ' down' : ''}`} aria-label="Previous suggestion" onClick={() => move(-1)}>↑</button>
                <button type="button" className={`kx${tap === 'ArrowDown' ? ' down' : ''}`} aria-label="Next suggestion" onClick={() => move(1)}>↓</button>
              </span>
            </div>
          </div>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Skills);
