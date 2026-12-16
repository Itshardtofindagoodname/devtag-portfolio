import { useEffect, useRef, useState } from 'react';

/* Pry, cut down: commits on lanes, an oplog where every operation can be undone, and autopush. */
const MSGS = ['add search box', 'fix header overlap', 'tidy styles', 'faster startup', 'write tests', 'rename config', 'docs: usage'];
const NAMES = ['ui', 'fix', 'docs'];
const START = { commits: [{ x: 0, lane: 0 }, { x: 1, lane: 0 }, { x: 2, lane: 0 }], lanes: [{ name: 'main', from: -1, parent: 0 }], cur: 0, clock: 3 };

export default function Pry({ onStep }) {
  const [st, setSt] = useState(START);
  const [hist, setHist] = useState([]); // [{ label, before }]
  const [auto, setAuto] = useState(false);
  const [pushed, setPushed] = useState(3);
  const msg = useRef(0);

  const commit = (label, next) => { setHist(h => [...h, { label, before: st }]); setSt(next); };
  const save = () => {
    const m = MSGS[msg.current++ % MSGS.length];
    commit(`save “${m}” on ${st.lanes[st.cur].name}`, { ...st, commits: [...st.commits, { x: st.clock, lane: st.cur }], clock: st.clock + 1 });
    onStep(0);
  };
  const lane = () => {
    const name = NAMES[st.lanes.length - 1], last = st.commits.filter(c => c.lane === st.cur).pop();
    commit(`new lane ${name} from ${st.lanes[st.cur].name}`, { ...st, lanes: [...st.lanes, { name, from: last.x, parent: st.cur }], cur: st.lanes.length });
    onStep(1);
  };
  const go = i => { if (i !== st.cur) commit(`switch to ${st.lanes[i].name}`, { ...st, cur: i }); };
  const undo = () => {
    const h = hist[hist.length - 1];
    if (!h) return;
    setSt(h.before); setHist(hist.slice(0, -1));
    onStep(2);
  };

  // autopush: the remote catches up a moment after each save
  useEffect(() => {
    if (!auto || pushed === st.commits.length) return;
    const t = setTimeout(() => { setPushed(st.commits.length); onStep(3); }, 700);
    return () => clearTimeout(t);
  }, [auto, st.commits.length, pushed, onStep]);

  const X = x => 28 + x * 44, Y = l => 26 + l * 40;
  const W = X(Math.max(7, st.clock)) + 20, H = Y(st.lanes.length - 1) + 26;
  const head = st.commits.filter(c => c.lane === st.cur).pop();

  return (
    <div className="pp pry">
      <div className="pry-graph">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 640) }} role="img" aria-label={`Commit graph: ${st.commits.length} commits on ${st.lanes.length} lanes, current lane ${st.lanes[st.cur].name}`}>
          {st.lanes.map((l, i) => {
            const cs = st.commits.filter(c => c.lane === i);
            if (!cs.length && i) {
              return <path key={i} className="pl" d={`M${X(l.from)} ${Y(l.parent)}C${X(l.from) + 22} ${Y(l.parent)} ${X(l.from)} ${Y(i)} ${X(l.from) + 22} ${Y(i)}`} />;
            }
            const end = X(cs[cs.length - 1].x);
            return <path key={i} className={`pl${i === st.cur ? ' on' : ''}`} d={i ? `M${X(l.from)} ${Y(l.parent)}C${X(l.from) + 22} ${Y(l.parent)} ${X(l.from)} ${Y(i)} ${X(l.from) + 22} ${Y(i)}H${end}` : `M${X(0)} ${Y(0)}H${end}`} />;
          })}
          {st.commits.map(c => (
            <circle key={c.x} className={`pc${c === head ? ' head' : ''}${auto && c.x < pushed ? ' up' : ''}`} cx={X(c.x)} cy={Y(c.lane)} r={c === head ? 7 : 5.5} />
          ))}
          {head && <text className="pt" x={X(head.x)} y={Y(head.lane) - 12} textAnchor="middle">HEAD</text>}
        </svg>
      </div>

      <div className="pp-row">
        <span className="pp-k mono">Lanes</span>
        {st.lanes.map((l, i) => <button key={l.name} type="button" className={`pp-chip${i === st.cur ? ' on' : ''}`} onClick={() => go(i)} aria-pressed={i === st.cur}>{l.name}</button>)}
      </div>

      <div className="pp-row">
        <button type="button" className="pp-b pri" onClick={save}>Save</button>
        <button type="button" className="pp-b" onClick={lane} disabled={st.lanes.length > NAMES.length}>New lane</button>
        <button type="button" className="pp-b" onClick={undo} disabled={!hist.length}>Undo</button>
        <label className="pp-sw"><input type="checkbox" checked={auto} onChange={e => setAuto(e.target.checked)} /><span>Autopush</span></label>
        <span className="mono pp-note" aria-live="polite">remote {auto ? `${Math.min(pushed, st.commits.length)}/${st.commits.length} synced` : 'off'}</span>
      </div>

      <ol className="pry-log mono" aria-label="Operation log, newest first" aria-live="polite">
        {hist.length === 0 && <li className="dim">oplog is empty. Save something.</li>}
        {hist.slice(-4).reverse().map((h, i) => <li key={hist.length - i}><b>op {hist.length - i}</b> {h.label}</li>)}
      </ol>
    </div>
  );
}
