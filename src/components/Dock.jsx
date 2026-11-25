import { useRef } from 'react';
import { LayoutGroup, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SHEETS } from '../lib/data.js';
import { useActive } from '../lib/active.js';
import { useUI } from '../lib/ui.jsx';
import { FINE, RM } from '../lib/env.js';

/* One-line pen icons, one per sheet. Same 1.4 stroke as the drawings. */
const ICON = [
  <path key="0" d="M3 20V11L12 4L21 11V20M3 20H21M9 20V14H15V20" />,
  <path key="1" d="M3 4H21V20H3ZM3 12H14M14 4V9M14 15V20M8 12V16" />,
  <path key="2" d="M5 3V21M5 6H12M5 12H17M5 18H10M5 3L3 5M5 21L3 19" />,
  <path key="3" d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5ZM4 7.5L12 12L20 7.5M12 12V21" />,
  <path key="4" d="M4 5H20M4 10H20M4 15H14M4 20H11M17 14V20M14 17H20" />,
  <path key="5" d="M8 4H16V10A4 4 0 0 1 8 10ZM8 6H5V8A3 3 0 0 0 8 11M16 6H19V8A3 3 0 0 1 16 11M12 14V18M8 20H16" />,
  <path key="6" d="M12 4a3 3 0 1 1 0 6a3 3 0 0 1 0-6ZM10 10C10 14 8 15 8 18H16C16 15 14 14 14 10M6 20H18" />,
  <path key="7" d="M4 5H20V16H11L7 20V16H4ZM10 9.5A2 2 0 1 1 12.4 11.4C12 11.7 12 12 12 12.6M12 14.3V14.4" />,
  <path key="8" d="M3 6H21V18H3ZM3 7L12 13L21 7" />,
];

function Item({ s, i, mx, active }) {
  const ref = useRef(null);
  // distance from the pointer to this item's centre drives its size (macOS-style swell)
  const d = useTransform(mx, v => {
    const r = ref.current?.getBoundingClientRect();
    return r ? v - (r.left + r.width / 2) : 999;
  });
  const size = useSpring(useTransform(d, [-130, 0, 130], [44, 68, 44]), { stiffness: 420, damping: 30, mass: .4 });
  return (
    <motion.a
      ref={ref} href={`#${s.id}`} data-mag aria-label={`Sheet ${s.n}, ${s.title}`}
      aria-current={active ? 'true' : undefined}
      className={`dock-i group relative grid place-items-center ${active ? 'text-or' : 'text-line'}`}
      style={FINE && !RM ? { width: size, height: size } : { width: 44, height: 44 }}
      whileTap={{ scale: .9 }}
    >
      <svg viewBox="0 0 24 24" className="h-[52%] w-[52%] fill-none stroke-current" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ICON[i]}</svg>
      <span className="dock-tip">
        <b>{s.n}</b> {s.title}
      </span>
      {active && <motion.i layoutId="dock-on" className="dock-on" transition={{ type: 'spring', stiffness: 500, damping: 34 }} />}
    </motion.a>
  );
}

export default function Dock() {
  const active = useActive();
  const { setPalette, toggleTerminal, terminal } = useUI();
  const mx = useMotionValue(-999);
  return (
    <motion.nav
      aria-label="Drawing index"
      className="dock"
      initial={RM ? false : { y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, type: 'spring', stiffness: 160, damping: 20 }}
      onPointerMove={e => e.pointerType === 'mouse' && mx.set(e.clientX)}
      onPointerLeave={() => mx.set(-999)}
    >
      <LayoutGroup>
        <ol className="flex items-end gap-1.5">
          {SHEETS.map((s, i) => <li key={s.id}><Item s={s} i={i} mx={mx} active={active === i} /></li>)}
        </ol>
      </LayoutGroup>
      <i className="mx-2 h-7 w-px self-center bg-hair" aria-hidden="true" />
      <button type="button" className="dock-b" data-mag onClick={() => setPalette(true)} aria-label="Open command palette">
        <kbd><span className="hidden sm:inline">Ctrl </span>K</kbd>
      </button>
      <button type="button" className={`dock-b ${terminal ? 'text-or' : ''}`} data-mag onClick={toggleTerminal} aria-label="Toggle terminal" aria-pressed={terminal}>
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5H21V19H3ZM7 10L10 12.5L7 15M12 15H17" /></svg>
      </button>
    </motion.nav>
  );
}
