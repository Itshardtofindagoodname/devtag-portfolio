// node scripts/letters.check.mjs
import assert from 'node:assert/strict';
import { letterDiff } from '../src/lib/letters.js';

const is = (a, b, at, gone, come) => assert.deepEqual(letterDiff(a, b), { at, gone, come });
is('l', 'ls', 1, '', 's');                     // typed at the end
is('abc', 'axbc', 1, '', 'x');                 // typed in the middle
is('git push', 'git ', 4, 'push', '');         // deleted
is('aa', 'aaa', 2, '', 'a');                   // a repeated letter counts once
is('ls', 'cat', 0, 'ls', 'cat');               // replaced
is('ls', 'ls', 2, '', '');                     // nothing changed
console.log('letters ok');
