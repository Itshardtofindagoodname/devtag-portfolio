# devtag.fun (Vite + React + Tailwind)

- `src/site/` the default view, a print-shop identity: the dt mark as a halftone canvas (`Halftone.jsx`), the name in two plates (`Hero.jsx`), a pinned stack of three proofs with real captures printed in two inks (`Work.jsx`), then experience (tabbed), stack, recognition, about, contact (`Rest.jsx`). Case-study content and measurements are in `reports.js`; styles in `site.css`
- `src/base.css` the four inks, the type, a reset, shared by both views; `src/template/` the plain view (`?view=template`)
- `src/lib/data.js` shared copy and the measured numbers; the FAQ is mirrored in `index.html`
- `public/media/` the captures: Pry's home page, Tornedo's terminal (cropped), a 17-second AniTerm loop. Check any new capture for names, handles and titles before adding it
- `public/logo.svg`, `logo-light.svg`, `favicon.svg`: the dt mark (a ring, a stem and a crossbar; the orange point is the ring's centre)
- `PRODUCT.md`, `DESIGN.md`: the brief and the design system the build follows
- The v1 static site lives in `../portfolio-old`

## SEO / GEO / AEO

- `index.html`: title, description, canonical, `en-IN` hreflang, geo meta (Asansol, IN-WB), Open Graph and Twitter cards, JSON-LD graph (WebSite, ProfilePage, BreadcrumbList, Person, ProfessionalService with `areaServed`, ItemList, FAQPage) and a `<noscript>` fallback with the same facts and FAQ. AI crawlers mostly skip JavaScript, so that fallback is what they read.
- `public/robots.txt`: search and AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, ...) explicitly allowed.
- `public/llms.txt`, `public/llms-full.txt`: plain-text summary and FAQ for LLMs.
- `public/sitemap.xml`: bump `lastmod` (and the JSON-LD `dateModified`) whenever content changes.
- `public/googleca93ddf291b06256.html`: Google Search Console ownership file. `public/aab7fb14448ab7a3580e6ef4bedd2e3a.txt`: IndexNow key (Bing, Yandex).
- The FAQ lives in `index.html` twice (JSON-LD and noscript) and in `public/llms-full.txt`; edit all three together.
