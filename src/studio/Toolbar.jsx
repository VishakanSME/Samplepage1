// Top toolbar: branding, add component, import/export Blueprint, load audio.
import { useRef } from 'react'
import { Plus, Upload, Download, Music, Layers } from 'lucide-react'
import { useProjectStore } from '../store/useProjectStore.js'
import { downloadJSON } from '../lib/download.js'

export default function Toolbar() {
  const addItem = useProjectStore((s) => s.addItem)
  const loadBlueprint = useProjectStore((s) => s.loadBlueprint)
  const exportBlueprint = useProjectStore((s) => s.exportBlueprint)
  const setAssets = useProjectStore((s) => s.setAssets)
  const fileRef = useRef(null)
  const audioRef = useRef(null)

  const onImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        loadBlueprint(JSON.parse(reader.result))
      } catch {
        alert('Could not parse JSON file.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const onAudio = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAssets({ audio: URL.createObjectURL(file) })
    e.target.value = ''
  }

  return (
    <div className="toolbar panel">
      <div className="brand">
        <span className="dot" />
        <Layers size={16} /> IMS Authoring Studio
      </div>
      <div className="spacer" />

      <button className="tbtn primary" onClick={() => addItem('venn')}>
        <Plus size={15} /> Add Venn
      </button>
      <button className="tbtn" onClick={() => audioRef.current?.click()}>
        <Music size={15} /> Audio
      </button>
      <button className="tbtn" onClick={() => fileRef.current?.click()}>
        <Upload size={15} /> Import
      </button>
      <button
        className="tbtn"
        onClick={() => downloadJSON('blueprint.json', exportBlueprint())}
      >
        <Download size={15} /> Export
      </button>

      <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
      <input ref={audioRef} type="file" accept="audio/*" hidden onChange={onAudio} />
    </div>
  )
}
