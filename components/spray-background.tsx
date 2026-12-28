"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

type Point = [x: number, y: number]
type Spray = {
  color: [r: number, g: number, b: number]
  /** Peak chance that a grain inside the shape is painted. */
  density: number
  /** Width of the speckled edge, as a fraction of the shorter viewport side. */
  spread: number
  /** Outline in viewport fractions; may extend past the edges. */
  points: Point[]
}

type Grain = {
  x: number
  y: number
  color: [r: number, g: number, b: number]
}

/** CSS pixels per grain of paint. */
const GRAIN = 2

const SPRAYS: Spray[] = [
  {
    color: [38, 122, 122],
    density: 1,
    spread: 0.09,
    points: [[0.74, -0.08], [1.1, -0.1], [1.1, 0.82], [0.95, 0.3]],
  },
  {
    color: [38, 122, 122],
    density: 1,
    spread: 0.09,
    points: [[-0.1, 0.5], [0.06, 0.8], [0.34, 1.1], [-0.1, 1.1]],
  },
  {
    color: [236, 244, 243],
    density: 0.75,
    spread: 0.07,
    points: [[0.87, -0.08], [1.08, -0.08], [1.08, 0.5], [0.98, 0.16]],
  },
  {
    color: [236, 244, 243],
    density: 0.75,
    spread: 0.07,
    points: [[-0.08, 0.72], [0.03, 0.91], [0.18, 1.08], [-0.08, 1.08]],
  },
]

/** Small seeded generator, so the pattern is the same on every visit. */
function createRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Distance to the polygon's outline: positive inside, negative outside. */
function signedDistance(x: number, y: number, points: Point[]) {
  let min = Infinity
  let inside = false
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i]
    const [bx, by] = points[j]
    const dx = bx - ax
    const dy = by - ay
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)))
    min = Math.min(min, Math.hypot(x - ax - t * dx, y - ay - t * dy))
    if (ay > y !== by > y && x < (dx * (y - ay)) / dy + ax) inside = !inside
  }
  return inside ? min : -min
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function shuffleGrains(grains: Grain[], seed: number) {
  const random = createRandom(seed)
  for (let i = grains.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const current = grains[i]
    grains[i] = grains[j]
    grains[j] = current
  }
}

function buildSprays(width: number, height: number) {
  const random = createRandom(7)
  return SPRAYS.map(({ color, density, spread, points }, sprayIndex) => {
    const outline = points.map(([x, y]): Point => [x * width, y * height])
    const edge = spread * Math.min(width, height)
    const grains: Grain[] = []

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const t = signedDistance(x, y, outline) / edge + 0.5
        if (t <= 0) continue
        const coverage = t >= 1 ? 1 : t * t * (3 - 2 * t)
        if (random() >= coverage * density) continue
        grains.push({ x, y, color })
      }
    }

    // Speckle in across the shard so the paint-in reads as spray, not a growing blob.
    shuffleGrains(grains, 11 + sprayIndex)
    return grains
  })
}

function drawSprays(
  context: CanvasRenderingContext2D,
  sprays: Grain[][],
  progress: number[],
  drawn: number[],
) {
  sprays.forEach((grains, index) => {
    const target = Math.floor(grains.length * progress[index])
    for (let i = drawn[index]; i < target; i++) {
      const grain = grains[i]
      context.fillStyle = `rgb(${grain.color[0]} ${grain.color[1]} ${grain.color[2]})`
      context.fillRect(grain.x, grain.y, 1, 1)
    }
    drawn[index] = target
  })
}

function sizeCanvas(canvas: HTMLCanvasElement) {
  const width = Math.ceil(window.innerWidth / GRAIN)
  const height = Math.ceil(window.innerHeight / GRAIN)
  canvas.width = width
  canvas.height = height
  return { width, height }
}

/** Spray-painted turquoise and white shards on black, fixed behind the page. */
export function SprayBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext("2d")
    if (!context) return

    let sprays: Grain[][] = []
    let drawn: number[] = []
    let progress: number[] = []
    let intro: gsap.core.Timeline | null = null
    let idle: gsap.core.Tween | null = null
    let resizeTimer: ReturnType<typeof setTimeout>
    let lastWidth = window.innerWidth
    let lastHeight = window.innerHeight
    const reduceMotion = prefersReducedMotion()

    const paintFrame = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)
      drawn = sprays.map(() => 0)
      drawSprays(context, sprays, progress, drawn)
    }

    const startIdle = () => {
      if (reduceMotion) return
      idle?.kill()
      gsap.set(canvas, { scale: 1.06, x: 0, y: 0, transformOrigin: "50% 50%" })
      idle = gsap.to(canvas, {
        x: 10,
        y: -8,
        duration: 9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      })
    }

    const rebuild = (playIntro: boolean) => {
      const { width, height } = sizeCanvas(canvas)
      if (!width || !height) return
      sprays = buildSprays(width, height)
      drawn = sprays.map(() => 0)
      progress = sprays.map(() => (playIntro && !reduceMotion ? 0 : 1))
      intro?.kill()
      idle?.kill()
      paintFrame()

      if (!playIntro || reduceMotion) {
        startIdle()
        return
      }

      intro = gsap.timeline({
        defaults: { ease: "power2.out" },
        onUpdate: () => drawSprays(context, sprays, progress, drawn),
        onComplete: startIdle,
      })
      progress.forEach((_, index) => {
        intro!.to(progress, { [index]: 1, duration: 1.15 }, index * 0.16)
      })
    }

    rebuild(true)

    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        // Ignore the small height changes from mobile browser toolbars.
        if (window.innerWidth === lastWidth && Math.abs(window.innerHeight - lastHeight) < 120) return
        lastWidth = window.innerWidth
        lastHeight = window.innerHeight
        rebuild(false)
      }, 150)
    }

    window.addEventListener("resize", onResize)
    return () => {
      clearTimeout(resizeTimer)
      window.removeEventListener("resize", onResize)
      intro?.kill()
      idle?.kill()
      gsap.set(canvas, { clearProps: "transform" })
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-40 [image-rendering:pixelated] lg:opacity-100"
      />
    </div>
  )
}
