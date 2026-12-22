/**
 * Experimental Studio Web Audio Engine
 * Features a master compressor, warm low-passed tape-style echo delay,
 * stereo-panned harmonic arpeggios, airy sweeps, and an AnalyserNode
 * that feeds real-time audio energy back to the visuals.
 */

const PROJECT_ARPEGGIOS = [
  { chord: [146.83, 220.0, 293.66, 369.99, 659.25], pan: -0.25 }, // 01 Synapse: Dmaj9
  { chord: [123.47, 185.0, 246.94, 329.63, 587.33], pan: 0.25 },  // 02 YouTube: Bm9
  { chord: [98.0, 196.0, 293.66, 369.99, 493.88], pan: -0.18 },   // 03 Flowpay: Gmaj9
  { chord: [110.0, 220.0, 329.63, 440.0, 659.25], pan: 0.18 },    // 04 Careplus: A6/9
]

class IntroAudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.compressor = null
    this.delayNode = null
    this.analyser = null
    this.freqData = null
    this.noiseBuffer = null

    this.muted = true
    this.unlocked = false
    this.openingPlayed = false
    this.signaturePlayed = false
    this.onUnlockCallbacks = new Set()
  }

  init() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      const ctx = new AudioCtx()
      this.ctx = ctx

      // Master gain -> Compressor -> Analyser -> Destination
      this.masterGain = ctx.createGain()
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1, ctx.currentTime)

      this.compressor = ctx.createDynamicsCompressor()
      this.compressor.threshold.setValueAtTime(-18, ctx.currentTime)
      this.compressor.ratio.setValueAtTime(3, ctx.currentTime)

      this.analyser = ctx.createAnalyser()
      this.analyser.fftSize = 64
      this.analyser.smoothingTimeConstant = 0.82
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount)

      this.masterGain.connect(this.compressor)
      this.compressor.connect(this.analyser)
      this.analyser.connect(ctx.destination)

      // Warm tape-style delay bus (0.28s echo, low-passed at 950Hz)
      this.delayNode = ctx.createDelay(1.0)
      this.delayNode.delayTime.setValueAtTime(0.28, ctx.currentTime)

      const delayFilter = ctx.createBiquadFilter()
      delayFilter.type = 'lowpass'
      delayFilter.frequency.setValueAtTime(950, ctx.currentTime)

      const feedback = ctx.createGain()
      feedback.gain.setValueAtTime(0.32, ctx.currentTime)

      const delayWet = ctx.createGain()
      delayWet.gain.setValueAtTime(0.38, ctx.currentTime)

      this.delayNode.connect(delayFilter)
      delayFilter.connect(feedback)
      feedback.connect(this.delayNode)
      delayFilter.connect(delayWet)
      delayWet.connect(this.masterGain)

      this.noiseBuffer = this._createPinkishNoise(ctx)
    }
    if (this.ctx.state === 'running') {
      this._markUnlocked()
    }
    return this.ctx
  }

  _createPinkishNoise(ctx) {
    const length = ctx.sampleRate * 1.2
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let b0 = 0
    let b1 = 0
    let b2 = 0
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.99765 * b0 + white * 0.099046
      b1 = 0.963 * b1 + white * 0.2965164
      b2 = 0.57 * b2 + white * 1.0526913
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12
    }
    return buffer
  }

  async unlock() {
    const ctx = this.init()
    if (!ctx) return false
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        return false
      }
    }
    if (ctx.state === 'running') {
      this._markUnlocked()
      return true
    }
    return false
  }

  _markUnlocked() {
    if (!this.unlocked) {
      this.unlocked = true
      this.onUnlockCallbacks.forEach((cb) => cb(true))
    }
  }

  onUnlockChange(cb) {
    this.onUnlockCallbacks.add(cb)
    return () => this.onUnlockCallbacks.delete(cb)
  }

  setMuted(muted) {
    this.muted = muted
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 1, now, 0.05)
    }
  }

  isMuted() {
    return this.muted
  }

  isReady() {
    return Boolean(this.ctx && this.masterGain && this.ctx.state === 'running' && !this.muted)
  }

  /** Normalized audio energy (0..1) for driving audio-reactive visuals */
  getEnergy() {
    if (!this.isReady() || !this.analyser || !this.freqData) return 0
    this.analyser.getByteFrequencyData(this.freqData)
    let sum = 0
    const bins = Math.min(16, this.freqData.length)
    for (let i = 0; i < bins; i++) {
      sum += this.freqData[i]
    }
    return Math.min(1, sum / (bins * 110))
  }

  /** Route a voice through optional stereo panner + master + warm echo delay */
  _connectVoice(node, panValue = 0, sendToDelay = true) {
    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner()
      panner.pan.setValueAtTime(panValue, this.ctx.currentTime)
      node.connect(panner)
      panner.connect(this.masterGain)
      if (sendToDelay && this.delayNode) panner.connect(this.delayNode)
    } else {
      node.connect(this.masterGain)
      if (sendToDelay && this.delayNode) node.connect(this.delayNode)
    }
  }

  /** Act 1 Opening: Deep warm sub drone + delicate echoing Rhodes arpeggio */
  playOpeningSound() {
    if (!this.isReady() || this.openingPlayed) return
    this.openingPlayed = true

    const ctx = this.ctx
    const now = ctx.currentTime

    // 1. Warm sub-octave drone
    const padFilter = ctx.createBiquadFilter()
    padFilter.type = 'lowpass'
    padFilter.frequency.setValueAtTime(300, now)
    padFilter.frequency.exponentialRampToValueAtTime(1050, now + 2.0)
    padFilter.frequency.exponentialRampToValueAtTime(520, now + 4.0)
    padFilter.connect(this.masterGain)

    const padVoices = [
      { freq: 73.42, type: 'sine', peak: 0.045 },
      { freq: 146.83, type: 'sine', peak: 0.036 },
      { freq: 220.0, type: 'triangle', peak: 0.015 },
    ]

    padVoices.forEach((v, idx) => {
      const osc = ctx.createOscillator()
      osc.type = v.type
      osc.frequency.setValueAtTime(v.freq, now)
      osc.detune.setValueAtTime((idx - 1) * 3.5, now)

      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, now)
      g.gain.linearRampToValueAtTime(v.peak, now + 0.7)
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8)

      osc.connect(g)
      g.connect(padFilter)
      osc.start(now)
      osc.stop(now + 3.9)
    })

    // 2. Echoing crystalline Rhodes notes across the stereo field
    const introArp = [
      { freq: 293.66, delay: 0.25, pan: -0.3 },
      { freq: 369.99, delay: 0.55, pan: 0.2 },
      { freq: 440.0, delay: 0.85, pan: -0.15 },
      { freq: 659.25, delay: 1.55, pan: 0.28 },
    ]

    introArp.forEach((n) => {
      const start = now + n.delay
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(n.freq, start)

      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, start)
      g.gain.linearRampToValueAtTime(0.022, start + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.95)

      osc.connect(g)
      this._connectVoice(g, n.pan, true)
      osc.start(start)
      osc.stop(start + 1.0)
    })
  }

  /** Act 2 Project Transition: Soft airy breath + stereo-panned harmonic arpeggio */
  playProjectTransition(projectIndex = 0) {
    if (!this.isReady()) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const preset = PROJECT_ARPEGGIOS[projectIndex % PROJECT_ARPEGGIOS.length]

    // 1. Velvety filtered air-breath sweep
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource()
      noise.buffer = this.noiseBuffer

      const airFilter = ctx.createBiquadFilter()
      airFilter.type = 'bandpass'
      airFilter.Q.setValueAtTime(1.1, now)
      airFilter.frequency.setValueAtTime(220, now)
      airFilter.frequency.exponentialRampToValueAtTime(840, now + 0.22)
      airFilter.frequency.exponentialRampToValueAtTime(240, now + 0.65)

      const airGain = ctx.createGain()
      airGain.gain.setValueAtTime(0.0001, now)
      airGain.gain.linearRampToValueAtTime(0.035, now + 0.14)
      airGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68)

      noise.connect(airFilter)
      airFilter.connect(airGain)
      this._connectVoice(airGain, -preset.pan, false)
      noise.start(now)
      noise.stop(now + 0.7)
    }

    // 2. Warm chordal foundation + top echoing arpeggio shimmer
    preset.chord.forEach((freq, idx) => {
      const start = now + idx * 0.055
      const osc = ctx.createOscillator()
      osc.type = idx === 1 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(freq, start)

      const g = ctx.createGain()
      const peak = idx === 0 ? 0.038 : idx >= 3 ? 0.015 : 0.022
      const dur = idx >= 3 ? 1.15 : 1.55

      g.gain.setValueAtTime(0.0001, start)
      g.gain.linearRampToValueAtTime(peak, start + 0.08)
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur)

      osc.connect(g)
      this._connectVoice(g, idx >= 3 ? preset.pan : preset.pan * 0.4, idx >= 2)
      osc.start(start)
      osc.stop(start + dur + 0.06)
    })
  }

  /** Act 3 Signature Eclipse: Ascending crystalline echo */
  playSignatureSwell() {
    if (!this.isReady() || this.signaturePlayed) return
    this.signaturePlayed = true

    const ctx = this.ctx
    const now = ctx.currentTime

    const notes = [
      { freq: 146.83, delay: 0, pan: 0, peak: 0.032 },
      { freq: 293.66, delay: 0.08, pan: -0.25, peak: 0.02 },
      { freq: 440.0, delay: 0.16, pan: 0.25, peak: 0.016 },
      { freq: 739.99, delay: 0.28, pan: 0, peak: 0.012 },
    ]

    notes.forEach((n) => {
      const start = now + n.delay
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(n.freq, start)

      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, start)
      g.gain.linearRampToValueAtTime(n.peak, start + 0.14)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.45)

      osc.connect(g)
      this._connectVoice(g, n.pan, true)
      osc.start(start)
      osc.stop(start + 1.5)
    })
  }

  /** Act 4 Reveal: Deep resonant Dmaj9 chord echoing smoothly into portfolio */
  playRevealChord() {
    if (!this.isReady()) return
    const ctx = this.ctx
    const now = ctx.currentTime

    const freqs = [146.83, 293.66, 440.0, 659.25, 739.99]
    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.04
      const osc = ctx.createOscillator()
      osc.type = idx <= 1 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(freq, start)

      const g = ctx.createGain()
      const peak = idx === 0 ? 0.03 : 0.024
      g.gain.setValueAtTime(0.0001, start)
      g.gain.linearRampToValueAtTime(peak, start + 0.09)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.85)

      osc.connect(g)
      this._connectVoice(g, (idx - 2) * 0.15, idx >= 2)
      osc.start(start)
      osc.stop(start + 1.9)
    })
  }
}

export const introAudio = new IntroAudioEngine()
