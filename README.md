# devtag.fun (Vite + React + Tailwind)

- `src/sections/` hero (pencil-drawn sketch that becomes the finished page) and about (Saturn in dots, seven facts as rocks in its ring)
- `src/sheets/` experience (punched time card), projects (test bench: live prototypes in `src/protos/`, architecture overlay in `Arch.jsx`), skills (monitor with autosuggest over a keyboard), achievements (postage stamps and a postcard), contact (postcard with a switchboard)
- `src/components/` dock nav, command palette (Ctrl K), ticker, Vara handwriting, sketch page, Saturn, time card
- `src/legacy.css` v1 styles, `src/ui.css` chrome, `src/redesign.css` hero/about/experience/contact + sketch underline, `src/v3.css` dots, loading plates, jumps, bench, desk, Saturn, time card, stamps
- The v1 static site lives in `../portfolio-old`

## SEO / GEO / AEO

- `index.html`: title, description, canonical, `en-IN` hreflang, geo meta (Asansol, IN-WB), Open Graph and Twitter cards, JSON-LD graph (WebSite, ProfilePage, BreadcrumbList, Person, ProfessionalService with `areaServed`, ItemList, FAQPage) and a `<noscript>` fallback with the same facts and FAQ. AI crawlers mostly skip JavaScript, so that fallback is what they read.
- `public/robots.txt`: search and AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, ...) explicitly allowed.
- `public/llms.txt`, `public/llms-full.txt`: plain-text summary and FAQ for LLMs.
- `public/sitemap.xml`: bump `lastmod` (and the JSON-LD `dateModified`) whenever content changes.
- `public/googleca93ddf291b06256.html`: Google Search Console ownership file. `public/aab7fb14448ab7a3580e6ef4bedd2e3a.txt`: IndexNow key (Bing, Yandex).
- The FAQ lives in `index.html` twice (JSON-LD and noscript) and in `public/llms-full.txt`; edit all three together.
