import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { EMAIL, LINKS, PAPERS, PROJECTS, RESUME, SHEETS, SKILLS } from '../lib/data.js';
import { useUI } from '../lib/ui.jsx';
import { explodeAll } from './Palette.jsx';
import { scrollToId } from '../lib/scroll.js';

const HELP = [
  ['about', 'who is this'], ['ls', 'list the sheets'], ['cd <n>', 'jump to a sheet'], ['projects', 'the seven figures'],
  ['skills', 'bill of materials'], ['contact', 'where to find me'], ['resume', 'open the résumé'],
  ['paper [name]', 'change the paper'], ['explode', 'pull the drawings apart'], ['clear', 'wipe the screen'], ['exit', 'close'],
];

const L = (c, extra = {}) => ({ c, ...extra });

function run(raw, ui) {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  const a = args.join(' ').toLowerCase();
  switch ((cmd || '').toLowerCase()) {
    case '': return [];
    case 'help': case '?': return HELP.map(([k, d]) => L(`  ${k.padEnd(14)}${d}`));
    case 'about': case 'whoami': return [L('Debarjun Thakur: frontend developer and AI systems builder.'), L('West Bengal, India. Working globally. Frontend at Raen AI, Dubai, UAE.')];
    case 'ls': return SHEETS.map(s => L(`  ${s.n}  ${s.title}`, { href: '#' + s.id }));
    case 'cd': case 'goto': {
      const s = SHEETS.find(x => x.n === a.padStart(2, '0') || x.title.toLowerCase().startsWith(a));
      if (!s) return [L(`cd: no such sheet “${a}”. Try ls.`, { err: true })];
      scrollToId('#' + s.id); return [L(`→ sheet ${s.n}, ${s.title}`)];
    }
    case 'projects': return PROJECTS.flatMap(({ name: n, sub: d }) => [L(`  ${n}`, { href: '#s03' }), L(`    ${d}`, { dim: true })]);
    case 'skills': return Object.entries(SKILLS).flatMap(([k, v]) => [L(`  ${k}`), L(`    ${v}`, { dim: true })]);
    case 'contact': return [L(`  email    ${EMAIL}`, { href: `mailto:${EMAIL}` }), ...LINKS.map(([n, u]) => L(`  ${n.toLowerCase().padEnd(9)}${u.replace('https://', '')}`, { href: u }))];
    case 'resume': open(RESUME, '_blank', 'noopener'); return [L('opening Resume.pdf …')];
    case 'paper': {
      const p = PAPERS.find(x => x[0] === a || x[1].toLowerCase() === a);
      if (!a) return [L(`  now: ${ui.paper}. options: ${PAPERS.map(x => x[0]).join(', ')}`)];
      if (!p) return [L(`paper: unknown stock “${a}”.`, { err: true })];
      ui.setPaper(p[0]); return [L(`paper set to ${p[0]}`)];
    }
    case 'explode': scrollToId('#s03'); setTimeout(explodeAll, 900); return [L('pulling the drawings apart …')];
    case 'clear': return null;
    case 'exit': case 'quit': ui.setTerminal(false); return [];
    case 'sudo': return [L('Permission granted. Debarjun is available for work.'), L(`  ${EMAIL}`, { href: `mailto:${EMAIL}` })];
    case 'hi': case 'hello': return [L('Hello. Type help to see what I understand.')];
    default: return [L(`${cmd}: command not found. Type help.`, { err: true })];
  }
}

export default function Terminal() {
  const ui = useUI();
  const { terminal, setTerminal } = ui;
  const [lines, setLines] = useState([L('Debarjun Thakur terminal. Type help, or try: sudo hire me')]);
  const [val, setVal] = useState('');
  const hist = useRef([]), hi = useRef(-1), out = useRef(null), inp = useRef(null);
  const drag = useDragControls();

  useEffect(() => { if (terminal) setTimeout(() => inp.current?.focus(), 250); }, [terminal]);
  useEffect(() => { out.current?.scrollTo({ top: out.current.scrollHeight }); }, [lines]);
  useEffect(() => {
    if (!terminal) return;
    const on = e => e.key === 'Escape' && setTerminal(false);
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, [terminal, setTerminal]);

  const submit = e => {
    e.preventDefault();
    const r = run(val, ui);
    hist.current.unshift(val); hi.current = -1;
    setLines(r === null ? [] : [...lines, L(`$ ${val}`, { cmd: true }), ...r]);
    setVal('');
  };
  const onKey = e => {
    if (e.key === 'ArrowUp') { e.preventDefault(); hi.current = Math.min(hist.current.length - 1, hi.current + 1); setVal(hist.current[hi.current] ?? ''); }
    if (e.key === 'ArrowDown') { e.preventDefault(); hi.current = Math.max(-1, hi.current - 1); setVal(hist.current[hi.current] ?? ''); }
  };

  return (
    <AnimatePresence>
      {terminal && (
        <motion.section
          role="dialog" aria-label="Terminal" className="term"
          drag dragControls={drag} dragListener={false} dragMomentum={false} dragElastic={.08}
          initial={{ opacity: 0, y: 40, scale: .9, rotate: 1.5 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, y: 30, scale: .94 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        >
          <header className="term-h" onPointerDown={e => drag.start(e)}>
            <span className="font-mono text-[11px] text-dim">dt@devtag.fun ~ sheet 00</span>
            <button type="button" onClick={() => setTerminal(false)} aria-label="Close terminal" data-mag className="font-mono text-xs text-dim hover:text-or">close</button>
          </header>
          <div ref={out} data-lenis-prevent className="term-o" onClick={() => inp.current?.focus()}>
            {lines.map((l, i) => {
              const cls = l.err || l.cmd ? 'text-or' : l.dim ? 'text-dim' : 'text-ink';
              return l.href
                ? <a key={i} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener" className={`block whitespace-pre-wrap underline decoration-hair underline-offset-4 hover:text-or ${cls}`}>{l.c}</a>
                : <p key={i} className={`whitespace-pre-wrap ${cls}`}>{l.c}</p>;
            })}
          </div>
          <form onSubmit={submit} className="term-i">
            <span className="text-or">$</span>
            <input ref={inp} value={val} onChange={e => setVal(e.target.value)} onKeyDown={onKey} spellCheck={false} autoComplete="off"
              aria-label="Terminal input" className="w-full bg-transparent text-ink outline-none" />
          </form>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
