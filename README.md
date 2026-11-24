# devtag.fun (Vite + React + Tailwind)

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

- `src/sections/` hero (pencil-drawn sketch that becomes the finished page) and about (da Vinci-style study figure)
- `src/sheets/` experience (survey map), projects, skills, achievements, contact (postcard with a switchboard)
- `src/components/` dock nav, command palette (Ctrl K), terminal, cursor, ticker, Vara handwriting, sketch page, study figure, survey
- `src/legacy.css` v1 styles, `src/ui.css` chrome, `src/redesign.css` hero/about/experience/contact + sketch underline
- `scripts/geo.mjs` regenerates `src/lib/geo.js` (map coastlines) from world-atlas
- The v1 static site lives in `../portfolio-old`

## SEO / GEO / AEO

- `index.html`: title, description, canonical, `en-IN` hreflang, geo meta (Asansol, IN-WB), Open Graph and Twitter cards, JSON-LD graph (WebSite, ProfilePage, BreadcrumbList, Person, ProfessionalService with `areaServed`, ItemList, FAQPage) and a `<noscript>` fallback with the same facts and FAQ. AI crawlers mostly skip JavaScript, so that fallback is what they read.
- `public/robots.txt`: search and AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, ...) explicitly allowed.
- `public/llms.txt`, `public/llms-full.txt`: plain-text summary and FAQ for LLMs.
- `public/sitemap.xml`: bump `lastmod` (and the JSON-LD `dateModified`) whenever content changes.
- `public/googleca93ddf291b06256.html`: Google Search Console ownership file. `public/aab7fb14448ab7a3580e6ef4bedd2e3a.txt`: IndexNow key (Bing, Yandex).
- The FAQ lives in `index.html` twice (JSON-LD and noscript) and in `public/llms-full.txt`; edit all three together.
