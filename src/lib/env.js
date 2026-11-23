export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const pad4 = n => String(Math.max(0, n)).padStart(4, '0');
