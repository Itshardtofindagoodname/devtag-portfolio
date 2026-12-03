import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, $, $$, prep, drawIn, onView } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { GEO } from '../lib/geo.js';

/* The experience sheet's drawing: a survey of the two places the work happens.
   The route is drawn once, then work flows along it. Scrolling through the roles moves the
   highlight between West Bengal (freelance years) and Dubai (Raen AI). */

const { W, H, land, india, uae, asansol: A, dubai: D, km, scale500, grat, lbl } = GEO;
const mid = [(A[0] + D[0]) / 2, Math.min(A[1], D[1]) - 96];
const ROUTE = `M${A[0]} ${A[1]}Q${mid[0]} ${mid[1]} ${D[0]} ${D[1]}`;
const fmt = tz => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: tz }).format(new Date());

export default function Survey() {
  const ref = useRef(null);
  const [t, setT] = useState(() => [fmt('Asia/Kolkata'), fmt('Asia/Dubai')]);
  useEffect(() => { const i = setInterval(() => setT([fmt('Asia/Kolkata'), fmt('Asia/Dubai')]), 20000); return () => clearInterval(i); }, []);

  useEffect(() => {
    const fig = ref.current, svg = $('svg', fig);
    const ctx = gsap.context(() => {
      // which role is on screen decides which end of the route is lit
      $$('.exp .role').forEach((r, i) => ScrollTrigger.create({ trigger: r, start: 'top 60%', end: 'bottom 60%',
        onToggle: s => s.isActive && (fig.dataset.on = i ? 'home' : 'dubai') }));
      if (RM) return;
      const P = prep(svg);
      const flow = $('.flowline', svg); gsap.set(flow, { opacity: 0 });
      const route = $('.route', svg), L = route.getTotalLength();
      gsap.set(route, { strokeDasharray: L, strokeDashoffset: L });
      gsap.set($$('.pt', svg), { opacity: 0 });
      onView(fig, () => {
        drawIn(P, { dur: 2, amount: 1.6 });
        gsap.to(route, { strokeDashoffset: 0, duration: 2, delay: 1.2, ease: 'power2.inOut', onComplete: () => { gsap.set(route, { clearProps: 'strokeDasharray,strokeDashoffset' }); gsap.to(flow, { opacity: 1, duration: .6 }); } });
        gsap.to($$('.pt', svg), { opacity: 1, duration: .6, stagger: .5, delay: 1.1 });
        const o = { v: 0 }, el = $('.kmt', fig);
        gsap.to(o, { v: km, duration: 2.4, delay: 1.2, ease: 'power2.out', onUpdate() { el.textContent = '≈ ' + Math.round(o.v).toLocaleString('en-US') + ' km'; } });
      }, 'top 80%');
    }, fig);
    return () => ctx.revert();
  }, []);

  const lonX = ([l, x]) => <g key={'o' + l}><path className="gr" d={`M${x} 0V${H}`} /><text className="gl" x={x + 4} y={H - 8}>{l}°E</text></g>;
  const latY = ([l, y]) => <g key={'a' + l}><path className="gr" d={`M0 ${y}H${W}`} /><text className="gl" x="6" y={y - 5}>{l}°N</text></g>;

  return (
    <figure className="survey" ref={ref} data-on="dubai">
      <svg className="art" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Survey map: West Bengal in India and Dubai in the UAE, about ${km} kilometres apart, joined by a route.`}>
        <defs><clipPath id="mapclip"><rect width={W} height={H} /></clipPath></defs>
        <g clipPath="url(#mapclip)">
          {grat.lon.map(lonX)}{grat.lat.map(latY)}
          {land.map((d, i) => <path key={i} className="land" d={d} />)}
          <path className="land india hf2" d={india} />
          <path className="land uae" d={uae} />
        </g>
        <rect className="frame" x="0" y="0" width={W} height={H} />
        <text className="lb" x={lbl.india[0]} y={lbl.india[1]} textAnchor="middle" letterSpacing="6">INDIA</text>
        <text className="hand" x={lbl.sea[0]} y={lbl.sea[1]} textAnchor="middle">Arabian Sea</text>
        <text className="hand" x={lbl.bay[0]} y={lbl.bay[1]} textAnchor="middle">Bay of Bengal</text>
        <text className="lb" x={lbl.gulf[0]} y={lbl.gulf[1]} textAnchor="middle" fontSize="10" letterSpacing="3">GULF</text>

        <path className="route o keep" d={ROUTE} />
        <path className="flowline o keep" d={ROUTE} />
        {/* dimension between the two places */}
        <path d={`M${D[0]} ${D[1] + 18}V${D[1] + 66}M${A[0]} ${A[1] + 18}V${D[1] + 66}`} className="hid" />
        <path d={`M${D[0]} ${D[1] + 56}H${A[0]}`} markerStart="url(#ar)" markerEnd="url(#ar)" />
        <text className="kmt" x={(D[0] + A[0]) / 2} y={D[1] + 48} textAnchor="middle">≈ {km.toLocaleString('en-US')} km</text>

        <g className="pt pt-d" transform={`translate(${D[0]} ${D[1]})`}>
          <circle className="halo o" r="9" /><circle className="of" r="4" /><path className="o" d="M-16 0H-8M8 0H16M0 -16V-8M0 8V16" />
          <text className="hand tag-d o" x="-14" y="34" textAnchor="end"><tspan x="-14">Raen AI</tspan><tspan x="-14" dy="1.1em">Dubai, UAE</tspan></text>
        </g>
        <g className="pt pt-h" transform={`translate(${A[0]} ${A[1]})`}>
          <circle className="halo o" r="9" /><circle className="of" r="4" /><path className="o" d="M-16 0H-8M8 0H16M0 -16V-8M0 8V16" />
          <text className="hand tag-h o" x="14" y="44" textAnchor="end">West Bengal, home</text>
        </g>
        {/* north arrow + scale bar */}
        <g transform={`translate(${W - 34} 36)`}><circle r="16" /><path d="M0 -12L4 6L0 2L-4 6Z" className="of" /><text y="-21" textAnchor="middle" fontSize="10">N</text></g>
        <g transform={`translate(24 ${H - 52})`}>
          <path d={`M0 0H${scale500}M0 -5V5M${scale500} -5V5M${scale500 / 2} -3V3`} />
          <text y="18" fontSize="10">0</text><text x={scale500} y="18" fontSize="10" textAnchor="end">500 km</text>
        </g>
      </svg>
      <figcaption className="survey-cap mono">
        <span><b>FIG. 02</b> Survey, Mercator, for orientation only</span>
        <span className="clocks"><span>Kolkata <b>{t[0]}</b></span><span>Dubai <b>{t[1]}</b></span></span>
      </figcaption>
    </figure>
  );
}
