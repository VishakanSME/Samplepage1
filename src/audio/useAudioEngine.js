// Loads the project audio: wires an <audio> element to the TimeController as the
// playback authority, computes waveform peaks + beat snap targets.
import { useEffect } from 'react'
import { TimeController } from '../engine/TimeController.js'
import { useTimelineStore } from '../store/useTimelineStore.js'
import { useProjectStore } from '../store/useProjectStore.js'
import { decodeAudio, computePeaks, detectBeats } from './waveform.js'

export function useAudioEngine() {
  const audioUrl = useProjectStore((s) => s.blueprint.assets.audio)
  const setPeaks = useTimelineStore((s) => s.setPeaks)
  const setSnapTargets = useTimelineStore((s) => s.setSnapTargets)

  useEffect(() => {
    if (!audioUrl) {
      TimeController.setAudio(null)
      setPeaks(null)
      return
    }
    const el = new Audio()
    el.crossOrigin = 'anonymous'
    el.src = audioUrl
    el.preload = 'auto'
    TimeController.setAudio(el)

    el.addEventListener('loadedmetadata', () => {
      if (el.duration && isFinite(el.duration)) TimeController.setDuration(el.duration)
    })

    let cancelled = false
    fetch(audioUrl)
      .then((r) => r.arrayBuffer())
      .then((buf) => decodeAudio(buf))
      .then((audioBuffer) => {
        if (cancelled) return
        setPeaks(computePeaks(audioBuffer))
        setSnapTargets(detectBeats(audioBuffer))
        TimeController.setDuration(audioBuffer.duration)
      })
      .catch(() => {
        /* analysis is best-effort; playback still works */
      })

    return () => {
      cancelled = true
      TimeController.setAudio(null)
    }
  }, [audioUrl, setPeaks, setSnapTargets])
}
