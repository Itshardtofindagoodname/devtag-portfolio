import { useLayoutEffect, useRef } from 'react';
import { gsap, SplitText } from '../lib/fx.js';
import { RM } from '../lib/env.js';
import { HIGHLIGHTS } from '../lib/data.js';

/* One sentence that inks in word by word as it is read, then the four numbers the rest of the page backs up. */
export default function Statement() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (RM) return;
    let split;
    const ctx = gsap.context(() => {
      split = SplitText.create('.say-text', { type: 'words' });
      gsap.set(split.words, { opacity: .16 });
      gsap.to(split.words, { opacity: 1, ease: 'none', stagger: .12, scrollTrigger: { trigger: '.say-text', start: 'top 82%', end: 'bottom 48%', scrub: .5 } });
    }, root);
    return () => { ctx.revert(); split && split.revert(); };
  }, []);

  return (
    <section id="s01" className="say" data-sec ref={root} aria-label="Proof">
      <div className="wrap">
        <p className="say-text">I build the whole product: the interface, the API and the model behind it. Then I measure it, and make it faster.</p>
        <ul className="say-facts">
          {HIGHLIGHTS.map(([big, small]) => (
            <li key={big}><b>{big}</b><span>{small}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
