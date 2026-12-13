import { PROJECTS } from '../lib/data.js';
import { REPORTS } from './reports.js';
import Rich from '../components/Rich.jsx';

const ALSO = PROJECTS.filter(p => !REPORTS.some(r => r.name === p.name));

// bars are scaled against the biggest value in the group; GSAP grows them when they scroll into view
function Proof({ g }) {
  const max = Math.max(...g.rows.map(r => r[1]));
  return (
    <div className="pf-proof">
      <h4>{g.title} <span>({g.unit})</span></h4>
      {g.rows.map(([name, v, hl]) => (
        <div className={`pf-bar ${hl ? 'hl' : ''}`} key={name}>
          <span className="pf-bar-n">{name}</span>
          <i className="pf-bar-track"><i className="pf-bar-fill" data-bar style={{ '--w': Math.max(v / max, .012) }} /></i>
          <b data-count={v}>{v}</b>
        </div>
      ))}
    </div>
  );
}

export default function Work() {
  return (
    <section id="s01" className="pf-sec pf-work" data-pf aria-label="Work">
      <div className="pf-w">
        <header className="pf-h"><h2 data-reveal>Work</h2><p>Three projects, with what I decided and what I measured.</p></header>
        {REPORTS.map(r => (
          <article className="pf-rep" key={r.id} id={r.id}>
            <i className="pf-rep-rule" data-rule />
            <header className="pf-rep-h">
              <h3>{r.name}</h3>
              <p>{r.line}</p>
              <span className="pf-rep-l">{r.links.map(([t, h]) => <a key={h} className="pf-lnk" href={h} target="_blank" rel="noopener" data-mag>{t}</a>)}</span>
            </header>
            <div className="pf-rep-b">
              <div className="pf-rep-t">
                <h4>Problem</h4><p>{r.problem}</p>
                <h4>What I decided</h4>
                <ul>{r.decisions.map(d => <li key={d}><Rich text={d} /></li>)}</ul>
                {r.cost && <><h4>What it costs</h4><p><Rich text={r.cost} /></p></>}
              </div>
              <div className="pf-rep-p">
                {r.proof.map(g => <Proof g={g} key={g.title} />)}
                <dl className="pf-facts">{r.facts.map(([k, v]) => <div key={v}><dt data-count={/^\d+$/.test(k) ? k : undefined}>{k}</dt><dd>{v}</dd></div>)}</dl>
                {r.note && <p className="pf-note"><Rich text={r.note} /></p>}
                <ul className="pf-tags" aria-label="Stack">{r.stack.map(s => <li key={s}>{s}</li>)}</ul>
              </div>
            </div>
          </article>
        ))}
        <div className="pf-also">
          <h3>Also built</h3>
          <ul>
            {ALSO.map(p => (
              <li key={p.name}>
                <b>{p.name}</b><span>{p.sub}</span>
                <span className="pf-also-l">{p.links.map(([t, h]) => <a key={h} className="pf-lnk" href={h} target="_blank" rel="noopener" data-mag aria-label={`${p.name}: ${t}`}>{t}</a>)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
