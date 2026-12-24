import { useEffect, useRef, useState } from 'react';
import { RM } from '../lib/env.js';
import { letterDiff } from '../lib/letters.js';

/* ffs, cut down: an input box whose letters glitch in, dissolve and scramble while the real text sits
   in the input at once, commands as blocks with a time and an exit code, and files that open beside the
   shell. CSS animations stand in for the WGSL shader. */
const START = ['git log --oneline', 'ls', 'claude "open the report"', 'ffs show notes.md', 'ffs theme ffs-dark'];
const FILES = ['report.pdf', 'notes.md'];
const THEMES = ['ffs-light', 'ffs-dark'];

// what a command prints: its output, how long it says it took, its exit code
const answer = line => {
  const [bin, sub, arg] = line.split(/\s+/);
  if (bin === 'git' && sub === 'log') return { out: ['825a873 the readme covers ffs remote and pinned folders', '2ebcc11 an Android app for the sessions, files and pages of ffs', 'c674964 2.0.1, the sidebar opens at the left or the right'], took: '162ms' };
  if (bin === 'ls') return { files: FILES, took: '38ms' };
  if (bin === 'claude') return { out: ['Called ffs', '● report.pdf is open in the preview next to this conversation.'], took: '4.1s', show: 'report.pdf' };
  if (line === 'help') return { out: ['ls · git log · claude "open the report" · ffs show <file> · ffs theme <name> · clear'], took: '9ms' };
  if (bin === 'ffs' && sub === 'show') return FILES.includes(arg) ? { took: '21ms', show: arg } : { out: [`There is no file or address ${arg || ''}`], took: '19ms', exit: 1 };
  if (bin === 'ffs' && sub === 'theme') return THEMES.includes(arg) ? { took: '17ms', theme: arg } : { out: [`Choose one of: ${THEMES.join(', ')}`], took: '16ms', exit: 1 };
  return { out: [`${bin}: not in this demo shell, try help`], took: '12ms', exit: 127 };
};

const Preview = ({ name, onClose }) => (
  <aside className="ffs-pv" aria-label={`Preview of ${name}`}>
    <header><b>{name}</b><button type="button" onClick={onClose} aria-label="Close the preview">×</button></header>
    {name === 'notes.md'
      ? <div className="ffs-doc"><h4>Notes</h4><p>ffs stands for “for fun’s sake”.</p><ul><li>Markdown opens in the font of the terminal</li><li>The preview follows changes of the file</li></ul></div>
      : <div className="ffs-doc"><h4>Orbit, December passes</h4><p>A sample report</p><div className="ffs-bars" aria-hidden="true">{[62, 80, 48, 92, 70, 58, 98, 74, 55, 86].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>}
  </aside>
);

export default function Ffs({ onStep }) {
  const [theme, setTheme] = useState('ffs-light');
  const [fx, setFx] = useState(true);
  const [val, setVal] = useState('');
  const [letters, setLetters] = useState([]);
  const [ghosts, setGhosts] = useState([]); // deleted letters on their way out
  const [blocks, setBlocks] = useState([]);
  const [show, setShow] = useState(null);
  const [scroll, setScroll] = useState(0);
  const id = useRef(0), past = useRef([]), back = useRef(0), input = useRef(null), out = useRef(null);
  const moves = fx && !RM;

  useEffect(() => { const o = out.current; o.scrollTop = o.scrollHeight; }, [blocks]);

  const hint = val && [...past.current, ...START].find(c => c.startsWith(val) && c !== val);

  // every change of the text goes through here: the input gets it at once, the letters catch up
  const put = (next, kind) => {
    const { at, gone, come } = letterDiff(val, next);
    setVal(next);
    setLetters(ls => ls.toSpliced(at, gone.length, ...come.split('').map((ch, i) => ({ id: ++id.current, ch, kind, i }))));
    if (moves && gone) setGhosts(gs => [...gs, ...gone.split('').map((ch, i) => ({ id: ++id.current, ch, col: at + i }))]);
  };
  const open = name => { setShow(name); onStep(3); };
  const run = text => {
    const line = text.trim();
    setVal(''); setLetters([]); back.current = 0;
    if (!line) return;
    past.current = [line, ...past.current.filter(c => c !== line)];
    if (line === 'clear') { setBlocks([]); return; }
    const a = answer(line);
    setBlocks(bs => [...bs.slice(-11), { id: ++id.current, line, ...a }]);
    onStep(0); onStep(1); onStep(2);
    if (a.theme) setTheme(a.theme);
    if (a.show) open(a.show);
  };
  const key = e => {
    const end = e.target.selectionStart === val.length && e.target.selectionEnd === val.length;
    if (hint && end && !e.shiftKey && ['Tab', 'ArrowRight', 'End'].includes(e.key)) { e.preventDefault(); put(hint, 'scramble'); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      back.current = Math.max(0, Math.min(past.current.length, back.current + (e.key === 'ArrowUp' ? 1 : -1)));
      put(past.current[back.current - 1] || '', 'wipe');
    }
  };
  const fold = b => setBlocks(bs => bs.map(x => (x.id === b.id ? { ...x, shut: !x.shut } : x)));

  return (
    <div className="pp">
      <div className={`ffs ${theme}`}>
        <div className="ffs-top">
          <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" /><path d="M16 12H24V28H16ZM40 20H52V28H40ZM12 36H20A12 9 0 0 0 44 36H52A20 17 0 0 1 12 36Z" /></svg>
          <b>bash</b><span>~/orbit</span><span className="ffs-br">main</span>
        </div>
        <div className={`ffs-panes${show ? ' two' : ''}`}>
          <div className="ffs-pane mono">
            <div className="ffs-out" ref={out} aria-live="polite" data-lenis-prevent>
              {!blocks.length && <p className="ffs-dim">Type a command and delete it again. Tab completes, ↑ brings back the last one, Enter runs it.</p>}
              {blocks.map(b => (
                <div key={b.id} className={`ffs-block${b.exit ? ' bad' : ''}`}>
                  <button type="button" className="ffs-fold" aria-expanded={!b.shut} aria-label={`Output of ${b.line}`} onClick={() => fold(b)} />
                  <p className="ffs-cmd"><span>{b.line}</span><small>{b.exit ? `exit ${b.exit} · ` : ''}{b.took}</small></p>
                  {!b.shut && b.out?.map(l => <p key={l}>{l}</p>)}
                  {!b.shut && b.files && <p>{b.files.map(f => <button key={f} type="button" className="ffs-file" onClick={() => open(f)}>{f}</button>)}</p>}
                </div>
              ))}
            </div>
            <form className="ffs-in" onSubmit={e => { e.preventDefault(); run(val); }}>
              <label htmlFor="ffs-c" aria-label="Command">&gt;</label>
              <div className="ffs-text">
                <div className="ffs-letters" aria-hidden="true" style={{ translate: `${-scroll}px 0` }}>
                  {letters.map(l => <span key={l.id} className={moves ? `fx-${l.kind}` : undefined} style={{ '--i': l.i }}>{l.ch}</span>)}
                  {hint && <span className="ffs-hint">{hint.slice(val.length)}</span>}
                  {ghosts.map(g => <i key={g.id} style={{ left: `${g.col}ch` }} onAnimationEnd={() => setGhosts(gs => gs.filter(x => x.id !== g.id))}>{g.ch}</i>)}
                </div>
                <input id="ffs-c" ref={input} value={val} onChange={e => { put(e.target.value, 'glitch'); onStep(0); }} onKeyDown={key} onScroll={e => setScroll(e.target.scrollLeft)}
                  autoComplete="off" spellCheck="false" autoCapitalize="off" placeholder="git log" />
              </div>
            </form>
          </div>
          {show && <Preview key={show} name={show} onClose={() => setShow(null)} />}
        </div>
      </div>
      <div className="pp-row">
        {START.map(s => <button key={s} type="button" className="pp-chip" onClick={() => run(s)}>{s}</button>)}
      </div>
      <div className="pp-row">
        <label className="pp-sw"><input type="checkbox" checked={fx} onChange={e => { setFx(e.target.checked); setGhosts([]); }} /><span>Text effects</span></label>
        {RM && <span className="mono pp-note">effects are off because your system asks for reduced motion</span>}
      </div>
    </div>
  );
}
