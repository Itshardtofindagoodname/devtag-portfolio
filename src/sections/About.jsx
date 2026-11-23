import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Vitruvian, { PARTS } from '../components/Vitruvian.jsx';

/* About as a study of proportions. The list and the drawing control each other. */

export default function About() {
  const [cur, setCur] = useState(1);
  const [studying, setStudying] = useState(false);
  const timer = useRef(0);
  const [done, setDone] = useState(false); // flips once the pencil has finished the figure
  const onDone = useCallback(() => setDone(true), []);

  const stop = () => { clearInterval(timer.current); setStudying(false); };
  const study = () => {
    if (studying) { stop(); return; }
    setStudying(true); let n = 0; setCur(1);
    timer.current = setInterval(() => { n += 1; if (n >= PARTS.length) { stop(); return; } setCur(n + 1); }, 2600);
  };
  useEffect(() => () => clearInterval(timer.current), []);
  const pick = k => { if (studying) stop(); setCur(k); };

  return (
    <Sheet id="s01" n="01" title="About" className="about">
      <svg className="ghost" style={{ top: '6%', right: '-3%', width: 'min(380px,40vw)' }} aria-hidden="true"><use href="#g-stair" /></svg>
      <Wrap n="01" title="About">
        <div className="cols about-grid">
          <div className="about-copy">
            <header className="shead"><h2><span className="num">01</span><span className="scr">About</span></h2></header>
            <p className="lead">I ship real products: CRM portals, auth flows and real-time interfaces. Away from the keyboard I run a student developer community and compete at the national level.</p>
            <ol className="parts">
              {PARTS.map(p => (
                <li key={p.k} className={cur === p.k ? 'on' : ''}>
                  <button type="button" data-mag aria-expanded={cur === p.k} onClick={() => pick(p.k)} onPointerEnter={() => pick(p.k)}>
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
            <button type="button" className="chip-b study" data-mag onClick={study}><span className="sk">{studying ? 'Stop studying' : 'Study the whole figure'}</span></button>
          </div>
          <figure className="vit-fig">
            <Vitruvian cur={cur} onPick={pick} done={done} onDone={onDone} />
            <figcaption className="mono">Fig. 01 · Study of proportions · pencil on blueprint · point at a part</figcaption>
          </figure>
        </div>
      </Wrap>
    </Sheet>
  );
}
