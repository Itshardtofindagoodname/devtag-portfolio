import { ACHIEVEMENTS, ADDR, EMAIL, EXPERIENCE, RESUME, SKILLS } from '../lib/data.js';
import Mark from './Mark.jsx';

export function Experience() {
  return (
    <section id="s02" className="pf-sec pf-exp" data-pf aria-label="Experience">
      <div className="pf-w">
        <header className="pf-h"><h2 data-reveal>Experience</h2></header>
        <ol className="pf-roles">
          {EXPERIENCE.map(r => (
            <li className="pf-role" key={r.when}>
              <i className="pf-rep-rule" data-rule />
              <p className="pf-role-when">{r.when}</p>
              <div>
                <h3>{r.title}</h3>
                <p className="pf-role-org">{r.org}</p>
                <ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="s03" className="pf-sec pf-stack" data-pf aria-label="Stack">
      <div className="pf-w">
        <header className="pf-h"><h2 data-reveal>Stack</h2><p>What I work with, and where it has been recognised.</p></header>
        <div className="pf-stack-g">
          <dl className="pf-skills">
            {Object.entries(SKILLS).map(([k, v]) => <div key={k}><i className="pf-rep-rule" data-rule /><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <ul className="pf-wins">
            {ACHIEVEMENTS.map(([rev, year, event, result, note]) => (
              <li key={rev}>
                <i className="pf-rep-rule" data-rule />
                <b>{result || event}</b>
                <span>{result ? `${event}, ${year}` : ''}{note ? `${result ? '. ' : ''}${note}` : ''}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="s04" className="pf-sec pf-about" data-pf aria-label="About">
      <div className="pf-w">
        <header className="pf-h"><h2 data-reveal>About</h2></header>
        <div className="pf-about-g">
          <p className="pf-about-lead">I build the whole product: the interface, the API and the model behind it. I started shipping client work in 2023, and since 2024 I have been doing it full time at Raen AI.</p>
          <div className="pf-about-s">
            <p>B.Tech in Computer Science and Engineering (AI &amp; ML) from Asansol Engineering College, 2022 to 2026. From 2023 to 2026 I led DevSoc, an open-source student community that grew to 2,000+ members.</p>
            <p>Away from the keyboard: chess, PC games, horror films and books, and poetry, with a couple of published books. I design UIs too, and this site is one.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const rows = ADDR.filter(([k]) => ['Phone', 'GitHub', 'LinkedIn', 'Peerlist', 'Hugging Face'].includes(k));
  return (
    <section id="s05" className="pf-sec pf-contact" data-pf aria-label="Contact">
      <div className="pf-w">
        <header className="pf-h"><h2 data-reveal>Contact</h2></header>
        <a className="pf-mail" href={`mailto:${EMAIL}`} data-mag>{EMAIL}</a>
        <ul className="pf-addr">
          <li><i className="pf-rep-rule" data-rule /><span>Résumé</span><a className="pf-lnk" href={RESUME} target="_blank" rel="noopener" data-mag>Resume.pdf</a></li>
          {rows.map(([k, t, h]) => <li key={k}><i className="pf-rep-rule" data-rule /><span>{k}</span><a className="pf-lnk" href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} data-mag>{t}</a></li>)}
        </ul>
        <footer className="pf-foot">
          <Mark className="pf-foot-mark" title="dt, the devtag.fun mark" />
          <p>Debarjun Thakur, West Bengal, India. Built with React and GSAP. The Pry and Tornedo numbers were measured on 13 Dec 2026.</p>
        </footer>
      </div>
    </section>
  );
}
