"use client"

import { useEffect, useRef } from "react"

type Group = { name: string; color: string; items: string[] }

type TagGraphProps = {
  groups: Group[]
  active: string | null
}

/** A draggable 3D sphere of skills, linked to each other like a code graph. */
export const TagGraph = ({ groups, active }: TagGraphProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(active)

  const nodes = groups.flatMap((group) =>
    group.items.map((label) => ({
      label,
      group: group.name,
      color: group.color,
    })),
  )

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!container || !canvas || !ctx) return

    const tags = Array.from(
      container.querySelectorAll<HTMLElement>("[data-node]"),
    )
    const total = tags.length
    // Evenly spread points on a sphere (golden angle), then interleave groups.
    // The stride must share no divisor with `total`, or nodes would overlap.
    const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
    let stride = 8
    while (gcd(stride, total) !== 1) stride++
    const points = tags.map((tag, i) => {
      const slot = (i * stride) % total
      const y = 1 - ((slot + 0.5) / total) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = slot * Math.PI * (3 - Math.sqrt(5))
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        group: tag.dataset.group ?? "",
        color: tag.dataset.color ?? "#c5ade3",
        sx: 0,
        sy: 0,
        depth: 0,
      }
    })

    const links: [number, number][] = []
    points.forEach((a, i) => {
      points.forEach((b, j) => {
        if (j <= i) return
        const distance = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
        if (distance < 0.75 || (a.group === b.group && distance < 1.5)) {
          links.push([i, j])
        }
      })
    })

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let rotX = -0.25
    let rotY = 0
    let speedX = 0
    let speedY = still ? 0 : 0.003
    let dragging = false
    let lastX = 0
    let lastY = 0
    let size = 0
    let frame = 0
    let visible = true

    const measure = () => {
      size = container.clientWidth
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = size * ratio
      canvas.height = size * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = () => {
      frame = requestAnimationFrame(draw)
      if (!visible || !size) return

      if (!dragging) {
        rotY += speedY
        rotX += speedX
        speedY += ((still ? 0 : 0.003) - speedY) * 0.03
        speedX *= 0.95
      }

      const radius = size * 0.38
      const current = activeRef.current

      points.forEach((point, i) => {
        const x1 = point.x * Math.cos(rotY) + point.z * Math.sin(rotY)
        const z1 = point.z * Math.cos(rotY) - point.x * Math.sin(rotY)
        const y1 = point.y * Math.cos(rotX) - z1 * Math.sin(rotX)
        const z2 = point.y * Math.sin(rotX) + z1 * Math.cos(rotX)
        const scale = 0.72 + (z2 + 1) * 0.22
        point.sx = size / 2 + x1 * radius
        point.sy = size / 2 + y1 * radius
        point.depth = (z2 + 1) / 2

        const dimmed = current !== null && current !== point.group
        const tag = tags[i]
        tag.style.transform = `translate(${point.sx}px, ${point.sy}px) translate(-50%, -50%) scale(${scale})`
        tag.style.opacity = String(dimmed ? 0.12 : 0.3 + point.depth * 0.7)
        tag.style.zIndex = String(Math.round(point.depth * 100))
      })

      ctx.clearRect(0, 0, size, size)
      for (const [i, j] of links) {
        const a = points[i]
        const b = points[j]
        const highlighted = current === a.group && current === b.group
        ctx.strokeStyle = highlighted ? a.color : "#c5ade3"
        ctx.globalAlpha = highlighted
          ? 0.75
          : (current ? 0.04 : 0.16) * (a.depth + b.depth)
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const down = (event: PointerEvent) => {
      dragging = true
      lastX = event.clientX
      lastY = event.clientY
      container.setPointerCapture(event.pointerId)
    }
    const move = (event: PointerEvent) => {
      if (!dragging) return
      speedY = (event.clientX - lastX) * 0.006
      speedX = (lastY - event.clientY) * 0.006
      rotY += speedY
      rotX += speedX
      lastX = event.clientX
      lastY = event.clientY
    }
    const up = () => {
      dragging = false
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    const resize = new ResizeObserver(measure)

    measure()
    intersection.observe(container)
    resize.observe(container)
    container.addEventListener("pointerdown", down)
    container.addEventListener("pointermove", move)
    container.addEventListener("pointerup", up)
    container.addEventListener("pointercancel", up)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      intersection.disconnect()
      resize.disconnect()
      container.removeEventListener("pointerdown", down)
      container.removeEventListener("pointermove", move)
      container.removeEventListener("pointerup", up)
      container.removeEventListener("pointercancel", up)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-xl cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {nodes.map((node) => (
        <span
          key={node.label}
          data-node
          data-group={node.group}
          data-color={node.color}
          className="bg-ink-soft/90 absolute top-0 left-0 flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium whitespace-nowrap opacity-0 md:text-sm"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: node.color }}
          />
          {node.label}
        </span>
      ))}
    </div>
  )
}
