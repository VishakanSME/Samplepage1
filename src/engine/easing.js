// Named organic cubic-bezier easing presets (fast start, smooth settle).
// Referenced by a blueprint item's `easing` field and mapped to GSAP eases.
export const EASING = {
  organic: 'power3.out',
  snap: 'back.out(1.7)',
  smooth: 'power2.inOut',
  expressive: 'expo.out',
  linear: 'none',
}

export const EASING_OPTIONS = Object.keys(EASING)

export function gsapEase(name) {
  return EASING[name] || EASING.organic
}
