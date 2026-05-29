// Web Audio helpers: decode audio, downsample to waveform peaks, estimate beats.
let _ctx = null
export function audioContext() {
  if (!_ctx) _ctx = new (window.AudioContext || window.webkitAudioContext)()
  return _ctx
}

export async function decodeAudio(arrayBuffer) {
  const ctx = audioContext()
  return await ctx.decodeAudioData(arrayBuffer)
}

// Downsample channel data to `buckets` of {min,max} for waveform drawing.
export function computePeaks(audioBuffer, buckets = 1200) {
  const data = audioBuffer.getChannelData(0)
  const block = Math.floor(data.length / buckets) || 1
  const peaks = new Array(buckets)
  for (let b = 0; b < buckets; b++) {
    let min = 1
    let max = -1
    const start = b * block
    for (let i = 0; i < block; i++) {
      const v = data[start + i]
      if (v < min) min = v
      if (v > max) max = v
    }
    peaks[b] = { min, max }
  }
  return peaks
}

// Simple energy-based onset/beat estimation -> array of beat times (seconds).
export function detectBeats(audioBuffer) {
  const data = audioBuffer.getChannelData(0)
  const sr = audioBuffer.sampleRate
  const win = Math.floor(sr * 0.05) // 50ms windows
  const energies = []
  for (let i = 0; i < data.length; i += win) {
    let e = 0
    for (let j = 0; j < win && i + j < data.length; j++) e += data[i + j] ** 2
    energies.push(e / win)
  }
  const avg = energies.reduce((a, b) => a + b, 0) / (energies.length || 1)
  const threshold = avg * 1.6
  const beats = []
  let lastBeat = -1
  energies.forEach((e, i) => {
    if (e > threshold && i - lastBeat > 4) {
      beats.push((i * win) / sr)
      lastBeat = i
    }
  })
  return beats
}
