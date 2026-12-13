import { useEffect, useState } from 'react';
import Site from './site/Site.jsx';
import Template from './template/Template.jsx';

const PAGES = { template: Template, finished: Site };
const fromUrl = () => {
  const v = new URLSearchParams(location.search).get('view');
  return Object.hasOwn(PAGES, v) ? v : 'finished';
};

export default function App() {
  const [view, setView] = useState(fromUrl);

  useEffect(() => {
    const back = () => setView(fromUrl());
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.view = view;
    const tc = document.querySelector('meta[name=theme-color]');
    if (tc) tc.content = view === 'template' ? '#ffffff' : '#eef5ff';
  }, [view]);

  const pick = v => {
    history.pushState(null, '', v === 'finished' ? location.pathname : `?view=${v}`);
    document.documentElement.dataset.view = v;
    setView(v);
    scrollTo(0, 0);
  };

  const Page = PAGES[view];
  return <Page key={view} go={() => pick(view === 'finished' ? 'template' : 'finished')} />;
}
