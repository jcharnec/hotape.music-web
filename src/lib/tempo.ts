// Tokens de tempo — 05. Plan de animaciones
export const BPM = 132;
export const BEAT = 60 / BPM;      // 0.4545 s
export const T8 = BEAT / 2;        // 0.227 s
export const T16 = BEAT / 4;       // 0.114 s
export const BAR = BEAT * 4;       // 1.818 s

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.dataset.reducedMotion === 'true') return true;
  if (document.documentElement.dataset.reducedMotion === 'false') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
