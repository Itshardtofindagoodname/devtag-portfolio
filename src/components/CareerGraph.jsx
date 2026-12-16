import { useEffect, useState } from 'react';

/* Experience beside the roles, as `git log --graph`: Raen AI is main, freelance merges into it,
   GarageView branches off and merges back. The role being read lights its commits; so does
   pointing at a commit. Newest at the top, like git. */
const H = 54, LX = [18, 46]; // row height, lane x positions
// role: 0 Raen AI, 1 GarageView, 2 Freelance (EXPERIENCE order)
const LOG = [
  { lane: 0, role: 0, msg: 'still shipping', when: 'now', head: true },
  { lane: 0, role: 1, msg: 'merge garageview: CRM portal and Android app', when: 'Sep 2026', from: 1 },
  { lane: 1, role: 1, msg: 'lead a 2-developer team, review every change' },
  { lane: 1, role: 1, msg: 'branch garageview: Product Lead', when: 'Jun 2026', tag: 'garageview' },
  { lane: 0, role: 0, msg: 'rank #1 on Google for the brand keyword' },
  { lane: 0, role: 0, msg: 'cut client first paint by 32%' },
  { lane: 0, role: 0, msg: 'RAG tools, chatbots, document Q&A' },
  { lane: 0, role: 0, msg: 'merge freelance: join Raen AI', when: 'May 2024', from: 1, tag: 'main' },
  { lane: 1, role: 2, msg: 'ship web apps for 9 clients' },
  { lane: 1, role: 2, msg: 'init: first freelance client', when: 'Feb 2023', tag: 'freelance' },
];
const y = i => i * H + H / 2;
const curve = (x1, y1, x2, y2) => `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
// the edges [from row, lane, to row, lane, role]: lanes run down to their next commit, merges
// come in from the side lane, and the garageview branch leaves main at the commit below it
const EDGES = [
  [0, 0, 1, 0, 0], [1, 0, 4, 0, 0], [4, 0, 5, 0, 0], [5, 0, 6, 0, 0], [6, 0, 7, 0, 0],
  [2, 1, 1, 0, 1], [2, 1, 3, 1, 1], [3, 1, 4, 0, 1],
  [8, 1, 7, 0, 2], [8, 1, 9, 1, 2],
].map(([a, la, b, lb, role]) => ({ d: la === lb ? `M${LX[la]} ${y(a)}V${y(b)}` : curve(LX[la], y(a), LX[lb], y(b)), role, side: role > 0 }));

export default function CareerGraph() {
  const [role, setRole] = useState(0), [hover, setHover] = useState(-1);
  const on = hover >= 0 ? hover : role;

  // follow the role being read
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setRole(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.exp .role').forEach(r => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <figure className="cg">
      <p className="cg-cmd mono" aria-hidden="true"><span>$</span> git log --graph --career</p>
      <div className="cg-log" style={{ '--h': `${H}px` }}>
        <svg className="cg-g" width="64" height={LOG.length * H} aria-hidden="true">
          {EDGES.map((e, i) => <path key={i} d={e.d} className={`${e.side ? 'side' : ''}${e.role === on ? ' on' : ''}`} />)}
          {LOG.map((c, i) => <circle key={i} cx={LX[c.lane]} cy={y(i)} r={c.head ? 7 : c.when ? 5.5 : 4} className={`${c.lane ? 'side' : ''}${c.role === on ? ' on' : ''}${c.head ? ' head' : ''}`} />)}
        </svg>
        <ol>
          {LOG.map((c, i) => (
            <li key={i} className={c.role === on ? 'on' : ''} onPointerEnter={e => e.pointerType === 'mouse' && setHover(c.role)} onPointerLeave={() => setHover(-1)}>
              <span className="cg-msg">
                {c.head && <b className="cg-tag head mono">HEAD → main</b>}
                {c.tag && <b className={`cg-tag mono${c.lane ? ' side' : ''}`}>{c.tag}</b>}
                {c.msg}
              </span>
              {c.when && <time className="mono">{c.when}</time>}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
