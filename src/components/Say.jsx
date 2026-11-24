import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EMAIL } from '../lib/data.js';
import Bp, { IC } from './Bp.jsx';

const clock = () => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date());

// one-click email copy, plus the time where I am, so you know when a reply is likely
export default function Say() {
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(clock);
  useEffect(() => { const i = setInterval(() => setNow(clock()), 20000); return () => clearInterval(i); }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch { location.href = `mailto:${EMAIL}`; return; }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="say">
      <Bp pri icon={copied ? IC.check : IC.copy} data-mag onClick={copy} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? 'c' : 'e'} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: .18 }}>
            {copied ? 'Copied. Talk soon.' : 'Copy my email'}
          </motion.span>
        </AnimatePresence>
      </Bp>
      <p className="say-t mono"><b>{now}</b> in West Bengal, India</p>
    </div>
  );
}
