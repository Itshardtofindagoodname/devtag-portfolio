import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Globe from '../components/Globe.jsx';
import { ABOUT_LEAD, PARTS } from '../lib/data.js';
import { GEO } from '../lib/geo.js';

/* About as a globe with seven facts in orbit. The list and the satellites control each other. */

export default function About() {
  const [cur, setCur] = useState(1);
  const [touring, setTouring] = useState(false);
  const timer = useRef(0);

  const stop = () => { clearInterval(timer.current); setTouring(false); };
  const tour = () => {
    if (touring) { stop(); return; }
    setTouring(true); let n = 0; setCur(1);
    timer.current = setInterval(() => { n += 1; if (n >= PARTS.length) { stop(); return; } setCur(n + 1); }, 2600);
  };
  useEffect(() => () => clearInterval(timer.current), []);
  const pick = k => { if (touring) stop(); setCur(k); };

  return (
    <Sheet id="s01" n="01" title="About" className="about">
      <Wrap n="01" title="About">
        <div className="cols about-grid">
          <div className="about-copy">
            <header className="shead"><h2><span className="num">01</span><span className="scr">About</span></h2></header>
            <p className="lead">{ABOUT_LEAD}</p>
            <ol className="parts">
              {PARTS.map(p => (
                <li key={p.k} className={cur === p.k ? 'on' : ''}>
                  <button type="button" aria-expanded={cur === p.k} onClick={() => pick(p.k)} onPointerEnter={e => e.pointerType === 'mouse' && pick(p.k)}>
                    <b className="mono">{String(p.k).padStart(2, '0')}</b><span className="sk">{p.title}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {cur === p.k && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}>
                        {p.text}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
            <button type="button" className="chip-b study" onClick={tour}><span className="sk">{touring ? 'Stop the orbit' : 'Orbit all seven'}</span></button>
          </div>
          <figure className="globe-fig">
            <Globe cur={cur} onPick={pick} />
            <figcaption className="mono">Fig. 01 · Asansol to Dubai, {GEO.km.toLocaleString('en-IN')} km · drag to turn, tap a satellite</figcaption>
          </figure>
        </div>
      </Wrap>
    </Sheet>
  );
}
