/* The mark: a ring, a stem and a crossbar. "d" and "t" share the stem; the orange point is the ring's centre,
   where a compass would stand. Strokes (not fills) so GSAP can draw it; the geometry matches public/favicon.svg. */
export default function Mark({ className = '', title }) {
  return (
    <svg className={`pf-mark ${className}`} viewBox="0 0 256 256" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g fill="none" stroke="currentColor" strokeWidth="24">
        <circle className="pf-m-ring" cx="106" cy="164" r="52" />
        <path className="pf-m-stem" d="M158 28V228" />
        <path className="pf-m-bar" d="M170 112H214" />
      </g>
      <circle className="pf-m-dot" cx="106" cy="164" r="11" fill="var(--or)" />
    </svg>
  );
}
