import { useSyncExternalStore } from 'react';

// index of the sheet currently under the reading line; written by the scroll engine
let v = 0;
const subs = new Set();
export const setActive = i => { if (i !== v) { v = i; subs.forEach(f => f()); } };
export const useActive = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => v);
