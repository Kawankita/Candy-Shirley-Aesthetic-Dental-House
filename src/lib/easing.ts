export const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

export const lerp = (from: number, to: number, amount: number): number =>
  from + (to - from) * amount;

export const cubicInOut = (p: number): number =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

export const easeOutCubic = (p: number): number => 1 - Math.pow(1 - p, 3);

export const smoothstep = (c: number): number => c * c * (3 - 2 * c);
