import { useEffect, useRef, useState } from 'react';

/* Tornedo, cut down: search a sample catalogue of free things (Linux images, open films),
   pick results into a queue, watch them download, pause and resume, then seed. Nothing is fetched. */
// name, size, source, words it is found by
const CAT = [
  ['ubuntu-24.04-desktop-amd64.iso', '5.7 GB', 'linuxtracker', 'ubuntu linux iso desktop'], ['ubuntu-24.04-server-amd64.iso', '2.6 GB', 'ubuntu.com', 'ubuntu linux iso server'],
  ['debian-12-amd64-netinst.iso', '628 MB', 'debian.org', 'debian linux iso'], ['debian-12-amd64-DVD-1.iso', '3.7 GB', 'linuxtracker', 'debian linux iso dvd'],
  ['Fedora-Workstation-Live-41.iso', '2.2 GB', 'fedoraproject', 'fedora linux iso'], ['archlinux-x86_64.iso', '1.2 GB', 'archlinux.org', 'arch linux iso'],
  ['Big.Buck.Bunny.1080p.mp4', '691 MB', 'archive.org', 'big buck bunny blender open film films movie'], ['Sintel.2010.1080p.mkv', '1.1 GB', 'archive.org', 'sintel blender open film films movie'],
  ['Night.of.the.Living.Dead.1968.mp4', '760 MB', 'archive.org', 'night living dead public domain film films movie horror'],
];
const SUGGEST = ['ubuntu', 'debian', 'blender films'];
const match = (q, words) => q.split(/\s+/).some(w => w && words.split(' ').some(x => x.startsWith(w)));

export default function Tornedo({ onStep }) {
  const [q, setQ] = useState('');
  const [phase, setPhase] = useState('idle'); // idle | searching | done
  const [hits, setHits] = useState([]);
  const [queue, setQueue] = useState([]); // { name, size, p, paused }
  const [scanned, setScanned] = useState(0);
  const tick = useRef(0);

  const search = text => {
    const query = (text ?? q).trim().toLowerCase();
    if (!query) return;
    setQ(query); setPhase('searching'); setHits([]); setScanned(0); onStep(0);
    let n = 0;
    clearInterval(tick.current);
    tick.current = setInterval(() => {
      n += 1; setScanned(n);
      if (n >= 10) {
        clearInterval(tick.current);
        setHits(CAT.filter(c => match(query, c[3])).map(([name, size, s], i) => ({ name, size, s, seeds: 40 + ((name.length * 37 + i * 11) % 900) })));
        setPhase('done');
      }
    }, 90);
  };
  useEffect(() => () => clearInterval(tick.current), []);

  const add = h => {
    if (queue.some(x => x.name === h.name)) return;
    setQueue(list => [...list, { name: h.name, size: h.size, p: 0, paused: false }]);
    onStep(1);
  };
  const toggle = name => setQueue(list => list.map(x => (x.name === name ? { ...x, paused: !x.paused } : x)));

  // the download engine: every active item moves on a little, at its own pace
  const active = queue.some(x => !x.paused && x.p < 100);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setQueue(list => list.map((x, i) => (x.paused || x.p >= 100 ? x : { ...x, p: Math.min(100, x.p + 2.2 + ((i * 7) % 5)) }))), 160);
    return () => clearInterval(t);
  }, [active]);
  useEffect(() => {
    if (queue.some(x => x.p > 0)) onStep(2);
    if (queue.some(x => x.p >= 100)) onStep(3);
  }, [queue, onStep]);

  return (
    <div className="pp term-ui tornedo">
      <div className="tw-bar mono"><i /><i /><i /><span>tornedo</span></div>
      <div className="tw-body mono">
        <form className="tw-line" onSubmit={e => { e.preventDefault(); search(); }}>
          <label htmlFor="tor-q"><b>❯</b> tornedo search</label>
          <input id="tor-q" value={q} onChange={e => setQ(e.target.value)} placeholder="ubuntu" autoComplete="off" spellCheck="false" />
        </form>
        <div className="pp-row">
          {SUGGEST.map(s => <button key={s} type="button" className="pp-chip" onClick={() => search(s)}>{s}</button>)}
        </div>
        {phase === 'searching' && <p className="tw-dim" aria-live="polite">searching sources {scanned}/10 <span className="tw-spin" aria-hidden="true" /></p>}
        {phase === 'done' && (
          <>
            <p className="tw-dim" aria-live="polite">{hits.length ? `${hits.length} results from 10 sources · pick one to download` : 'no results in the sample catalogue. Try ubuntu or debian.'}</p>
            <ul className="tw-hits">
              {hits.map(h => {
                const got = queue.some(x => x.name === h.name);
                return (
                  <li key={h.name}>
                    <button type="button" onClick={() => add(h)} disabled={got} aria-label={`Download ${h.name}, ${h.size}`}>
                      <span className="th-n">{got ? '✓' : '+'} {h.name}</span><span>{h.size}</span><span className="th-s">{h.seeds} seeds</span><span className="tw-dim th-src">{h.s}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        {queue.length > 0 && (
          <ul className="tw-q" aria-label="Download queue">
            {queue.map(x => (
              <li key={x.name}>
                <span className="tq-n">{x.name}</span>
                <span className="tq-bar" aria-hidden="true"><i style={{ width: `${x.p}%` }} /></span>
                <span className="tq-p">{x.p >= 100 ? 'seeding ↑' : `${Math.floor(x.p)}%`}</span>
                {x.p < 100 && <button type="button" className="pp-chip" onClick={() => toggle(x.name)}>{x.paused ? 'resume' : 'pause'}</button>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
