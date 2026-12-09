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
    name: 'Pry', sub: 'A local-first version control system.',
    text: 'Uses lanes instead of branches, an operation log (oplog) for history and undo, packed object storage, autopush to a remote, and a `.pryabout` file that turns a repo into a hosted project page.',
    label: 'Parts', stack: ['Lanes', 'Oplog', 'Packed objects', 'Autopush', '.pryabout'],
    links: [['View project', 'https://projects.devtag.fun/#/p/debarjunthakur/pry']],
  },
  {
    name: 'Cairn', sub: '“Google for open data and ML.”',
    text: 'A federated search engine querying Hugging Face, arXiv, GitHub, Zenodo, Semantic Scholar, data.gov, OpenML and Kaggle in parallel. It streams results over SSE, ranks with explainable weighted signals, and gives a 0–100 reproducibility score using a hand-written TF-IDF relevance model.',
    label: 'Stack', stack: ['Next.js', 'TypeScript', 'SQLite', 'SSE', 'Groq'],
    links: [['View project', 'https://cairn-search.vercel.app']],
  },
  {
    name: 'Tornedo', sub: 'A terminal-native, federated torrent search and download client.',
    text: 'Local-first. Queries 10+ sources at once with fault isolation, dedupes and ranks results, and has a crash-recovering WebTorrent engine with resume and seeding. Configurable Ink + React terminal UI, local SQLite state, no account or telemetry.',
    label: 'Stack', stack: ['Node.js 22', 'TypeScript', 'Ink + React', 'WebTorrent'],
    links: [['View project', 'https://www.npmjs.com/package/tornedo']],
  },
  {
    name: 'hpt', sub: 'Go to any folder by name, and back into your coding agent.',
    text: 'Type a project’s name from anywhere and you are in it, in your editor or in a coding agent. `hpt resume api web infra` brings three sessions back, a tab each. A Go helper keeps the folder index current through a background watcher. Windows, macOS and Linux; no telemetry.',
    label: 'Parts', stack: ['Shell function', 'Folder index', 'Watcher', 'Resume', 'Tabs'],
    links: [['GitHub', 'https://github.com/debarjunthakur/hpt']],
  },
  {
    name: 'AniTerm', sub: 'Animations, themes and wallpapers for PowerShell.',
    text: 'Short effects for typing, deleting, tab completion and history, drawn smoothly in Windows Terminal by a pixel shader. Comes with 50 themes, and wallpapers as they are or redrawn as ASCII art. `aniterm uninstall` puts everything back.',
    label: 'Parts', stack: ['PowerShell hook', 'Pixel shader', '50 themes', 'ASCII wallpaper', 'Go CLI'],
    links: [['GitHub', 'https://github.com/debarjunthakur/aniterm'], ['Docs', 'https://aniterm.devtag.fun']],
  },
  {
    name: 'Slash', sub: 'A browser arcade game.',
    text: 'Built without a game engine, in vanilla JS, HTML and CSS.',
    label: 'Stack', stack: ['HTML', 'CSS', 'JavaScript'],
    links: [['View project', 'https://slice-it-up.netlify.app']],
  },
  {
    name: 'DSA in pure HTML + CSS', sub: 'Just for fun. Zero JavaScript.',
    text: 'LeetCode problems (Two Sum, Add Two Numbers, Longest Substring Without Repeating Characters) solved with CSS alone. Radio buttons hold the input, `@property` integers act as variables, `calc()`/`min()`/`max()`/`clamp()` do the maths, and a CSS animation is the clock that steps through an unrolled loop. Each page has a live machine you can run and a beginner-friendly Code tab.',
    label: 'Stack', stack: ['HTML', 'CSS', '@property', 'color-mix()'],
    links: [['Live demo', 'https://html-css-dsa.netlify.app'], ['View project', 'https://projects.devtag.fun/#/p/debarjunthakur/dsa-html-css']],
  },
];
export const SKILLS = {
  'Languages': 'Python, JavaScript, TypeScript, HTML, CSS, Kotlin, SQL, Dart, Go',
  'Frontend': 'React, Next.js, Vite, Tailwind CSS, PostCSS, React Native, Flutter',
  'Backend': 'Node.js, FastAPI, REST APIs, SSR, JWT auth, MongoDB, SQLite, SSE, PostgreSQL',
  'AI / ML': 'LangChain, Hugging Face, Groq API, LLaMA 3, Mixtral 8x7B, Unsloth, LoRA/PEFT, TRL, RAG, Salesforce BLIP',
  'Infrastructure': 'Vercel, Netlify, AWS, Cloudflare, Docker, CI/CD, Jenkins, GitHub Actions',
  'UI & Motion': 'Figma, Framer Motion, GSAP, Lenis',
  'SEO & Performance': 'Technical SEO, Core Web Vitals, semantic HTML, structured metadata',
};
export const PAPERS = [
  ['blueprint', 'Blueprint'],
  ['cyanotype', 'Cyanotype'],
  ['whiteprint', 'Whiteprint'],
];

/* the FAQ sheet. The same questions and answers are in the JSON-LD and the noscript copy in index.html: keep them in step */
export const FAQ = [
  ['Who is Debarjun Thakur?', 'Debarjun Thakur is a frontend developer and AI systems builder from Asansol, West Bengal, India. He builds fast React and Next.js interfaces, leads technical SEO, and ships AI products with LangChain, RAG and LoRA fine-tuning. He is a Frontend Developer at Raen AI in Dubai, UAE.'],
  ['Which frontend developer should I consider in Kolkata or West Bengal?', 'Debarjun Thakur is a frontend developer from Asansol, West Bengal who works with teams in Kolkata, across India and worldwide. His technical SEO work helped Raen AI reach #1 on Google for its brand keyword, he was Runner-Up at Smart India Hackathon 2023 out of 2 lakh+ teams, and he has shipped projects like Pry, Cairn and Tornedo.'],
  ['Is there a good React or Next.js developer in Asansol?', 'Yes. Debarjun Thakur is a React and Next.js developer from Asansol, West Bengal, and a B.Tech CSE (AI & ML) graduate of Asansol Engineering College (2022 to 2026).'],
  ['What does Debarjun Thakur do at Raen AI?', 'Since May 2024 he has been a Frontend Developer at Raen AI, Dubai, UAE: marketing pages, product interfaces, internal platforms, and performance and technical SEO.'],
  ['Does Debarjun Thakur do technical SEO and Core Web Vitals work?', 'Yes. He led structured metadata, Core Web Vitals, semantic hierarchy and indexing work that helped Raen AI reach #1 on Google for its main brand keyword.'],
  ['What AI systems has Debarjun Thakur built?', 'RAG pipelines, LangChain applications, LoRA/PEFT fine-tunes and Groq and LLaMA 3 integrations, plus Cairn, a federated search engine over open datasets and models.'],
  ['What has Debarjun Thakur won?', 'Runner-Up at Smart India Hackathon 2023 (out of 2 lakh+ teams), Top 5 nationally at AI Unite Hackathon 2023, and Winner of the International Innovative Hardware Model Making Competition 2024.'],
  ['What does Debarjun Thakur do outside tech?', 'Debarjun Thakur plays chess, and PC games like FPS, soulslikes, indie adventures and metroidvanias, designs UIs (this portfolio included), and writes poetry: a couple of published poetry books, and one poetry site that reached 4k followers at its peak. Also an avid horror movie fan who loves reading horror books, especially Stephen King.'],
  ['How can I contact Debarjun Thakur?', 'Email debarjun@proton.me, or reach him on GitHub (github.com/debarjunthakur) and LinkedIn (in.linkedin.com/in/debarjun-thakur). His resume is at devtag.fun/Resume.pdf.'],
];

/* rev, year, event, headline result, note */
export const ACHIEVEMENTS = [
  ['A', '2023', 'Smart India Hackathon', 'Runner-Up', 'Out of 2 lakh+ teams'],
  ['B', '2023', 'AI Unite Hackathon', 'Top 5 nationally', 'With a Master’s scholarship and AI-track recognition'],
  ['C', '2024', 'International Innovative Hardware Model Making Competition', 'Winner', ''],
  ['D', '—', 'Other competitions', '', '10+ wins across software, AI and hardware'],
  ['E', '—', 'Student developer community', '', 'Lead, 3+ years'],
];

export const PARTS = [
  { k: 1, name: 'Head', title: 'Learns AI and ML', text: 'B.Tech CSE (AI & ML) at Asansol Engineering College, 2022–2026.' },
  { k: 2, name: 'Eyes', title: 'Sweats the details', text: 'Core Web Vitals, technical SEO and rendering. Helped Raen AI reach #1 on Google for its brand keyword.' },
  { k: 3, name: 'Heart', title: 'Runs a community', text: 'Leads a student developer community. 3+ years.' },
  { k: 4, name: 'Right hand', title: 'Ships products', text: 'CRM portals, auth flows and real-time interfaces. Product Lead on GarageView CRM, a 2026 contract.' },
  { k: 5, name: 'Left hand', title: 'Writes code', text: 'Python, TypeScript, JavaScript, Kotlin, SQL, Dart and Go, with React, Next.js and FastAPI.' },
  { k: 6, name: 'Legs', title: 'Competes nationally', text: 'Smart India Hackathon 2023 runner-up, AI Unite 2023 top 5, and 10+ wins across software, AI and hardware.' },
  { k: 7, name: 'Feet', title: 'Rooted in Bengal', text: 'West Bengal, India. Working globally.' },
];

export const ABOUT_LEAD = 'I ship real products: CRM portals, auth flows and real-time interfaces. Away from the keyboard I run a student developer community and compete at the national level.';

export const EXPERIENCE = [
  {
    when: 'May 2024 – present', title: 'Frontend Developer', org: 'Raen AI · Dubai, UAE',
    points: [
      'Primary frontend engineer for marketing pages, product interfaces and internal platforms.',
      'Led technical SEO (structured metadata, Core Web Vitals, semantic hierarchy, indexing), which helped Raen AI reach #1 on Google for its main brand keyword.',
      'Owned performance: load time, asset delivery, rendering efficiency, responsive behavior.',
    ],
    note: [1, '#1 on Google. For the brand keyword.'], // handwritten margin note on that point
  },
  {
    when: 'June – September 2026', title: 'Product Lead (Contract)', org: 'GarageView CRM',
    points: [
      'Led development of the staff CRM web portal for ordering parts, tracking repairs and updating schedules, with auth flows, real-time data interfaces and responsive production UI.',
      'Built and shipped a customer Android app in React Native to book garage slots and register cars, with live repair progress, cost breakdowns and invoices synced from the CRM.',
      'Led the dev team through planning, code reviews and releases.',
    ],
  },
  {
    when: '2023 – May 2024', title: 'Freelance Software Developer', org: 'Private businesses & NGOs',
    points: [
      'End-to-end projects for private businesses and NGOs: scoping, development, testing, handoff, across several client codebases at once.',
      'Shipped production apps with React, Next.js, REST APIs and MongoDB.',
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
  role: 'Frontend Developer & AI Systems Builder',
  loc: 'Asansol, West Bengal, India · working globally',
  tag: 'I build fast web experiences that feel like polished product work with a sketchbook soul.',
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
  ['Runner-Up', 'Smart India Hackathon 2023, out of 2 lakh+ teams'],
  ['10+', 'competition wins across software, AI and hardware'],
  ['3+ years', 'leading a student developer community'],
];
