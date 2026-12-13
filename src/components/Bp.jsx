/* The blueprint button: a hairline frame, registration ticks on two corners, a label cell and an icon cell.
   Outlined by default, solid orange with `pri`. Renders an <a> when given an href, else a <button>. */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
export const IC = {
  out: <svg viewBox="0 0 16 16" {...stroke}><path d="M5 11L11 5M6 5h5v5" /></svg>,
  down: <svg viewBox="0 0 16 16" {...stroke}><path d="M8 2.5v11M3.5 9L8 13.5L12.5 9" /></svg>,
  copy: <svg viewBox="0 0 16 16" {...stroke}><rect x="5.5" y="5.5" width="8" height="8" rx="1" /><path d="M10.5 3.5v-1h-8v8h1" /></svg>,
  pen: <svg viewBox="0 0 16 16" {...stroke}><path d="M10.5 2.5l3 3L5.5 13.5L2 14l.5-3.5z" /></svg>,
  undo: <svg viewBox="0 0 16 16" {...stroke}><path d="M5.5 3L2.5 6L5.5 9M3 6h6.5a4 4 0 0 1 0 8H7" /></svg>,
  check: <svg viewBox="0 0 16 16" {...stroke}><path d="M3 8.5L6.5 12L13 4.5" /></svg>,
};

export default function Bp({ pri, icon, children, ...p }) {
  const T = p.href ? 'a' : 'button';
  return (
    <T className={`bp${pri ? ' pri' : ''}`} type={p.href ? undefined : 'button'} {...p}>
      <span className="bp-l">{children}</span>
      <span className="bp-i" aria-hidden="true">{icon}</span>
    </T>
  );
}
