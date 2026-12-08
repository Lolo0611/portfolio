"use client"

import { Fragment, useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  phase: number
}

const PALETTE = ["#f5f0fa", "#c5ade3", "#a77be0", "#ff6fb5", "#ffd166"]
const BUCKETS = 24
const BLEED = 120

const mix = (a: string, b: string, t: number) => {
  const channel = (hex: string, i: number) =>
    parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)
  const [r, g, bl] = [0, 1, 2].map((i) =>
    Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * t),
  )
  return `rgb(${r} ${g} ${bl})`
}

const COLORS = Array.from({ length: BUCKETS }, (_, i) => {
  const position = (i / (BUCKETS - 1)) * (PALETTE.length - 1)
  const from = Math.min(Math.floor(position), PALETTE.length - 2)
  return mix(PALETTE[from], PALETTE[from + 1], position - from)
})

/**
 * A heading made of thousands of particles: they assemble on load, flee the
 * pointer and burst on click. The real <h1> stays for screen readers, SEO and
 * reduced-motion users.
 */
export const ParticleName = ({ lines }: { lines: string[] }) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const title = titleRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!wrapper || !title || !canvas || !ctx) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let buckets: Particle[][] = []
    let size = 2
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let disposed = false
    let builtWidth = 0
    const pointer = { x: -9999, y: -9999 }

    const build = (scatter: boolean) => {
      const box = canvas.getBoundingClientRect()
      width = Math.round(box.width)
      height = Math.round(box.height)
      builtWidth = wrapper.offsetWidth
      if (!width || !height) return

      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      const mask = document.createElement("canvas")
      mask.width = width
      mask.height = height
      const maskCtx = mask.getContext("2d", { willReadFrequently: true })
      if (!maskCtx) return

      const style = getComputedStyle(title)
      const fontSize = parseFloat(style.fontSize)
      maskCtx.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`
      maskCtx.textBaseline = "middle"
      maskCtx.fillStyle = "#000"

      let left = width
      let right = 0
      title.querySelectorAll<HTMLElement>("[data-line]").forEach((line) => {
        const rect = line.getBoundingClientRect()
        const x = rect.left - box.left
        const text = line.textContent ?? ""
        maskCtx.fillText(text, x, rect.top - box.top + rect.height / 2)
        left = Math.min(left, x)
        right = Math.max(right, x + maskCtx.measureText(text).width)
      })

      const gap = fontSize < 100 ? 3 : 4
      size = gap * 0.68
      const pixels = maskCtx.getImageData(0, 0, width, height).data
      const previous = buckets.flat()
      buckets = Array.from({ length: BUCKETS }, () => [])
      let index = 0

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          if (pixels[(y * width + x) * 4 + 3] < 140) continue
          const old = previous[index++]
          const spread = (x - left) / Math.max(right - left, 1)
          const bucket = Math.max(
            0,
            Math.min(BUCKETS - 1, Math.floor(spread * BUCKETS)),
          )
          buckets[bucket].push({
            x: scatter ? Math.random() * width : (old?.x ?? x),
            y: scatter ? Math.random() * height : (old?.y ?? y),
            vx: 0,
            vy: 0,
            tx: x,
            ty: y,
            phase: Math.random() * Math.PI * 2,
          })
        }
      }

      wrapper.dataset.particles = "on"
    }

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick)
      if (!visible) return
      ctx.clearRect(0, 0, width, height)

      buckets.forEach((particles, bucket) => {
        ctx.fillStyle = COLORS[bucket]
        for (const p of particles) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distance = dx * dx + dy * dy
          if (distance < 12000 && distance > 0.01) {
            const force = (1 - distance / 12000) * 5.5
            const length = Math.sqrt(distance)
            p.vx += (dx / length) * force
            p.vy += (dy / length) * force
          }
          const wobble = Math.sin(time / 700 + p.phase) * 0.7
          p.vx = (p.vx + (p.tx + wobble - p.x) * 0.035) * 0.84
          p.vy = (p.vy + (p.ty + wobble - p.y) * 0.035) * 0.84
          p.x += p.vx
          p.y += p.vy
          ctx.fillRect(p.x, p.y, size, size)
        }
      })
    }

    const locate = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
    }

    const leave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const burst = (event: PointerEvent) => {
      locate(event)
      for (const particles of buckets) {
        for (const p of particles) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const length = Math.hypot(dx, dy) || 1
          const force = Math.max(0, 1 - length / 420) * 38
          p.vx += (dx / length) * force
          p.vy += (dy / length) * force
        }
      }
      if (event.pointerType !== "mouse") leave()
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    const resize = new ResizeObserver(() => {
      if (builtWidth && wrapper.offsetWidth !== builtWidth) build(false)
    })

    const start = async () => {
      const style = getComputedStyle(title)
      await document.fonts.load(
        `${style.fontWeight} 100px ${style.fontFamily}`,
        lines.join(""),
      )
      await document.fonts.ready
      if (disposed) return
      build(true)
      intersection.observe(wrapper)
      resize.observe(wrapper)
      window.addEventListener("pointermove", locate, { passive: true })
      window.addEventListener("pointerdown", burst, { passive: true })
      window.addEventListener("pointerup", leave)
      window.addEventListener("pointercancel", leave)
      document.addEventListener("pointerleave", leave)
      frame = requestAnimationFrame(tick)
    }

    start()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      intersection.disconnect()
      resize.disconnect()
      window.removeEventListener("pointermove", locate)
      window.removeEventListener("pointerdown", burst)
      window.removeEventListener("pointerup", leave)
      window.removeEventListener("pointercancel", leave)
      document.removeEventListener("pointerleave", leave)
      delete wrapper.dataset.particles
    }
  }, [lines])

  return (
    <div ref={wrapperRef} className="relative">
      <h1
        ref={titleRef}
        className="particle-title font-display text-[21vw] leading-[0.9] font-extrabold tracking-normal sm:text-[17vw] lg:text-[min(11.5vw,11rem)]"
      >
        {lines.map((line) => (
          <Fragment key={line}>
            <span data-line className="text-gradient block w-fit">
              {line}
            </span>{" "}
          </Fragment>
        ))}
      </h1>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          top: -BLEED,
          left: -BLEED,
          width: `calc(100% + ${BLEED * 2}px)`,
          height: `calc(100% + ${BLEED * 2}px)`,
        }}
      />
    </div>
  )
}
