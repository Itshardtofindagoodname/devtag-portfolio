# devtag.fun (Vite + React + Tailwind)

- `src/pf/` the default view: hero with the measured Pry vs Git race, work (three case studies), experience, stack, about, contact. Styles in `src/pf/pf.css` (every class is `pf-` prefixed), scroll motion in `src/pf/motion.js` (GSAP + ScrollTrigger, driven by `data-reveal`, `data-rule`, `data-bar`, `data-count`), case-study content in `src/pf/reports.js`
- `src/template/` the simplified view (`?view=template`), `src/components/` dock nav, command palette (Ctrl K), view switcher
- `src/lib/data.js` shared copy and the measured numbers (`RACE`); the FAQ is mirrored in `index.html`
- `public/logo.svg`, `logo-light.svg`, `favicon.svg`: the dt mark (a ring, a stem and a crossbar; the orange point is the ring's centre). The icon PNGs and `og-image.png` are rendered from it
- `src/legacy.css`, `ui.css`, `redesign.css`, `round4.css`, `round5.css`: older styles, still used by the simplified view and the dock; some rules are dead
- The v1 static site lives in `../portfolio-old`

## SEO / GEO / AEO

- `index.html`: title, description, canonical, `en-IN` hreflang, geo meta (Asansol, IN-WB), Open Graph and Twitter cards, JSON-LD graph (WebSite, ProfilePage, BreadcrumbList, Person, ProfessionalService with `areaServed`, ItemList, FAQPage) and a `<noscript>` fallback with the same facts and FAQ. AI crawlers mostly skip JavaScript, so that fallback is what they read.
- `public/robots.txt`: search and AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, ...) explicitly allowed.
- `public/llms.txt`, `public/llms-full.txt`: plain-text summary and FAQ for LLMs.
- `public/sitemap.xml`: bump `lastmod` (and the JSON-LD `dateModified`) whenever content changes.
- `public/googleca93ddf291b06256.html`: Google Search Console ownership file. `public/aab7fb14448ab7a3580e6ef4bedd2e3a.txt`: IndexNow key (Bing, Yandex).
- The FAQ lives in `index.html` twice (JSON-LD and noscript) and in `public/llms-full.txt`; edit all three together.
