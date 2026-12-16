/* DSA in CSS, cut down: one digit of Add Two Numbers. The radios are the input, custom properties
   the registers, calc() and clamp() the adder and the carry, counters print the answer. No JavaScript
   computes anything here: React only renders the markup, and the change handler only lights the
   workflow strip above the rig. */
const D = [...Array(10).keys()];
const RULES = D.map(n => `.dsa:has(#dsa-a${n}:checked){--a:${n}}.dsa:has(#dsa-b${n}:checked){--b:${n}}`).join('');

const Row = ({ id, label, def }) => (
  <fieldset className="dsa-in">
    <legend className="mono">{label}</legend>
    {D.map(n => (
      <label key={n}>
        <input type="radio" name={`dsa-${id}`} id={`dsa-${id}${n}`} defaultChecked={n === def} />
        <span className="mono">{n}</span>
      </label>
    ))}
  </fieldset>
);

export default function Dsa({ onStep }) {
  const touched = () => { onStep(0); onStep(1); setTimeout(() => onStep(2), 150); setTimeout(() => onStep(3), 300); };
  return (
    <div className="pp dsa" onChange={touched}>
      <style>{RULES}</style>
      <Row id="a" label="l1 digit (--a)" def={7} />
      <Row id="b" label="l2 digit (--b)" def={5} />
      <div className="dsa-m" aria-live="polite">
        <div className="dsa-reg"><small className="mono">--a</small><b className="mono v-a" /></div>
        <span className="dsa-op" aria-hidden="true">+</span>
        <div className="dsa-reg"><small className="mono">--b</small><b className="mono v-b" /></div>
        <span className="dsa-op" aria-hidden="true">=</span>
        <div className="dsa-reg out"><small className="mono">carry · digit</small><b className="mono v-s" /></div>
      </div>
      <div className="dsa-bar" aria-hidden="true"><i /></div>
      <pre className="dsa-code mono">{`--carry: clamp(0, var(--a) + var(--b) - 9, 1);
--digit: calc(var(--a) + var(--b) - 10 * var(--carry));`}</pre>
    </div>
  );
}
