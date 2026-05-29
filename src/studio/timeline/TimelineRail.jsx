// Bottom rail: transport + multi-track timeline with waveform, draggable clips,
// a 60fps playhead (driven imperatively for smoothness) and snap guide.
import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Magnet, ZoomIn, ZoomOut, SkipBack } from 'lucide-react'
import { TimeController } from '../../engine/TimeController.js'
import { useProjectStore, projectDuration } from '../../store/useProjectStore.js'
import { useTimelineStore, TRACKS } from '../../store/useTimelineStore.js'
import Waveform from './Waveform.jsx'
import Clip from './Clip.jsx'

function fmt(t) {
  const m = Math.floor(t / 60)
  const s = (t % 60).toFixed(2).padStart(5, '0')
  return `${m}:${s}`
}

export default function TimelineRail() {
  const timeline = useProjectStore((s) => s.blueprint.timeline)
  const pxPerSecond = useTimelineStore((s) => s.pxPerSecond)
  const setPxPerSecond = useTimelineStore((s) => s.setPxPerSecond)
  const snapEnabled = useTimelineStore((s) => s.snapEnabled)
  const toggleSnap = useTimelineStore((s) => s.toggleSnap)
  const snapGuide = useTimelineStore((s) => s.snapGuide)

  const [playing, setPlaying] = useState(false)
  const [dur, setDur] = useState(TimeController.duration)
  const playheadRef = useRef(null)
  const readoutRef = useRef(null)
  const bodyRef = useRef(null)

  // Subscribe to the master clock — move playhead + readout imperatively.
  useEffect(() => {
    return TimeController.subscribe((time, isPlaying) => {
      if (playheadRef.current) playheadRef.current.style.left = `${time * pxPerSecond}px`
      if (readoutRef.current) readoutRef.current.textContent = `${fmt(time)} / ${fmt(TimeController.duration)}`
      setPlaying(isPlaying)
      setDur(TimeController.duration)
    })
  }, [pxPerSecond])

  const contentWidth = Math.max(projectDuration(timeline), dur) * pxPerSecond + 80

  // Click on the ruler/track area to seek.
  const seekAt = (e) => {
    if (e.target.closest('.clip')) return
    const rect = bodyRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left + bodyRef.current.scrollLeft
    TimeController.seek(x / pxPerSecond)
  }

  return (
    <div className="timeline panel">
      <div className="timeline-head">
        <h2>Timeline</h2>
        <div className="transport">
          <button className="tbtn icon" title="Rewind" onClick={() => TimeController.seek(0)}>
            <SkipBack size={16} />
          </button>
          <button className="tbtn icon primary" title="Play / Pause" onClick={() => TimeController.toggle()}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
        <span className="time-readout" ref={readoutRef}>
          0:00.00 / {fmt(dur)}
        </span>
        <div className="spacer" style={{ flex: 1 }} />
        <button
          className={`tbtn ${snapEnabled ? 'primary' : ''}`}
          onClick={toggleSnap}
          title="Magnet snapping"
        >
          <Magnet size={15} /> Snap
        </button>
        <button className="tbtn icon" title="Zoom out" onClick={() => setPxPerSecond(Math.max(20, pxPerSecond - 20))}>
          <ZoomOut size={16} />
        </button>
        <button className="tbtn icon" title="Zoom in" onClick={() => setPxPerSecond(Math.min(400, pxPerSecond + 20))}>
          <ZoomIn size={16} />
        </button>
      </div>

      <div className="timeline-body" ref={bodyRef} onPointerDown={seekAt}>
        <div style={{ width: contentWidth, position: 'relative' }}>
          <Waveform width={contentWidth} />

          <div className="tracks">
            {TRACKS.map((track) => (
              <div className="track" key={track.index}>
                <span className="track-label">{track.name}</span>
                {timeline
                  .filter((it) => (it.track ?? 0) === track.index)
                  .map((it) => (
                    <Clip key={it.id} item={it} pxPerSecond={pxPerSecond} />
                  ))}
              </div>
            ))}
          </div>

          {snapGuide && (
            <div className="snap-guide" style={{ left: snapGuide.time * pxPerSecond }} />
          )}
          <div className="playhead" ref={playheadRef} style={{ left: 0 }} />
        </div>
      </div>
    </div>
  )
}
