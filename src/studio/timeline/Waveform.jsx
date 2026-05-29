// Canvas waveform painted from Web Audio peaks. Drag to scrub the playhead.
import { useEffect, useRef } from 'react'
import { useTimelineStore } from '../../store/useTimelineStore.js'
import { TimeController } from '../../engine/TimeController.js'

export default function Waveform({ width, height = 56 }) {
  const peaks = useTimelineStore((s) => s.peaks)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, width, height)
    if (!peaks || !peaks.length) return

    const mid = height / 2
    ctx.fillStyle = '#475569'
    const step = width / peaks.length
    for (let i = 0; i < peaks.length; i++) {
      const { min, max } = peaks[i]
      const x = i * step
      const yMax = mid - max * mid
      const h = Math.max(1, (max - min) * mid)
      ctx.fillRect(x, yMax, Math.max(1, step * 0.8), h)
    }
  }, [peaks, width, height])

  const scrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    TimeController.seek(ratio * TimeController.duration)
  }

  return (
    <div
      className="waveform-lane"
      style={{ width }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        scrub(e)
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) scrub(e)
      }}
    >
      <canvas ref={canvasRef} style={{ width, height }} />
      {!peaks && <div className="waveform-hint">Import audio to render its waveform</div>}
    </div>
  )
}
