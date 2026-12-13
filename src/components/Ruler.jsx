import { SHEETS } from '../lib/data.js';

export default function Ruler() {
  return (
    <aside className="ruler" aria-hidden="true">
      <div className="rul-marks" />
      <ol className="rul-sheets">{SHEETS.map(s => <li key={s.n}>{s.n}</li>)}</ol>
      <i className="rul-mk" />
    </aside>
  );
}
