// Tiny unique id generator (no external dependency).
export function uid(prefix = 'item') {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`
}
