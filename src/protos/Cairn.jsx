import { useEffect, useRef, useState } from 'react';

/* Cairn, cut down: one query fans out to eight sources that answer at their own speed (one of
   them may time out), and the merged list re-ranks as results stream in. Results are samples. */
const SOURCES = ['Hugging Face', 'arXiv', 'GitHub', 'Zenodo', 'Sem. Scholar', 'data.gov', 'OpenML', 'Kaggle'];
const SUGGEST = ['llama fine-tuning', 'air quality', 'protein folding'];
const FORMS = [
  ['model', 'Hugging Face'], ['paper', 'arXiv'], ['repository', 'GitHub'], ['dataset', 'Zenodo'],
  ['paper', 'Sem. Scholar'], ['open dataset', 'data.gov'], ['benchmark task', 'OpenML'], ['notebook', 'Kaggle'],
];
// small deterministic pseudo-random numbers, so a query always gives the same results
const rnd = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7;

export default function Cairn({ onStep }) {
  const [q, setQ] = useState('');
  const [src, setSrc] = useState({}); // name -> 'wait' | number | 'timeout'
  const [res, setRes] = useState([]);
  const [sort, setSort] = useState('rel');
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const search = text => {
    const query = (text ?? q).trim();
    if (!query) return;
    setQ(query); setRes([]); onStep(0);
    timers.current.forEach(clearTimeout); timers.current = [];
    const r = rnd(hash(query.toLowerCase()));
    setSrc(Object.fromEntries(SOURCES.map(s => [s, 'wait'])));
    timers.current.push(setTimeout(() => onStep(1), 150));
    const slow = Math.floor(r() * 8);
    FORMS.forEach(([form, s], i) => {
      const ms = 250 + r() * 1500, n = 1 + Math.floor(r() * 3), out = i === slow && r() > .45;
      const items = Array.from({ length: n }, (_, k) => ({
        id: `${s}-${k}`, s, title: `${query[0].toUpperCase()}${query.slice(1)} ${form}${k ? ` v${k + 1}` : ''}`,
        rel: Math.round(55 + r() * 45), repro: Math.round(20 + r() * 80),
      }));
      timers.current.push(setTimeout(() => {
        setSrc(m => ({ ...m, [s]: out ? 'timeout' : n }));
        if (out) return;
        setRes(list => [...list, ...items]);
        onStep(2);
      }, out ? 2000 : ms));
    });
    timers.current.push(setTimeout(() => onStep(3), 2100));
  };

  const list = [...res].sort((a, b) => b[sort] - a[sort]);
  const done = Object.values(src).filter(v => v !== 'wait').length;

  return (
    <div className="pp cairn">
      <form className="pp-search" onSubmit={e => { e.preventDefault(); search(); }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search open data and ML sources" aria-label="Search query" />
        <button type="submit" className="pp-b pri">Search</button>
      </form>
      <div className="pp-row">
        <span className="pp-k mono">Try</span>
        {SUGGEST.map(s => <button key={s} type="button" className="pp-chip" onClick={() => search(s)}>{s}</button>)}
      </div>

      <div className="cairn-grid">
        <ul className="cairn-src mono" aria-label={`Sources, ${done} of 8 answered`}>
          {SOURCES.map(s => {
            const v = src[s];
            return (
              <li key={s} className={v === 'wait' ? 'wait' : v === 'timeout' ? 'out' : v ? 'ok' : ''}>
                <span>{s}</span><b>{v === 'wait' ? '…' : v === 'timeout' ? 'timed out' : v ? `${v} hit${v > 1 ? 's' : ''}` : '–'}</b>
              </li>
            );
          })}
        </ul>
        <div className="cairn-res">
          <div className="pp-row cairn-sort">
            <span className="mono pp-note" aria-live="polite">{res.length ? `${res.length} results, ${done}/8 sources` : 'Results stream in here'}</span>
            <span className="pp-seg" role="group" aria-label="Sort by">
              <button type="button" aria-pressed={sort === 'rel'} onClick={() => setSort('rel')}>Relevance</button>
              <button type="button" aria-pressed={sort === 'repro'} onClick={() => setSort('repro')}>Repro score</button>
            </span>
          </div>
          <ol>
            {list.slice(0, 7).map(x => (
              <li key={x.id}>
                <span className="cr-t">{x.title}</span>
                <span className="mono cr-s">{x.s}</span>
                <span className="cr-score" title="Reproducibility score, 0 to 100"><i style={{ '--v': x.repro }} /><b className="mono">{x.repro}</b></span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
