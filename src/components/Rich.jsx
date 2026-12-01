// `backticked` words in data.js become <code>
export default function Rich({ text }) {
  return text.split('`').map((s, i) => (i % 2 ? <code key={i}>{s}</code> : s));
}
