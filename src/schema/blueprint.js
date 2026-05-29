// The Blueprint JSON — the single data contract for the studio.
// Shape:
// {
//   projectInfo: { fps, ratio, width, height },
//   assets: { audio, fonts: [], transcript: [] },
//   timeline: [ { id, type, track, start, duration, text, style, easing, props } ]
// }
import { uid } from '../lib/id.js'

export const SCHEMA_VERSION = 1

export function emptyBlueprint() {
  return {
    version: SCHEMA_VERSION,
    projectInfo: { fps: 60, ratio: '16:9', width: 1920, height: 1080 },
    assets: { audio: '', fonts: ['Inter'], transcript: [] },
    timeline: [],
  }
}

// Per-type default item factory. Extend this when adding component types.
const DEFAULT_PROPS = {
  venn: () => ({
    circles: [
      { label: 'Supervised', color: '#6366f1' },
      { label: 'Unsupervised', color: '#06b6d4' },
    ],
    overlapLabel: 'ML',
  }),
}

export function makeItem(type = 'venn', overrides = {}) {
  const factory = DEFAULT_PROPS[type]
  return {
    id: uid(type),
    type,
    track: 0,
    start: 0,
    duration: 5,
    text: 'New Component',
    style: 'primary',
    easing: 'organic',
    props: factory ? factory() : {},
    ...overrides,
  }
}

// Lightweight structural validation (no external deps). Returns { valid, errors }.
export function validateBlueprint(bp) {
  const errors = []
  if (!bp || typeof bp !== 'object') errors.push('Root is not an object')
  if (!bp?.projectInfo) errors.push('Missing projectInfo')
  if (!Array.isArray(bp?.timeline)) errors.push('timeline must be an array')
  ;(bp?.timeline || []).forEach((it, i) => {
    if (!it.id) errors.push(`timeline[${i}] missing id`)
    if (!it.type) errors.push(`timeline[${i}] missing type`)
    if (typeof it.start !== 'number') errors.push(`timeline[${i}] start must be a number`)
    if (typeof it.duration !== 'number') errors.push(`timeline[${i}] duration must be a number`)
  })
  return { valid: errors.length === 0, errors }
}

// Normalize / migrate older or partial blueprints into the current shape.
export function migrateBlueprint(bp) {
  const base = emptyBlueprint()
  const merged = {
    ...base,
    ...bp,
    projectInfo: { ...base.projectInfo, ...(bp.projectInfo || {}) },
    assets: { ...base.assets, ...(bp.assets || {}) },
    timeline: (bp.timeline || []).map((it) => ({
      ...makeItem(it.type || 'venn'),
      ...it,
      props: { ...(makeItem(it.type || 'venn').props), ...(it.props || {}) },
    })),
  }
  merged.version = SCHEMA_VERSION
  return merged
}

// Demo project so first load isn't empty.
export function demoBlueprint() {
  return {
    ...emptyBlueprint(),
    timeline: [
      makeItem('venn', {
        id: 'ml-venn',
        track: 1,
        start: 1.0,
        duration: 6.0,
        text: 'Machine Learning',
        style: 'primary',
      }),
    ],
  }
}
