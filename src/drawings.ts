const INK = '#262626'
const ACCENT = '#d3342c'
const FONT = "'Hanken Grotesk Variable', sans-serif"

interface Drawing {
  caption: string
  steps: number
  drawStep: (ctx: CanvasRenderingContext2D, step: number) => void
}

const TAU = Math.PI * 2
const COLLATZ_START = 27
const DIVISOR = 499
const TABLE_POINTS = 240

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

function pen(ctx: CanvasRenderingContext2D, color: string, width: number, alpha: number) {
  ctx.strokeStyle = ctx.fillStyle = color
  ctx.lineWidth = width
  ctx.globalAlpha = alpha
  ctx.lineCap = 'round'
}

function multiplesGrid(): Drawing {
  const columns = 40
  const limit = 1000
  const gap = 2 / columns
  return {
    caption: 'Every number below 1,000. The big dots divide by 3 or 5.',
    steps: limit - 1,
    drawStep(ctx, step) {
      const n = step + 1
      const hit = n % 3 === 0 || n % 5 === 0
      pen(ctx, INK, 0, hit ? 0.9 : 0.35)
      ctx.beginPath()
      ctx.arc(-1 + gap * ((n % columns) + 0.5), (Math.floor(n / columns) - 12) * gap * 1.5, hit ? gap * 0.36 : gap * 0.12, 0, TAU)
      ctx.fill()
    },
  }
}

function fibonacciSpiral(): Drawing {
  const sizes = [1, 1]
  while (sizes.length < 11) sizes.push(sizes[sizes.length - 1] + sizes[sizes.length - 2])
  const box = { left: 0, top: 0, right: 1, bottom: 1 }
  const squares = sizes.map((size, i) => {
    if (i === 0) return { x: 0, y: 0, size }
    const turn = (i - 1) % 4
    const square = [
      { x: box.right, y: box.top },
      { x: box.left, y: box.top - size },
      { x: box.left - size, y: box.top },
      { x: box.left, y: box.bottom },
    ][turn]
    if (turn === 0) box.right += size
    if (turn === 1) box.top -= size
    if (turn === 2) box.left -= size
    if (turn === 3) box.bottom += size
    return { ...square, size }
  })
  const scale = 2 / Math.max(box.right - box.left, box.bottom - box.top)
  const cx = (box.left + box.right) / 2
  const cy = (box.top + box.bottom) / 2
  return {
    caption: 'Fibonacci as squares. The filled ones are even.',
    steps: squares.length,
    drawStep(ctx, step) {
      const { x, y, size } = squares[step]
      const even = size % 2 === 0
      const rect = [(x - cx) * scale, (y - cy) * scale, size * scale, size * scale] as const
      if (even) {
        pen(ctx, ACCENT, 0, 0.12)
        ctx.fillRect(...rect)
      }
      pen(ctx, INK, 0.006, 0.9)
      ctx.strokeRect(...rect)
    },
  }
}

function collatzFlight(): Drawing {
  const heights = [COLLATZ_START]
  while (heights[heights.length - 1] !== 1) {
    const n = heights[heights.length - 1]
    heights.push(n % 2 ? 3 * n + 1 : n / 2)
  }
  const peak = Math.log(Math.max(...heights))
  const at = (i: number) => [(i / (heights.length - 1)) * 1.88 - 0.94, 0.75 - (Math.log(heights[i]) / peak) * 1.5] as const
  return {
    caption: 'Start at 27. It climbs to 9,232 and takes 111 steps to fall to 1.',
    steps: heights.length - 1,
    drawStep(ctx, step) {
      pen(ctx, INK, 0.006, 0.9)
      line(ctx, ...at(step), ...at(step + 1))
      if (step === heights.length - 2) {
        pen(ctx, ACCENT, 0, 1)
        ctx.beginPath()
        ctx.arc(...at(step + 1), 0.035, 0, TAU)
        ctx.fill()
      }
    },
  }
}

function latticeWalks(): Drawing {
  const size = 20
  const walks = 14
  const cell = 1.7 / size
  const at = (i: number) => i * cell - 0.85
  const gridLines = (size + 1) * 2
  let x = 0
  let y = 0
  return {
    caption: 'Right or down, corner to corner. These are 14 of the ways. Counting the rest is the problem.',
    steps: gridLines + walks * size * 2,
    drawStep(ctx, step) {
      if (step < gridLines) {
        pen(ctx, INK, 0.003, 0.3)
        const k = at(step >> 1)
        if (step % 2) line(ctx, k, -0.85, k, 0.85)
        else line(ctx, -0.85, k, 0.85, k)
        return
      }
      const walked = (step - gridLines) % (size * 2)
      if (walked === 0) x = y = 0
      const right = Math.random() < (size - x) / (size * 2 - walked)
      const last = step - gridLines >= (walks - 1) * size * 2
      pen(ctx, last ? ACCENT : INK, last ? 0.014 : 0.006, last ? 1 : 0.5)
      line(ctx, at(x), at(y), at(right ? x + 1 : x), at(right ? y : y + 1))
      if (right) x++
      else y++
    },
  }
}

function fibonacciDigits(): Drawing {
  const rows: string[] = []
  let [a, b] = [1n, 1n]
  for (let i = 0; i < 160; i++) {
    if (i % 5 === 0) rows.push(String(a))
    ;[a, b] = [b, a + b]
  }
  const lineHeight = 1.9 / rows.length
  return {
    caption: 'Every fifth Fibonacci number. The slope is the golden ratio, which is how you skip to 1,000 digits.',
    steps: rows.length,
    drawStep(ctx, step) {
      pen(ctx, step === rows.length - 1 ? ACCENT : INK, 0, 0.95)
      ctx.save()
      ctx.scale(0.01, 0.01)
      ctx.font = `400 ${lineHeight * 96}px ${FONT}`
      ctx.textAlign = 'center'
      ctx.fillText(rows[step].split('').join('\u200a'), 0, (-0.9 + lineHeight * (step + 0.7)) * 100)
      ctx.restore()
    },
  }
}

const onCircle = (k: number, points: number) => {
  const angle = (k / points) * TAU - Math.PI / 2
  return [Math.cos(angle) * 0.95, Math.sin(angle) * 0.95] as const
}

function longDivision(): Drawing {
  return {
    caption: '1/499 only repeats after 498 digits. Each line joins one remainder to the next.',
    steps: DIVISOR - 1,
    drawStep(ctx, step) {
      pen(ctx, INK, 0.003, 0.5)
      line(ctx, ...onCircle(step + 1, DIVISOR), ...onCircle(((step + 1) * 10) % DIVISOR, DIVISOR))
    },
  }
}

function timesTable(n: number): Drawing {
  return {
    caption: `The ${n} times table, wrapped around a circle.`,
    steps: TABLE_POINTS,
    drawStep(ctx, step) {
      pen(ctx, INK, 0.0035, 0.6)
      line(ctx, ...onCircle(step, TABLE_POINTS), ...onCircle((step * n) % TABLE_POINTS, TABLE_POINTS))
    },
  }
}

function trianglePath(): Drawing {
  const size = 13
  const rows = Array.from({ length: size }, (_, row) => Array.from({ length: row + 1 }, (_, i) => ((row * row * 17 + i * i * 29 + i * 41 + 67) % 90) + 10))
  const best = rows.map((row) => [...row])
  for (let row = size - 2; row >= 0; row--) {
    for (let i = 0; i <= row; i++) best[row][i] += Math.max(best[row + 1][i], best[row + 1][i + 1])
  }
  const path = [0]
  for (let row = 1; row < size; row++) {
    const i = path[row - 1]
    path.push(best[row][i + 1] > best[row][i] ? i + 1 : i)
  }
  const cells = rows.flatMap((row, r) => row.map((value, i) => ({ value, r, i })))
  const route = path.map((i, r) => ({ value: rows[r][i], r, i }))
  const gap = 1.86 / size
  return {
    caption: 'Top to bottom, neighbours only. Red is the biggest total. The real one has 100 rows.',
    steps: cells.length + route.length,
    drawStep(ctx, step) {
      const onRoute = step >= cells.length
      const { value, r, i } = onRoute ? route[step - cells.length] : cells[step]
      const x = (i - r / 2) * gap
      const y = (r - (size - 1) / 2) * gap
      ctx.save()
      ctx.scale(0.01, 0.01)
      if (onRoute) ctx.clearRect((x - gap / 2) * 100, (y - gap / 2) * 100, gap * 100, gap * 100)
      pen(ctx, onRoute ? ACCENT : INK, 0, onRoute ? 1 : 0.6)
      ctx.font = `${onRoute ? 600 : 400} ${gap * 50}px ${FONT}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(String(value), x * 100, y * 100)
      ctx.restore()
    },
  }
}

const BESPOKE: Record<number, Drawing> = {
  1: multiplesGrid(),
  2: fibonacciSpiral(),
  14: collatzFlight(),
  15: latticeWalks(),
  25: fibonacciDigits(),
  26: longDivision(),
  67: trianglePath(),
}

export const drawingFor = (n: number): Drawing => BESPOKE[n] ?? timesTable(n)
