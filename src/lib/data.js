export const SHEETS = [
  { id: 's00', n: '00', title: 'Title block' },
  { id: 's01', n: '01', title: 'About' },
  { id: 's02', n: '02', title: 'Experience' },
  { id: 's03', n: '03', title: 'Projects' },
  { id: 's04', n: '04', title: 'Skills' },
  { id: 's05', n: '05', title: 'Achievements' },
  { id: 's06', n: '06', title: 'Outside tech' },
  { id: 's07', n: '07', title: 'FAQ' },
  { id: 's08', n: '08', title: 'Contact' },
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
export const PROJECTS = [
  {
    name: 'Pry', sub: 'A Git alternative, written in Go.',
    blurb: "Version control without branches to babysit: save, split work into lanes, and undo any operation, not just commits.",
    flow: ["Save", "Lane", "Undo", "Autopush"],
    can: ["save changes as commits", "start and switch lanes", "undo any operation from the oplog"],
    cant: ["merge or rebase here", "touch real files or a real remote"],
    cs: [
      ['Built', 'A version control system with lanes instead of branches, an undoable operation log (oplog), autopush to a remote, and a `.pryabout` file that turns a repo into a hosted project page. Runs on a dedicated server with auth, teams and PRs.'],
      ['How', 'A content-addressed chunk store with content-defined chunking, zstd and SHA-256. 3-way merge and rebase.'],
      ['Result', 'First save of 946 files: 0.5 s, against 5 s in Git (10x).'],
    ],
    label: 'Stack', stack: ['Go', 'Docker', 'zstd', 'SHA-256', 'Content-defined chunking'],
    links: [['View project', 'https://projects.devtag.fun/#/p/debarjunthakur/pry']],
  },
  {
    name: 'Cairn', sub: 'Federated search over open data and ML sources.',
    blurb: "One search box over eight open data and ML sources. Results stream in as each source answers, each with a reproducibility score.",
    flow: ["Query", "Fan out to 8", "Stream back", "Rank + score"],
    can: ["run a query and watch eight sources answer at their own pace", "sort by relevance or reproducibility"],
    cant: ["call the live APIs (results here are samples)", "use the Groq summaries"],
    cs: [
      ['Built', 'One query goes to 8 sources in parallel: Hugging Face, arXiv, GitHub, Zenodo, Semantic Scholar, data.gov, OpenML and Kaggle.'],
      ['How', 'Results stream over SSE, with LRU and SQLite caching. Ranking is a hand-written TF-IDF model. Each result gets a 0–100 Reproducibility Score, and Groq powers the LLM features.'],
    ],
    label: 'Stack', stack: ['Next.js', 'TypeScript', 'SQLite', 'SSE', 'Groq'],
    links: [['View project', 'https://cairn-search.vercel.app']],
  },
  {
    name: 'Tornedo', sub: 'A terminal client for searching and downloading torrents.',
    blurb: "Search torrent sources from the terminal and download without leaving it. No account, no telemetry.",
    flow: ["Search", "Pick", "Download", "Seed"],
    can: ["search a sample catalogue of Linux images and open films", "start, pause and resume downloads"],
    cant: ["download anything real", "add your own sources"],
    cs: [
      ['Built', 'Searches 10+ sources concurrently with timeouts, retries and fault isolation. Terminal UI in Ink and React, no account, no telemetry.'],
      ['How', 'A crash-safe SQLite download queue on a WebTorrent engine, with resume and seeding. Tested with Vitest.'],
      ['Result', '12 npm releases and nearly 3k uses.'],
    ],
    label: 'Stack', stack: ['Node.js', 'TypeScript', 'Ink + React', 'SQLite', 'Vitest'],
    links: [['View project', 'https://www.npmjs.com/package/tornedo']],
  },
  {
    name: 'hpt', sub: 'Go to any folder by name, and back into your coding agent.',
    blurb: "Jump to any project folder by name, and bring your coding agents back where you left them, one tab each.",
    flow: ["Type a name", "Look up index", "Jump", "Resume agents"],
    can: ["jump with hpt <name>", "resume several agents with hpt resume", "list the index with hpt ls"],
    cant: ["run real shell commands", "reach folders outside the sample index"],
    text: 'Type a project’s name from anywhere and you are in it, in your editor or in a coding agent. `hpt resume api web infra` brings three sessions back, a tab each. A Go helper keeps the folder index current through a background watcher. Windows, macOS and Linux; no telemetry.',
    label: 'Parts', stack: ['Shell function', 'Folder index', 'Watcher', 'Resume', 'Tabs'],
    links: [['GitHub', 'https://github.com/debarjunthakur/hpt']],
  },
  {
    name: 'AniTerm', sub: 'Animations, themes and wallpapers for PowerShell.',
    blurb: "Makes PowerShell feel alive: every keystroke animates, with themes and ASCII wallpapers, and one command undoes it all.",
    flow: ["Keystroke", "Hook fires", "Shader draws", "Theme applies"],
    can: ["type and delete to see the effects", "switch themes and effects", "toggle the ASCII wallpaper"],
    cant: ["run real PowerShell", "use the real pixel shader (this is a DOM stand-in)"],
    text: 'Effects for typing, deleting, tab completion and history, drawn in Windows Terminal by a pixel shader. 50 themes, and wallpapers as they are or redrawn as ASCII art. `aniterm uninstall` puts everything back.',
    label: 'Parts', stack: ['PowerShell hook', 'Pixel shader', '50 themes', 'ASCII wallpaper', 'Go CLI'],
    links: [['GitHub', 'https://github.com/debarjunthakur/aniterm'], ['Docs', 'https://aniterm.devtag.fun']],
  },
  {
    name: 'Slash', sub: 'A browser arcade game.',
    blurb: "A slicing arcade game in plain JavaScript and canvas, no engine.",
    flow: ["Throw", "Swipe", "Slice", "Score"],
    can: ["play a round with a mouse or a finger", "restart as often as you like"],
    cant: ["save a high score", "play the full game here (it is at the link)"],
    text: 'Built without a game engine, in vanilla JS, HTML and CSS.',
    label: 'Stack', stack: ['HTML', 'CSS', 'JavaScript'],
    links: [['Play it', 'https://slice-it-up.netlify.app']],
  },
  {
    name: 'DSA in pure HTML + CSS', sub: 'Just for fun. Zero JavaScript.',
    blurb: "Algorithms computed by CSS alone: radio buttons are the input, custom properties the registers, calc() the arithmetic.",
    flow: ["Pick inputs", "Set registers", "calc()", "Read output"],
    can: ["add two digits with carry, computed by CSS with no JavaScript"],
    cant: ["run Two Sum or Longest Substring here (they are in the live demo)"],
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

/* rev, year, event, headline result, note, the figure printed big on its stamp */
export const ACHIEVEMENTS = [
  ['A', '2023', 'Smart India Hackathon', 'Runner-Up', '2nd among 50,000+ teams in the national government hackathon', '2nd'],
  ['B', '2023', 'AI Unite Hackathon', 'Top 5 nationally', 'Recognised in the AI track, with a Master’s scholarship', 'Top 5'],
  ['C', '2024', 'Hardware Model Making', 'Winner', 'First place at an international innovation competition', '1st'],
  ['D', '—', 'Other competitions', '', '10+ wins in software and AI contests', '10+'],
  ['E', '—', 'DevSoc Lead, 2023 – 2026', '', 'Grew an open-source student community to 2,000+ members through developer events', '2k+'],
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

/* span: first and last month worked, for the time card (no last month: still there). figs: the numbers printed big on the role */
export const EXPERIENCE = [
  {
    when: 'May 2024 – present', short: 'Raen AI', span: ['2024-05'], title: 'Full Stack Developer', org: 'Raen AI · Dubai, UAE',
    points: [
      'Build LLM products end to end, including RAG tools, chatbots, multimodal RAG and document Q&A, using LangChain, LangGraph, Pinecone and Qdrant.',
      'Own the frontend for every company product (React, Next.js, Svelte, TypeScript), including JWT auth and real-time data interfaces.',
      'Led SEO and GEO (JSON-LD for AI answer engines, semantic markup, Core Web Vitals), ranking Raen AI #1 on Google for the main brand keyword.',
      'Cut site load time by 10% and client First Contentful Paint by 32% through asset and font optimization.',
    ],
    note: [2, '#1 on Google. For the brand keyword.'], // handwritten margin note on that point
    figs: [['#1', 'on Google for the brand keyword'], ['32%', 'faster first paint for clients'], ['10%', 'faster site load']],
  },
  {
    when: 'June – September 2026', short: 'GarageView', span: ['2026-06', '2026-09'], title: 'Product Lead (Contractual)', org: 'GarageView CRM · Remote',
    points: [
      'Shipped a CRM web portal for 10 staff and about 500 users, digitizing parts ordering, repairs and scheduling.',
      'Built a customer React Native Android app on Google Play for slot booking, live repair progress and invoices synced from the CRM.',
      'Led a 2-developer team, reviewing all code changes and running planning and releases.',
    ],
    figs: [['~500', 'users on the app'], ['10', 'staff on the portal'], ['2', 'developers led']],
  },
  {
    when: 'February 2023 – May 2024', short: 'Freelance', span: ['2023-02', '2024-05'], title: 'Full Stack Developer', org: 'Freelance · Remote',
    points: [
      'Delivered end-to-end web apps for 9 clients (businesses and NGOs) with React, Next.js, Node.js and MongoDB, from scoping to deployment.',
    ],
    figs: [['9', 'clients, businesses and NGOs'], ['0→1', 'scoping to deployment']],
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
  ['-32%', 'client First Contentful Paint at Raen AI'],
  ['10x', 'faster first save than Git in Pry (0.5 s vs 5 s)'],
  ['2nd', 'at Smart India Hackathon 2023, among 50,000+ teams'],
];
