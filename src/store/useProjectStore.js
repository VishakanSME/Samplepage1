// Authoritative project state (the serialized Blueprint) + selection.
// Edits go through here AND are mirrored to the live node via the patch engine.
import { create } from 'zustand'
import {
  demoBlueprint,
  makeItem,
  migrateBlueprint,
  validateBlueprint,
} from '../schema/blueprint.js'
import { patchItem } from '../engine/gsapRegistry.js'
import { TimeController } from '../engine/TimeController.js'

function projectDuration(timeline) {
  return timeline.reduce((max, it) => Math.max(max, it.start + it.duration), 10)
}

// Re-apply the current frame after React commits, so paused edits show on canvas.
function scheduleReseek() {
  requestAnimationFrame(() => TimeController.seek(TimeController.time))
}

export const useProjectStore = create((set, get) => ({
  blueprint: demoBlueprint(),
  selectedId: null,

  // ---- selection -------------------------------------------------------
  select: (id) => set({ selectedId: id }),
  getSelected: () => {
    const { blueprint, selectedId } = get()
    return blueprint.timeline.find((i) => i.id === selectedId) || null
  },

  // ---- project lifecycle ----------------------------------------------
  loadBlueprint: (raw) => {
    const { valid, errors } = validateBlueprint(raw)
    if (!valid) {
      alert('Invalid blueprint:\n' + errors.join('\n'))
      return false
    }
    const blueprint = migrateBlueprint(raw)
    set({ blueprint, selectedId: null })
    TimeController.setDuration(projectDuration(blueprint.timeline))
    TimeController.seek(0)
    return true
  },

  exportBlueprint: () => get().blueprint,

  // ---- timeline item CRUD ---------------------------------------------
  addItem: (type = 'venn') => {
    const item = makeItem(type, { start: TimeController.time })
    set((s) => ({
      blueprint: { ...s.blueprint, timeline: [...s.blueprint.timeline, item] },
      selectedId: item.id,
    }))
    TimeController.setDuration(projectDuration(get().blueprint.timeline))
    scheduleReseek()
    return item.id
  },

  removeItem: (id) => {
    set((s) => ({
      blueprint: {
        ...s.blueprint,
        timeline: s.blueprint.timeline.filter((i) => i.id !== id),
      },
      selectedId: s.selectedId === id ? null : s.selectedId,
    }))
    scheduleReseek()
  },

  // Update component props. Mirrors to the serialized state AND live-patches
  // the running node via gsap (no full canvas re-render).
  updateItemProps: (id, partial) => {
    set((s) => ({
      blueprint: {
        ...s.blueprint,
        timeline: s.blueprint.timeline.map((i) =>
          i.id === id ? { ...i, props: { ...i.props, ...partial } } : i,
        ),
      },
    }))
    patchItem(id, partial)
    scheduleReseek()
  },

  // Update top-level item fields (text, style, easing).
  updateItemField: (id, partial) => {
    set((s) => ({
      blueprint: {
        ...s.blueprint,
        timeline: s.blueprint.timeline.map((i) =>
          i.id === id ? { ...i, ...partial } : i,
        ),
      },
    }))
    patchItem(id, partial)
  },

  // Update timing (start/duration/track). Tracks stay independent — only the
  // dragged item's timing changes.
  updateItemTiming: (id, partial) => {
    set((s) => ({
      blueprint: {
        ...s.blueprint,
        timeline: s.blueprint.timeline.map((i) =>
          i.id === id ? { ...i, ...partial } : i,
        ),
      },
    }))
    TimeController.setDuration(projectDuration(get().blueprint.timeline))
    scheduleReseek()
  },

  setAssets: (partial) =>
    set((s) => ({
      blueprint: { ...s.blueprint, assets: { ...s.blueprint.assets, ...partial } },
    })),
}))

export { projectDuration }
