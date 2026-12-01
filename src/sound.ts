// Retro 8-bit UI sounds, synthesized with the Web Audio API (no audio files needed).
//
// To use your own sound files instead, put them in public/sounds/ and set the paths below,
// e.g. hover: '/sounds/hover.wav'. Only use sounds you have the rights to use.
const CUSTOM_FILES = {
  hover: '/sounds/harvest_sv.mp3',
  click: '/sounds/sdv_select.mp3',
}

let ctx: AudioContext | null = null
let enabled = false

function audio() {
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** One square-wave blip. Steps let a sound slide through several pitches. */
function blip(steps: { freq: number; at: number }[], length: number, volume: number) {
  try {
    const ac = audio()
    const t = ac.currentTime
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.type = 'square'
    steps.forEach((s) => osc.frequency.setValueAtTime(s.freq, t + s.at))
    gain.gain.setValueAtTime(volume, t)
    gain.gain.setValueAtTime(volume, t + length * 0.7)
    gain.gain.linearRampToValueAtTime(0, t + length)
    osc.connect(gain).connect(ac.destination)
    osc.start(t)
    osc.stop(t + length + 0.02)
  } catch {
    /* audio not available */
  }
}

const fileCache: Record<string, HTMLAudioElement> = {}
function playFile(src: string, volume: number) {
  const a = (fileCache[src] ??= new Audio(src))
  a.volume = volume
  a.currentTime = 0
  void a.play().catch(() => {})
}

export const sound = {
  get enabled() {
    return enabled
  },
  setEnabled(on: boolean) {
    enabled = on
    if (on) audio()
  },
  hover() {
    if (!enabled) return
    if (CUSTOM_FILES.hover) return playFile(CUSTOM_FILES.hover, 0.4)
    blip([{ freq: 1320, at: 0 }], 0.03, 0.04)
  },
  click() {
    if (!enabled) return
    if (CUSTOM_FILES.click) return playFile(CUSTOM_FILES.click, 0.6)
    blip([{ freq: 660, at: 0 }, { freq: 990, at: 0.045 }], 0.09, 0.06)
  },
}

const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"]'

// Hover sound plays only on buttons: navbar links and buttons, and the button-styled links.
const HOVER_TARGETS = 'button, .nav a, .btn, .pill, .circle-btn, .square-btn'

/** Plays the hover sound on buttons, and the click sound on anything clickable. */
export function installUiSounds() {
  let last: Element | null = null
  const over = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const el = (e.target as Element).closest?.(HOVER_TARGETS) ?? null
    if (el && el !== last) sound.hover()
    last = el
  }
  const down = (e: PointerEvent) => {
    if ((e.target as Element).closest?.(INTERACTIVE)) sound.click()
  }
  const key = (e: KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && (e.target as Element).closest?.(INTERACTIVE)) sound.click()
  }
  document.addEventListener('pointerover', over)
  document.addEventListener('pointerdown', down)
  document.addEventListener('keydown', key)
  return () => {
    document.removeEventListener('pointerover', over)
    document.removeEventListener('pointerdown', down)
    document.removeEventListener('keydown', key)
  }
}
