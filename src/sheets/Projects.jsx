import { lazy, memo, Suspense, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Bp, { IC } from '../components/Bp.jsx';
import Arch from './Arch.jsx';
import { PROJECTS } from '../lib/data.js';

/* Sheet 03 as a test bench: pick a project, use a working cut-down copy of it in the rig,
   watch its workflow light up as you go, and lay the architecture drawing over it on demand. */

const PROTOS = [
  lazy(() => import('../protos/Pry.jsx')),
  lazy(() => import('../protos/Cairn.jsx')),
  lazy(() => import('../protos/Tornedo.jsx')),
  lazy(() => import('../protos/Hpt.jsx')),
  lazy(() => import('../protos/AniTerm.jsx')),
  lazy(() => import('../protos/Slash.jsx')),
  lazy(() => import('../protos/Dsa.jsx')),
];
const pad = n => String(n + 1).padStart(2, '0');

// shown while a prototype's code is still on its way
const Loading = ({ name }) => (
  <div className="rig-load" role="status">
    <span className="rig-dots" aria-hidden="true"><i /><i /><i /></span>
    <span className="mono">Setting up {name}…</span>
  </div>
);

function Projects() {
  const [cur, setCur] = useState(0);
  const [step, setStep] = useState(-1);
  const [arch, setArch] = useState(false);
  const [run, setRun] = useState(0); // bumping it remounts the prototype: reset
  const tabs = useRef([]);
  const p = PROJECTS[cur], Proto = PROTOS[cur];

  const pick = i => { if (i === cur) return; setCur(i); setStep(-1); setArch(false); };
  const onTabKey = e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const i = (cur + d + PROJECTS.length) % PROJECTS.length;
    pick(i); tabs.current[i]?.focus();
  };
  // a prototype reports how far through its workflow the visitor has got
  const onStep = n => setStep(s => Math.max(s, n));

  return (
    <Sheet id="s03" n="03" title="Projects" className="proj">
      <Wrap n="03" title="Projects">
        <header className="shead"><h2><span className="num">03</span><span className="scr">Projects</span></h2><p className="note">try them, right here<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14" /></svg></p></header>

        <div className="bench">
          <div className="bench-tabs" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onTabKey}>
            {PROJECTS.map((q, i) => (
              <button key={q.name} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`pt-${i}`} aria-controls="pt-panel"
                aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} className={i === cur ? 'on' : ''} onClick={() => pick(i)}>
                <b className="mono">{pad(i)}</b><span>{q.name === 'DSA in pure HTML + CSS' ? 'DSA in CSS' : q.name}</span>
              </button>
            ))}
          </div>

          <div className="bench-stage" role="tabpanel" id="pt-panel" aria-labelledby={`pt-${cur}`} key={cur}>
            <header className="bench-head">
              <div>
                <h3>{p.name}</h3>
                <p className="bench-blurb">{p.blurb}</p>
              </div>
              <div className="bench-links">
                {p.links.map(([t, href]) => <Bp key={href} icon={IC.out} href={href} target="_blank" rel="noopener" aria-label={`${p.name}: ${t}`}>{t}</Bp>)}
              </div>
            </header>

            <ol className="flow" aria-label={`${p.name} workflow`}>
              {p.flow.map((f, i) => (
                <li key={f} className={i <= step ? (i === step ? 'on now' : 'on') : ''} aria-current={i === step ? 'step' : undefined}>
                  <i className="mono">{i + 1}</i><span>{f}</span>
                </li>
              ))}
            </ol>

            <div className={`rig${arch ? ' arch-on' : ''}`}>
              <div className="rig-bar">
                <span className="mono rig-live"><i aria-hidden="true" />Live prototype</span>
                <span className="rig-acts">
                  <button type="button" className="rig-b" onClick={() => { setRun(r => r + 1); setStep(-1); }}>Reset</button>
                  <button type="button" className={`rig-b pri${arch ? ' on' : ''}`} aria-pressed={arch} onClick={() => setArch(a => !a)}>
                    {arch ? 'Back to prototype' : 'Architecture'}
                  </button>
                </span>
              </div>
              <div className="rig-body" inert={arch}>
                <Suspense fallback={<Loading name={p.name} />}>
                  <Proto key={run} onStep={onStep} />
                </Suspense>
              </div>
              {arch && <Arch i={cur} p={p} onClose={() => setArch(false)} />}
            </div>

            <dl className="limits">
              <div><dt className="mono">You can</dt><dd>{p.can.join(' · ')}</dd></div>
              <div><dt className="mono">Not here</dt><dd>{p.cant.join(' · ')}</dd></div>
            </dl>
          </div>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Projects);
