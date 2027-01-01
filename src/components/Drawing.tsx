import { useEffect, useRef } from 'react'
import { drawingFor } from '../drawings'
import { prefersStill } from '../motion'

const PIXELS = 900
const DRAW_MS = 1400

export function Drawing({ number }: { number: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    const { steps, drawStep } = drawingFor(number)
    const instant = prefersStill()
    const half = PIXELS / 2
    const start = performance.now()
    let step = 0
    let frame = 0
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, PIXELS, PIXELS)
    ctx.setTransform(half, 0, 0, half, half, half)
    const draw = (now: number) => {
      const progress = instant ? 1 : Math.min(1, Math.max(0, now - start) / DRAW_MS)
      const target = Math.round((1 - (1 - progress) ** 2) * steps)
      while (step < target) drawStep(ctx, step++)
      if (progress < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [number])

  return <canvas ref={canvas} width={PIXELS} height={PIXELS} aria-hidden="true" />
}
