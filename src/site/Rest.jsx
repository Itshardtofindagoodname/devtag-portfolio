import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { ACHIEVEMENTS, ADDR, EMAIL, EXPERIENCE, RESUME, SKILLS } from '../lib/data.js';
import Mark from './Mark.jsx';

// the number each role is known for, from the résumé
const METRIC = [['−32%', 'client First Contentful Paint'], ['~500', 'users on the CRM portal'], ['9', 'client projects shipped']];
const split = s => s.split(' · ');
const BRIEF = [
  ['Build LLM products end to end (RAG tools, chatbots, document Q&A) on LangChain, LangGraph, Pinecone and Qdrant.', 'Own the frontend of every company product, including JWT auth and real-time data interfaces.', 'Led SEO and GEO, ranking Raen AI #1 on Google for its main brand keyword.', 'Cut load time by 10% and client First Contentful Paint by 32%.'],
  ['Shipped a CRM web portal for 10 staff and about 500 users: parts ordering, repairs and scheduling.', 'Built a React Native Android app on Google Play: slot booking, live repair progress, invoices.', 'Led a 2-developer team through code review, planning and releases.'],
  ['Delivered web apps for 9 clients, businesses and NGOs, with React, Next.js, Node.js and MongoDB, from scoping to deployment.'],
];

export function Experience() {
  const [i, setI] = useState(0);
  const panel = useRef(null), tabs = useRef([]);
  const r = EXPERIENCE[i], [org, where] = split(r.org);

  useEffect(() => {
    if (RM || !panel.current) return;
    const t = gsap.fromTo(panel.current.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'expo.out' });
    return () => t.kill();
  }, [i]);

  // one role on the stage at a time: the list picks it, the arrow keys walk the list
  const key = e => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (i + d + EXPERIENCE.length) % EXPERIENCE.length;
    setI(n); tabs.current[n].focus();
  };

  return (
    <section id="s03" className="xp" data-sec aria-label="Experience">
      <div className="wrap">
        <h2 className="h">Experience</h2>
        <div className="xp-g">
          <div className="xp-tabs" role="tablist" aria-label="Roles" aria-orientation="vertical" onKeyDown={key}>
            {EXPERIENCE.map((x, n) => (
              <button key={x.when} type="button" role="tab" id={`xp-t${n}`} aria-selected={n === i} aria-controls="xp-p" tabIndex={n === i ? 0 : -1}
                ref={el => { tabs.current[n] = el; }} onClick={() => setI(n)}>
                <span className="xp-tt">{x.title}</span>
                <span className="xp-td">{x.when}</span>
              </button>
            ))}
          </div>
          <div className="xp-panel" id="xp-p" role="tabpanel" aria-labelledby={`xp-t${i}`}>
            <div ref={panel}>
              <h3>{r.title}</h3>
              <p className="role-org">{org}{where ? `, ${where}` : ''}</p>
              <ul>{BRIEF[i].map(p => <li key={p}>{p}</li>)}</ul>
              <p className="role-metric"><b>{METRIC[i][0]}</b><span>{METRIC[i][1]}</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="s04" className="stk" data-sec aria-label="Stack">
      <div className="wrap">
        <h2 className="h">Stack</h2>
        <dl className="skills">
          {Object.entries(SKILLS).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Recognition() {
  return (
    <section id="s05" className="rec" data-sec aria-label="Recognition">
      <div className="wrap">
        <h2 className="h">Recognition</h2>
        <ul className="wins">
          {ACHIEVEMENTS.map(([rev, year, event, result, note]) => (
            <li key={rev}>
              <b>{result || event}</b>
              <span>{result ? `${event}, ${year}` : ''}{note ? `${result ? '. ' : ''}${note}` : ''}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="s06" className="abt" data-sec aria-label="About">
      <div className="wrap abt-g">
        <h2 className="h">About</h2>
        <div className="abt-t">
          <p className="abt-lead">I started shipping client work in 2023, and since 2024 I do it full time at Raen AI in Dubai.</p>
          <p>B.Tech in Computer Science and Engineering (AI &amp; ML) from Asansol Engineering College, 2022 to 2026. From 2023 to 2026 I led DevSoc, an open-source student community that grew to 2,000+ members.</p>
          <p>Away from the keyboard: chess, PC games, horror films and books, and poetry, with a couple of published books. I design UIs too, and this site is one.</p>
        </div>
      </div>
    </section>
  );
}

export function Contact({ go }) {
  const rows = ADDR.filter(([k]) => ['Phone', 'GitHub', 'LinkedIn', 'Peerlist', 'Hugging Face'].includes(k));
  return (
    <section id="s07" className="ctc" data-sec aria-label="Contact">
      <div className="wrap">
        <h2 className="h">Say hello</h2>
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <ul className="addr">
          <li><span>Résumé</span><a className="lnk" href={RESUME} target="_blank" rel="noopener">Resume.pdf</a></li>
          {rows.map(([k, t, h]) => <li key={k}><span>{k}</span><a className="lnk" href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{t}</a></li>)}
        </ul>
        <footer className="foot">
          <Mark className="foot-mark" title="dt, the devtag.fun mark" />
          <p>Debarjun Thakur, West Bengal, India. The Pry and Tornedo numbers were measured on 13 Dec 2026.</p>
          <button type="button" className="lnk" onClick={go}>Plain version</button>
        </footer>
      </div>
    </section>
  );
}
