import { useEffect, useRef } from 'react';
import Vara from 'vara';
import { onView } from '../lib/fx.js';
import { RM } from '../lib/env.js';

/* Handwriting that sketches itself out, stroke by stroke (Vara). It plays when scrolled into view,
   and, if `when` is false, waits until it becomes true. Colour comes from the surrounding `color`. */

const FONTS = { shadows: '/fonts/shadows-into-light.json', satisfy: '/fonts/SatisfySL.json' };
let uid = 0;

export default function Hand({ text, font = 'satisfy', size = 24, stroke = 1, duration = 1300, delay = 0, align = 'left', when = true, className = '', style, label }) {
  const ref = useRef(null), id = useRef(`vh${++uid}`).current;
  const st = useRef({ vara: null, ready: false, seen: false, played: false, when });

  const play = () => {
    const s = st.current;
    if (s.vara && s.ready && s.seen && s.when && !s.played) { s.played = true; ref.current.style.visibility = 'visible'; s.vara.playAll(); }
  };
  useEffect(() => { st.current.when = when; play(); }, [when]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = ref.current, s = st.current;
    el.id = id; el.style.visibility = 'hidden';
    s.played = false; s.ready = false; s.seen = false;
    s.vara = new Vara('#' + id, FONTS[font], [{ text, fontSize: size, strokeWidth: stroke, duration: RM ? 1 : duration, delay: RM ? 0 : delay, textAlign: align, color: 'currentColor' }], { autoAnimation: false, queued: true });
    s.vara.ready(() => { const svg = el.querySelector('svg'), g = svg && svg.querySelector('g');
      if (svg) { svg.style.overflow = 'visible'; if (g) { const w = Math.ceil(g.getBBox().x + g.getBBox().width + 3); svg.setAttribute('width', w); el.style.width = w + 'px'; } }
      s.ready = true; play(); });
    onView(el, () => { s.seen = true; play(); }, 'top 90%');
    return () => { el.replaceChildren(); s.vara = null; };
  }, [text, font, size, stroke, duration, delay, align]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref} className={`vh ${className}`} style={style} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} />;
}
