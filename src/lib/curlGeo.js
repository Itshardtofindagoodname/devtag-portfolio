/* A sheet rolled round a cylinder of radius r. d is the unit vector pointing from the lifted corner
   into the page; the fold line sits at (point · d) = f and everything before it has been peeled. */
export const along = ([x, y], d) => x * d[0] + y * d[1];

// the part of a convex polygon on one side of the line: side 1 keeps along >= c, side -1 keeps along <= c
export function clip(poly, d, c, side) {
  const out = [];
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const da = (along(a, d) - c) * side, db = (along(b, d) - c) * side;
    if (da >= 0) out.push(a);
    if (da * db < 0) { const k = da / (da - db); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
  });
  return out;
}

// where a point of the sheet is seen from above once it has gone round the roll
export function curlPoint(P, d, f, r) {
  const s = along(P, d), u = f - s; // u: how much paper lies between the point and the fold
  if (u <= 0) return P;
  const to = u < Math.PI * r ? f - r * Math.sin(u / r) : f + u - Math.PI * r;
  return [P[0] + d[0] * (to - s), P[1] + d[1] * (to - s)];
}
