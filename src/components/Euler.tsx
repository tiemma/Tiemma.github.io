import { useCallback, useEffect, useRef, useState } from 'react'
import { EULER_TITLES, SOLVED_COUNT, isSolved, problemUrl, titleOf } from '../content/euler'
import { LINKS } from '../content/profile'
import { drawingFor } from '../drawings'
import { PUNCHES, PUNCH_NUMBERS, type PunchNumber, isPunchNumber } from '../punches'
import { playSnip, playThud } from '../sound'
import { Bag, type BagHandle } from './Bag'
import { Drawing } from './Drawing'
import { SixSeven } from './SixSeven'
import styles from './Euler.module.css'

const COMBO_PAUSE_MS = 700
const MAX_COMBO = 3
const FIRST_SHOWN = 14
const SCISSORS = 7
const REACH_FOR_SCISSORS_MS = 1600
const WRITTEN_UP = 25
const SIX_SEVEN = 67
const BEFORE_SCISSORS = '6'

export function Euler() {
  const bag = useRef<BagHandle>(null)
  const combo = useRef('')
  const timer = useRef(0)
  const [thrown, setThrown] = useState('')
  const [shown, setShown] = useState(FIRST_SHOWN)
  const [sound, setSound] = useState(true)
  const [announced, setAnnounced] = useState('')
  const toy = useRef<HTMLDivElement>(null)
  const openOnTap = useRef(true)

  const setCombo = useCallback((value: string) => {
    combo.current = value
    setThrown(value)
  }, [])

  const open = useCallback(
    (number: number) => {
      window.clearTimeout(timer.current)
      setCombo('')
      setShown(number)
      setAnnounced(`${titleFor(number)}. ${drawingFor(number).caption}`)
    },
    [setCombo],
  )

  const punch = useCallback(
    (number: PunchNumber) => {
      window.clearTimeout(timer.current)
      setCombo((combo.current.length === MAX_COMBO ? '' : combo.current) + number)
      bag.current?.punch(number)
      if (sound) playThud(PUNCHES[number].power)
      timer.current = window.setTimeout(
        () => open(Number(combo.current)),
        combo.current === BEFORE_SCISSORS ? REACH_FOR_SCISSORS_MS : COMBO_PAUSE_MS,
      )
    },
    [sound, open, setCombo],
  )

  const cut = useCallback(() => {
    open(combo.current === BEFORE_SCISSORS ? SIX_SEVEN : SCISSORS)
    const closesIn = bag.current?.cut() ?? null
    if (sound && closesIn !== null) playSnip(closesIn)
  }, [open, sound])

  const toggleSound = () => {
    if (!sound) playThud(PUNCHES[2].power)
    setSound(!sound)
  }

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      const box = toy.current?.getBoundingClientRect()
      if (!box || box.bottom < 0 || box.top > window.innerHeight) return
      const number = Number(event.key)
      if (isPunchNumber(number)) punch(number)
      if (number === SCISSORS) cut()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [punch, cut])

  return (
    <section className={styles.section}>
      <h2>Boxing and Project Euler</h2>
      <p>
        I ranked in the top 0.1% in Nigeria's national maths olympiads. These days it's Project Euler, in no order and in
        Go.
      </p>
      <p>
        Every punch has a number, and so does every problem. Throw a 1 and a 4 to get problem 14. There is no punch for
        seven, so seven gets scissors. There are easter eggs at 25 and 67.
      </p>

      <div ref={toy} className={styles.toy}>
        <Bag ref={bag} onPunch={punch} onCut={cut} />
        {shown === SIX_SEVEN ? <SixSeven number={SIX_SEVEN} /> : <Drawing number={shown} />}
      </div>

      <div className={styles.punches}>
        {PUNCH_NUMBERS.map((number) => (
          <button key={number} type="button" onClick={() => punch(number)}>
            <span>{number}</span> {PUNCHES[number].name}
          </button>
        ))}
        <button type="button" className={styles.sound} onClick={toggleSound}>
          {sound ? 'Mute' : 'Unmute'}
        </button>
      </div>

      <p className="sr-only" role="status">
        {announced}
      </p>
      <div className={styles.caption}>
        {thrown ? <p className={styles.combo}>{thrown.split('').join(' ')}</p> : <Caption number={shown} />}
      </div>

      <p className={styles.solved} id="solved">
        The {SOLVED_COUNT} I've solved so far
      </p>
      <a className={styles.skip} href="#work">
        Skip the {SOLVED_COUNT} problem links
      </a>
      <ol className={styles.numbers} role="list" aria-labelledby="solved">
        {EULER_TITLES.map((title, i) => {
          const id = i + 1
          return (
            <li key={id}>
              <a
                href={problemUrl(id)}
                aria-label={`Problem ${id}: ${title}`}
                aria-current={id === shown}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setShown(id)}
                onPointerDown={(event) => {
                  openOnTap.current = event.pointerType === 'mouse' || id === shown
                }}
                onPointerCancel={() => {
                  openOnTap.current = true
                }}
                onClick={(event) => {
                  if (!openOnTap.current) {
                    event.preventDefault()
                    open(id)
                  }
                  openOnTap.current = true
                }}
                onFocus={() => setShown(id)}
              >
                {id}
              </a>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const titleFor = (number: number) =>
  isSolved(number) ? `${number}. ${titleOf(number)}` : `${number}. Not yet, I'm on ${SOLVED_COUNT + 1}`

function Caption({ number }: { number: number }) {
  return (
    <>
      <p>
        <a href={problemUrl(number)}>{titleFor(number)}</a>
      </p>
      <p>
        {drawingFor(number).caption}
        {number === WRITTEN_UP && (
          <>
            {' '}
            <a href={LINKS.euler25}>I wrote an article on it</a>.
          </>
        )}
      </p>
    </>
  )
}
