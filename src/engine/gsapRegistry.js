// Maps a timeline item id -> its live runtime entry:
//   { node, getTimeline(), applyPatch(partial) }
// Components register on mount and unregister on unmount. The patch engine and
// the playhead bridge use this to drive nodes imperatively (no React re-render).
const registry = new Map()

export function registerItem(id, entry) {
  registry.set(id, entry)
}

export function unregisterItem(id) {
  registry.delete(id)
}

export function getEntry(id) {
  return registry.get(id)
}

export function allEntries() {
  return registry
}

// Real-time DOM/Konva patching: apply prop changes to a single live node.
export function patchItem(id, partial) {
  const entry = registry.get(id)
  if (entry && typeof entry.applyPatch === 'function') {
    entry.applyPatch(partial)
  }
}
