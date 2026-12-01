import { useEffect } from 'react';
import { startScroll } from './lib/scroll.js';
import { sheetMotion } from './lib/legacyMotion.js';
import { ScrollTrigger } from './lib/fx.js';
import Defs from './components/Defs.jsx';
import Backdrop from './components/Backdrop.jsx';
import Ruler from './components/Ruler.jsx';
import Cursor from './components/Cursor.jsx';
import Dock from './components/Dock.jsx';
import Palette from './components/Palette.jsx';
import Terminal from './components/Terminal.jsx';
import Tape from './components/Tape.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Experience from './sheets/Experience.jsx';
import Projects from './sheets/Projects.jsx';
import Skills from './sheets/Skills.jsx';
import Achievements from './sheets/Achievements.jsx';
import Outside from './sheets/Outside.jsx';
import Faq from './sheets/Faq.jsx';
import Contact from './sheets/Contact.jsx';

/* the full drawing set: today's site. Mounted and torn down as one piece by the view switcher. */
export default function Finished() {
  useEffect(() => {
    const stopMotion = sheetMotion();
    const stopScroll = startScroll();
    // onView() triggers made inside components belong to no gsap context, so they are killed here
    return () => { stopScroll(); stopMotion(); ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <>
      <Defs />
      <a className="skip" href="#main">Skip to content</a>
      <Backdrop />
      <Ruler />
      <Cursor />
      <main id="main">
        <Hero />
        <About />
        <Tape />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Outside />
        <Faq />
        <Contact />
      </main>
      <Dock />
      <Palette />
      <Terminal />
    </>
  );
}
