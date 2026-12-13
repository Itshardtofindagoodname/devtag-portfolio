import { useEffect, useRef } from 'react';
import { startScroll } from './lib/scroll.js';
import { ScrollTrigger } from './lib/fx.js';
import { pfMotion } from './pf/motion.js';
import Backdrop from './components/Backdrop.jsx';
import Dock from './components/Dock.jsx';
import Palette from './components/Palette.jsx';
import Hero from './pf/Hero.jsx';
import Work from './pf/Work.jsx';
import { About, Contact, Experience, Stack } from './pf/Rest.jsx';
import './pf/pf.css';

/* the default view: one page, one idea per section. Mounted and torn down whole by the view switcher. */
export default function Finished() {
  const main = useRef(null);
  useEffect(() => {
    const stopMotion = pfMotion(main.current);
    const stopScroll = startScroll();
    return () => { stopScroll(); stopMotion(); ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Backdrop />
      <main id="main" ref={main}>
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
      <Dock />
      <Palette />
    </>
  );
}
