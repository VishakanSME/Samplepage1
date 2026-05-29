// Hosts a single 1920x1080 Konva stage; renders every timeline item through the
// component registry. Clicking empty canvas clears the selection.
import { Stage, Layer } from 'react-konva'
import { useProjectStore } from '../store/useProjectStore.js'
import { getComponent } from './registry.js'

export default function Renderer() {
  const timeline = useProjectStore((s) => s.blueprint.timeline)
  const select = useProjectStore((s) => s.select)

  return (
    <Stage
      width={1920}
      height={1080}
      onMouseDown={(e) => {
        // click on empty stage (no shape) clears selection
        if (e.target === e.target.getStage()) select(null)
      }}
    >
      <Layer>
        {timeline.map((item) => {
          const C = getComponent(item.type)
          return C ? <C key={item.id} item={item} /> : null
        })}
      </Layer>
    </Stage>
  )
}
