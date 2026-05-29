// A draggable / resizable timeline clip bound to one blueprint item.
// Dragging the body changes `start`; dragging a handle resizes `duration`.
// Edges magnet-snap to audio beats and neighbouring clip edges.
import { useProjectStore } from '../../store/useProjectStore.js'
import { useTimelineStore } from '../../store/useTimelineStore.js'
import { buildSnapTargets, snap } from './snapping.js'
import { clamp, round } from '../../lib/math.js'

export default function Clip({ item, pxPerSecond }) {
  const select = useProjectStore((s) => s.select)
  const selectedId = useProjectStore((s) => s.selectedId)
  const updateItemTiming = useProjectStore((s) => s.updateItemTiming)
  const timeline = useProjectStore((s) => s.blueprint.timeline)
  const snapEnabled = useTimelineStore((s) => s.snapEnabled)
  const beats = useTimelineStore((s) => s.snapTargets)
  const setSnapGuide = useTimelineStore((s) => s.setSnapGuide)

  const left = item.start * pxPerSecond
  const width = Math.max(8, item.duration * pxPerSecond)
  const threshold = 8 / pxPerSecond // 8px snap radius in seconds

  const maybeSnap = (timeVal) => {
    if (!snapEnabled) return { value: timeVal, snappedTo: null }
    const targets = buildSnapTargets({ beats, timeline, excludeId: item.id })
    return snap(timeVal, targets, threshold)
  }

  const startDrag = (mode) => (e) => {
    e.stopPropagation()
    select(item.id)
    const startX = e.clientX
    const origStart = item.start
    const origDur = item.duration

    const onMove = (ev) => {
      const dt = (ev.clientX - startX) / pxPerSecond
      if (mode === 'move') {
        const r = maybeSnap(origStart + dt)
        updateItemTiming(item.id, { start: round(clamp(r.value, 0, 9999)) })
        setSnapGuide(r.snappedTo != null ? { time: r.snappedTo } : null)
      } else if (mode === 'left') {
        const r = maybeSnap(origStart + dt)
        const newStart = clamp(r.value, 0, origStart + origDur - 0.2)
        updateItemTiming(item.id, {
          start: round(newStart),
          duration: round(origStart + origDur - newStart),
        })
        setSnapGuide(r.snappedTo != null ? { time: r.snappedTo } : null)
      } else if (mode === 'right') {
        const r = maybeSnap(origStart + origDur + dt)
        updateItemTiming(item.id, { duration: round(Math.max(0.2, r.value - origStart)) })
        setSnapGuide(r.snappedTo != null ? { time: r.snappedTo } : null)
      }
    }
    const onUp = () => {
      setSnapGuide(null)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <div
      className={`clip ${item.style === 'secondary' ? 'secondary' : ''} ${
        selectedId === item.id ? 'selected' : ''
      }`}
      style={{ left, width }}
      onPointerDown={startDrag('move')}
      title={`${item.text} · ${item.duration}s`}
    >
      <div className="handle left" onPointerDown={startDrag('left')} />
      {item.text}
      <div className="handle right" onPointerDown={startDrag('right')} />
    </div>
  )
}
