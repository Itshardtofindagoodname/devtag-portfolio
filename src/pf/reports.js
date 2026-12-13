/* The three case studies. Every number was measured or comes from the resume; nothing here is estimated.
   bars: rows are scaled against the largest value in their group. */
export const REPORTS = [
  {
    id: 'pry', name: 'Pry', line: 'A Git alternative, written in Go.',
    problem: 'Version control that runs on your own machine: one static binary, no account, a web homepage for your projects on localhost, and a server you can deploy for a team.',
    decisions: [
      'Files are cut by content (a rolling gear hash, 16 to 256 KB), so editing a few bytes only stores the chunks around them.',
      'Chunks are named by SHA-256 and packed with solid zstd. `pry squeeze` recompresses at the strongest level, and `pry verify` proves nothing was lost.',
      'Lanes replace branches, and every operation goes into a log (oplog), so any step can be undone.',
    ],
    cost: 'Not faster everywhere. `status` on a clean tree took 0.20 to 0.26 s against Git’s 0.125 to 0.155 s when I measured it earlier, and data that is already compressed does not shrink.',
    proof: [
      { title: 'First save of 1,060 files', unit: 's', rows: [['Git', 6.33], ['Pry', 0.84, 1]] },
      { title: 'Size on disk', unit: 'MB', rows: [['Git, gc --aggressive', 8.56], ['Pry', 7.94], ['Pry, squeezed', 6.68, 1]] },
    ],
    facts: [['93 KB', 'history growth when one byte changes in a 50 MiB file'], ['25', 'Go tests passing']],
    note: 'Measured on 13 Dec 2026: Windows 11 laptop, Pry 2.1.0, Git 2.55.0, 3 runs, median. The method is in the Pry README.',
    stack: ['Go', 'Docker', 'zstd', 'SHA-256', 'Content-defined chunking'],
    links: [['Project page', 'https://projects.devtag.fun/#/p/debarjunthakur/pry']],
  },
  {
    id: 'tornedo', name: 'Tornedo', line: 'A terminal client for searching and downloading torrents.',
    problem: 'Searching several torrent sites means visiting each one, spotting duplicates by eye, and losing a download when the app dies.',
    decisions: [
      'Every source runs on its own with a timeout and retries, so one dead site never blocks the rest.',
      'Results are normalized, de-duplicated, ranked and grouped into one list.',
      'Downloads live in a SQLite queue and resume after a crash. No account, no telemetry.',
    ],
    cost: 'A search is only as fast as the slowest source that answers in time, which is why each source has a timeout. The merge itself is not the bottleneck.',
    proof: [
      { title: 'Time to process results', unit: 'ms', rows: [['Merge 10 sources × 100 results', 0.2, 1], ['Rank 100 raw results', 1.1], ['Rank 1,000 raw results', 10.3], ['200 inserts in one transaction', 16.1]] },
    ],
    facts: [['12', 'npm releases'], ['~3k', 'uses']],
    note: 'Measured on 13 Dec 2026 with `vitest bench`, mean per run.',
    stack: ['Node.js', 'TypeScript', 'Ink + React', 'SQLite', 'Vitest'],
    links: [['npm', 'https://www.npmjs.com/package/tornedo']],
  },
  {
    id: 'cairn', name: 'Cairn', line: 'Federated search over open data and ML sources.',
    problem: 'Datasets, models and papers are spread across Hugging Face, arXiv, GitHub, Kaggle and more, and each has its own search.',
    decisions: [
      'One query goes to all 8 sources in parallel and streams back over SSE, so results appear as each source answers.',
      'Ranking is a hand-written TF-IDF model, with LRU and SQLite caching in front of the sources.',
      'Each result gets a 0 to 100 Reproducibility Score. Groq powers the LLM features.',
    ],
    cost: null,
    proof: [],
    facts: [['8', 'sources searched in parallel'], ['0–100', 'Reproducibility Score on every result']],
    note: null,
    stack: ['Next.js', 'TypeScript', 'SQLite', 'SSE', 'Groq'],
    links: [['Live site', 'https://cairn-search.vercel.app']],
  },
];
