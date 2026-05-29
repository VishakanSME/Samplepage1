// Magnet snapping: build candidate targets (audio beats + other clip edges) and
// snap a dragged value to the nearest one within a threshold.
export function buildSnapTargets({ beats = [], timeline = [], excludeId }) {
  const targets = [...beats]
  for (const it of timeline) {
    if (it.id === excludeId) continue
    targets.push(it.start)
    targets.push(it.start + it.duration)
  }
  return targets
}

// Returns { value, snappedTo } — snappedTo is the matched target or null.
export function snap(time, targets, thresholdSec) {
  let best = null
  let bestD = thresholdSec
  for (const t of targets) {
    const d = Math.abs(t - time)
    if (d < bestD) {
      bestD = d
      best = t
    }
  }
  return best != null ? { value: best, snappedTo: best } : { value: time, snappedTo: null }
}
