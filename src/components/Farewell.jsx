import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { scrollToId } from '../lib/scroll.js';
import { RM } from '../lib/env.js';

const BYE = [['See you soon', 'English'], ['আবার দেখা হবে', 'Bengali'], ['फिर मिलेंगे', 'Hindi'], ['نراك قريبا', 'Arabic']];

// the sign-off at the end of the set: says goodbye in the languages of the places on the map
export default function Farewell() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const box = useRef(null);
  // each phrase is shrunk, if it has to be, until it fits its line (Hindi and Bengali run long)
  const fit = () => {
    const s = box.current && box.current.firstElementChild; if (!s) return;
    s.style.fontSize = '';
    const k = box.current.clientWidth / s.scrollWidth;
    if (k < 1) s.style.fontSize = `${(k * 0.94).toFixed(3)}em`;
  };
  useLayoutEffect(() => { fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (RM || hold) return;
    const t = setInterval(() => setI(v => (v + 1) % BYE.length), 2600);
    return () => clearInterval(t);
  }, [hold]);
  return (
    <footer className="bye" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <p className="bye-k mono">That was the whole drawing set. Thanks for reading it.</p>
      <div className="bye-w" ref={box} aria-label="See you soon" role="img">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={i} className="sk on" aria-hidden="true" onAnimationStart={fit} initial={{ y: '60%', opacity: 0, rotate: 2 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: '-60%', opacity: 0, rotate: -2 }} transition={{ duration: .4, ease: [.2, .8, .2, 1] }}>
            {BYE[i][0]}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="bye-r mono">
        <span>{BYE[i][1]} · © 2026 devtag.fun · Debarjun Thakur</span>
        <button type="button" data-mag onClick={() => scrollToId('#s00')}><span className="sk">Back to the title block</span></button>
      </div>
    </footer>
  );
}
