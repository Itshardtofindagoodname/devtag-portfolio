import { useEffect } from 'react';
import { FINE, RM } from '../lib/env.js';

// fixed drafting table: paper, parallax grid, a lamp that follows the pointer, grain
export default function Backdrop() {
  useEffect(() => {
    if (!FINE || RM) return;
    const r = document.documentElement;
    let raf = 0, x = 0, y = 0;
    const on = e => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; r.style.setProperty('--mx', x + 'px'); r.style.setProperty('--my', y + 'px'); });
    };
    addEventListener('pointermove', on, { passive: true });
    return () => removeEventListener('pointermove', on);
  }, []);
  return (
    <>
      <div className="paper" aria-hidden="true" />
      <div className="bgrid" aria-hidden="true" />
      <div className="lamp" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="prog" aria-hidden="true" />
      {!RM && <div className="roll" aria-hidden="true" />}
    </>
  );
}
