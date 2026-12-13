import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PAPERS } from './data.js';
import { swapPaper } from './paperSwap.js';

const Ctx = createContext(null);
export const useUI = () => useContext(Ctx);

const read = () => { try { return localStorage.getItem('paper'); } catch { return null; } };

// shared state for the pieces that talk to each other: terminal, command palette, paper stock
export function UIProvider({ children }) {
  const [terminal, setTerminal] = useState(false);
  const [palette, setPalette] = useState(false);
  const [paper, setPaperState] = useState(() => (PAPERS.some(p => p[0] === read()) ? read() : 'blueprint'));

  useEffect(() => {
    document.documentElement.dataset.paper = paper;
    const tc = document.querySelector('meta[name=theme-color]');
    if (tc) tc.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  }, [paper]);

  const setPaper = useCallback(p => {
    if (p === document.documentElement.dataset.paper) return;
    swapPaper(() => {
      document.documentElement.dataset.paper = p; // while the old sheet is off screen
      setPaperState(p);
      try { localStorage.setItem('paper', p); } catch { /* storage blocked */ }
    });
  }, []);
  const cyclePaper = useCallback(() => {
    const i = PAPERS.findIndex(p => p[0] === paper);
    const next = PAPERS[(i + 1) % PAPERS.length][0];
    setPaper(next);
    return next;
  }, [paper, setPaper]);

  const value = useMemo(() => ({
    terminal, setTerminal, palette, setPalette, paper, setPaper, cyclePaper,
    toggleTerminal: () => setTerminal(v => !v),
  }), [terminal, palette, paper, setPaper, cyclePaper]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
