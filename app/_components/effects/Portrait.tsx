"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

/**
 * Cut-out portrait stepping out of a circle. The layers move at different
 * speeds with the pointer, which gives the depth.
 */
export const Portrait = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5
      element.style.setProperty("--px", x.toFixed(3))
      element.style.setProperty("--py", y.toFixed(3))
    }

    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [])

  return (
    <div ref={ref} className="relative aspect-495/760 w-full">
      <div
        aria-hidden
        className="parallax absolute inset-x-0 bottom-0 aspect-square"
        style={{ "--depth": "-18px" } as React.CSSProperties}
      >
        <div className="from-violet to-ink-soft absolute inset-0 rounded-full bg-linear-to-b" />
        <div className="dot-grid absolute inset-0 rounded-full" />
        <div className="orbit absolute -inset-5 rounded-full" />
      </div>

      <div
        className="parallax absolute inset-0"
        style={{ "--depth": "10px" } as React.CSSProperties}
      >
        <Image
          src="/laura-cutout.webp"
          alt="Portrait de Laura Scolan"
          fill
          priority
          sizes="(min-width: 1024px) 384px, 320px"
          className="portrait-clip object-cover drop-shadow-2xl"
        />
      </div>
    </div>
  )
}
