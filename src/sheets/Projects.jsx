import { memo } from 'react';
import { Sheet, Wrap } from '../components/Sheet.jsx';
import Rich from '../components/Rich.jsx';
import Bp, { IC } from '../components/Bp.jsx';
import { PROJECTS } from '../lib/data.js';

const FigInfo = ({ p }) => (
  <div className="fig-info">
    <div className="fig-head">
      <h3>{p.name}</h3>
      {p.links.map(([t, href]) => <Bp key={href} icon={IC.out} href={href} target="_blank" rel="noopener" aria-label={`${p.name}: ${t}`} data-mag>{t}</Bp>)}
    </div>
    <p className="sub">{p.sub}</p>
    {p.cs ? <dl className="cs">{p.cs.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd><Rich text={v} /></dd></div>)}</dl> : <p><Rich text={p.text} /></p>}
    <ul className="stack" aria-label={p.label}>{p.stack.map((s, i) => <li key={s} data-n={i + 1}>{s}</li>)}</ul>
  </div>
);

function Projects() {
  return (
    <Sheet id="s03" n="03" title="Projects" className="proj">

  <svg className="ghost" style={{top:'3%',right:'-4%',width:'min(300px,34vw)'}} aria-hidden="true"><use href="#g-det"/></svg>
  <Wrap n="03" title="Projects">
    
    <header className="shead"><h2><span className="num">03</span><span className="scr">Projects</span></h2></header>
    <p className="proj-lead">Seven figures, each one drawn as a part diagram. Hover (or tap) a drawing to pull it apart.</p>

    <div className="figs">

      
      <article className="fig" data-f="01">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" role="img" aria-label="Pry: a commit graph with three lanes, an operation log, packed object storage, a remote and a hosted project page.">
            <g className="part" style={{'--y':'-22px','--i':'0'}}>
              <path d="M50 100H590"/><path d="M170 100C195 100 190 150 220 150H370C400 150 395 100 420 100"/><path d="M250 100C270 100 265 195 295 195H390"/>
              <path className="hid dd" d="M390 195H470"/>
              <circle cx="100" cy="100" r="7"/><circle cx="170" cy="100" r="7"/><circle cx="250" cy="100" r="7"/><circle cx="340" cy="100" r="7"/><circle cx="420" cy="100" r="7"/><circle className="o of" cx="510" cy="100" r="7"/>
              <circle cx="260" cy="150" r="7"/><circle cx="330" cy="150" r="7"/><circle cx="320" cy="195" r="7"/><circle cx="368" cy="195" r="7"/>
              <text x="50" y="82">main</text><text x="226" y="172">ui</text><text x="298" y="220">fix</text><text className="o" x="492" y="82">HEAD</text>
            </g>
            <g className="part" style={{'--i':'1'}}>
              <rect x="50" y="250" width="250" height="24"/><path d="M92 250V274M134 250V274M175 250V274M217 250V274M258 250V274"/>
              <path className="o" markerEnd="url(#ar-o)" d="M272 246C272 222 104 222 104 244"/>
              <text x="50" y="296">oplog: every operation, undoable</text>
            </g>
            <g className="part" style={{'--y':'20px','--i':'2'}}>
              <path d="M50 332L120 318L190 332L120 346Z"/><path d="M50 350L120 336L190 350L120 364Z"/><path d="M50 368L120 354L190 368L120 382Z"/>
              <text x="50" y="404">packed objects</text>
            </g>
            <g className="part" style={{'--x':'26px','--y':'-10px','--i':'3'}}>
              <rect x="470" y="215" width="120" height="72"/><rect x="482" y="226" width="96" height="11"/><rect x="482" y="244" width="96" height="11"/><rect x="482" y="262" width="96" height="11"/>
              <circle className="o of" cx="566" cy="231" r="2.5"/><circle cx="566" cy="249" r="2.5"/><circle cx="566" cy="267" r="2.5"/>
              <path d="M330 262H466" markerEnd="url(#ar)"/><text className="o" x="360" y="254">autopush</text><text x="470" y="308">remote</text>
            </g>
            <g className="part" style={{'--x':'26px','--y':'14px','--i':'4'}}>
              <path d="M330 322H370L388 340V392H330Z"/><path d="M370 322V340H388M340 354H378M340 364H378M340 374H362"/><text x="326" y="410">.pryabout</text>
              <path d="M396 358H446" markerEnd="url(#ar)"/>
              <rect x="452" y="326" width="138" height="68"/><path d="M452 340H590M462 354H520M462 364H560M462 374H540"/><circle cx="462" cy="333" r="2"/><circle cx="470" cy="333" r="2"/><text x="452" y="410">hosted page</text>
            </g>
            <g className="co">
              <path className="leader" pathLength="1" d="M516 76L560 42"/><circle className="cm" cx="572" cy="32" r="12"/><text className="cn" x="572" y="36.5">1</text>
              <path className="leader" pathLength="1" d="M296 250L324 230"/><circle className="cm" cx="334" cy="222" r="12"/><text className="cn" x="334" y="226.5">2</text>
              <path className="leader" pathLength="1" d="M196 374H236"/><circle className="cm" cx="250" cy="374" r="12"/><text className="cn" x="250" y="378.5">3</text>
              <path className="leader" pathLength="1" d="M556 205L582 172"/><circle className="cm" cx="594" cy="160" r="12"/><text className="cn" x="594" y="164.5">4</text>
              <path className="leader" pathLength="1" d="M604 340L612 316"/><circle className="cm" cx="616" cy="304" r="12"/><text className="cn" x="616" y="308.5">5</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 01</b><i></i><span>Section A–A · scale 1:2</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[0]} />
      </article>

      
      <article className="fig" data-f="02">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" data-pulse role="img" aria-label="Cairn: one search box fanning out to eight data sources in parallel, merging into a 0 to 100 reproducibility score.">
            <g className="part" style={{'--x':'-16px','--i':'0'}}>
              <rect x="30" y="185" width="150" height="44"/><circle cx="52" cy="207" r="8"/><path d="M58 213L66 221M76 207H140"/><path className="o blink" d="M150 195V219"/>
            </g>
            <g className="part" style={{'--i':'1'}}>
              <path className="flow" d="M180 207C290 207 300 46 400 46"/><path className="flow" d="M180 207C290 207 300 92 400 92"/><path className="flow" d="M180 207C290 207 300 138 400 138"/><path className="flow" d="M180 207C290 207 300 184 400 184"/>
              <path className="flow" d="M180 207C290 207 300 230 400 230"/><path className="flow" d="M180 207C290 207 300 276 400 276"/><path className="flow" d="M180 207C290 207 300 322 400 322"/><path className="flow" d="M180 207C290 207 300 368 400 368"/>
            </g>
            <g className="part srcs" style={{'--x':'14px','--i':'2'}}>
              <rect x="400" y="34" width="100" height="24"/><text x="450" y="50" textAnchor="middle">Hugging Face</text>
              <rect x="400" y="80" width="100" height="24"/><text x="450" y="96" textAnchor="middle">arXiv</text>
              <rect x="400" y="126" width="100" height="24"/><text x="450" y="142" textAnchor="middle">GitHub</text>
              <rect x="400" y="172" width="100" height="24"/><text x="450" y="188" textAnchor="middle">Zenodo</text>
              <rect x="400" y="218" width="100" height="24"/><text x="450" y="234" textAnchor="middle">Sem. Scholar</text>
              <rect x="400" y="264" width="100" height="24"/><text x="450" y="280" textAnchor="middle">data.gov</text>
              <rect x="400" y="310" width="100" height="24"/><text x="450" y="326" textAnchor="middle">OpenML</text>
              <rect x="400" y="356" width="100" height="24"/><text x="450" y="372" textAnchor="middle">Kaggle</text>
            </g>
            <g className="part" style={{'--x':'20px','--i':'3'}}>
              <path d="M500 46H520M500 92H520M500 138H520M500 184H520M500 230H520M500 276H520M500 322H520M500 368H520M520 46V368M520 207H540"/>
              <path d="M544 207A28 28 0 0 1 600 207M540 207H604M556 187L559 191M572 179V184M588 187L585 191"/><path className="o" d="M572 207L590 188"/><circle className="o of" cx="572" cy="207" r="3"/>
              <text x="572" y="230" textAnchor="middle">0–100</text><text x="572" y="246" textAnchor="middle">repro</text>
            </g>
            <g className="part" style={{'--y':'16px','--i':'4'}}>
              <path d="M40 316V356A35 9 0 0 0 110 356V316M40 336A35 9 0 0 0 110 336"/><ellipse cx="75" cy="316" rx="35" ry="9"/><text x="40" y="390">sqlite cache</text>
            </g>
            <g className="co">
              <path className="leader" pathLength="1" d="M105 185V150"/><circle className="cm" cx="105" cy="138" r="12"/><text className="cn" x="105" y="142.5">1</text>
              <path className="leader" pathLength="1" d="M514 46L548 26"/><circle className="cm" cx="560" cy="20" r="12"/><text className="cn" x="560" y="24.5">2</text>
              <path className="leader" pathLength="1" d="M110 346H160"/><circle className="cm" cx="174" cy="346" r="12"/><text className="cn" x="174" y="350.5">3</text>
              <path className="leader" pathLength="1" d="M294 212L250 330"/><circle className="cm" cx="244" cy="342" r="12"/><text className="cn" x="244" y="346.5">4</text>
              <path className="leader" pathLength="1" d="M592 179V150"/><circle className="cm" cx="592" cy="138" r="12"/><text className="cn" x="592" y="142.5">5</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 02</b><i></i><span>Fan-out · 1 query to 8 sources</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[1]} />
      </article>

      
      <article className="fig" data-f="03">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" role="img" aria-label="Tornedo: a terminal window showing ranked search results, download progress bars and a local SQLite store.">
            <g className="part" style={{'--i':'0'}}>
              <rect x="40" y="40" width="460" height="340"/><path d="M40 68H500"/><rect x="54" y="50" width="9" height="9"/><rect x="70" y="50" width="9" height="9"/><rect x="86" y="50" width="9" height="9"/><text x="112" y="59">tornedo · 10+ sources</text>
            </g>
            <g className="part" style={{'--y':'-14px','--i':'1'}}>
              <text className="o" x="58" y="96">&gt;</text><text x="74" y="96">search ubuntu</text><rect className="of blink o" x="190" y="86" width="7" height="12"/>
              <path className="hid dd" d="M58 112H488"/>
              <path d="M74 128H250M74 152H230M74 176H270M74 200H214M74 224H244"/><path d="M400 128H470M400 152H460M400 176H476M400 200H452M400 224H466"/>
            </g>
            <g className="part" style={{'--y':'16px','--i':'2'}}>
              <text x="58" y="254">ubuntu.iso · 62%</text><rect x="58" y="260" width="320" height="10"/><rect className="bar" x="58" y="260" width="200" height="10"/>
              <text x="58" y="296">debian.iso · seeding</text><rect x="58" y="302" width="320" height="10"/><rect className="bar o" x="58" y="302" width="320" height="10" style={{fill:'var(--or)'}}/>
            </g>
            <g className="part" style={{'--x':'40px','--y':'20px','--i':'3'}}>
              <path d="M430 280V320A30 8 0 0 0 490 320V280M430 300A30 8 0 0 0 490 300"/><ellipse cx="460" cy="280" rx="30" ry="8"/><text x="436" y="346">sqlite</text>
            </g>
            <g className="co">
              <path className="leader" pathLength="1" d="M40 40L24 24"/><circle className="cm" cx="22" cy="22" r="12"/><text className="cn" x="22" y="26.5">1</text>
              <path className="leader" pathLength="1" d="M276 162H322"/><circle className="cm" cx="336" cy="162" r="12"/><text className="cn" x="336" y="166.5">2</text>
              <path className="leader" pathLength="1" d="M500 68H548"/><circle className="cm" cx="562" cy="68" r="12"/><text className="cn" x="562" y="72.5">3</text>
              <path className="leader" pathLength="1" d="M378 323H404"/><circle className="cm" cx="418" cy="323" r="12"/><text className="cn" x="418" y="327.5">4</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 03</b><i></i><span>Terminal schematic · scale 1:1</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[2]} />
      </article>

      
      <article className="fig" data-f="04">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" data-pulse role="img" aria-label="hpt: one typed command reaches a helper that uses a watched folder index and a list of recent agents, then opens three terminal tabs, each resuming its agent.">
            <g className="part" style={{'--y':'-20px','--i':'0'}}>
              <rect x="30" y="40" width="250" height="44"/><text className="o" x="44" y="66">&gt;</text><text x="60" y="66">hpt resume api web infra</text><rect className="of blink o" x="256" y="55" width="7" height="13"/>
              <path d="M160 84V166" markerEnd="url(#ar)"/>
            </g>
            <g className="part" style={{'--i':'1'}}>
              <rect x="100" y="170" width="120" height="60"/><text x="160" y="204" textAnchor="middle">hpt-helper</text>
              <path d="M130 230V286" markerEnd="url(#ar)"/><path d="M200 230V252H363V286" markerEnd="url(#ar)"/>
            </g>
            <g className="part" style={{'--x':'-14px','--y':'20px','--i':'2'}}>
              <rect x="40" y="290" width="150" height="80"/><path d="M40 317H190M40 344H190"/><text x="52" y="308">~/work/api</text><text x="52" y="335">~/work/web</text><text x="52" y="362">~/work/infra</text><text x="40" y="392">folder index</text>
            </g>
            <g className="part" style={{'--y':'28px','--i':'3'}}>
              <circle cx="260" cy="330" r="22"/><path d="M246 330Q260 318 274 330Q260 342 246 330Z"/><circle className="o of" cx="260" cy="330" r="3"/>
              <path d="M238 330H194" markerEnd="url(#ar)"/><text x="260" y="370" textAnchor="middle">watcher</text>
            </g>
            <g className="part" style={{'--y':'18px','--i':'3'}}>
              <path d="M330 290H378L396 308V370H330Z"/><path d="M378 290V308H396M340 324H386M340 338H386M340 352H372"/><text x="330" y="392">recent agents</text>
            </g>
            <g className="part" style={{'--i':'4'}}>
              <path className="flow" d="M220 200C330 200 330 85 440 85"/><path className="flow" d="M220 200C330 200 330 185 440 185"/><path className="flow" d="M220 200C330 200 330 285 440 285"/>
            </g>
            <g className="part" style={{'--x':'22px','--i':'4'}}>
              <rect x="440" y="50" width="170" height="70"/><path d="M440 74H610M490 50V74"/><text x="452" y="66">api</text><text x="452" y="102">claude --continue</text>
              <rect x="440" y="150" width="170" height="70"/><path d="M440 174H610M490 150V174"/><text x="452" y="166">web</text><text x="452" y="202">codex resume --last</text>
              <rect x="440" y="250" width="170" height="70"/><path d="M440 274H610M490 250V274"/><text x="452" y="266">infra</text><text x="452" y="302">opencode --continue</text>
            </g>
            <g className="co">
              <path className="leader" pathLength="1" d="M280 50L308 32"/><circle className="cm" cx="320" cy="25" r="12"/><text className="cn" x="320" y="29.5">1</text>
              <path className="leader" pathLength="1" d="M40 290L28 266"/><circle className="cm" cx="22" cy="254" r="12"/><text className="cn" x="22" y="258.5">2</text>
              <path className="leader" pathLength="1" d="M276 314L297 296"/><circle className="cm" cx="307" cy="287" r="12"/><text className="cn" x="307" y="291.5">3</text>
              <path className="leader" pathLength="1" d="M396 340H422"/><circle className="cm" cx="436" cy="340" r="12"/><text className="cn" x="436" y="344.5">4</text>
              <path className="leader" pathLength="1" d="M560 320V346"/><circle className="cm" cx="560" cy="360" r="12"/><text className="cn" x="560" y="364.5">5</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 04</b><i></i><span>Command flow · 1 line to 3 tabs</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[3]} />
      </article>

      
      <article className="fig" data-f="05">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" role="img" aria-label="AniTerm: a terminal window with typed letters turning into particles over an ASCII art wallpaper, fed by a pixel shader, a set of theme swatches and a Go command line tool that edits the terminal settings.">
            <g className="part" style={{'--i':'0'}}>
              <rect x="40" y="50" width="380" height="240"/><path d="M40 78H420"/><rect x="54" y="60" width="9" height="9"/><rect x="70" y="60" width="9" height="9"/><rect x="86" y="60" width="9" height="9"/><text x="112" y="69">PowerShell</text>
            </g>
            <g className="part" style={{'--y':'-20px','--i':'1'}}>
              <text className="o" x="58" y="108">&gt;</text><text x="74" y="108">git status</text><rect className="of o" x="166" y="100" width="4" height="4"/><rect className="of o" x="176" y="108" width="3" height="3"/><rect className="of o" x="182" y="96" width="3" height="3"/><rect className="of o" x="192" y="104" width="2" height="2"/><rect className="of o" x="201" y="93" width="2" height="2"/><rect className="of o" x="206" y="111" width="2" height="2"/><rect className="of o" x="216" y="101" width="1.5" height="1.5"/>
            </g>
            <g className="part" style={{'--y':'14px','--i':'2'}}>
              <text x="196" y="152" xmlSpace="preserve" style={{whiteSpace:'pre'}}>      .:-==-:.</text><text x="196" y="172" xmlSpace="preserve" style={{whiteSpace:'pre'}}>    -+*#%%%%#*+-</text><text x="196" y="192" xmlSpace="preserve" style={{whiteSpace:'pre'}}>   =#%@@@@@@@@%#=</text><text x="196" y="212" xmlSpace="preserve" style={{whiteSpace:'pre'}}>   +%@@@@@@@@@@%+</text><text x="196" y="232" xmlSpace="preserve" style={{whiteSpace:'pre'}}>    -*#%@@@@%#*-</text><text x="196" y="252" xmlSpace="preserve" style={{whiteSpace:'pre'}}>      .:=++=:.</text>
            </g>
            <g className="part" style={{'--x':'26px','--y':'-14px','--i':'3'}}>
              <rect x="450" y="60" width="146" height="114"/><rect className="o of" x="462" y="72" width="24" height="24"/><rect style={{fill:'url(#hatch)'}} x="496" y="72" width="24" height="24"/><rect x="530" y="72" width="24" height="24"/><rect style={{fill:'url(#hatch)'}} x="564" y="72" width="24" height="24"/><rect style={{fill:'url(#hatch)'}} x="462" y="106" width="24" height="24"/><rect x="496" y="106" width="24" height="24"/><rect style={{fill:'url(#hatch)'}} x="530" y="106" width="24" height="24"/><rect x="564" y="106" width="24" height="24"/><rect x="462" y="140" width="24" height="24"/><rect style={{fill:'url(#hatch)'}} x="496" y="140" width="24" height="24"/><rect x="530" y="140" width="24" height="24"/><rect style={{fill:'url(#hatch)'}} x="564" y="140" width="24" height="24"/><text x="450" y="194">50 themes</text>
            </g>
            <g className="part" style={{'--y':'28px','--i':'4'}}>
              <rect x="140" y="340" width="150" height="44"/><text x="215" y="366" textAnchor="middle">aniterm.hlsl</text>
              <path d="M215 340V294" markerEnd="url(#ar)"/><text x="140" y="404">pixel shader</text>
            </g>
            <g className="part" style={{'--x':'26px','--y':'16px','--i':'4'}}>
              <rect x="450" y="240" width="146" height="44"/><text x="523" y="266" textAnchor="middle">aniterm (Go)</text>
              <path d="M523 284V326" markerEnd="url(#ar)"/>
              <path d="M474 330H552L572 350V396H474Z"/><path d="M552 330V350H572M486 362H556M486 376H540"/><text x="474" y="416">settings.json</text>
              <path className="o" markerEnd="url(#ar-o)" d="M470 364H380V294"/>
            </g>
            <g className="co">
              <path className="leader" pathLength="1" d="M40 50L28 34"/><circle className="cm" cx="22" cy="24" r="12"/><text className="cn" x="22" y="28.5">1</text>
              <path className="leader" pathLength="1" d="M140 362H104"/><circle className="cm" cx="90" cy="362" r="12"/><text className="cn" x="90" y="366.5">2</text>
              <path className="leader" pathLength="1" d="M596 60L610 38"/><circle className="cm" cx="616" cy="27" r="12"/><text className="cn" x="616" y="31.5">3</text>
              <path className="leader" pathLength="1" d="M356 200H438"/><circle className="cm" cx="452" cy="200" r="12"/><text className="cn" x="452" y="204.5">4</text>
              <path className="leader" pathLength="1" d="M596 240L608 220"/><circle className="cm" cx="614" cy="209" r="12"/><text className="cn" x="614" y="213.5">5</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 05</b><i></i><span>Terminal layers · shader to settings</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[4]} />
      </article>

      
      <article className="fig" data-f="06">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" role="img" aria-label="Slash: a game frame with a score, lives, and a hexagon target cut in two by a blade stroke.">
            <g className="part" style={{'--i':'0'}}>
              <rect x="50" y="40" width="540" height="340"/><path d="M44 64V34H74M596 64V34H566M44 356V386H74M596 356V386H566"/>
              <path className="hid dd" d="M230 100V370M410 100V370M60 190H580M60 280H580"/>
            </g>
            <g className="part" style={{'--y':'-12px','--i':'1'}}>
              <text x="70" y="72">SCORE 00240</text>
              <path d="M520 62l8 8-8 8-8-8zM544 62l8 8-8 8-8-8zM568 62l8 8-8 8-8-8z"/>
            </g>
            <polygon className="part" style={{'--x':'18px','--y':'-18px','--i':'2'}} points="278.9,182.2 290,163 350,163 380,215 361.1,247.8"/>
            <polygon className="part" style={{'--x':'-18px','--y':'18px','--i':'2',fill:'url(#hatch)'}} points="278.9,182.2 260,215 290,267 350,267 361.1,247.8"/>
            <path className="slash nd o" pathLength="1" d="M196 112Q318 200 446 316"/>
            <g className="part" style={{'--x':'36px','--y':'-26px','--i':'3'}}><rect x="392" y="154" width="10" height="10"/></g>
            <g className="part" style={{'--x':'-30px','--y':'24px','--i':'3'}}><rect x="236" y="268" width="8" height="8"/></g>
            <g className="part" style={{'--x':'-12px','--y':'-22px','--i':'4'}}><path d="M120 316L150 316L135 290Z"/></g>
            <g className="part" style={{'--x':'22px','--y':'-14px','--i':'4'}}><circle cx="500" cy="140" r="16"/></g>
            <text className="hand" x="82" y="352">no engine. just vanilla.</text>
            <g className="co">
              <path className="leader" pathLength="1" d="M590 40L610 26"/><circle className="cm" cx="618" cy="20" r="12"/><text className="cn" x="618" y="24.5">1</text>
              <path className="leader" pathLength="1" d="M176 62L204 40"/><circle className="cm" cx="214" cy="30" r="12"/><text className="cn" x="214" y="34.5">2</text>
              <path className="leader" pathLength="1" d="M446 316L488 346"/><circle className="cm" cx="500" cy="356" r="12"/><text className="cn" x="500" y="360.5">3</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 06</b><i></i><span>Game-frame schematic · scale 1:1</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[5]} />
      </article>

      
      <article className="fig" data-f="07">
        <div className="fig-art">
          <svg className="art" tabIndex="0" viewBox="0 0 640 440" role="img" aria-label="DSA in pure HTML and CSS: radio buttons feed CSS registers, a calc adder, a color-mix output and a clock driving a four-state machine.">
            <g className="part" style={{'--x':'-18px','--i':'0'}}>
              <circle cx="60" cy="90" r="11"/><circle cx="60" cy="150" r="11"/><circle className="o" cx="60" cy="150" r="5" style={{fill:'var(--or)'}}/><circle cx="60" cy="210" r="11"/>
              <text x="30" y="246">radios</text>
            </g>
            <g className="part" style={{'--i':'1'}}>
              <rect x="150" y="76" width="100" height="28"/><text x="200" y="95" textAnchor="middle">--a</text>
              <rect x="150" y="136" width="100" height="28"/><text x="200" y="155" textAnchor="middle">--b</text>
              <path d="M71 90H150M71 150H150" markerEnd="url(#ar)"/><path d="M71 210H350V178" markerEnd="url(#ar)"/>
              <path d="M250 90H300V146H323M250 150H323" markerEnd="url(#ar)"/>
            </g>
            <g className="part" style={{'--y':'-10px','--i':'2'}}>
              <circle cx="350" cy="150" r="28"/><path d="M338 150H362M350 138V162"/><text x="350" y="112" textAnchor="middle">calc()</text>
              <path d="M378 150H440" markerEnd="url(#ar)"/><rect x="440" y="136" width="100" height="28"/><text x="490" y="155" textAnchor="middle">--sum</text>
              <path d="M490 164V192" markerEnd="url(#ar)"/>
              <rect x="450" y="196" width="44" height="44" style={{fill:'url(#hatch)'}}/><rect x="474" y="212" width="44" height="44"/><rect className="o" x="474" y="212" width="20" height="28" style={{fill:'var(--or)',fillOpacity:'.45'}}/>
              <text x="440" y="278">color-mix()</text>
            </g>
            <g className="part" style={{'--y':'16px','--i':'3'}}>
              <circle cx="90" cy="340" r="18"/><circle cx="200" cy="340" r="18"/><circle cx="310" cy="340" r="18"/><circle cx="420" cy="340" r="18"/>
              <text x="90" y="345" textAnchor="middle">S0</text><text x="200" y="345" textAnchor="middle">S1</text><text x="310" y="345" textAnchor="middle">S2</text><text x="420" y="345" textAnchor="middle">S3</text>
              <path d="M108 340H182M218 340H292M328 340H402" markerEnd="url(#ar)"/>
              <path className="o" markerEnd="url(#ar-o)" d="M420 358C420 410 90 410 90 358"/>
              <text x="58" y="298">clock steps the unrolled loop</text>
            </g>
            <g className="part" style={{'--x':'10px','--i':'4'}}>
              <g clipPath="url(#clk)"><path className="wave" d="M460 360H480V330H500V360H520V330H540V360H560V330H580V360H600V330H620V360H640V330H660V360H680"/></g>
            </g>
            <text className="hand o" transform="rotate(-5 250 44)" x="250" y="44">no JS. yes, really.</text>
            <path className="o hid" markerEnd="url(#ar-o)" d="M450 64C478 78 490 98 492 126"/>
            <g className="co">
              <path className="leader" pathLength="1" d="M49 90L34 62"/><circle className="cm" cx="28" cy="50" r="12"/><text className="cn" x="28" y="54.5">1</text>
              <path className="leader" pathLength="1" d="M590 330L602 306"/><circle className="cm" cx="608" cy="294" r="12"/><text className="cn" x="608" y="298.5">2</text>
              <path className="leader" pathLength="1" d="M180 76L190 44"/><circle className="cm" cx="194" cy="32" r="12"/><text className="cn" x="194" y="36.5">3</text>
              <path className="leader" pathLength="1" d="M518 234H560"/><circle className="cm" cx="574" cy="234" r="12"/><text className="cn" x="574" y="238.5">4</text>
            </g>
          </svg>
          <p className="figcap mono"><b>FIG. 07</b><i></i><span>Logic schematic · just for fun</span></p>
          <span className="hint hand hint-m">hover to explode</span><span className="hint hand hint-t">tap to explode</span>
        </div>
        <FigInfo p={PROJECTS[6]} />
      </article>

    </div>
  </Wrap>

    </Sheet>
  );
}
export default memo(Projects);
