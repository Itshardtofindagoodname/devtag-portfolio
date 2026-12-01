// node scripts/curl.check.mjs
import assert from 'node:assert/strict';
import { clip, curlPoint } from '../src/lib/curlGeo.js';

const square = [[0, 0], [100, 0], [100, 100], [0, 100]];
const d = [1, 0], f = 60, r = 10; // fold line x = 60, everything left of it is peeled
const near = (a, b) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 1e-9, `${a} != ${b}`));
const area = p => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;

assert.equal(area(clip(square, d, f, 1)), 4000);   // still flat
assert.equal(area(clip(square, d, f, -1)), 6000);  // peeled
assert.equal(clip(square, d, -5, -1).length, 0);   // fold not on the page yet
assert.equal(area(clip(square, d, 200, -1)), 10000);

near(curlPoint([80, 5], d, f, r), [80, 5]);                      // beyond the fold: untouched
near(curlPoint([60, 5], d, f, r), [60, 5]);                      // on the fold
near(curlPoint([60 - Math.PI * r / 2, 5], d, f, r), [50, 5]);    // quarter turn: outermost edge of the roll
near(curlPoint([60 - Math.PI * r, 5], d, f, r), [60, 5]);        // half turn: back over the fold line
near(curlPoint([0, 5], d, f, r), [60 + 60 - Math.PI * r, 5]);    // flat flap lying back over the page
console.log('curl ok');
