/* The three proofs. Every number was measured on 13 Dec 2026 or comes from the résumé; nothing is estimated.
   bars: rows are scaled against the largest value in their group. */
export const REPORTS = [
  {
    id: 'pry', name: 'Pry', line: 'A Git alternative, written in Go.',
    stat: ['7.5x', 'faster first save than Git on 1,060 files'],
    media: { type: 'img', src: '/media/pry-home.jpg', alt: 'Pry’s local home page: a contribution chart for the year and a command to save the next moment.', w: 1600, h: 790 },
    panel: { type: 'bars', title: 'First save of 1,060 files, in seconds', unit: 's', rows: [['Git', 6.33], ['Pry', 0.84, 1]], replay: true },
    notes: {
      problem: 'Version control that runs on your own machine: one static binary, no account, a web homepage for your projects on localhost, and a server you can deploy for a team.',
      decisions: [
        'Files are cut by content (a rolling gear hash, 16 to 256 KB), so editing a few bytes only stores the chunks around them.',
        'Chunks are named by SHA-256 and packed with solid zstd. `pry squeeze` recompresses at the strongest level, and `pry verify` proves nothing was lost.',
        'Lanes replace branches, and every operation goes into a log (oplog), so any step can be undone.',
      ],
      cost: 'Not faster everywhere. `status` on a clean tree took 0.20 to 0.26 s against Git’s 0.125 to 0.155 s when I measured it earlier, and data that is already compressed does not shrink.',
      bars: [
        { title: 'First save of 1,060 files, in seconds', rows: [['Git', 6.33], ['Pry', 0.84, 1]] },
        { title: 'Size on disk, in MB', rows: [['Git, gc --aggressive', 8.56], ['Pry', 7.94], ['Pry, squeezed', 6.68, 1]] },
      ],
      facts: [['93 KB', 'history growth when one byte changes in a 50 MiB file'], ['25', 'Go tests passing']],
      method: 'Measured on 13 Dec 2026 on a Windows 11 laptop: Pry 2.1.0 against Git 2.55.0, three runs, median. The method is in the Pry README.',
      image: { src: '/media/pry-repo.jpg', alt: 'Pry’s project page for itself: 291 files, 36 moments, 2 lanes, 17 MB on disk, 3.4 times compressed.', w: 1600, h: 366 },
    },
    stack: ['Go', 'Docker', 'zstd', 'SHA-256', 'Content-defined chunking'],
    links: [['Open the project', 'https://projects.devtag.fun/#/p/debarjunthakur/pry']],
  },
  {
    id: 'tornedo', name: 'Tornedo', line: 'A terminal client for searching and downloading torrents.',
    stat: ['10 ms', 'to normalize, de-duplicate and rank 1,000 raw results'],
    media: { type: 'img', src: '/media/tornedo-home.jpg', alt: 'Tornedo’s terminal home screen: a search prompt and the line “search every enabled source at once”.', w: 970, h: 340 },
    panel: { type: 'bars', title: 'Time to process results, in milliseconds', unit: 'ms', rows: [['Merge 10 sources × 100 results', 0.2, 1], ['Rank 100 raw results', 1.1], ['Rank 1,000 raw results', 10.3], ['200 inserts, one transaction', 16.1]] },
    notes: {
      problem: 'Searching several torrent sites means visiting each one, spotting duplicates by eye, and losing a download when the app dies.',
      decisions: [
        'Every source runs on its own with a timeout and retries, so one dead site never blocks the rest.',
        'Results are normalized, de-duplicated, ranked and grouped into one list.',
        'Downloads live in a SQLite queue and resume after a crash. No account, no telemetry.',
      ],
      cost: 'A search is only as fast as the slowest source that answers in time, which is why each source has a timeout. The merge itself is not the bottleneck.',
      bars: [
        { title: 'Time to process results, in milliseconds', rows: [['Merge 10 sources × 100 results', 0.2, 1], ['Rank 100 raw results', 1.1], ['Rank 1,000 raw results', 10.3], ['200 inserts, one transaction', 16.1]] },
      ],
      facts: [['12', 'npm releases'], ['~3k', 'uses']],
      method: 'Measured on 13 Dec 2026 with `vitest bench`, mean per run.',
    },
    stack: ['Node.js', 'TypeScript', 'Ink + React', 'SQLite', 'Vitest'],
    links: [['Open on npm', 'https://www.npmjs.com/package/tornedo']],
  },
  {
    id: 'aniterm', name: 'AniTerm', line: 'Animations, themes and wallpapers for PowerShell.',
    stat: ['50', 'colour themes and 24 animation styles, from one 5.4 MB binary'],
    media: { type: 'video', src: '/media/aniterm-demo.mp4', poster: '/media/aniterm-poster.jpg', alt: 'A recording of AniTerm in Windows Terminal: typing effects, then colour themes over an ASCII wallpaper.', w: 960, h: 540 },
    panel: { type: 'facts', rows: [['24', 'animation styles'], ['50', 'colour themes'], ['7', 'smooth GPU effects'], ['5.4 MB', 'one binary']] },
    notes: {
      problem: 'PowerShell has no built-in way to animate typing, deleting, completion or history, or to theme Windows Terminal from one command.',
      decisions: [
        'A pixel shader draws every effect smoothly, in the text’s own colour. Without it, the same styles fall back to text-character versions.',
        'Settings are backed up to `settings.json.aniterm.bak` before every change, and every `off` command and `aniterm uninstall` undo them.',
        'A broken config turns animations off, so a typo never breaks the prompt.',
      ],
      cost: 'Windows only: PowerShell 7 or 5.1, with Windows Terminal for the smooth effects. The Enter effect delays a command by 0.65 s at speed 1.',
      bars: [],
      facts: [['24', 'animation styles: 6 typing, 6 backspace, 7 completion, 5 history'], ['50', 'colour themes'], ['5.4 MB', 'one binary'], ['All', 'Go tests pass on 13 Dec 2026']],
      method: 'Counts from the README and the source; the binary size and the test run were taken on 13 Dec 2026.',
    },
    stack: ['PowerShell hook', 'Pixel shader', 'Go CLI', 'ASCII wallpaper'],
    links: [['GitHub', 'https://github.com/debarjunthakur/aniterm'], ['Docs', 'https://aniterm.devtag.fun']],
  },
];
