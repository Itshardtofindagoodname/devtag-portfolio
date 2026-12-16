import { useEffect, useRef, useState } from 'react';

/* hpt, cut down: a pretend shell with a sample folder index. `hpt <name>` jumps,
   `hpt resume a b` opens a tab per project with its coding agent picked up again. */
const INDEX = {
  api: ['~/work/api', 'claude --continue'], web: ['~/work/web', 'codex resume --last'], infra: ['~/work/infra', 'opencode --continue'],
  portfolio: ['~/code/portfolio', 'claude --continue'], pry: ['~/code/pry', 'claude --continue'], notes: ['~/Documents/notes', null],
};
const SUGGEST = ['hpt api', 'hpt resume api web infra', 'hpt ls'];
const find = n => INDEX[n] ? n : Object.keys(INDEX).find(k => k.startsWith(n));
const tab = (name, cwd, lines = []) => ({ name, cwd, lines });

export default function Hpt({ onStep }) {
  const [tabs, setTabs] = useState([tab('shell', '~', [['dim', 'type a command, or tap one below']])]);
  const [cur, setCur] = useState(0);
  const [cmd, setCmd] = useState('');
  const out = useRef(null);

  useEffect(() => { const o = out.current; if (o) o.scrollTop = o.scrollHeight; }, [tabs, cur]);

  const say = (lines, cwd) => setTabs(ts => ts.map((t, i) => (i === cur ? { ...t, cwd: cwd ?? t.cwd, lines: [...t.lines, ...lines] } : t)));

  const run = text => {
    const line = (text ?? cmd).trim();
    setCmd('');
    if (!line) return;
    const echo = ['cmd', `${tabs[cur].cwd} ❯ ${line}`];
    const [bin, sub, ...rest] = line.split(/\s+/);
    if (bin === 'clear') { setTabs(ts => ts.map((t, i) => (i === cur ? { ...t, lines: [] } : t))); return; }
    if (bin === 'help') { say([echo, ['dim', 'hpt <name> · hpt resume <names…> · hpt ls · clear']]); return; }
    if (bin !== 'hpt') { say([echo, ['err', `${bin}: this demo shell only knows hpt, help and clear`]]); return; }
    onStep(0);
    if (!sub) { say([echo, ['dim', 'usage: hpt <name> | hpt resume <names…> | hpt ls']]); return; }
    if (sub === 'ls') { say([echo, ...Object.entries(INDEX).map(([k, [p]]) => ['dim', `${k.padEnd(10)} ${p}`])]); onStep(1); return; }
    if (sub === 'resume') {
      const names = rest.map(find).filter(Boolean).filter(n => INDEX[n][1]);
      onStep(1);
      if (!names.length) { say([echo, ['err', 'nothing to resume: try hpt resume api web infra']]); return; }
      say([echo, ['ok', `opening ${names.length} tab${names.length > 1 ? 's' : ''}…`]]);
      setTabs(ts => [...ts, ...names.map(n => tab(n, INDEX[n][0], [['cmd', `${INDEX[n][0]} ❯ ${INDEX[n][1]}`], ['ok', '↻ session restored where you left it']]))]);
      setCur(tabs.length);
      onStep(2); onStep(3);
      return;
    }
    const n = find(sub);
    onStep(1);
    if (!n) { say([echo, ['err', `no folder matches “${sub}”. Indexed: ${Object.keys(INDEX).join(', ')}`]]); return; }
    say([echo, ['ok', `→ ${INDEX[n][0]}`]], INDEX[n][0]);
    onStep(2);
  };

  const t = tabs[cur];
  return (
    <div className="pp term-ui hpt">
      <div className="tw-bar mono">
        <i /><i /><i />
        <span className="hpt-tabs" role="tablist" aria-label="Terminal tabs">
          {tabs.map((x, i) => <button key={i} type="button" role="tab" aria-selected={i === cur} className={i === cur ? 'on' : ''} onClick={() => setCur(i)}>{x.name}</button>)}
        </span>
      </div>
      <div className="tw-body mono">
        <div className="tw-out" ref={out} aria-live="polite" data-lenis-prevent>
          {t.lines.map(([k, s], i) => <p key={i} className={`tw-${k}`}>{s}</p>)}
        </div>
        <form className="tw-line" onSubmit={e => { e.preventDefault(); run(); }}>
          <label htmlFor="hpt-c">{t.cwd} <b>❯</b></label>
          <input id="hpt-c" value={cmd} onChange={e => setCmd(e.target.value)} placeholder="hpt api" autoComplete="off" spellCheck="false" autoCapitalize="off" />
        </form>
        <div className="pp-row">
          {SUGGEST.map(s => <button key={s} type="button" className="pp-chip" onClick={() => run(s)}>{s}</button>)}
        </div>
      </div>
    </div>
  );
}
