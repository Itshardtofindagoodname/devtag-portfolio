import { useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { RM } from '../lib/env.js';

const WORDS = ['Frontend', 'AI systems', 'React', 'Next.js', 'Motion', 'Python', 'Performance', 'LLMs', 'Tailwind', 'FastAPI'];
const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

/* A ticker between sheets. It drifts on its own, speeds up and skews with scroll velocity,
   and reverses when you scroll back up. */
export default function Tape({ words = WORDS, rate = 1.6, label }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(vel, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(vel, [-2400, 0, 2400], [-10, 0, 10]);
  const dir = useRef(1);
  const x = useTransform(base, v => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (RM) return;
    let move = dir.current * rate * (delta / 1000);
    if (boost.get() < 0) dir.current = -1; else if (boost.get() > 0) dir.current = 1;
    move += dir.current * move * boost.get();
    base.set(base.get() + move);
  });

  const row = k => words.map((w, i) => (
    <span key={`${k}${i}`} className="tape-w">
      <span className={i % 2 ? 'tape-f' : 'tape-o'}>{w}</span><i aria-hidden="true" />
    </span>
  ));
  return (
    <div className="tape" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <motion.div className="tape-in" style={{ x, skewX: skew }}>{row('a')}{row('b')}{row('c')}{row('d')}</motion.div>
    </div>
  );
}
