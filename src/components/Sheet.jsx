import { SHEETS } from '../lib/data.js';

const LAST = String(SHEETS.length - 1).padStart(2, '0');

export function Sheet({ id, n, title, className = '', children, ...rest }) {
  return (
    <section className={`sheet ${className}`} id={id} data-n={n} data-title={title} aria-label={title} {...rest}>
      {['tl', 'tr', 'bl', 'br'].map(p => (
        <svg key={p} className={`reg ${p}`} viewBox="0 0 24 24" aria-hidden="true"><use href="#reg" /></svg>
      ))}
      {children}
    </section>
  );
}

// content column: dimension line on top, title block at the foot
export function Wrap({ n, title, notb, children }) {
  const T = title.toUpperCase();
  return (
    <div className="wrap">
      <div className="dim"><i /><span className="type" data-t={`SHEET ${n} — ${T}`}>{`SHEET ${n} — ${T}`}</span><i /></div>
      {children}
      {!notb && (
        <aside className="tblock" aria-hidden="true">
          <div className="tb-w"><b>Debarjun Thakur</b><span>devtag.fun</span></div>
          <div><small>SHEET</small><b className="type" data-t={`${n}/${LAST}`}>{`${n}/${LAST}`}</b></div>
          <div><small>SCALE</small><b className="type" data-t="1:1">1:1</b></div>
          <div><small>DRAWN BY</small><b className="type" data-t="D.T.">D.T.</b></div>
          <div><small>REV.</small><b className="type" data-t="A">A</b></div>
          <div className="tb-t type" data-t={T}>{T}</div>
        </aside>
      )}
    </div>
  );
}
