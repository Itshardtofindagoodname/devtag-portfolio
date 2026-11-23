import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EMAIL, LINKS, PAPERS, RESUME, SHEETS } from '../lib/data.js';
import { scrollToId } from '../lib/scroll.js';
import { useUI } from '../lib/ui.jsx';
import { $$ } from '../lib/fx.js';

export const explodeAll = () => $$('.fig-art').forEach(a => a.classList.add('is-open'));

export default function Palette() {
  const { palette, setPalette, setTerminal, setPaper, paper } = useUI();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const close = () => setPalette(false);

  const cmds = useMemo(() => [
    ...SHEETS.map(s => ({ g: 'Go to', t: `Sheet ${s.n} · ${s.title}`, k: String(+s.n), run: () => scrollToId('#' + s.id) })),
    { g: 'Play', t: 'Open the terminal', run: () => setTerminal(true) },
    { g: 'Play', t: 'Explode every project drawing', run: () => { scrollToId('#s03'); setTimeout(explodeAll, 900); } },
    { g: 'Play', t: 'Redraw the hero sketch', run: () => { scrollToId('#s00'); setTimeout(() => dispatchEvent(new Event('hero:replay')), 700); } },
    ...PAPERS.map(([id, name]) => ({ g: 'Paper', t: `${name}${paper === id ? ' (current)' : ''}`, run: () => setPaper(id) })),
    { g: 'Open', t: 'Download résumé', run: () => open(RESUME, '_blank', 'noopener') },
    { g: 'Open', t: `Email ${EMAIL}`, run: () => { location.href = `mailto:${EMAIL}`; } },
    ...LINKS.map(([n, u]) => ({ g: 'Open', t: n, run: () => open(u, '_blank', 'noopener') })),
  ], [paper, setPaper, setTerminal]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? cmds.filter(c => (c.g + ' ' + c.t).toLowerCase().includes(s)) : cmds;
  }, [q, cmds]);

  useEffect(() => {
    const on = e => {
      const tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'textarea';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(v => !v); return; }
      if (e.key === 'Escape') { setPalette(false); return; }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[0-6]$/.test(e.key)) scrollToId('#s0' + e.key);
      if (e.key === '`') setTerminal(v => !v);
    };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, [setPalette, setTerminal]);

  useEffect(() => { if (palette) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 30); } }, [palette]);
  useEffect(() => setSel(0), [q]);

  const go = c => { if (!c) return; close(); setTimeout(c.run, 120); };
  const onKey = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => (s + 1) % list.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => (s - 1 + list.length) % list.length); }
    else if (e.key === 'Enter') go(list[sel]);
  };

  return (
    <AnimatePresence>
      {palette && (
        <motion.div className="pal-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }} onMouseDown={e => e.target === e.currentTarget && close()}>
          <motion.div
            role="dialog" aria-modal="true" aria-label="Command palette" className="pal"
            initial={{ y: -24, scale: .96, clipPath: 'inset(0 0 100% 0)' }} animate={{ y: 0, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ y: -12, scale: .98, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <span className="font-mono text-xs text-or">&gt;</span>
              <input ref={input} value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKey} placeholder="Jump to a sheet, switch the paper, open a link"
                aria-label="Search commands" className="w-full bg-transparent font-mono text-sm text-ink outline-none placeholder:text-dim" />
              <kbd className="font-mono text-[10px] text-dim">Esc</kbd>
            </div>
            <ul className="max-h-[52vh] overflow-y-auto py-2" role="listbox">
              {list.length === 0 && <li className="px-5 py-6 font-mono text-xs text-dim">Nothing matches “{q}”. Try “projects” or “paper”.</li>}
              {list.map((c, i) => (
                <li key={c.g + c.t} role="option" aria-selected={i === sel}>
                  <button type="button" onMouseMove={() => setSel(i)} onClick={() => go(c)} className={`pal-r ${i === sel ? 'on' : ''}`}>
                    <span className="w-14 text-left font-mono text-[10px] text-dim">{c.g}</span>
                    <span className="flex-1 text-left">{c.t}</span>
                    {c.k && <kbd className="font-mono text-[10px] text-dim">{c.k}</kbd>}
                  </button>
                </li>
              ))}
            </ul>
            <p className="border-t border-hair px-5 py-3 font-mono text-[10px] text-dim">Up/down to move · Enter to run · 0–6 jumps to a sheet from anywhere · ` opens the terminal</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
