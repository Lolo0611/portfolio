"use client"

import { CSSProperties, useEffect, useRef } from "react"
import Image from "next/image"
import { followPointer } from "@/app/_components/effects/followPointer"

type CarouselProject = {
  client: string
  image: string
  accent: string
}

type CarouselProps = {
  projects: CarouselProject[]
  active: number
  onChange: (index: number) => void
}

/** Shortest signed distance from `from` to `to` on a loop of `size` items. */
const wrap = (to: number, from: number, size: number) =>
  ((((to - from) % size) + size * 1.5) % size) - size / 2

const modulo = (value: number, size: number) => ((value % size) + size) % size

/** Project screens on a 3D carousel you can spin, lit like a studio set. */
export const Carousel = ({ projects, active, onChange }: CarouselProps) => {
  const stageRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef(active)
  const draggedRef = useRef(false)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const count = projects.length
    const screens = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-screen]"),
    )
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let rotation = activeRef.current
    let velocity = 0
    let dragging = false
    let startX = 0
    let lastX = 0
    let frame = 0
    let visible = true

    const draw = () => {
      frame = requestAnimationFrame(draw)
      if (!visible) return

      const width = stage.clientWidth
      // The screen fits the stage both ways: 28px is the fake browser bar.
      const screenWidth = Math.min(
        width * 0.76,
        (stage.clientHeight * 0.82 - 28) * 1.6,
        620,
      )
      // Keeps the two side screens inside the stage.
      const spread = Math.max(0, (width / 2 - screenWidth * 0.32) / 0.866)

      if (!dragging) {
        const gap = wrap(activeRef.current, rotation, count)
        rotation += still ? gap : gap * 0.09
      }
      screens.forEach((screen, i) => {
        const angle = ((i - rotation) / count) * Math.PI * 2
        const depth = (Math.cos(angle) + 1) / 2
        const x = Math.sin(angle) * spread
        screen.style.width = `${screenWidth}px`
        screen.style.transform = `translate(-50%, -50%) translateX(${x}px) perspective(1200px) rotateY(${-Math.sin(angle) * 32}deg) scale(${0.52 + depth * 0.48})`
        screen.style.opacity = String(0.15 + depth * 0.85)
        screen.style.zIndex = String(Math.round(depth * 100))
      })
    }

    const down = (event: PointerEvent) => {
      dragging = true
      draggedRef.current = false
      startX = lastX = event.clientX
      velocity = 0
    }
    const move = (event: PointerEvent) => {
      if (!dragging) return
      if (!draggedRef.current) {
        if (Math.abs(event.clientX - startX) < 6) return
        draggedRef.current = true
        stage.setPointerCapture(event.pointerId)
      }
      velocity = (lastX - event.clientX) / (stage.clientWidth * 0.4)
      rotation += velocity
      lastX = event.clientX
      const front = modulo(Math.round(rotation), count)
      if (front !== activeRef.current) onChange(front)
    }
    const up = () => {
      if (!dragging) return
      dragging = false
      if (draggedRef.current) {
        // A flick adds momentum, but never more than half a project.
        const momentum = Math.max(-0.5, Math.min(0.5, velocity * 5))
        onChange(modulo(Math.round(rotation + momentum), count))
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })

    intersection.observe(stage)
    stage.addEventListener("pointerdown", down)
    stage.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      intersection.disconnect()
      stage.removeEventListener("pointerdown", down)
      stage.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
    }
  }, [projects, onChange])

  return (
    <div
      ref={stageRef}
      data-stage
      className="relative h-[clamp(11rem,27svh,18rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing min-[600px]:h-[clamp(14rem,56svh,30rem)]"
    >
      <div
        aria-hidden
        className="absolute top-[42%] left-1/2 h-1/2 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-1000"
        style={{ backgroundColor: projects[active].accent }}
      />

      {projects.map((project, i) => (
        <div
          key={project.client}
          data-screen
          onPointerMove={followPointer}
          style={{ "--glow": project.accent } as CSSProperties}
          onClick={() => {
            if (!draggedRef.current) onChange(i)
          }}
          className="spot spot-screen bg-ink-soft reflect absolute top-[42%] left-1/2 overflow-hidden rounded-2xl border border-white/15 opacity-0"
        >
          <div aria-hidden className="flex h-7 items-center gap-1.5 px-3">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <div className="relative aspect-16/10">
            <Image
              src={project.image}
              alt={`Page d’accueil du site ${project.client}`}
              fill
              draggable={false}
              sizes="(min-width: 1024px) 620px, 76vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      ))}
    </div>
  )
}
