import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Survey from '../components/Survey.jsx';

function Experience() {
  return (
    <Sheet id="s02" n="02" title="Experience" className="exp">
      <svg className="ghost" style={{ top: '14%', left: '-2%', width: 'min(220px,30vw)' }} aria-hidden="true"><use href="#g-win" /></svg>
      <Wrap n="02" title="Experience">
        <header className="shead"><h2><span className="num">02</span><span className="scr">Experience</span></h2></header>
        <div className="exp-grid">
          <div className="tl">
            <i className="tl-rule" />
            <article className="role">
              <p className="when mono">May 2024 – present</p>
              <h3>Frontend Developer</h3>
              <p className="org">Raen AI · Sharjah</p>
              <ul>
                <li>Primary frontend engineer for marketing pages, product interfaces and internal platforms.</li>
                <li>Led technical SEO (structured metadata, Core Web Vitals, semantic hierarchy, indexing), which helped Raen AI reach #1 on Google for its main brand keyword.<span className="note">#1 on Google. For the brand keyword.</span></li>
                <li>Owned performance: load time, asset delivery, rendering efficiency, responsive behavior.</li>
                <li>Led the frontend of the GarageView CRM web portal: auth flows, real-time data interfaces, responsive production delivery.</li>
              </ul>
            </article>
            <article className="role">
              <p className="when mono">2023 – May 2024</p>
              <h3>Freelance Software Developer</h3>
              <p className="org">Private businesses &amp; NGOs</p>
              <ul>
                <li>End-to-end projects for private businesses and NGOs: scoping, development, testing, handoff, across several client codebases at once.</li>
                <li>Shipped production apps with React, Next.js, REST APIs and MongoDB.</li>
              </ul>
            </article>
          </div>
          <Survey />
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Experience);
