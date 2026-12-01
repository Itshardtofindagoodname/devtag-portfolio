import { useEffect, useState } from 'react';
import { UIProvider } from './lib/ui.jsx';
import Switcher from './components/Switcher.jsx';
import Finished from './Finished.jsx';
import Template from './template/Template.jsx';

const PAGES = { template: Template, finished: Finished };
const fromUrl = () => {
  const v = new URLSearchParams(location.search).get('view');
  return Object.hasOwn(PAGES, v) ? v : 'finished';
};

// a plain visit starts on the picker; a link that names a view or a section goes straight there
const greet = !new URLSearchParams(location.search).has('view') && !location.hash;

export default function App() {
  const [view, setView] = useState(fromUrl);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const back = () => setView(fromUrl());
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);

  useEffect(() => {
    const root = document.documentElement, tc = document.querySelector('meta[name=theme-color]');
    root.dataset.view = view;
    if (tc) tc.content = view === 'template' ? '#ffffff' : getComputedStyle(root).getPropertyValue('--bg').trim();
  }, [view]);

  const pick = v => {
    history.pushState(null, '', v === 'finished' ? location.pathname : `?view=${v}`);
    document.documentElement.dataset.view = v; // the new page measures itself with its own styles on
    setView(v);
    scrollTo(0, 0);
  };

  const Page = PAGES[view];
  return (
    <UIProvider>
      <Page key={`${view}${run}`} />
      <Switcher view={view} onPick={pick} greet={greet} onStart={() => { setRun(1); scrollTo(0, 0); }} />
    </UIProvider>
  );
}
