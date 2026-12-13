import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { PROJECTS } from '../lib/data.js';
import { lockScroll } from '../lib/scroll.js';
import Rich from '../components/Rich.jsx';
import { REPORTS } from './reports.js';

const ALSO = PROJECTS.filter(p => !REPORTS.some(r => r.name === p.name));
const fmt = v => (v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(2) : v.toFixed(1));

/* Bars scaled to the biggest row. Real-time bars (Pry) fill at the measured speed, so Git is still running when Pry has finished. */
function Bars({ g, realtime, replay, ctl, still }) {
  const root = useRef(null);
  const max = Math.max(...g.rows.map(r => r[1]));
  useEffect(() => {
    const q = gsap.utils.selector(root.current);
    const fills = q('.bar-fill'), nums = q('.bar-v');
    const set = (i, v) => { nums[i].textContent = fmt(v); };
    const final = () => { g.rows.forEach((r, i) => { set(i, r[1]); gsap.set(fills[i], { scaleX: r[1] / max }); }); };
    if (RM || still) { final(); return; }
    gsap.set(fills, { scaleX: 0 }); nums.forEach((n, i) => { n.textContent = fmt(0 * i); });
    let tl;
    const play = () => {
      tl && tl.kill();
      tl = gsap.timeline();
      g.rows.forEach((r, i) => {
        const o = { v: 0 };
        const dur = realtime ? r[1] : 1.1;
        tl.to(fills[i], { scaleX: r[1] / max, duration: dur, ease: realtime ? 'none' : 'power3.out' }, realtime ? 0 : i * .1)
          .to(o, { v: r[1], duration: dur, ease: realtime ? 'none' : 'power3.out', onUpdate: () => set(i, o.v) }, realtime ? 0 : i * .1);
      });
    };
    ctl.current = { play, final };
    return () => tl && tl.kill();
  }, [g, max, realtime, ctl, still]);

  return (
    <div className="bars" ref={root}>
      <p className="bars-t">{g.title}</p>
      {g.rows.map(([name, , hl]) => (
        <div className={`bar ${hl ? 'hl' : ''}`} key={name}>
          <span className="bar-n">{name}</span>
          <i className="bar-track"><i className="bar-fill" /></i>
          <b className="bar-v">0</b>
        </div>
      ))}
      {replay && !RM && <button type="button" className="bars-again" onClick={() => ctl.current && ctl.current.play()}>Run it again</button>}
    </div>
  );
}

function Frame({ m, refVideo }) {
  const [paused, setPaused] = useState(RM);
  const toggle = () => { const v = refVideo.current; if (!v) return; if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); } };
  return (
    <div className="frame">
      <div className="frame-in">
        {m.type === 'video'
          ? <video ref={refVideo} src={m.src} poster={m.poster} width={m.w} height={m.h} muted loop playsInline autoPlay={!RM} preload="metadata" aria-label={m.alt} />
          : <img src={m.src} alt={m.alt} width={m.w} height={m.h} loading="lazy" decoding="async" />}
      </div>
      {m.type === 'video' && <button type="button" className="frame-pp" onClick={toggle} aria-label={paused ? 'Play the recording' : 'Pause the recording'}>{paused ? 'Play' : 'Pause'}</button>}
    </div>
  );
}

function Panel({ p, ctl }) {
  if (p.type === 'bars') return <Bars g={p} realtime={p.unit === 's'} replay={p.replay} ctl={ctl} />;
  return <dl className="facts">{p.rows.map(([k, v]) => <div key={v}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

/* A sheet over the page with the full case: problem, decisions, what it costs, the measurements. */
function Notes({ r, onClose }) {
  const dlg = useRef(null), shut = useRef(null);
  const n = r.notes;
  useEffect(() => {
    const d = dlg.current; d.showModal(); lockScroll(true);
    if (!RM) gsap.fromTo(d, { xPercent: 6, opacity: 0 }, { xPercent: 0, opacity: 1, duration: .5, ease: 'expo.out' });
    shut.current = () => {
      const done = () => { lockScroll(false); d.close(); onClose(); };
      if (RM) done(); else gsap.to(d, { xPercent: 4, opacity: 0, duration: .3, ease: 'power3.in', onComplete: done });
    };
    const esc = e => { e.preventDefault(); shut.current(); };
    d.addEventListener('cancel', esc);
    return () => { d.removeEventListener('cancel', esc); lockScroll(false); };
  }, [onClose]);
  const ctl = useRef(null);
  return (
    <dialog ref={dlg} className="notes" aria-labelledby={`${r.id}-nt`} onClick={e => { if (e.target === dlg.current) shut.current(); }}>
      <div className="notes-in">
        <header>
          <h3 id={`${r.id}-nt`}>{r.name}</h3>
          <button type="button" className="btn" onClick={() => shut.current()}>Close</button>
        </header>
        <div className="notes-g">
          <div>
            <h4>Problem</h4><p>{n.problem}</p>
            <h4>What I decided</h4>
            <ul>{n.decisions.map(d => <li key={d}><Rich text={d} /></li>)}</ul>
            {n.cost && <><h4>What it costs</h4><p><Rich text={n.cost} /></p></>}
          </div>
          <div>
            {n.bars.map(g => <Bars key={g.title} g={g} ctl={ctl} still />)}
            <dl className="facts">{n.facts.map(([k, v]) => <div key={v}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {n.image && <img className="notes-img" src={n.image.src} alt={n.image.alt} width={n.image.w} height={n.image.h} loading="lazy" />}
            <p className="method"><Rich text={n.method} /></p>
            <ul className="tags" aria-label="Stack">{r.stack.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function Work() {
  const root = useRef(null), stack = useRef(null), ctls = useRef(REPORTS.map(() => ({ current: null })));
  const vids = useRef(REPORTS.map(() => ({ current: null })));
  const [open, setOpen] = useState(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const el = stack.current, posters = gsap.utils.toArray('.poster', el), n = posters.length;
      el.classList.add('is-pinned');
      gsap.set(posters.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(posters.slice(1).flatMap(p => gsap.utils.toArray('[data-in]', p)), { opacity: 0, y: 28 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${(n - 1) * 90}%`, pin: true, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true } });
      posters.slice(1).forEach((p, i) => {
        const at = i * 1.4;
        tl.to(p, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 }, at)
          .to(posters[i], { scale: .96, ease: 'none', duration: 1 }, at)
          .to(gsap.utils.toArray('[data-in]', p), { opacity: 1, y: 0, stagger: .08, duration: .5, ease: 'power2.out' }, at + .55)
          .call(() => ctls.current[i + 1].current && ctls.current[i + 1].current.play(), null, at + .8);
      });
      tl.to({}, { duration: .4 }); // a short hold on the last proof
      const first = ScrollTrigger.create({ trigger: el, start: 'top 55%', once: true, onEnter: () => ctls.current[0].current && ctls.current[0].current.play() });
      return () => { first.kill(); el.classList.remove('is-pinned'); };
    });
    mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
      const ts = REPORTS.map((_, i) => ScrollTrigger.create({ trigger: `#${REPORTS[i].id}`, start: 'top 75%', once: true, onEnter: () => ctls.current[i].current && ctls.current[i].current.play() }));
      return () => ts.forEach(t => t.kill());
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="s02" className="work" data-sec ref={root} aria-label="Work">
      <div className="stack" ref={stack}>
        {REPORTS.map((r, i) => (
          <article className={`poster p-${r.id}`} id={r.id} key={r.id} aria-labelledby={`${r.id}-t`}>
            <div className="wrap poster-in">
              <div className="poster-copy">
                <h2 id={`${r.id}-t`} data-in>{r.name}</h2>
                <p className="poster-line" data-in>{r.line}</p>
                <p className="poster-stat" data-in><b>{r.stat[0]}</b><span>{r.stat[1]}</span></p>
                <p className="poster-links" data-in>
                  <button type="button" className="btn solid" onClick={() => setOpen(r.id)}>Read the case notes</button>
                  {r.links.map(([t, h]) => <a key={h} className="lnk" href={h} target="_blank" rel="noopener">{t}</a>)}
                </p>
              </div>
              <div className="poster-art" data-in>
                <Frame m={r.media} refVideo={vids.current[i]} />
                <Panel p={r.panel} ctl={ctls.current[i]} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap also">
        <h3>Also built</h3>
        <ul>
          {ALSO.map(p => (
            <li key={p.name}>
              <b>{p.name}</b><span>{p.sub}</span>
              <span className="also-l">{p.links.map(([t, h]) => <a key={h} className="lnk" href={h} target="_blank" rel="noopener" aria-label={`${p.name}: ${t}`}>{t}</a>)}</span>
            </li>
          ))}
        </ul>
      </div>
      {open && <Notes r={REPORTS.find(r => r.id === open)} onClose={() => setOpen(null)} />}
    </section>
  );
}
