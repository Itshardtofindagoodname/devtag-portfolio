import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { pageTurn } from '../lib/curl.js';
import { RM } from '../lib/env.js';
import './switcher.css';

/* The way between the two versions: the drawing set turns its corner to the simplified sheet,
   and the simplified sheet unrolls the drawing paper back over itself. */
export default function Switcher({ view, onPick }) {
  const corner = useRef(null), unrolling = useRef(false);

  const turn = () => {
    const k = corner.current.getBoundingClientRect(), ear = document.documentElement.clientWidth - k.left + k.top;
    const paper = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    pageTurn(() => flushSync(() => onPick('template')), paper, Math.max(0, ear));
  };

  // the paper comes down behind the roll, the page is swapped underneath, then the cover fades off
  const unroll = async () => {
    if (unrolling.current) return;
    if (RM || !document.body.animate) return onPick('finished');
    unrolling.current = true;
    const cover = document.createElement('div');
    cover.className = 'unroll';
    cover.setAttribute('aria-hidden', 'true');
    cover.innerHTML = '<div class="unroll-sheet"></div><div class="unroll-roll"></div>';
    document.body.append(cover); // outside React, so it outlives the page swap
    const [sheet, roll] = cover.children;
    const timing = { duration: 1500, easing: 'cubic-bezier(.6,0,.35,1)', fill: 'forwards' };
    try {
      roll.animate({ translate: ['0 -72px', '0 100dvh'] }, timing);
      await sheet.animate({ clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'] }, timing).finished;
      flushSync(() => onPick('finished'));
      await cover.animate({ opacity: [1, 0] }, { duration: 500, delay: 180, fill: 'forwards' }).finished;
    } finally {
      cover.remove();
      unrolling.current = false;
    }
  };

  return view === 'template' ? (
    <button type="button" className="advanced-btn" onClick={unroll} aria-label="Design enthusiasts version of this site">Design Enthusiasts</button>
  ) : (
    <button type="button" ref={corner} className="corner" onClick={turn} aria-label="Recruiters version of this site">
      <span aria-hidden="true">Recruiters</span>
    </button>
  );
}
