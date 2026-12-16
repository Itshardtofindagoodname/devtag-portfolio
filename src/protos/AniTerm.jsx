import { useEffect, useRef, useState } from 'react';
import { RM } from '../lib/env.js';

/* AniTerm, cut down: a prompt where typing throws sparks, deleting crumbles letters, themes
   recolour the window and the wallpaper can be ASCII art. A canvas stands in for the HLSL shader. */
const THEMES = {
  Whiteprint: ['#eef2fa', '#10205c', '#e4570c'],
  Blueprint: ['#1b3894', '#eef5ff', '#ff9f1c'],
  Ink: ['#0b1f5c', '#d6e8ff', '#ff9f1c'],
  Paper: ['#ffffff', '#000000', '#e4570c'],
};
const ART = `      .:-==-:.
    -+*#%%%%#*+-
   =#%@@@@@@@@%#=
   +%@@@@@@@@@@%+
    -*#%@@@@%#*-
      .:=++=:.`;
const REPLY = {
  'git status': 'On branch main · nothing to commit, working tree clean',
  ls: 'Documents  Downloads  projects  notes.txt',
  'aniterm uninstall': 'Effects, theme and wallpaper removed. Everything is back as it was.',
};
const FONT = '13px "JetBrains Mono", ui-monospace, monospace';

export default function AniTerm({ onStep }) {
  const [theme, setTheme] = useState('Blueprint');
  const [fx, setFx] = useState(true);
  const [wall, setWall] = useState(true);
  const [val, setVal] = useState('');
  const [log, setLog] = useState([['PS ~> ', 'type something, delete it, press Enter']]);
  const cv = useRef(null), input = useRef(null), parts = useRef([]), raf = useRef(0), first = useRef(true);
  const [bg, fg, ac] = THEMES[theme];

  const loop = () => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    parts.current = parts.current.filter(p => (p.life -= 1) > 0);
    parts.current.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += p.g;
      ctx.globalAlpha = Math.min(1, p.life / 24);
      ctx.fillStyle = p.c;
      if (p.ch) { ctx.font = FONT; ctx.fillText(p.ch, p.x, p.y); } else ctx.fillRect(p.x, p.y, p.s, p.s);
    });
    raf.current = parts.current.length ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf.current) raf.current = requestAnimationFrame(loop); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // size the canvas to its box, in device pixels
  useEffect(() => {
    const c = cv.current, fit = () => {
      const r = devicePixelRatio || 1, b = c.getBoundingClientRect();
      c.width = b.width * r; c.height = b.height * r;
      c.getContext('2d').setTransform(r, 0, 0, r, 0, 0);
    };
    fit(); const ro = new ResizeObserver(fit); ro.observe(c);
    return () => ro.disconnect();
  }, []);

  // where the caret is, inside the canvas
  const caret = upTo => {
    const el = input.current, c = cv.current, ctx = c.getContext('2d');
    ctx.font = FONT;
    const a = el.getBoundingClientRect(), b = c.getBoundingClientRect();
    return [a.left - b.left + 2 + Math.min(ctx.measureText(val.slice(0, upTo)).width, a.width - 4), a.top - b.top + a.height / 2];
  };
  const burst = (x, y, n, col, kind) => {
    if (!fx || RM) return;
    for (let i = 0; i < n; i++) {
      const a = kind === 'up' ? -Math.PI / 2 + (Math.random() - .5) * 2.2 : Math.random() * Math.PI * 2, v = 1 + Math.random() * 2.6;
      parts.current.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: kind === 'up' ? .09 : .16, s: 1.5 + Math.random() * 2, life: 30 + Math.random() * 24, c: Math.random() > .4 ? col : fg });
    }
    kick();
  };

  const change = e => {
    const next = e.target.value, el = e.target;
    if (first.current) { first.current = false; onStep(0); setTimeout(() => onStep(1), 140); setTimeout(() => onStep(2), 280); }
    if (next.length > val.length) {
      const [x, y] = caret(el.selectionStart - 1);
      burst(x + 6, y, 14, ac, 'up');
    } else if (next.length < val.length && fx && !RM) {
      // the deleted letters drop away as glyphs
      const [x, y] = caret(el.selectionStart);
      [...val.slice(el.selectionStart, el.selectionStart + val.length - next.length)].forEach((ch, i) =>
        parts.current.push({ x: x + i * 7.8, y: y + 4, vx: (Math.random() - .5) * 1.2, vy: -1.2, g: .22, life: 40, c: ac, ch }));
      burst(x, y, 8, fg, 'fall');
    }
    setVal(next);
  };
  const enter = e => {
    e.preventDefault();
    const cmd = val.trim();
    if (!cmd) return;
    const [x, y] = caret(val.length);
    burst(x, y, 34, ac, 'ring');
    if (cmd === 'aniterm uninstall') { setFx(false); setWall(false); setTheme('Paper'); }
    setLog(l => [...l.slice(-3), ['PS ~> ', cmd], ['', REPLY[cmd] || `ran “${cmd}” (a pretend shell: try git status or aniterm uninstall)`]]);
    setVal('');
  };
  const pickTheme = t => { setTheme(t); onStep(3); };

  return (
    <div className="pp aniterm">
      <div className="ani-win" style={{ '--a-bg': bg, '--a-fg': fg, '--a-ac': ac }} onClick={() => input.current?.focus()}>
        <div className="tw-bar mono"><i /><i /><i /><span>PowerShell · {theme}</span></div>
        <div className="ani-body mono">
          {wall && <pre className="ani-wall" aria-hidden="true">{ART}</pre>}
          {log.map(([p, s], i) => <p key={i}><b>{p}</b>{s}</p>)}
          <form className="ani-line" onSubmit={enter}>
            <label htmlFor="ani-in"><b>PS ~&gt;</b></label>
            <input id="ani-in" ref={input} value={val} onChange={change} autoComplete="off" spellCheck="false" autoCapitalize="off" placeholder="git status" />
          </form>
          <canvas ref={cv} className="ani-cv" aria-hidden="true" />
        </div>
      </div>
      <div className="pp-row">
        <span className="pp-k mono">Theme</span>
        {Object.keys(THEMES).map(t => (
          <button key={t} type="button" className={`pp-chip ani-sw${t === theme ? ' on' : ''}`} aria-pressed={t === theme} onClick={() => pickTheme(t)}>
            <i style={{ background: THEMES[t][0], borderColor: THEMES[t][2] }} />{t}
          </button>
        ))}
      </div>
      <div className="pp-row">
        <label className="pp-sw"><input type="checkbox" checked={fx} onChange={e => setFx(e.target.checked)} /><span>Effects</span></label>
        <label className="pp-sw"><input type="checkbox" checked={wall} onChange={e => setWall(e.target.checked)} /><span>ASCII wallpaper</span></label>
        {RM && <span className="mono pp-note">effects are off because your system asks for reduced motion</span>}
      </div>
    </div>
  );
}
