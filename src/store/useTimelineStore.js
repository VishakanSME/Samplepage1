// Transient editor state for the timeline UI. The 60fps playhead writes here
// throttled, so the ruler/labels update without thrashing the rest of the app.
import { create } from 'zustand'

export const TRACKS = [
  { index: 0, name: 'Title' },
  { index: 1, name: 'Logic Flow' },
  { index: 2, name: 'Annotation' },
]

export const useTimelineStore = create((set) => ({
  currentTime: 0,
  isPlaying: false,
  pxPerSecond: 90,
  snapEnabled: true,
  snapTargets: [], // beat + word-timestamp + clip-edge times
  peaks: null, // Float32 min/max peaks for the waveform
  snapGuide: null, // {time} while dragging, for the green guide line

  setCurrentTime: (t) => set({ currentTime: t }),
  setPlaying: (p) => set({ isPlaying: p }),
  setPxPerSecond: (px) => set({ pxPerSecond: px }),
  toggleSnap: () => set((s) => ({ snapEnabled: !s.snapEnabled })),
  setSnapTargets: (targets) => set({ snapTargets: targets }),
  setPeaks: (peaks) => set({ peaks }),
  setSnapGuide: (g) => set({ snapGuide: g }),
}))
