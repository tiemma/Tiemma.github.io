export const PUNCH_NUMBERS = [1, 2, 3, 4, 5, 6] as const

export type PunchNumber = (typeof PUNCH_NUMBERS)[number]

type Style = 'straight' | 'hook' | 'uppercut'

interface Punch {
  name: string
  hand: 'left' | 'right'
  style: Style
  power: number
}

export const PUNCHES: Record<PunchNumber, Punch> = {
  1: { name: 'Jab', hand: 'left', style: 'straight', power: 0.55 },
  2: { name: 'Cross', hand: 'right', style: 'straight', power: 0.95 },
  3: { name: 'Lead hook', hand: 'left', style: 'hook', power: 1.15 },
  4: { name: 'Rear hook', hand: 'right', style: 'hook', power: 1.3 },
  5: { name: 'Lead uppercut', hand: 'left', style: 'uppercut', power: 0.7 },
  6: { name: 'Rear uppercut', hand: 'right', style: 'uppercut', power: 0.85 },
}

export const isPunchNumber = (n: number): n is PunchNumber => n in PUNCHES
