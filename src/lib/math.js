export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const round = (v, dp = 2) => {
  const f = 10 ** dp
  return Math.round(v * f) / f
}
