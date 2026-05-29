// Property editor. Subscribes to the selected item and edits its props live —
// every change flows through the store -> patch engine -> the running node.
import { Trash2, Plus } from 'lucide-react'
import { useProjectStore } from '../store/useProjectStore.js'
import { useTimelineStore, TRACKS } from '../store/useTimelineStore.js'
import { EASING_OPTIONS } from '../engine/easing.js'

export default function EditorSidebar() {
  const selectedId = useProjectStore((s) => s.selectedId)
  const item = useProjectStore((s) =>
    s.blueprint.timeline.find((i) => i.id === s.selectedId),
  )
  const updateItemField = useProjectStore((s) => s.updateItemField)
  const updateItemProps = useProjectStore((s) => s.updateItemProps)
  const updateItemTiming = useProjectStore((s) => s.updateItemTiming)
  const removeItem = useProjectStore((s) => s.removeItem)

  if (!item) {
    return (
      <div className="sidebar panel">
        <h2>Editor</h2>
        <div className="sidebar-body">
          <p className="empty-hint">
            Select a component on the canvas (or a clip in the timeline) to edit
            its properties. Everything here is prop-driven — you never touch
            CSS or HTML.
          </p>
        </div>
      </div>
    )
  }

  const circles = item.props.circles || []
  const setCircle = (i, patch) => {
    const next = circles.map((c, idx) => (idx === i ? { ...c, ...patch } : c))
    updateItemProps(item.id, { circles: next })
  }
  const addCircle = () => {
    if (circles.length >= 3) return
    updateItemProps(item.id, {
      circles: [...circles, { label: 'New set', color: '#8b5cf6' }],
    })
  }
  const removeCircle = (i) =>
    updateItemProps(item.id, { circles: circles.filter((_, idx) => idx !== i) })

  return (
    <div className="sidebar panel">
      <h2>
        Editor <span className="tag" style={{ marginLeft: 6 }}>{item.type}</span>
      </h2>
      <div className="sidebar-body">
        <div className="field">
          <label>Title text</label>
          <input
            type="text"
            value={item.text}
            onChange={(e) => updateItemField(item.id, { text: e.target.value })}
          />
        </div>

        <div className="field">
          <div className="row">
            <div>
              <label>Start (s)</label>
              <input
                type="number"
                step="0.1"
                value={item.start}
                onChange={(e) =>
                  updateItemTiming(item.id, { start: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
            <div>
              <label>Duration (s)</label>
              <input
                type="number"
                step="0.1"
                value={item.duration}
                onChange={(e) =>
                  updateItemTiming(item.id, {
                    duration: Math.max(0.2, parseFloat(e.target.value) || 0.2),
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="field">
          <div className="row">
            <div>
              <label>Track</label>
              <select
                value={item.track ?? 0}
                onChange={(e) =>
                  updateItemTiming(item.id, { track: parseInt(e.target.value, 10) })
                }
              >
                {TRACKS.map((t) => (
                  <option key={t.index} value={t.index}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>Easing</label>
              <select
                value={item.easing}
                onChange={(e) => updateItemField(item.id, { easing: e.target.value })}
              >
                {EASING_OPTIONS.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="field">
          <label>Style</label>
          <select
            value={item.style}
            onChange={(e) => updateItemField(item.id, { style: e.target.value })}
          >
            <option value="primary">primary</option>
            <option value="secondary">secondary</option>
          </select>
        </div>

        {item.type === 'venn' && (
          <>
            <div className="field">
              <label>Overlap label</label>
              <input
                type="text"
                value={item.props.overlapLabel || ''}
                onChange={(e) =>
                  updateItemProps(item.id, { overlapLabel: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label>Circles ({circles.length}/3)</label>
              {circles.map((c, i) => (
                <div className="row" key={i} style={{ marginBottom: 8, alignItems: 'center' }}>
                  <input
                    type="text"
                    value={c.label}
                    onChange={(e) => setCircle(i, { label: e.target.value })}
                  />
                  <input
                    type="color"
                    style={{ maxWidth: 48 }}
                    value={c.color}
                    onChange={(e) => setCircle(i, { color: e.target.value })}
                  />
                  <button
                    className="tbtn icon"
                    style={{ maxWidth: 34 }}
                    title="Remove circle"
                    onClick={() => removeCircle(i)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {circles.length < 3 && (
                <button className="tbtn" onClick={addCircle}>
                  <Plus size={14} /> Add circle
                </button>
              )}
            </div>
          </>
        )}

        <div className="field" style={{ marginTop: 20 }}>
          <button
            className="tbtn"
            style={{ width: '100%', color: 'var(--danger)' }}
            onClick={() => removeItem(item.id)}
          >
            <Trash2 size={15} /> Delete component
          </button>
        </div>
      </div>
    </div>
  )
}
