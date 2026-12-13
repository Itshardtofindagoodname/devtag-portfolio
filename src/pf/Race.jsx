import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { PRY_URL, RACE } from '../lib/data.js';

/* The measured save time of Pry and Git, played in real time: Pry stops at 0.84 s, Git keeps counting to 6.33 s. */
export default function Race({ delay = 0 }) {
  const root = useRef(null), tl = useRef(null);
  const [done, setDone] = useState(false);
  const { git, pry } = RACE;

  useEffect(() => {
    const q = gsap.utils.selector(root.current);
    const t = { git: q('[data-t=git]')[0], pry: q('[data-t=pry]')[0] };
    const set = (el, v) => { el.textContent = v.toFixed(2); };
    if (RM) { set(t.git, git); set(t.pry, pry); gsap.set(q('.pf-race-fill.pf-git'), { scaleX: 1 }); gsap.set(q('.pf-race-fill.pf-pry'), { scaleX: pry / git }); setDone(true); return; }
    const clock = { git: 0, pry: 0 };
    gsap.set(q('.pf-race-fill'), { scaleX: 0 });
    tl.current = gsap.timeline({ delay, paused: true, onComplete: () => setDone(true) })
      .fromTo(root.current, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .9, ease: 'expo.out' }, 0)
      .to(clock, { git, duration: git, ease: 'none', onUpdate: () => set(t.git, clock.git) }, .9)
      .to(q('.pf-race-fill.pf-git'), { scaleX: 1, duration: git, ease: 'none' }, .9)
      .to(clock, { pry, duration: pry, ease: 'none', onUpdate: () => set(t.pry, clock.pry) }, .9)
      .to(q('.pf-race-fill.pf-pry'), { scaleX: pry / git, duration: pry, ease: 'none' }, .9);
    tl.current.play();
    return () => tl.current && tl.current.kill();
  }, [delay, git, pry]);

  const again = () => { setDone(false); tl.current && tl.current.restart(); };

  return (
    <figure className="pf-race" ref={root} aria-label={`Measured first save of ${RACE.files} files: Pry ${pry} seconds, Git ${git} seconds`}>
      <figcaption className="pf-race-h">
        <span>pry save, git commit</span>
        <span>{RACE.files} files, {RACE.size}</span>
      </figcaption>
      <div className="pf-race-row"><b>Git</b><i className="pf-race-track"><i className="pf-race-fill pf-git" /></i><span className="pf-race-t"><em data-t="git">0.00</em> s</span></div>
      <div className="pf-race-row pf-pry"><b>Pry</b><i className="pf-race-track"><i className="pf-race-fill pf-pry" /></i><span className="pf-race-t"><em data-t="pry">0.00</em> s</span></div>
      <p className="pf-race-r" aria-live="polite">{done ? <><strong>{(git / pry).toFixed(1)}x faster.</strong> Played in real time.</> : <>Running in real time.</>}</p>
      <p className="pf-race-n">{RACE.env}. <a href={PRY_URL} target="_blank" rel="noopener">See the project</a>{!RM && <> · <button type="button" onClick={again} data-mag>Run again</button></>}</p>
    </figure>
  );
}
