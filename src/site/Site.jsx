import { useEffect } from 'react';
import { startScroll } from '../lib/scroll.js';
import { ScrollTrigger } from '../lib/fx.js';
import Nav from './Nav.jsx';
import Hero from './Hero.jsx';
import Statement from './Statement.jsx';
import Work from './Work.jsx';
import { About, Contact, Experience, Recognition, Stack } from './Rest.jsx';
import './site.css';

/* Two inks, one filter each: the captures are printed in them and develop into full colour on hover. */
const Duotone = () => (
  <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
    <filter id="duo-paper" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0" />
      <feComponentTransfer><feFuncR type="table" tableValues=".043 .933" /><feFuncG type="table" tableValues=".122 .961" /><feFuncB type="table" tableValues=".361 1" /></feComponentTransfer>
    </filter>
    <filter id="duo-orange" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0" />
      <feComponentTransfer><feFuncR type="table" tableValues=".043 1" /><feFuncG type="table" tableValues=".122 .624" /><feFuncB type="table" tableValues=".361 .11" /></feComponentTransfer>
    </filter>
  </svg>
);

/* The default view: one page, three proofs. Mounted and torn down whole by the view switcher. */
export default function Site({ go }) {
  useEffect(() => {
    const stop = startScroll();
    return () => { stop(); ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Duotone />
      <Nav go={go} />
      <main id="main">
        <Hero />
        <Statement />
        <Work />
        <Experience />
        <Stack />
        <Recognition />
        <About />
        <Contact go={go} />
      </main>
    </>
  );
}
