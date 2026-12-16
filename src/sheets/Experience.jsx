import { memo, useEffect, useRef } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import CareerGraph from '../components/CareerGraph.jsx';
import { EXPERIENCE, SKILLS } from '../lib/data.js';
import { gsap, $$, onView } from '../lib/fx.js';
import { RM } from '../lib/env.js';

// the skills each role's points mention, in the order the skills sheet lists them
const ALL = Object.values(SKILLS).flatMap(l => l.split(', ').map(s => s.split(' (')[0]));
const stackOf = r => ALL.filter(s => new RegExp(`(^|[^a-z])${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`, 'i').test(r.points.join(' ')));

function Experience() {
  const grid = useRef(null);

  // each role's figures count up from zero as the role comes into view
  useEffect(() => {
    if (RM) return;
    $$('.xfig b', grid.current).forEach(b => {
      const m = b.textContent.match(/^([#~]?)(\d+)(.*)$/);
      if (!m) return;
      const n = { v: 0 }, set = () => { b.textContent = m[1] + Math.round(n.v) + m[3]; };
      set();
      onView(b, () => gsap.to(n, { v: +m[2], duration: 1.1, ease: 'power2.out', onUpdate: set }), 'top 85%');
    });
  }, []);

  return (
    <Sheet id="s02" n="02" title="Experience" className="exp">
      <svg className="ghost" style={{ top: '14%', left: '-2%', width: 'min(220px,30vw)' }} aria-hidden="true"><use href="#g-win" /></svg>
      <Wrap n="02" title="Experience">
        <header className="shead"><h2><span className="num">02</span><span className="scr">Experience</span></h2><p className="shead-sub">Three roles since 2023, from freelance to leading a team.</p></header>
        <div className="exp-grid" ref={grid}>
          <div className="tl">
            <i className="tl-rule" />
            {EXPERIENCE.map((r, i) => (
              <article className="role" key={r.when} data-i={i}>
                <p className="when mono">{r.when}</p>
                <h3>{r.title}</h3>
                <p className="org">{r.org}</p>
                <dl className="xfigs">
                  {r.figs.map(([v, k]) => <div className="xfig" key={k}><dt className="mono">{k}</dt><dd><b>{v}</b></dd></div>)}
                </dl>
                <ul>
                  {r.points.map((p, i) => <li key={p}>{p}{r.note?.[0] === i && <span className="note">{r.note[1]}</span>}</li>)}
                </ul>
                <p className="xstack mono" aria-label="Stack">{stackOf(r).map(s => <span key={s}>{s}</span>)}</p>
              </article>
            ))}
          </div>
          <CareerGraph />
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Experience);
