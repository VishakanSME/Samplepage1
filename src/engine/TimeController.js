// Master clock for the studio. Runs a single requestAnimationFrame loop while
// playing and fans the current time out to subscribers IMPERATIVELY, so the
// 60fps playhead never triggers React re-renders. The audio element (when
// present) is the time authority during playback; otherwise the loop self-drives.
import { allEntries } from './gsapRegistry.js'

class TimeControllerImpl {
  constructor() {
    this.time = 0
    this.duration = 60
    this.playing = false
    this.audio = null // optional HTMLAudioElement
    this._raf = null
    this._last = 0
    this._subs = new Set()
  }

  setAudio(audioEl) {
    this.audio = audioEl
  }

  setDuration(d) {
    this.duration = Math.max(1, d || 1)
  }

  // Subscribe to time ticks. Returns an unsubscribe fn.
  subscribe(cb) {
    this._subs.add(cb)
    return () => this._subs.delete(cb)
  }

  _emit() {
    // Drive every registered component timeline to the global playhead.
    for (const [, entry] of allEntries()) {
      if (entry && typeof entry.seek === 'function') entry.seek(this.time)
    }
    for (const cb of this._subs) cb(this.time, this.playing)
  }

  seek(t) {
    this.time = Math.min(this.duration, Math.max(0, t))
    if (this.audio) {
      try {
        this.audio.currentTime = this.time
      } catch {
        /* ignore seeking before metadata is ready */
      }
    }
    this._emit()
  }

  play() {
    if (this.playing) return
    this.playing = true
    this._last = performance.now()
    if (this.audio) this.audio.play().catch(() => {})
    const loop = (now) => {
      if (!this.playing) return
      if (this.audio && !this.audio.paused) {
        this.time = this.audio.currentTime
      } else {
        const dt = (now - this._last) / 1000
        this.time += dt
      }
      this._last = now
      if (this.time >= this.duration) {
        this.time = this.duration
        this._emit()
        this.pause()
        return
      }
      this._emit()
      this._raf = requestAnimationFrame(loop)
    }
    this._raf = requestAnimationFrame(loop)
  }

  pause() {
    this.playing = false
    if (this._raf) cancelAnimationFrame(this._raf)
    this._raf = null
    if (this.audio) this.audio.pause()
    // notify subscribers of paused state
    for (const cb of this._subs) cb(this.time, this.playing)
  }

  toggle() {
    this.playing ? this.pause() : this.play()
  }
}

// Singleton — one clock for the whole studio.
export const TimeController = new TimeControllerImpl()
