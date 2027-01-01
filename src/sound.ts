const BLADE_SLIDE_S = 0.09

let context: AudioContext | null = null
let noise: AudioBuffer | null = null

function audio(): AudioContext {
  context ??= new AudioContext()
  if (context.state === 'suspended') {
    context.resume().catch((error: unknown) => console.debug('Audio could not resume', error))
  }
  return context
}

function noiseBuffer(ctx: AudioContext) {
  if (noise) return noise
  noise = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  return noise
}

function envelope(ctx: AudioContext, at: number, level: number, decay: number) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(level, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + decay)
  gain.connect(ctx.destination)
  return gain
}

function hiss(ctx: AudioContext, at: number, type: BiquadFilterType, frequency: number, level: number, decay: number) {
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  source.buffer = noiseBuffer(ctx)
  filter.type = type
  filter.frequency.value = frequency
  source.connect(filter).connect(envelope(ctx, at, level, decay))
  source.start(at)
  source.stop(at + decay)
}

function drop(ctx: AudioContext, at: number, from: number, to: number, level: number, decay: number) {
  const tone = ctx.createOscillator()
  tone.frequency.setValueAtTime(from, at)
  tone.frequency.exponentialRampToValueAtTime(to, at + decay * 0.6)
  tone.connect(envelope(ctx, at, level, decay))
  tone.start(at)
  tone.stop(at + decay)
}

export function playThud(power: number) {
  const ctx = audio()
  const at = ctx.currentTime
  drop(ctx, at, 120 + power * 30, 38, 0.35 + power * 0.15, 0.24)
  drop(ctx, at, 420, 160, 0.2 + power * 0.1, 0.1)
  hiss(ctx, at, 'lowpass', 1400, 0.35, 0.07)
}

export function playSnip(closesInMs: number) {
  const ctx = audio()
  const closes = ctx.currentTime + Math.max(BLADE_SLIDE_S, closesInMs / 1000)
  hiss(ctx, closes - BLADE_SLIDE_S, 'bandpass', 4200, 0.35, BLADE_SLIDE_S)
  hiss(ctx, closes, 'highpass', 3000, 0.5, 0.05)
  drop(ctx, closes, 2700, 1900, 0.12, 0.07)
}
