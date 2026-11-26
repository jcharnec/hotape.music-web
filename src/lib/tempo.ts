// Tokens de tempo — 138 BPM
export const BPM = 138;
export const BEAT = 60 / BPM;      // 0.4348 s
export const T8 = BEAT / 2;        // 0.2174 s
export const T16 = BEAT / 4;       // 0.1087 s
export const BAR = BEAT * 4;       // 1.7391 s

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.dataset.reducedMotion === 'true') return true;
  if (document.documentElement.dataset.reducedMotion === 'false') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
