import { memo, useEffect, useRef, useState } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import { FAQ } from '../lib/data.js';
import { RM } from '../lib/env.js';

/* the FAQ is a message thread: pick a question, it is asked, the answer is typed back */
function Faq() {
  const [log, setLog] = useState([]); // question indexes, each followed by its answer once typed
  const [typing, setTyping] = useState(false);
  const body = useRef(null), timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { body.current.scrollTop = body.current.scrollHeight; }, [log, typing]);

  const ask = i => {
    if (typing) return;
    setLog(l => [...l, { i, q: true }]);
    setTyping(true);
    timer.current = setTimeout(() => { setLog(l => [...l, { i }]); setTyping(false); }, RM ? 0 : 800);
  };
  const asked = i => log.some(m => m.q && m.i === i);

  return (
    <Sheet id="s07" n="07" title="FAQ" className="faq">
      <Wrap n="07" title="FAQ">
        <header className="shead"><h2><span className="num">07</span><span className="scr">FAQ</span></h2><p className="shead-sub">Quick answers to the questions I get most.</p></header>
        <div className="ask">
          <ul className="ask-q" aria-label="Questions">
            {FAQ.map(([q], i) => <li key={q}><button type="button" data-mag disabled={asked(i) || typing} onClick={() => ask(i)}>{q}</button></li>)}
          </ul>
          <div className="chat">
            <div className="chat-h mono"><span>Query log · Rev A</span><span>{log.filter(m => m.q).length}/{FAQ.length} asked</span></div>
            <div className="chat-b" data-lenis-prevent ref={body} role="log" aria-live="polite">
              <p className="msg a">Pick a question on the left and I will answer it here.</p>
              {log.map((m, k) => <p key={k} className={`msg ${m.q ? 'q' : 'a'}`}>{FAQ[m.i][m.q ? 0 : 1]}</p>)}
              {typing && <p className="msg a" aria-hidden="true"><i /><i /><i /></p>}
            </div>
          </div>
        </div>
      </Wrap>
    </Sheet>
  );
}
export default memo(Faq);
