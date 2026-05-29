// Prop-driven Venn Diagram (react-konva). Self-registers into the gsap registry
// so the global playhead drives its animation and sidebar edits live-patch it.
import { useEffect, useRef } from 'react'
import { Group, Circle, Text } from 'react-konva'
import gsap from 'gsap'
import { registerItem, unregisterItem } from '../../engine/gsapRegistry.js'
import { useProjectStore } from '../../store/useProjectStore.js'
import { gsapEase } from '../../engine/easing.js'
import { vennLayout } from './vennGeometry.js'
import { clamp } from '../../lib/math.js'

export default function VennDiagram({ item }) {
  const groupRef = useRef(null)
  const circleRefs = useRef([])
  const labelRefs = useRef([])
  const titleRef = useRef(null)
  const overlapRef = useRef(null)
  const tlRef = useRef(null)
  const select = useProjectStore((s) => s.select)

  const circles = item.props.circles || []
  const layout = vennLayout(circles.length)

  // Build (or rebuild) the GSAP timeline whenever structure/timing changes.
  useEffect(() => {
    const cs = circleRefs.current.filter(Boolean)
    const ls = labelRefs.current.filter(Boolean)
    const layer = groupRef.current?.getLayer()
    const ease = gsapEase(item.easing)

    // proxy-driven tween: GSAP tweens plain values, we apply to Konva nodes.
    const tl = gsap.timeline({ paused: true })

    cs.forEach((c, i) => {
      const state = { o: 0, s: 0.6 }
      tl.to(
        state,
        {
          o: 0.55,
          s: 1,
          duration: 0.9,
          ease,
          onUpdate: () => {
            c.opacity(state.o)
            c.scale({ x: state.s, y: state.s })
            layer?.batchDraw()
          },
        },
        i * 0.25,
      )
    })

    ls.forEach((l, i) => {
      const st = { o: 0, y: 18 }
      tl.to(
        st,
        {
          o: 1,
          y: 0,
          duration: 0.6,
          ease,
          onUpdate: () => {
            l.opacity(st.o)
            l.offsetY(st.y)
            layer?.batchDraw()
          },
        },
        0.4 + i * 0.2,
      )
    })

    if (overlapRef.current) {
      const st = { o: 0, s: 0.5 }
      tl.to(
        st,
        {
          o: 1,
          s: 1,
          duration: 0.7,
          ease: gsapEase('snap'),
          onUpdate: () => {
            overlapRef.current.opacity(st.o)
            overlapRef.current.scale({ x: st.s, y: st.s })
            layer?.batchDraw()
          },
        },
        '>-0.2',
      )
    }

    if (titleRef.current) {
      const st = { o: 0, y: 30 }
      tl.to(
        st,
        {
          o: 1,
          y: 0,
          duration: 0.7,
          ease,
          onUpdate: () => {
            titleRef.current.opacity(st.o)
            titleRef.current.offsetY(st.y)
            layer?.batchDraw()
          },
        },
        0.2,
      )
    }

    tlRef.current = tl

    // Register into the runtime so the playhead can drive + patch this node.
    registerItem(item.id, {
      node: groupRef.current,
      seek: (globalTime) => {
        const local = globalTime - item.start
        const visible = local >= 0 && local <= item.duration
        groupRef.current?.visible(visible)
        if (visible) tl.time(clamp(local, 0, item.duration))
        layer?.batchDraw()
      },
      applyPatch: (partial) => {
        // Live patch for non-structural props (e.g. overlap label / colors).
        if (partial.overlapLabel !== undefined && overlapRef.current) {
          overlapRef.current.text(partial.overlapLabel)
        }
        if (partial.text !== undefined && titleRef.current) {
          titleRef.current.text(partial.text)
        }
        layer?.batchDraw()
      },
    })

    return () => {
      tl.kill()
      unregisterItem(item.id)
    }
    // Rebuild when circle count, timing, easing or text changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, circles.length, item.start, item.duration, item.easing])

  return (
    <Group
      ref={groupRef}
      visible={false}
      onClick={(e) => {
        e.cancelBubble = true
        select(item.id)
      }}
      onTap={(e) => {
        e.cancelBubble = true
        select(item.id)
      }}
    >
      {circles.map((c, i) => (
        <Circle
          key={i}
          ref={(n) => (circleRefs.current[i] = n)}
          x={layout[i]?.x}
          y={layout[i]?.y}
          radius={layout[i]?.r}
          fill={c.color}
          opacity={0}
          shadowColor={c.color}
          shadowBlur={40}
          shadowOpacity={0.5}
        />
      ))}

      {circles.map((c, i) => (
        <Text
          key={`l${i}`}
          ref={(n) => (labelRefs.current[i] = n)}
          x={(layout[i]?.x || 0) - 150}
          y={(layout[i]?.y || 0) + (i === 0 && circles.length === 3 ? -160 : 130)}
          width={300}
          align="center"
          text={c.label}
          fontFamily="Inter"
          fontStyle="600"
          fontSize={34}
          fill="#e2e8f0"
          opacity={0}
        />
      ))}

      <Text
        ref={overlapRef}
        x={810}
        y={510}
        width={300}
        align="center"
        text={item.props.overlapLabel || ''}
        fontFamily="Inter"
        fontStyle="700"
        fontSize={44}
        fill="#ffffff"
        opacity={0}
      />

      <Text
        ref={titleRef}
        x={460}
        y={140}
        width={1000}
        align="center"
        text={item.text}
        fontFamily="Inter"
        fontStyle="700"
        fontSize={64}
        fill="#f8fafc"
        opacity={0}
      />
    </Group>
  )
}
