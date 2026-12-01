/* One folded figure per version (plane, crane), flat facets in a 200 x 170 box, in painting order:
   [colour, points, crease (which two points it unfolds about), turn (when it unfolds), part] */
const FIGURES = {
  template: [ // paper plane, in the Template Sheet's black and white
    ['#e9eaee', '184,30 16,76 78,98', [0, 2], 0],
    ['#4a4d57', '184,30 78,98 88,146', [0, 1], 1],
    ['#9a9eaa', '184,30 88,146 110,112', [0, 1], 2],
    ['#cdd0d8', '184,30 110,112 142,144', [0, 1], 3],
  ],
  finished: [ // crane, in the drawing's paper white with one orange wing
    ['#aebbe6', '66,106 14,56 98,104', [0, 2], 1],                  // tail
    ['#93a4dc', '78,104 104,30 118,104', [0, 2], 4, 'far'],         // far wing
    ['#cbd6f3', '104,104 172,44 136,106', [0, 2], 2],               // neck
    ['#eef2fa', '172,44 195,66 161,54', [0, 2], 3],                 // head
    ['#e1e8f9', '70,104 132,104 100,138', [0, 1], 0],               // body
    ['#ff9f1c', '84,104 146,36 128,104', [0, 2], 5, 'near'],        // near wing
    ['#d97f0a', '146,36 128,104 117,104', [0, 2], 6, 'near'],       // its crease
  ],
};

// where the crease is and which way it runs, for the CSS that folds a facet over it
const crease = (points, [a, b]) => {
  const p = points.split(' ').map(s => s.split(',').map(Number));
  return { '--x': `${p[a][0]}px`, '--y': `${p[a][1]}px`, '--a': `${Math.atan2(p[b][1] - p[a][1], p[b][0] - p[a][0]) * 180 / Math.PI}deg` };
};

export default function Origami({ id }) {
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true">
      <g className="ori-fig">
        {FIGURES[id].map(([fill, points, hinge, turn, part], i) => (
          <g key={points} className={`ori-flap ${part ? `ori-${part}` : ''}`} style={{ '--s': i }}>
            <polygon points={points} fill={fill} stroke={fill} strokeWidth=".6" strokeLinejoin="round" style={{ ...crease(points, hinge), '--f': turn }} />
          </g>
        ))}
      </g>
    </svg>
  );
}
