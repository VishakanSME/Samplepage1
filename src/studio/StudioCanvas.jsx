// The "Studio" canvas: a fixed 1920x1080 stage scaled-to-fit its container,
// centered, with a dark IDE backdrop. Tools never overlap it (grid layout).
import { useEffect, useRef, useState } from 'react'
import Renderer from '../renderer/Renderer.jsx'

export default function StudioCanvas() {
  const wrapRef = useRef(null)
  const [scale, setScale] = useState(0.3)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const fit = () => {
      const pad = 32
      const w = el.clientWidth - pad
      const h = el.clientHeight - pad
      setScale(Math.max(0.05, Math.min(w / 1920, h / 1080)))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="canvas-wrap panel" ref={wrapRef}>
      <div className="stage-frame" style={{ transform: `scale(${scale})` }}>
        <div className="stage-badge">1920 × 1080 · 16:9 · 60fps</div>
        <Renderer />
      </div>
    </div>
  )
}
