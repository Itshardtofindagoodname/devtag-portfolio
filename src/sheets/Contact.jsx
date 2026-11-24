import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Say from '../components/Say.jsx';
import Farewell from '../components/Farewell.jsx';
import Hand from '../components/Hand.jsx';
import { EMAIL } from '../lib/data.js';
import { gsap } from '../lib/fx.js';
import { RM } from '../lib/env.js';

const ADDR = [
  ['Email', 'debarjunthakur020@gmail.com', `mailto:${EMAIL}`],
  ['Phone', '+91 9531724249', 'tel:+919531724249'],
  ['GitHub', 'debarjunthakur', 'https://github.com/debarjunthakur'],
  ['LinkedIn', 'debarjun-thakur', 'https://in.linkedin.com/in/debarjun-thakur'],
  ['Peerlist', 'debarjunthakur', 'https://peerlist.io/debarjunthakur'],
  ['Hugging Face', 'Itshardtofindagoodname', 'https://huggingface.co/Itshardtofindagoodname'],
  ['Website', 'devtag.fun', 'https://devtag.fun'],
  ['Codebases', 'projects.devtag.fun', 'https://projects.devtag.fun'],
];

// the lines on the switchboard, left to right
const LINES = [
  { k: 'Email', say: 'Opens a new message to me.', href: `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from devtag.fun')}`, cta: 'Write the email' },
  { k: 'Phone', say: 'Rings my number from your phone.', href: 'tel:+919531724249', cta: 'Place the call' },
  { k: 'LinkedIn', say: 'Message me where recruiters do.', href: 'https://in.linkedin.com/in/debarjun-thakur', cta: 'Open LinkedIn', ext: true },
  { k: 'Peerlist', say: 'See what I am shipping lately.', href: 'https://peerlist.io/debarjunthakur', cta: 'Open Peerlist', ext: true },
  { k: 'GitHub', say: 'Read the code, open an issue.', href: 'https://github.com/debarjunthakur', cta: 'Open GitHub', ext: true },
];
const JX = i => 54 + i * 108, JY = 82, REST = [170, 200], SRC = [64, 224];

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

/* A telephone switchboard. Drag the plug into a jack (or just click one) to connect a line. */
function Switchboard({ conn, setConn }) {
  const svg = useRef(null), plug = useRef(null), cable = useRef(null), flow = useRef(null);
  const pos = useRef({ x: REST[0], y: REST[1] });
  const drag = useRef(null);

  const render = () => {
    const { x, y } = pos.current;
    plug.current.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    const d = `M${SRC[0]} ${SRC[1]}C${SRC[0]} ${SRC[1] + 40} ${x} ${y + 70} ${x} ${y + 12}`;
    cable.current.setAttribute('d', d); flow.current.setAttribute('d', d);
  };
  const to = (x, y, ease = 'elastic.out(1,.6)', dur = .9) => { gsap.killTweensOf(pos.current); gsap.to(pos.current, { x, y, duration: RM ? .01 : dur, ease, onUpdate: render }); };
  const jackPos = i => [JX(i), JY + 40];
  useEffect(() => { render(); }, []);
  useEffect(() => { if (conn == null) to(REST[0], REST[1]); else { const [x, y] = jackPos(conn); to(x, y, 'back.out(2)', .45); } }, [conn]); // eslint-disable-line react-hooks/exhaustive-deps

  const pt = e => { const m = svg.current.getScreenCTM().inverse(), p = svg.current.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const r = p.matrixTransform(m); return [r.x, r.y]; };
  const down = e => {
    e.preventDefault(); gsap.killTweensOf(pos.current);
    const [px, py] = pt(e); drag.current = { dx: pos.current.x - px, dy: pos.current.y - py };
    setConn(null);
    const move = ev => { const [mx, my] = pt(ev); pos.current.x = Math.min(520, Math.max(20, mx + drag.current.dx)); pos.current.y = Math.min(268, Math.max(60, my + drag.current.dy)); render(); };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      // the tip of the plug is 38 above its centre
      const tx = pos.current.x, ty = pos.current.y - 38;
      let best = -1, bd = 46;
      LINES.forEach((_, i) => { const d = Math.hypot(tx - JX(i), ty - JY); if (d < bd) { bd = d; best = i; } });
      if (best >= 0) setConn(best); else to(REST[0], REST[1]);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  };
  const keyJack = (e, i) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setConn(i); } };

  return (
    <svg ref={svg} className="sw" viewBox="0 0 540 292" role="group" aria-label="A telephone switchboard with five lines: email, phone, LinkedIn, Peerlist and GitHub. Drag the plug into a jack, or press a jack, to connect.">
      {LINES.map((L, i) => (
        <g key={L.k} className={`jack ${conn === i ? 'on' : ''}`} tabIndex={0} role="button" aria-label={`Connect the ${L.k} line`} data-cur="PLUG IN" onClick={() => setConn(i)} onKeyDown={e => keyJack(e, i)}>
          <rect className="hit" x={JX(i) - 48} y="0" width="96" height="124" />
          <circle className="lamp" cx={JX(i)} cy="16" r="6" />
          <text x={JX(i)} y="46" textAnchor="middle" fontSize="12">{L.k}</text>
          <circle className="ring" cx={JX(i)} cy={JY} r="22" /><circle className="hole" cx={JX(i)} cy={JY} r="11" />
        </g>
      ))}
      <circle className="srcr" cx={SRC[0]} cy={SRC[1]} r="16" /><circle className="srcd" cx={SRC[0]} cy={SRC[1]} r="5" />
      <text x={SRC[0]} y={SRC[1] + 36} textAnchor="middle" fontSize="12">you</text>
      <path ref={cable} className="cable" /><path ref={flow} className={`flow ${conn != null ? 'on' : ''}`} />
      <g ref={plug} className="plug" onPointerDown={down} data-cur="DRAG">
        <rect className="hit" x="-26" y="-48" width="52" height="82" />
        <rect className="barrel" x="-9" y="-24" width="18" height="40" rx="4" /><rect className="tip" x="-3.5" y="-40" width="7" height="18" rx="2" /><path className="grip" d="M-9 -8H9M-9 0H9M-9 8H9" />
      </g>
    </svg>
  );
}

export default function Contact() {
  const [conn, setConn] = useState(null);
  const d = new Date(), date = [String(d.getDate()).padStart(2, '0') + ' ' + d.toLocaleString('en', { month: 'short' }).toUpperCase(), String(d.getFullYear())];
  const [stamped, setStamped] = useState(false);
  useEffect(() => { if (conn != null) setStamped(true); }, [conn]);
  const L = conn != null ? LINES[conn] : null;

  return (
    <Sheet id="s06" n="06" title="Contact" className="contact">
      <Wrap n="06" title="Contact" notb>
        <header className="shead"><h2><span className="num">06</span><span className="scr">Contact</span></h2><p className="note">pick a line, I pick up</p></header>

        <motion.div className="post" initial={{ rotate: -.9 }} animate={{ rotate: conn != null ? .3 : -.9 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
          <div className="post-l">
            <p className="post-k mono">Postcard · Switchboard · devtag.fun</p>
            <h3 className="post-d"><Hand text="Dear Debarjun," font="satisfy" size={32} stroke={1.6} duration={1700} label="Dear Debarjun," /></h3>
            <p className="post-s"><Hand text="Pick a line and I will pick up." size={17} stroke={1.4} delay={1700} duration={1500} label="Pick a line and I will pick up." /></p>
            <Switchboard conn={conn} setConn={setConn} />
            <div className="sw-say" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {L ? (
                  <motion.div key={L.k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
                    <p className="mono sw-k">Line {conn + 1} · {L.k} · connected</p>
                    <p className="sw-t">{L.say}</p>
                    <a className="btn primary" href={L.href} target={L.ext ? '_blank' : undefined} rel="noopener" data-mag>{L.cta}</a>
                  </motion.div>
                ) : (
                  <motion.p key="idle" className="mono sw-k" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>All lines free. Drag the plug into a jack.</motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="post-r">
            <div className="post-top">
              <div className="pstamp" aria-hidden="true">
                <svg viewBox="0 0 60 72"><rect x="3" y="3" width="54" height="66" /><path d="M14 52L34 22L50 12L44 30Z" /><path d="M14 52L11 59L19 55Z" className="o" /><text x="30" y="66" textAnchor="middle" fontSize="7" fontWeight="700">1 IDEA</text></svg>
              </div>
              <AnimatePresence>
                {stamped && (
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
