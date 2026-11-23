// shared drawing defs, referenced by <use> and url(#…) everywhere
export default function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" style={{ fill: 'var(--line)' }} /></marker>
        <marker id="ar-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" style={{ fill: 'var(--or)' }} /></marker>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" strokeOpacity=".55" strokeWidth="1" style={{ stroke: 'var(--line)' }} /></pattern>
        <clipPath id="clk"><rect x="480" y="318" width="146" height="52" /></clipPath>
        <symbol id="reg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" /><path d="M12 0V24M0 12H24" /></symbol>
        <symbol id="g-stair" viewBox="0 0 300 200"><path d="M10 190H62V160H92V130H122V100H152V70H182V40H212V190M62 160L212 10M40 40H10M25 40V190" /><path d="M232 10V190M226 10H240M226 190H240" /><text x="244" y="104" fontSize="11">3000</text></symbol>
        <symbol id="g-win" viewBox="0 0 160 200"><rect x="20" y="20" width="100" height="150" /><rect x="30" y="30" width="80" height="60" /><rect x="30" y="100" width="80" height="60" /><path d="M70 30V160M20 185H120M20 179V191M120 179V191M136 20V170M130 20H142M130 170H142" /><text x="56" y="198" fontSize="10">1200</text></symbol>
        <symbol id="g-det" viewBox="0 0 200 200"><circle cx="90" cy="100" r="60" /><circle cx="90" cy="100" r="30" /><path d="M30 100H150M90 40V160M133 143L190 190H120" /><text x="124" y="184" fontSize="11">DETAIL 3</text></symbol>
        <symbol id="i-lang" viewBox="0 0 24 24"><path d="M8 6L2 12L8 18M16 6L22 12L16 18M14 4L10 20" /></symbol>
        <symbol id="i-ui" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" /><path d="M2 9H22M6 6.5H6.1M9 6.5H9.1" /></symbol>
        <symbol id="i-srv" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="6" /><rect x="3" y="11" width="18" height="6" /><path d="M7 6H7.1M7 14H7.1M12 21V17M6 21H18" /></symbol>
        <symbol id="i-ai" viewBox="0 0 24 24"><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 6L10 11M7 18L10 13M14 11L17 7M14 13L17 17" /></symbol>
        <symbol id="i-cloud" viewBox="0 0 24 24"><path d="M6 18A4 4 0 0 1 6 10A6 6 0 0 1 17.5 9A4.5 4.5 0 0 1 18 18Z" /></symbol>
        <symbol id="i-ease" viewBox="0 0 24 24"><path d="M2 21C10 21 8 3 22 3M2 21H22M2 21V3" /></symbol>
        <symbol id="i-gauge" viewBox="0 0 24 24"><path d="M3 18A9 9 0 1 1 21 18M12 18L17 9" /></symbol>
      </defs>
    </svg>
  );
}
