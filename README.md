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

## SEO

`index.html` carries the title, description, canonical (`https://devtag.fun/`), Open Graph and Twitter cards, and JSON-LD (WebSite, ProfilePage, Person, ItemList). `public/` has robots.txt, sitemap.xml, site.webmanifest, the OG image and icons. Put `Resume.pdf` in `public/` so `https://devtag.fun/Resume.pdf` resolves.
