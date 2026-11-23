import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Say from '../components/Say.jsx';
import Farewell from '../components/Farewell.jsx';
import { EMAIL } from '../lib/data.js';
import { gsap, onView } from '../lib/fx.js';
import { RM } from '../lib/env.js';

const KINDS = ['A website', 'A web app', 'An AI feature', 'A frontend audit', 'Something else'];
const ADDR = [
  ['Email', 'debarjunthakur020@gmail.com', 'mailto:debarjunthakur020@gmail.com'],
  ['Phone', '+91 9531724249', 'tel:+919531724249'],
  ['GitHub', 'debarjunthakur', 'https://github.com/debarjunthakur'],
  ['LinkedIn', 'debarjun-thakur', 'https://in.linkedin.com/in/debarjun-thakur'],
  ['Peerlist', 'debarjunthakur', 'https://peerlist.io/debarjunthakur'],
  ['Hugging Face', 'Itshardtofindagoodname', 'https://huggingface.co/Itshardtofindagoodname'],
  ['Website', 'devtag.fun', 'https://devtag.fun'],
];

// a line of handwriting: a pencil writes it left to right
function Handwrite({ children }) {
  const txt = useRef(null), tip = useRef(null);
  useEffect(() => {
    if (RM) { tip.current.style.display = 'none'; return; }
    const t = txt.current, p = tip.current, w = t.offsetWidth;
    gsap.set(t, { clipPath: 'inset(-20% 100% -20% 0)' }); gsap.set(p, { opacity: 0, x: 0 });
    onView(t, () => {
      gsap.set(p, { opacity: 1 });
      gsap.to(t, { clipPath: 'inset(-20% 0% -20% 0)', duration: 1.5, ease: 'none', delay: .2 });
      gsap.to(p, { x: w, duration: 1.5, ease: 'none', delay: .2, onComplete: () => gsap.to(p, { opacity: 0, duration: .3 }) });
    }, 'top 85%');
  }, []);
  return (
    <span className="hw">
      <span ref={txt}>{children}</span>
      <svg ref={tip} className="hw-p" viewBox="0 0 100 24" aria-hidden="true"><g transform="translate(2 16) rotate(-30)"><path d="M0 0L14 -4V4Z" /><path d="M14 -4H72V4H14Z" className="o" /><path d="M72 -4H82Q85 0 82 4H72Z" /></g></svg>
    </span>
  );
}

function Postmark({ date }) {
  return (
    <svg className="pm" viewBox="0 0 200 110" aria-hidden="true">
      <defs><path id="pm-arc" d="M60 55m-40 0a40 40 0 1 1 80 0a40 40 0 1 1 -80 0" /></defs>
      <circle cx="60" cy="55" r="48" /><circle cx="60" cy="55" r="30" />
      <text fontSize="9.5" letterSpacing="2.4"><textPath href="#pm-arc" startOffset="0">WEST BENGAL · INDIA · </textPath></text>
      <text x="60" y="52" textAnchor="middle" fontSize="11" fontWeight="700">{date[0]}</text><text x="60" y="66" textAnchor="middle" fontSize="9">{date[1]}</text>
      {[34, 48, 62, 76].map(y => <path key={y} d={`M112 ${y}Q126 ${y - 7} 140 ${y}T168 ${y}T196 ${y}`} />)}
    </svg>
  );
}

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '', kinds: [] });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const set = k => e => { setF(v => ({ ...v, [k]: e.target.value })); setErr(''); };
  const toggle = k => setF(v => ({ ...v, kinds: v.kinds.includes(k) ? v.kinds.filter(x => x !== k) : [...v.kinds, k] }));
  const body = () => `${f.msg.trim()}\n\n${f.kinds.length ? `About: ${f.kinds.join(', ')}\n` : ''}From: ${f.name.trim() || 'a visitor'} <${f.email.trim()}>`;
  const d = new Date(), date = [String(d.getDate()).padStart(2, '0') + ' ' + d.toLocaleString('en', { month: 'short' }).toUpperCase(), String(d.getFullYear())];
  const submit = e => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) { setErr('Add an email address so I can reply.'); return; }
    if (!f.msg.trim()) { setErr('Write a line or two about what you want to build.'); return; }
    setSent(true);
    setTimeout(() => { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project inquiry from ${f.name.trim() || 'devtag.fun'}`)}&body=${encodeURIComponent(body())}`; }, 1300);
  };
  const copy = () => navigator.clipboard?.writeText(`To: ${EMAIL}\n\n${body()}`).catch(() => {});

  return (
    <Sheet id="s06" n="06" title="Contact" className="contact">
      <Wrap n="06" title="Contact" notb>
        <header className="shead"><h2><span className="num">06</span><span className="scr">Contact</span></h2><p className="note">write back, I read everything</p></header>

        <motion.div className="post" initial={false} animate={{ rotate: sent ? .4 : -.9, y: sent ? -6 : 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
          <form className="post-l" onSubmit={submit} noValidate>
            <p className="post-k mono">Postcard · RFI-001 · Request for information</p>
            <h3 className="post-d"><Handwrite>Dear Debarjun,</Handwrite></h3>
            <label className="sr-only" htmlFor="pc-m">What do you want to build?</label>
            <textarea id="pc-m" className="lined" rows="5" value={f.msg} onChange={set('msg')} placeholder="I need a fast site with some motion…" />
            <fieldset className="kinds"><legend className="mono">It is about</legend>
              {KINDS.map(k => <label key={k} className={`kind ${f.kinds.includes(k) ? 'on' : ''}`}><input type="checkbox" checked={f.kinds.includes(k)} onChange={() => toggle(k)} /><span className="sk">{k}</span></label>)}
            </fieldset>
            <div className="from">
              <label className="fld"><span className="mono">From</span><input value={f.name} onChange={set('name')} autoComplete="name" placeholder="your name" /></label>
              <label className="fld"><span className="mono">Reply to</span><input type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@email.com" aria-invalid={!!err && !f.email} /></label>
            </div>
            <div className="rfi-f">
              <button type="submit" className="btn primary" data-mag>Post it</button>
              <p className="rfi-e mono" role="alert">{err}</p>
            </div>
            <AnimatePresence>
              {sent && (
                <motion.div className="post-done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="hand-big">On its way.</p>
                  <p className="mono">A draft opened in your mail app. Nothing there? <button type="button" onClick={copy} data-mag className="sk">Copy it instead</button> or <button type="button" onClick={() => setSent(false)} data-mag className="sk">write it again</button>.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          <div className="post-r">
            <div className="post-top">
              <div className="pstamp" aria-hidden="true">
                <svg viewBox="0 0 60 72"><rect x="3" y="3" width="54" height="66" /><path d="M14 52L34 22L50 12L44 30Z" /><path d="M14 52L11 59L19 55Z" className="o" /><text x="30" y="66" textAnchor="middle" fontSize="7" fontWeight="700">1 IDEA</text></svg>
              </div>
              <AnimatePresence>
                {sent && (
                  <motion.div className="pm-wrap" initial={{ scale: 2.4, opacity: 0, rotate: -24 }} animate={{ scale: 1, opacity: .92, rotate: -8 }} transition={{ type: 'spring', stiffness: 560, damping: 20 }}>
                    <Postmark date={date} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <ul className="addr">
              {ADDR.map(([k, t, h]) => (
                <li key={k}><span className="mono">{k}</span><a className="sk" href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener" data-mag>{t}</a></li>
              ))}
            </ul>
          </div>
        </motion.div>

        <Say />
      </Wrap>
      <Farewell />
    </Sheet>
  );
}
