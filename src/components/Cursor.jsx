import { useEffect, useRef } from 'react';
import { gsap } from '../lib/fx.js';
import { FINE, RM, pad4 } from '../lib/env.js';

/* crosshair cursor: snaps to the 8px grid, pulls toward links, and can carry a verb
   ([data-cur="DRAG"] etc.) so the toys in the drawings announce themselves */
export default function Cursor() {
  const ref = useRef(null), ro = useRef(null);
  useEffect(() => {
    if (!FINE || RM) return;
    const cur = ref.current, root = document.documentElement;
    const qx = gsap.quickTo(cur, 'x', { duration: .28, ease: 'power3' });
    const qy = gsap.quickTo(cur, 'y', { duration: .28, ease: 'power3' });
    let mag = null;
    const move = e => {
      if (e.pointerType === 'touch') return;
      root.classList.add('has-cur'); // only once we know where to draw it, or there is no cursor at all
      cur.classList.add('on');
      let x = Math.round(e.clientX / 8) * 8, y = Math.round(e.clientY / 8) * 8;
      const t = e.target.closest ? e.target : e.target.parentElement;
      const m = t && t.closest('a,button,[data-mag]');
      const verb = t && t.closest('[data-cur]');
      if (m) {
        const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        x += (cx - x) * .55; y += (cy - y) * .55;
        gsap.to(m, { x: gsap.utils.clamp(-10, 10, (e.clientX - cx) * .22), y: gsap.utils.clamp(-8, 8, (e.clientY - cy) * .22), duration: .4, ease: 'power3.out', overwrite: 'auto' });
      }
      if (mag && mag !== m) gsap.to(mag, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.5)', overwrite: 'auto' });
      mag = m;
      cur.classList.toggle('hot', !!(m || verb));
      qx(x); qy(y);
      ro.current.textContent = verb ? verb.dataset.cur : `X ${pad4(Math.round(x))} Y ${pad4(Math.round(y))}`;
    };
    const leave = () => cur.classList.remove('on');
    addEventListener('pointermove', move, { passive: true });
    root.addEventListener('mouseleave', leave);
    return () => { removeEventListener('pointermove', move); root.removeEventListener('mouseleave', leave); root.classList.remove('has-cur'); };
  }, []);
  return <div className="cur" ref={ref} aria-hidden="true"><i className="ch" /><i className="cv" /><span className="ro" ref={ro}>X 0000 Y 0000</span></div>;
}
