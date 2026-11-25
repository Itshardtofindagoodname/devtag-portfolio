import { memo, useEffect, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { gsap, prep, drawIn, onView } from '../lib/fx.js';
import { RM } from '../lib/env.js';

const FULL = [0, -34, 800, 534];
// box: where the camera goes when you zoom to it; at: where "you" stand
const ITEMS = [
  { k: 'A', pill: 'Chess', mode: 'Play', title: 'Chess', text: 'I like playing chess.', stats: [['Plays', 'Chess']], box: [20, 60, 330, 220], at: [130, 272], tag: [52, 62] },
  { k: 'B', pill: 'FPS', mode: 'Play', title: 'FPS games', text: 'First-person shooters are the other thing I play.', stats: [['Genre', 'FPS']], box: [250, 0, 390, 260], at: [410, 222], tag: [536, 132] },
  { k: 'C', pill: 'Poetry', mode: 'Write', title: 'Poetry & communication', text: 'I am good at communication, and poetry is why: a couple of my books are published, and one of my poetry sites reached 4k followers at its peak.', stats: [['Books published', 'A couple'], ['Peak followers', '4k'], ['Good at', 'Communication']], box: [470, 40, 330, 220], at: [692, 262], tag: [626, 40] },
  { k: 'D', pill: 'Horror', mode: 'Watch & read', title: 'Horror', text: 'An avid horror movie enthusiast, and a lover of horror books too, especially Stephen King.', stats: [['Watches', 'Horror films'], ['Reads', 'Horror books'], ['Especially', 'Stephen King']], box: [100, 170, 620, 414], at: [418, 410], tag: [150, 402] },
  { k: 'E', pill: 'UI', mode: 'Design', title: 'UI design', text: 'I do UI designs too, this portfolio included.', stats: [['Does', 'UI design'], ['Proof', 'This portfolio'], ['Tools', 'Figma']], box: [170, 210, 330, 220], at: [262, 372], tag: [250, 238] },
];
const SQ = [];
for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) SQ.push(<rect key={`${r}${c}`} className="f" x={70 + c * 15} y={100 + r * 15} width="15" height="15" />);
const Tag = ({ at: [x, y], k, pill }) => {
  const w = 28 + (k.length + 3 + pill.length) * 7.8; // mono 11px + letter-spacing, with room to spare
  return <g className="tag"><rect x={x} y={y} width={w} height="22" rx="11" /><text x={x + 14} y={y + 15} fontSize="11">{k} · {pill.toUpperCase()}</text></g>;
};
const go = (el, vars) => (RM ? gsap.set(el, vars) : gsap.to(el, { ...vars, duration: 1.1, ease: 'power3.inOut', overwrite: 'auto' }));

/* sheet 06 is a floor plan of the other room. Point at a piece of furniture and the note changes and "you" walk over to it;
   click and the plan zooms in on it. It tours itself until you touch it. */
function Outside() {
  const [cur, setCur] = useState(0);
  const [zoom, setZoom] = useState(false);
  const svg = useRef(null), you = useRef(null), touched = useRef(false);
  const pick = (k, z) => { touched.current = true; setCur(k); if (z !== undefined) setZoom(z); };

  useEffect(() => {
    gsap.set(you.current, { x: 50, y: 410 });
    if (RM) return;
    const ctx = gsap.context(() => { const P = prep(svg.current); onView(svg.current, () => drawIn(P, { dur: 2.2, amount: 1.6 }), 'top 75%'); }, svg);
    const t = setInterval(() => { if (!touched.current) setCur(c => (c + 1) % ITEMS.length); }, 4200);
    return () => { clearInterval(t); ctx.revert(); };
  }, []);

  useEffect(() => {
    go(svg.current, { attr: { viewBox: (zoom ? ITEMS[cur].box : FULL).join(' ') } });
    go(you.current, { x: ITEMS[cur].at[0], y: ITEMS[cur].at[1] });
  }, [cur, zoom]);

  const g = k => ({ className: cur === k ? 'it on' : 'it', onPointerEnter: () => !zoom && pick(k), onClick: () => pick(k, true) });
  const it = ITEMS[cur];

  return (
    <Sheet id="s06" n="06" title="Outside tech" className="outside">
      <Wrap n="06" title="Outside tech">
        <header className="shead"><h2><span className="num">06</span><span className="scr">Outside tech</span></h2><p className="note">the other room, floor plan</p></header>
        <div className={`plan${zoom ? ' z' : ''}`}>
          <figure className="pl-f">
            <svg ref={svg} viewBox={FULL.join(' ')} role="img" aria-label="Floor plan of a room with a chess table, a gaming desk, a writing desk, a design desk, a bookshelf and a sofa facing a screen.">
              <pattern id="plhatch" className="keep" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V12" /></pattern>
              <rect className="keep" x="28" y="28" width="744" height="444" fill="url(#plhatch)" stroke="none" opacity=".16" />
              <text x="20" y="-12" fontSize="11" className="cap">PLAN VIEW · NOT TO SCALE</text>
              <g className="cap" strokeWidth="1"><path d="M770 -26V-6M770 -26L764 -16M770 -26L776 -16" /><text x="762" y="6" fontSize="10" stroke="none">N</text></g>

              <path d="M20 380V20H780V480H20V440" strokeWidth="3" /><path d="M28 372V28H772V472H28V448" strokeWidth="1" />
              <path d="M28 440H88M88 440A60 60 0 0 0 28 380" strokeWidth="1" />
              <rect x="300" y="20" width="200" height="8" strokeWidth="1" /><path d="M300 24H500" strokeWidth="1" />
              <rect x="772" y="260" width="8" height="120" strokeWidth="1" /><path d="M776 260V380" strokeWidth="1" />

              <g {...g(0)}>
                <rect x="70" y="100" width="120" height="120" />{SQ}
                <circle cx="85" cy="152" r="4" /><circle cx="100" cy="152" r="4" /><circle cx="130" cy="152" r="4" /><circle cx="160" cy="167" r="4" /><circle cx="115" cy="182" r="4" /><path d="M175 197v-8M171 193h8" />
                <rect x="38" y="138" width="24" height="44" rx="5" /><path d="M38 144H62" /><rect x="198" y="138" width="24" height="44" rx="5" /><path d="M222 144H198" />
                <rect x="204" y="100" width="18" height="12" rx="2" />
                <Tag at={ITEMS[0].tag} k="A" pill="Chess" /><rect className="hit" x="30" y="55" width="205" height="215" />
              </g>

              <g {...g(1)}>
                <rect x="290" y="44" width="240" height="76" />
                <path d="M350 54Q410 64 470 54M308 64L336 56M484 56L512 64" strokeWidth="3" />
                <rect x="378" y="84" width="64" height="14" rx="2" /><path d="M386 91H434" />
                <rect x="458" y="80" width="40" height="30" rx="3" /><rect x="472" y="88" width="10" height="16" rx="5" />
                <path d="M304 108A14 14 0 0 1 332 108M302 108H306M330 108H334" />
                <rect x="544" y="52" width="38" height="68" /><circle cx="563" cy="76" r="11" /><circle cx="563" cy="76" r="3" /><path d="M552 104H574" />
                <circle cx="410" cy="164" r="24" /><path d="M382 184Q410 204 438 184M388 150L376 158M432 150L444 158M410 164V188M410 164L392 176M410 164L428 176" />
                <Tag at={ITEMS[1].tag} k="B" pill="FPS" /><rect className="hit" x="270" y="36" width="330" height="170" />
              </g>

              <g {...g(2)}>
                <rect x="630" y="70" width="124" height="110" />
                <g transform="rotate(-6 685 128)"><rect x="660" y="96" width="50" height="64" /><path d="M668 110H702M668 122H702M668 134H692M668 146H698" /></g>
                <path d="M716 108L736 148L732 154L712 112Z" /><circle cx="736" cy="90" r="6" />
                <circle cx="736" cy="160" r="9" /><path d="M736 151L722 130" />
                <rect x="638" y="158" width="32" height="8" /><rect x="640" y="150" width="28" height="8" />
                <circle cx="650" cy="94" r="7" /><path d="M650 101V122M642 122H658" />
                <circle cx="692" cy="214" r="23" /><path d="M668 232Q692 250 716 232M692 214V236" />
                <Tag at={ITEMS[2].tag} k="C" pill="Poetry" /><rect className="hit" x="600" y="30" width="172" height="240" />
              </g>

              <g {...g(3)}>
                <rect x="130" y="438" width="270" height="30" /><rect x="134" y="442" width="262" height="22" />
                <path d="M184 442V464M238 442V464M292 442V464M346 442V464" />
                <rect className="keep rug" x="440" y="296" width="250" height="128" rx="4" />
                <rect x="470" y="330" width="170" height="64" rx="10" /><rect x="470" y="322" width="170" height="14" rx="6" /><path d="M527 336V394M584 336V394" />
                <rect x="520" y="408" width="70" height="26" rx="3" /><circle cx="555" cy="421" r="8" />
                <rect x="500" y="462" width="110" height="8" />
                <circle cx="742" cy="436" r="17" /><path d="M742 419V453M725 436H759M730 424L754 448M754 424L730 448" />
                <Tag at={ITEMS[3].tag} k="D" pill="Horror" /><rect className="hit" x="120" y="290" width="650" height="185" />
              </g>

              <g {...g(4)}>
                <rect x="250" y="268" width="170" height="70" />
                <rect x="300" y="274" width="70" height="8" />
                <rect x="330" y="294" width="64" height="40" rx="3" /><path d="M398 300L412 318" />
                <rect x="262" y="288" width="52" height="44" /><path d="M262 298H314M270 306H290V324H270ZM296 306H308M296 314H308" />
                <circle cx="272" cy="278" r="4" /><circle cx="284" cy="278" r="4" />
                <circle cx="335" cy="372" r="20" /><path d="M313 388Q335 404 357 388M335 372V392" />
                <Tag at={ITEMS[4].tag} k="E" pill="UI" /><rect className="hit" x="235" y="232" width="200" height="175" />
              </g>

              <g ref={you} className="you keep"><circle className="ring" r="13" /><circle r="5" /><text y="-20" textAnchor="middle" fontSize="10">YOU</text></g>
            </svg>
            <figcaption className="mono">{zoom ? 'Click a piece to move on, or go back to the plan' : 'Point at a piece, click to zoom in'}</figcaption>
          </figure>

          <aside className="pl-n" aria-live="polite">
            <div className="pl-t mono" role="group" aria-label="Choose a piece of furniture">
              {ITEMS.map((x, i) => <button key={x.k} type="button" data-mag aria-pressed={cur === i} className={cur === i ? 'on' : ''} onClick={() => pick(i)}><b>{x.k}</b><span>{x.pill}</span></button>)}
            </div>
            <div key={it.k} className="pl-c">
              <p className="mono pl-k"><b>{it.k}</b> · {it.mode}</p>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <dl className="pl-s">{it.stats.map(([a, b]) => <div key={a}><dt className="mono">{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
            <div className="pl-a mono">
              <span>{it.k} / {ITEMS[ITEMS.length - 1].k}</span>
              <button type="button" data-mag onClick={() => pick(cur, !zoom)}>{zoom ? 'Back to the plan' : 'Zoom in'}</button>
            </div>
          </aside>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Outside);
