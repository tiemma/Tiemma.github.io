import { useState } from 'react'
import { prefersStill } from '../motion'
import { Drawing } from './Drawing'
import styles from './SixSeven.module.css'

export function SixSeven({ number }: { number: number }) {
  const [weighing, setWeighing] = useState(() => !prefersStill())
  if (!weighing) return <Drawing number={number} />
  return (
    <div className={styles.hands} onAnimationEnd={() => setWeighing(false)} aria-hidden="true">
      <span>6</span>
      <span>7</span>
    </div>
  )
}
