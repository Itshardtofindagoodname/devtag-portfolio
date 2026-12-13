import { useEffect, useRef, useState } from 'react';
import Rich from '../components/Rich.jsx';
import { ABOUT_LEAD, ACHIEVEMENTS, ADDR, EMAIL, EXPERIENCE, FAQ, HIGHLIGHTS, INTRO, LINKS, OUTSIDE, PARTS, PROJECTS, RESUME, SKILLS } from '../lib/data.js';
import './template.css';

const SECTIONS = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Skills'],
  ['achievements', 'Achievements'], ['outside', 'Outside tech'], ['faq', 'FAQ'], ['contact', 'Contact'],
];
const REACH = [['Email', `mailto:${EMAIL}`], ...LINKS.filter(([n]) => n !== 'Projects')];

const out = href => (href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {});
const A = ({ href, className = 'tpl-link', children }) => <a className={className} href={href} {...out(href)}>{children}</a>;

// a boxed row: the title in its own column, the content beside it
const Part = ({ id, children }) => {
  const i = SECTIONS.findIndex(s => s[0] === id);
  return (
    <section id={`t-${id}`} data-d={id}>
      <h2><span className="tpl-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{SECTIONS[i][1]}</h2>
      <div className="tpl-con">{children}</div>
    </section>
  );
};

// the name, letter by letter: they rise once, and thin out under the pointer
const word = (w, at) => (
  <span className="w" aria-hidden="true">{[...w].map((c, i) => <span key={i} style={{ '--i': at + i }}>{c}</span>)}</span>
);

/* The quick read for recruiters: one framed sheet of boxes and rules, text only. */
export default function Template({ go }) {
  const [cur, setCur] = useState('hello');
  const nav = useRef(null);

  useEffect(() => {
    // the section crossing the upper part of the screen marks the nav link
    const onScroll = () => {
      const marks = [...document.querySelectorAll('.tpl [data-d]')];
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const hit = end ? marks.at(-1) : marks.filter(s => s.getBoundingClientRect().top <= innerHeight * .4).at(-1);
      setCur(hit ? hit.dataset.d : 'hello');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    // each section's orange rule runs out the first time it is seen
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.tpl section').forEach(s => io.observe(s));
    return () => { removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  // on narrow screens the nav scrolls sideways: keep the current link in sight
  useEffect(() => {
    const ul = nav.current, a = ul.querySelector('[aria-current]');
    ul.scrollTo({ left: a ? a.offsetLeft - ul.clientWidth / 2 + a.clientWidth / 2 : 0 });
  }, [cur]);

  const now = EXPERIENCE[0];

  return (
    <div className="tpl">
      <a className="tpl-skip" href="#t-main">Skip to content</a>
      <p className="tpl-note">Same portfolio, just stripped of all the animations for a quick look<button type="button" className="tpl-switch" onClick={go}>Illustrated version</button></p>
      <nav className="tpl-nav" aria-label="Sections">
        <a className="tpl-mark" href="#t-main">Debarjun</a>
        <ul ref={nav}>
          {SECTIONS.map(([id, name]) => <li key={id}><a href={`#t-${id}`} aria-current={cur === id ? 'location' : undefined}>{name}</a></li>)}
        </ul>
        <A href={RESUME} className="tpl-btn small">Resume</A>
      </nav>

      <main id="t-main">
        <header data-d="hello">
          <h1 aria-label="Debarjun Thakur">{word('Debarjun', 0)} {word('Thakur', 8)}</h1>
          <div className="tpl-id">
            <div>
              <p className="tpl-role">{INTRO.role}</p>
              <p className="tpl-intro">{INTRO.tag}</p>
              <p className="tpl-ctas">
                <a className="tpl-btn solid" href="#t-projects">View projects</a>
                <A href={RESUME} className="tpl-btn">Download resume</A>
              </p>
            </div>
            <dl>
              <div><dt>Now</dt><dd>{now.title}, {now.org}</dd></div>
              <div><dt>Based in</dt><dd>{INTRO.loc}</dd></div>
              <div><dt>Reach me</dt><dd className="tpl-reach">{REACH.map(([n, href]) => <A key={n} href={href}>{n}</A>)}</dd></div>
            </dl>
          </div>
          <ul className="tpl-facts" aria-label="Highlights">{HIGHLIGHTS.map(([big, small]) => <li key={big}><b>{big}</b><span>{small}</span></li>)}</ul>
        </header>

        <Part id="about">
          <p className="tpl-lead">{ABOUT_LEAD}</p>
          <ul className="tpl-rows">{PARTS.map(p => <li key={p.k}><b>{p.title}</b><span>{p.text}</span></li>)}</ul>
        </Part>

        <Part id="experience">
          {EXPERIENCE.map(r => (
            <article key={r.when} className="tpl-job">
              <h3>{r.title}</h3>
              <p className="tpl-meta">{r.org}</p>
              <p className="tpl-when">{r.when}</p>
              <ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </Part>

        <Part id="projects">
          <div className="tpl-cells">
            {PROJECTS.map(p => (
              <article key={p.name}>
                <div className="tpl-head">
                  <h3>{p.name}</h3>
                  {p.links.map(([t, href]) => <A key={href} className="tpl-btn small" href={href}>{t}</A>)}
                </div>
                <p><b>{p.sub}</b></p>
                {p.cs
                  ? <dl className="tpl-cs">{p.cs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Rich text={v} /></dd></div>)}</dl>
                  : <p className="tpl-small"><Rich text={p.text} /></p>}
                <ul className="tpl-tags" aria-label={p.label}>{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
              </article>
            ))}
          </div>
        </Part>

        <Part id="skills">
          <ul className="tpl-rows">
            {Object.entries(SKILLS).map(([k, v]) => <li key={k}><b>{k}</b><ul className="tpl-tags">{v.split(', ').map(s => <li key={s}>{s}</li>)}</ul></li>)}
          </ul>
        </Part>

        <Part id="achievements">
          <ul className="tpl-rows">{ACHIEVEMENTS.map(([rev, year, event, result, note]) => (
            <li key={rev}>
              <b>{result || (year === '—' ? event : year)}</b>
              <span>{result ? <>{event}, {year}{note && `. ${note}`}</> : note}</span>
            </li>
          ))}</ul>
        </Part>

        <Part id="outside">
          <div className="tpl-cells">{OUTSIDE.map(o => <article key={o.title}><h3>{o.title}</h3><p className="tpl-small">{o.text}</p></article>)}</div>
        </Part>

        <Part id="faq">
          {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </Part>

        <Part id="contact">
          <ul className="tpl-cells tpl-contact">{ADDR.map(([k, t, href]) => <li key={k}><a href={href} {...out(href)}><span>{k}</span><b>{t}</b></a></li>)}</ul>
        </Part>

        <footer>
          <p>Thanks for reading.</p>
          <a className="tpl-link" href="#t-main">Back to top</a>
        </footer>
      </main>
    </div>
  );
}
