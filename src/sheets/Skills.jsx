import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';

function Skills() {
  return (
    <Sheet id="s04" n="04" title="Skills" className="skills">

  <Wrap n="04" title="Skills">
    
    <header className="shead"><h2><span className="num">04</span><span className="scr">Skills</span></h2><p className="note">bill of materials<svg viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6C20 2 40 8 56 24M56 24L46 22M56 24L52 14"/></svg></p></header>
    <div className="bom" role="table" aria-label="Bill of materials: skills by group">
      <div className="brow bhead mono" role="row"><span role="columnheader">Item</span><span role="columnheader">Group</span><span role="columnheader">Components</span><span role="columnheader">Qty</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">01</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-lang"/></svg>Languages</span><ul className="bc" role="cell"><li>Python</li><li>JavaScript</li><li>TypeScript</li><li>HTML</li><li>CSS</li><li>Kotlin</li><li>SQL</li><li>Dart</li><li>Go</li></ul><span className="bq mono" role="cell">09</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">02</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-ui"/></svg>Frontend</span><ul className="bc" role="cell"><li>React</li><li>Next.js</li><li>Vite</li><li>Tailwind CSS</li><li>PostCSS</li><li>React Native</li><li>Flutter</li></ul><span className="bq mono" role="cell">07</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">03</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-srv"/></svg>Backend</span><ul className="bc" role="cell"><li>Node.js</li><li>FastAPI</li><li>REST APIs</li><li>SSR</li><li>JWT auth</li><li>MongoDB</li><li>SQLite</li><li>SSE</li><li>PostgreSQL</li></ul><span className="bq mono" role="cell">09</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">04</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-ai"/></svg>AI / ML</span><ul className="bc" role="cell"><li>LangChain</li><li>Hugging Face</li><li>Groq API</li><li>LLaMA 3</li><li>Mixtral 8x7B</li><li>Unsloth</li><li>LoRA/PEFT</li><li>TRL</li><li>RAG</li><li>Salesforce BLIP</li></ul><span className="bq mono" role="cell">10</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">05</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-cloud"/></svg>Infrastructure</span><ul className="bc" role="cell"><li>Vercel</li><li>Netlify</li><li>AWS</li><li>Cloudflare</li><li>Docker</li><li>CI/CD</li><li>Jenkins</li><li>GitHub Actions</li></ul><span className="bq mono" role="cell">08</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">06</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-ease"/></svg>UI &amp; Motion</span><ul className="bc" role="cell"><li>Figma</li><li>Framer Motion</li><li>GSAP</li><li>Lenis</li></ul><span className="bq mono" role="cell">04</span></div>
      <div className="brow" role="row"><span className="bi mono" role="cell">07</span><span className="bg" role="cell"><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-gauge"/></svg>SEO &amp; Performance</span><ul className="bc" role="cell"><li>Technical SEO</li><li>Core Web Vitals</li><li>semantic HTML</li><li>structured metadata</li></ul><span className="bq mono" role="cell">04</span></div>
      <div className="brow btotal mono" role="row"><span role="cell"></span><span role="cell">Total</span><span role="cell"></span><span className="bq" role="cell">51</span></div>
    </div>
  </Wrap>

    </Sheet>
  );
}
export default memo(Skills);
