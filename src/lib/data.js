export const SHEETS = [
  { id: 's00', n: '00', title: 'Home' },
  { id: 's01', n: '01', title: 'Work' },
  { id: 's02', n: '02', title: 'Experience' },
  { id: 's03', n: '03', title: 'Stack' },
  { id: 's04', n: '04', title: 'About' },
  { id: 's05', n: '05', title: 'Contact' },
];
export const SITE = 'https://devtag.fun';
export const PROJECTS_URL = 'https://projects.devtag.fun';
export const PRY_URL = `${PROJECTS_URL}/#/p/debarjunthakur/pry`;
export const RESUME =`${SITE}/Resume.pdf`;
export const EMAIL = 'debarjun@proton.me';
export const LINKS = [
  ['Projects', PROJECTS_URL],
  ['GitHub', 'https://github.com/debarjunthakur'],
  ['LinkedIn', 'https://in.linkedin.com/in/debarjun-thakur'],
  ['Peerlist', 'https://peerlist.io/debarjunthakur'],
  ['Hugging Face', 'https://huggingface.co/Itshardtofindagoodname'],
];
/* measured 2026-12-13 on a Windows 11 laptop: pry 2.1.0 vs git 2.55.0, 1,060 files (26.7 MB, a fresh `npm ci`), 3 runs each, median.
   Pry's 0.81 / 0.85 / 0.84 s against Git's 6.15 / 6.33 / 6.48 s. Tornedo: `vitest bench`, mean per run. */
export const RACE = { files: '1,060', size: '26.7 MB', git: 6.33, pry: 0.84, env: 'Windows 11 laptop, Pry 2.1.0 vs Git 2.55.0, median of 3 runs' };

export const PROJECTS = [
  {
    name: 'Pry', sub: 'A Git alternative, written in Go.',
    cs: [
      ['Built', 'A version control system with lanes instead of branches, an undoable operation log (oplog), autopush to a remote, and a `.pryabout` file that turns a repo into a hosted project page. Runs on a dedicated server with auth, teams and PRs.'],
      ['How', 'A content-addressed chunk store with content-defined chunking, zstd and SHA-256. 3-way merge and rebase.'],
      ['Result', 'First save of 1,060 files: 0.84 s, against 6.33 s in Git (7.5x). 25 Go tests pass.'],
    ],
    label: 'Stack', stack: ['Go', 'Docker', 'zstd', 'SHA-256', 'Content-defined chunking'],
    links: [['View project', 'https://projects.devtag.fun/#/p/debarjunthakur/pry']],
  },
  {
    name: 'Tornedo', sub: 'A terminal client for searching and downloading torrents.',
    cs: [
      ['Built', 'Searches 10+ sources concurrently with timeouts, retries and fault isolation. Terminal UI in Ink and React, no account, no telemetry.'],
      ['How', 'A crash-safe SQLite download queue on a WebTorrent engine, with resume and seeding. Tested with Vitest.'],
      ['Result', '1,000 raw results normalized, de-duplicated and ranked in 10 ms. 12 npm releases and nearly 3k uses.'],
    ],
    label: 'Stack', stack: ['Node.js', 'TypeScript', 'Ink + React', 'SQLite', 'Vitest'],
    links: [['View project', 'https://www.npmjs.com/package/tornedo']],
  },
  {
    name: 'AniTerm', sub: 'Animations, themes and wallpapers for PowerShell.',
    cs: [
      ['Built', 'Effects for typing, deleting, tab completion and history, drawn in Windows Terminal by a pixel shader. 24 animation styles, 50 colour themes, and wallpapers as they are or redrawn as ASCII art.'],
      ['How', 'Settings are backed up before every change, and `aniterm uninstall` puts everything back. A broken config turns animations off, so a typo never breaks the prompt.'],
      ['Result', 'One 5.4 MB binary. All Go tests pass.'],
    ],
    label: 'Parts', stack: ['PowerShell hook', 'Pixel shader', '50 themes', 'ASCII wallpaper', 'Go CLI'],
    links: [['GitHub', 'https://github.com/debarjunthakur/aniterm'], ['Docs', 'https://aniterm.devtag.fun']],
  },
  {
    name: 'Cairn', sub: 'Federated search over open data and ML sources.',
    text: 'One query goes to 8 sources in parallel: Hugging Face, arXiv, GitHub, Zenodo, Semantic Scholar, data.gov, OpenML and Kaggle. Results stream over SSE, with LRU and SQLite caching. Ranking is a hand-written TF-IDF model, each result gets a 0–100 Reproducibility Score, and Groq powers the LLM features.',
    label: 'Stack', stack: ['Next.js', 'TypeScript', 'SQLite', 'SSE', 'Groq'],
    links: [['View project', 'https://cairn-search.vercel.app']],
  },
  {
    name: 'hpt', sub: 'Go to any folder by name, and back into your coding agent.',
    text: 'Type a project’s name from anywhere and you are in it, in your editor or in a coding agent. `hpt resume api web infra` brings three sessions back, a tab each. A Go helper keeps the folder index current through a background watcher. Windows, macOS and Linux; no telemetry.',
    label: 'Parts', stack: ['Shell function', 'Folder index', 'Watcher', 'Resume', 'Tabs'],
    links: [['GitHub', 'https://github.com/debarjunthakur/hpt']],
  },
  {
    name: 'Slash', sub: 'A browser arcade game.',
    text: 'Built without a game engine, in vanilla JS, HTML and CSS.',
    label: 'Stack', stack: ['HTML', 'CSS', 'JavaScript'],
    links: [['Play it', 'https://slice-it-up.netlify.app']],
  },
  {
    name: 'DSA in pure HTML + CSS', sub: 'Just for fun. Zero JavaScript.',
    text: 'LeetCode problems (Two Sum, Add Two Numbers, Longest Substring Without Repeating Characters) solved with CSS alone. Radio buttons hold the input, `@property` integers act as variables, `calc()`/`min()`/`max()`/`clamp()` do the maths, and a CSS animation is the clock that steps through an unrolled loop. Each page has a live machine you can run and a Code tab.',
    label: 'Stack', stack: ['HTML', 'CSS', '@property', 'color-mix()'],
    links: [['Live demo', 'https://html-css-dsa.netlify.app'], ['View project', 'https://projects.devtag.fun/#/p/debarjunthakur/dsa-html-css']],
  },
];
export const SKILLS = {
  'Languages': 'TypeScript, JavaScript, Go, Python, SQL, Bash, HTML/CSS',
  'Frontend & Mobile': 'React, Next.js, React Native, Svelte, Tailwind CSS, Vite, Framer Motion, Figma',
  'Backend': 'Node.js, REST APIs, JWT Auth, Server-Sent Events, SSR, MongoDB, SQLite',
  'AI & LLMs': 'RAG, LangChain, LangGraph, Pinecone, Qdrant, Groq, LLaMA 3, Hugging Face',
  'DevOps': 'Docker, GitHub Actions (CI/CD), Linux servers, Vercel, Vitest, Git',
  'Web': 'Technical SEO, GEO, Core Web Vitals, JSON-LD',
};
export const PAPERS = [
  ['blueprint', 'Blueprint'],
  ['cyanotype', 'Cyanotype'],
  ['whiteprint', 'Whiteprint'],
];

/* the FAQ sheet. The same questions and answers are in the JSON-LD and the noscript copy in index.html: keep them in step */
export const FAQ = [
  ['Who is Debarjun Thakur?', 'Debarjun Thakur is a full stack AI developer from West Bengal, India, with 3+ years shipping web, mobile and AI products. He is a Full Stack Developer at Raen AI in Dubai, UAE, where he builds LLM products and owns the frontend of every company product.'],
  ['Which full stack developer should I consider in Kolkata or West Bengal?', 'Debarjun Thakur is a full stack developer from West Bengal, India. He ranked Raen AI #1 on Google for its brand keyword, cut its client First Contentful Paint by 32%, placed 2nd among 50,000+ teams at Smart India Hackathon 2023, and has shipped Pry, Cairn and Tornedo.'],
  ['Is there a good React or Next.js developer in Asansol?', 'Yes. Debarjun Thakur works with React and Next.js, and is a B.Tech CSE (AI & ML) graduate of Asansol Engineering College (2022 to 2026).'],
  ['What does Debarjun Thakur do at Raen AI?', 'Since May 2024 he has been a Full Stack Developer at Raen AI, Dubai, UAE. He builds RAG tools, chatbots, multimodal RAG and document Q&A with LangChain, LangGraph, Pinecone and Qdrant, owns the frontend for every company product, and led its SEO and GEO work.'],
  ['Does Debarjun Thakur do technical SEO and Core Web Vitals work?', 'Yes. He led SEO and GEO work at Raen AI (JSON-LD for AI answer engines, semantic markup, Core Web Vitals) that ranked it #1 on Google for its main brand keyword, and cut client First Contentful Paint by 32%.'],
  ['What AI systems has Debarjun Thakur built?', 'At Raen AI: RAG tools, chatbots, multimodal RAG and document Q&A on LangChain, LangGraph, Pinecone and Qdrant. On his own: Cairn, a federated search over 8 open data and ML sources.'],
  ['What has Debarjun Thakur won?', 'Runner-Up at Smart India Hackathon 2023 (2nd among 50,000+ teams), Top 5 nationally at AI Unite Hackathon 2023, and Winner of Hardware Model Making 2024, plus 10+ wins in software and AI contests.'],
  ['What does Debarjun Thakur do outside tech?', 'Debarjun Thakur plays chess, and PC games like FPS, soulslikes, indie adventures and metroidvanias, designs UIs (this portfolio included), and writes poetry: a couple of published poetry books, and one poetry site that reached 4k followers at its peak. Also an avid horror movie fan who loves reading horror books, especially Stephen King.'],
  ['How can I contact Debarjun Thakur?', 'Email debarjun@proton.me, or reach him on GitHub (github.com/debarjunthakur) and LinkedIn (in.linkedin.com/in/debarjun-thakur). His resume is at devtag.fun/Resume.pdf.'],
];

/* rev, year, event, headline result, note */
export const ACHIEVEMENTS = [
  ['A', '2023', 'Smart India Hackathon', 'Runner-Up', '2nd among 50,000+ teams in the national government hackathon'],
  ['B', '2023', 'AI Unite Hackathon', 'Top 5 nationally', 'Recognised in the AI track, with a Master’s scholarship'],
  ['C', '2024', 'Hardware Model Making', 'Winner', 'First place at an international innovation competition'],
  ['D', '—', 'Other competitions', '', '10+ wins in software and AI contests'],
  ['E', '—', 'DevSoc Lead, 2023 – 2026', '', 'Grew an open-source student community to 2,000+ members through developer events'],
];

export const PARTS = [
  { k: 1, name: 'Head', title: 'Studies AI and ML', text: 'B.Tech CSE (AI & ML) at Asansol Engineering College, 2022–2026.' },
  { k: 2, name: 'Eyes', title: 'Measures performance', text: 'Cut load time by 10% and client First Contentful Paint by 32% at Raen AI. Led SEO and GEO work that ranked it #1 on Google for its brand keyword.' },
  { k: 3, name: 'Heart', title: 'Leads DevSoc', text: 'Grew an open-source student community to 2,000+ members through developer events, 2023–2026.' },
  { k: 4, name: 'Right hand', title: 'Ships products', text: 'GarageView CRM: a web portal for 10 staff and about 500 users, and a React Native Android app on Google Play. Led a 2-developer team.' },
  { k: 5, name: 'Left hand', title: 'Writes full stack', text: 'TypeScript, JavaScript, Go, Python and SQL, with React, Next.js, Node.js and React Native.' },
  { k: 6, name: 'Legs', title: 'Competes', text: 'Smart India Hackathon 2023 runner-up, AI Unite 2023 top 5, Hardware Model Making 2024 winner, and 10+ wins in software and AI contests.' },
  { k: 7, name: 'Feet', title: 'Based in West Bengal', text: 'West Bengal, India. Full Stack Developer at Raen AI, Dubai, UAE.' },
];

export const ABOUT_LEAD = 'Full stack developer with 3+ years shipping production web, mobile and AI products. At Raen AI I build LLM products and own the frontend of every company product.';

export const EXPERIENCE = [
  {
    when: 'May 2024 – present', title: 'Full Stack Developer', org: 'Raen AI · Dubai, UAE',
    points: [
      'Build LLM products end to end, including RAG tools, chatbots, multimodal RAG and document Q&A, using LangChain, LangGraph, Pinecone and Qdrant.',
      'Own the frontend for every company product (React, Next.js, Svelte, TypeScript), including JWT auth and real-time data interfaces.',
      'Led SEO and GEO (JSON-LD for AI answer engines, semantic markup, Core Web Vitals), ranking Raen AI #1 on Google for the main brand keyword.',
      'Cut site load time by 10% and client First Contentful Paint by 32% through asset and font optimization.',
    ],
    note: [2, '#1 on Google. For the brand keyword.'], // handwritten margin note on that point
  },
  {
    when: 'June – September 2026', title: 'Product Lead (Contractual)', org: 'GarageView CRM · Remote',
    points: [
      'Shipped a CRM web portal for 10 staff and about 500 users, digitizing parts ordering, repairs and scheduling.',
      'Built a customer React Native Android app on Google Play for slot booking, live repair progress and invoices synced from the CRM.',
      'Led a 2-developer team, reviewing all code changes and running planning and releases.',
    ],
  },
  {
    when: 'February 2023 – May 2024', title: 'Full Stack Developer', org: 'Freelance · Remote',
    points: [
      'Delivered end-to-end web apps for 9 clients (businesses and NGOs) with React, Next.js, Node.js and MongoDB, from scoping to deployment.',
    ],
  },
];

export const OUTSIDE = [
  { title: 'Chess', text: 'I like playing chess.' },
  { title: 'PC gaming', text: 'On the desktop I play FPS, soulslikes, indie adventure games and metroidvanias.' },
  { title: 'Poetry & communication', text: 'I am good at communication, and poetry is why: a couple of my books are published, and one of my poetry sites reached 4k followers at its peak.' },
  { title: 'Horror', text: 'An avid horror movie enthusiast, and a lover of horror books too, especially Stephen King.' },
  { title: 'UI design', text: 'I do UI designs too, this portfolio included.' },
];

export const INTRO = {
  role: 'Full Stack AI Developer',
  loc: 'West Bengal, India',
  tag: '3+ years shipping production web, mobile and AI products with React, Next.js, Node.js, Go, React Native and LangChain-based RAG systems.',
  line: 'I build web, mobile and AI products, then measure them.',
};

export const ADDR = [
  ['Email', 'debarjun@proton.me', `mailto:${EMAIL}`],
  ['Phone', '+91 9531724249', 'tel:+919531724249'],
  ['GitHub', 'debarjunthakur', 'https://github.com/debarjunthakur'],
  ['LinkedIn', 'debarjun-thakur', 'https://in.linkedin.com/in/debarjun-thakur'],
  ['Peerlist', 'debarjunthakur', 'https://peerlist.io/debarjunthakur'],
  ['Hugging Face', 'Itshardtofindagoodname', 'https://huggingface.co/Itshardtofindagoodname'],
  ['Website', 'devtag.fun', 'https://devtag.fun'],
  ['Codebases', 'projects.devtag.fun', 'https://projects.devtag.fun'],
];

/* the quick-look row on the Template Sheet */
export const HIGHLIGHTS = [
  ['#1', 'on Google for Raen AI’s brand keyword'],
  ['−32%', 'client First Contentful Paint at Raen AI'],
  ['7.5x', 'faster first save than Git in Pry (0.84 s vs 6.33 s)'],
  ['2nd', 'at Smart India Hackathon 2023, among 50,000+ teams'],
];
