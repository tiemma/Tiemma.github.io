import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { prefersStill } from '../motion'
import styles from './Name.module.css'

const FIRST_PLAY_MS = 900
const HOLD_MS = 2200

export function Name({ children }: { children: ReactNode }) {
  const bak = useRef<HTMLSpanElement>(null)
  const man = useRef<HTMLSpanElement>(null)
  const timer = useRef<number>(undefined)
  const [together, setTogether] = useState<boolean>()
  const [shift, setShift] = useState({ bak: 0, man: 0 })

  const join = useCallback(() => {
    window.clearTimeout(timer.current)
    if (!bak.current || !man.current) return
    setShift({ bak: -bak.current.offsetLeft, man: bak.current.offsetWidth - man.current.offsetLeft })
    setTogether(true)
  }, [])

  const split = useCallback(() => {
    window.clearTimeout(timer.current)
    setTogether(false)
  }, [])

  const play = useCallback(() => {
    join()
    timer.current = window.setTimeout(split, HOLD_MS)
  }, [join, split])

  useEffect(() => {
    if (!prefersStill()) timer.current = window.setTimeout(play, FIRST_PLAY_MS)
    return () => window.clearTimeout(timer.current)
  }, [play])

  const withMouse = (action: () => void) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') action()
  }

  return (
    <>
      <h1
        className={styles.name}
        aria-label="Emmanuel Bakare"
        data-together={together}
        style={{ '--bak': `${shift.bak}px`, '--man': `${shift.man}px` } as CSSProperties}
      >
        <span className={styles.spare}>Em</span>
        <span ref={man} className={styles.man}>
          man
        </span>
        <span className={styles.spare}>uel</span>{' '}
        <span ref={bak} className={styles.bak}>
          <span className={styles.hop}>Bak</span>
        </span>
        <span className={styles.spare}>are</span>
      </h1>
      <p>
        Most people call me{' '}
        <button
          type="button"
          className={styles.nick}
          onPointerEnter={withMouse(join)}
          onPointerLeave={withMouse(split)}
          onClick={play}
        >
          Bakman<span className="sr-only">, from Bak in Bakare and man in Emmanuel</span>
        </button>
        . {children}
      </p>
    </>
  )
}
