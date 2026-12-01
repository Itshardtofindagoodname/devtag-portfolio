import { useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { pageTurn } from '../lib/curl.js';
import { swapPaper } from '../lib/paperSwap.js';
import { RM } from '../lib/env.js';
import Origami from './Origami.jsx';
import './switcher.css';

const VIEWS = [
  ['template', 'Template Sheet', 'Something if you wanna know me quick without much animations and designs'],
  ['finished', 'Finished Drawing', 'Something I really love to do, 2d designs with interesting and unique typography and animations'],
];

/* The full-screen choice of which version to read. The drawing sheets open it by turning their corner;
   the Template Sheet, which is no drawing, has a plain button. The chosen card grows into its page.
   greet: open the choice as the page loads; onStart then restarts the view so its entrance is seen */
export default function Switcher({ view, onPick, greet, onStart }) {
  const dlg = useRef(null), corner = useRef(null), greeting = useRef(greet), zooming = useRef(false);

  useLayoutEffect(() => {
    if (!greet || dlg.current.open) return;
    dlg.current.showModal();
    dlg.current.focus(); // not the Close button
  }, [greet]);

  const turn = () => {
    const k = corner.current.getBoundingClientRect(), ear = document.documentElement.clientWidth - k.left + k.top;
    const paper = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    pageTurn(() => dlg.current.showModal(), paper, Math.max(0, ear));
  };
  const reveal = () => swapPaper(() => dlg.current.showModal()); // a circle growing from the button

  const enter = v => {
    dlg.current.close();
    flushSync(() => {
      if (greeting.current) { greeting.current = false; onStart(); }
      if (v !== view) onPick(v);
    });
  };

  // a copy of the card grows to fill the screen, the page is swapped behind it, and it fades off
  const zoom = async v => {
    if (zooming.current) return;
    const card = dlg.current.querySelector(`.desk-${v}`);
    if (RM || !card.animate) return enter(v);
    zooming.current = true;
    const r = card.getBoundingClientRect(), veil = card.cloneNode(true);
    veil.classList.add('zooming');
    veil.setAttribute('aria-hidden', 'true');
    veil.tabIndex = -1;
    veil.style.cssText = `top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px`;
    dlg.current.append(veil);
    for (const part of veil.children) part.animate({ opacity: [1, 0] }, { duration: 280, fill: 'forwards' });
    try {
      await veil.animate({ top: '0px', left: '0px', width: '100vw', height: '100dvh' }, { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished;
      document.body.append(veil); // outlives the dialog
      enter(v);
      await veil.animate({ opacity: [1, 0] }, { duration: 500, delay: 180, fill: 'forwards' }).finished;
    } finally {
      veil.remove();
      zooming.current = false;
    }
  };
  const close = () => zoom(view);

  return (
    <>
      {view === 'template' ? (
        <button type="button" className="views-btn" onClick={reveal} aria-haspopup="dialog" aria-label="Choose a version of this site">Views</button>
      ) : (
        <button type="button" ref={corner} className="corner" onClick={turn} aria-label="Choose a version of this site" aria-haspopup="dialog">
          <span aria-hidden="true">2 views</span>
        </button>
      )}
      <dialog ref={dlg} tabIndex={-1} className="chooser" aria-labelledby="chooser-h" data-lenis-prevent onCancel={e => { e.preventDefault(); close(); }}>
        <header>
          <h2 id="chooser-h">Pick a sheet</h2>
          <button type="button" className="chooser-x" onClick={close}>Close</button>
        </header>
        <ul>
          {VIEWS.map(([k, name, sub], i) => {
            const here = k === view && !greeting.current; // on first load nobody has been anywhere yet
            return (
              <li key={k} style={{ '--i': i }}>
                <button type="button" className={`fold desk-${k}`} aria-current={here ? 'page' : undefined} onClick={() => zoom(k)}>
                  <span className="fold-art"><Origami id={k} /></span>
                  <span className="fold-text">
                    <span className="fold-name">{name}</span>
                    <span className="fold-sub">{sub}</span>
                    {here && <span className="fold-note">you are here</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </dialog>
    </>
  );
}
