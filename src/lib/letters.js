/* what changed between two values of an input: where, the letters that went and the ones that came */
export function letterDiff(a, b) {
  let at = 0, end = 0;
  while (at < a.length && at < b.length && a[at] === b[at]) at++;
  while (end < a.length - at && end < b.length - at && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
  return { at, gone: a.slice(at, a.length - end), come: b.slice(at, b.length - end) };
}
