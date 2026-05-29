// Studio shell — CSS grid: toolbar on top, canvas + sidebar in the middle,
// timeline rail at the bottom. Tools never overlap the canvas.
import { useEffect } from 'react'
import Toolbar from './studio/Toolbar.jsx'
import StudioCanvas from './studio/StudioCanvas.jsx'
import EditorSidebar from './studio/EditorSidebar.jsx'
import TimelineRail from './studio/timeline/TimelineRail.jsx'
import { useAudioEngine } from './audio/useAudioEngine.js'
import { TimeController } from './engine/TimeController.js'

export default function App() {
  useAudioEngine()

  useEffect(() => {
    // Apply the initial frame once components have mounted/registered.
    const id = requestAnimationFrame(() => TimeController.seek(0))

    // Space = play/pause (unless typing in a field).
    const onKey = (e) => {
      if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {
        e.preventDefault()
        TimeController.toggle()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="studio">
      <div className="area-toolbar">
        <Toolbar />
      </div>
      <div className="area-canvas">
        <StudioCanvas />
      </div>
      <div className="area-sidebar">
        <EditorSidebar />
      </div>
      <div className="area-timeline">
        <TimelineRail />
      </div>
    </div>
  )
}
