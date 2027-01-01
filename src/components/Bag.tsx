import { type PointerEvent, type Ref, useEffect, useImperativeHandle, useRef } from 'react'
import { prefersStill } from '../motion'
import { PUNCHES, type PunchNumber } from '../punches'
import styles from './Bag.module.css'

const STIFFNESS = 15
const DAMPING = 1.1
const IMPULSE = 1.05
const MAX_FRAME = 1 / 30
const REST = 0.001
const MARK_MS = 320
const MARK_HEIGHT = { straight: 130, hook: 160, uppercut: 215 } as const
const CUT_MS = 1900
const SNIP = 0.22
const LANDED = 0.44
const REHUNG = 0.7
const OPEN_DEGREES = 17

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'

const openBlade = (side: 1 | -1) => `rotate(${side * OPEN_DEGREES}deg)`

const blade = (side: 1 | -1): Keyframe[] => {
  const open = openBlade(side)
  return [
    { transform: open },
    { transform: open, offset: SNIP - 0.05 },
    { transform: 'none', offset: SNIP },
    { transform: 'none', offset: SNIP + 0.06 },
    { transform: open, offset: SNIP + 0.14 },
    { transform: open },
  ]
}

const whileCut = (opacity: number): Keyframe[] => [
  { opacity: 1 - opacity, easing: 'step-end' },
  { opacity, offset: SNIP, easing: 'step-end' },
  { opacity: 1 - opacity, offset: REHUNG, easing: 'step-end' },
  { opacity: 1 - opacity },
]

export interface BagHandle {
  punch: (number: PunchNumber) => void
  cut: () => number | null
}

interface Props {
  ref: Ref<BagHandle>
  onPunch: (number: PunchNumber) => void
  onCut: () => void
}

export function Bag({ ref, onPunch, onCut }: Props) {
  const falling = useRef<SVGGElement>(null)
  const rope = useRef<SVGPathElement>(null)
  const stub = useRef<SVGPathElement>(null)
  const scissors = useRef<HTMLButtonElement>(null)
  const upper = useRef<SVGGElement>(null)
  const lower = useRef<SVGGElement>(null)
  const swinging = useRef<SVGGElement>(null)
  const mark = useRef<SVGGElement>(null)
  const motion = useRef({ angle: 0, speed: 0, last: 0, frame: 0 })

  useEffect(() => {
    const state = motion.current
    return () => cancelAnimationFrame(state.frame)
  }, [])

  const swing = (now: number) => {
    const state = motion.current
    const dt = Math.min(MAX_FRAME, Math.max(0, now - state.last) / 1000)
    state.last = now
    state.speed -= (STIFFNESS * state.angle + DAMPING * state.speed) * dt
    state.angle += state.speed * dt
    const resting = Math.abs(state.angle) < REST && Math.abs(state.speed) < REST
    if (resting) state.angle = state.speed = 0
    swinging.current?.setAttribute('transform', `rotate(${(state.angle * 180) / Math.PI} 60 0)`)
    state.frame = resting ? 0 : requestAnimationFrame(swing)
  }

  useImperativeHandle(ref, () => ({
    punch(number) {
      const { hand, style, power } = PUNCHES[number]
      const side = hand === 'left' ? 1 : -1
      mark.current?.setAttribute('transform', `translate(${60 - side * 40} ${MARK_HEIGHT[style]}) scale(${side} 1)`)
      mark.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MARK_MS, easing: 'ease-out' })
      if (prefersStill()) return
      const state = motion.current
      state.speed -= side * power * IMPULSE
      if (state.frame) return
      state.last = performance.now()
      state.frame = requestAnimationFrame(swing)
    },
    cut() {
      if (falling.current?.getAnimations().length) return null
      if (prefersStill()) {
        falling.current?.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], CUT_MS)
        return 0
      }
      scissors.current?.animate(
        [
          { transform: 'none', easing: EASE_OUT },
          { transform: 'translateX(2.1rem)', offset: SNIP - 0.05 },
          { transform: 'translateX(2.1rem)', offset: SNIP + 0.1, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' },
          { transform: 'none', offset: 0.6 },
          { transform: 'none' },
        ],
        CUT_MS,
      )
      upper.current?.animate(blade(-1), CUT_MS)
      lower.current?.animate(blade(1), CUT_MS)
      rope.current?.animate(whileCut(0), CUT_MS)
      stub.current?.animate(whileCut(1), CUT_MS)
      falling.current?.animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: 'none', opacity: 1, offset: SNIP, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
          { transform: 'translateY(90px) rotate(7deg)', opacity: 0, offset: LANDED, easing: 'step-end' },
          { transform: 'translateY(-36px)', opacity: 0, offset: REHUNG, easing: EASE_OUT },
          { transform: 'none', opacity: 1 },
        ],
        CUT_MS,
      )
      return SNIP * CUT_MS
    },
  }))

  const hit = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    onPunch(event.clientX < box.left + box.width / 2 ? 1 : 2)
  }

  return (
    <div className={styles.rig}>
      <svg
        className={styles.bag}
        viewBox="0 0 120 290"
        aria-hidden="true"
        onPointerDown={(event) => event.pointerType === 'mouse' && event.button === 0 && hit(event)}
        onPointerUp={(event) => event.pointerType !== 'mouse' && hit(event)}
      >
        <path d="M36 0H84" />
        <path ref={stub} className={styles.hidden} d="M60 0V20" />
        <g ref={falling} className={styles.falling}>
          <g ref={swinging}>
            <path ref={rope} d="M60 0V22" />
            <path d="M60 22V84M60 44L36 84M60 44L84 84" />
            <rect x="30" y="84" width="60" height="188" rx="9" />
            <path d="M30 104H90M30 252H90" />
          </g>
        </g>
        <g ref={mark} className={`${styles.mark} ${styles.hidden}`}>
          <path d="M0 0H-14M1 -9L-9 -17M1 9L-9 17" />
        </g>
      </svg>
      <button ref={scissors} type="button" className={styles.scissors} onClick={onCut} aria-label="Cut the bag down for problem 7">
        <span>7</span>
        <svg viewBox="-22 -22 44 44" aria-hidden="true">
          <g ref={upper} style={{ transform: openBlade(-1) }}>
            <path d="M20 0L-1 -2.5L-8 3.5" />
            <circle cx="-12" cy="6.5" r="5" />
          </g>
          <g ref={lower} style={{ transform: openBlade(1) }}>
            <path d="M20 0L-1 2.5L-8 -3.5" />
            <circle cx="-12" cy="-6.5" r="5" />
          </g>
          <circle r="0.8" />
        </svg>
      </button>
    </div>
  )
}
