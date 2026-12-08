"use client"

import { PointerEvent, ReactNode } from "react"

export const Magnetic = ({ children }: { children: ReactNode }) => {
  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    event.currentTarget.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`
  }

  return (
    <span
      className="inline-flex transition-transform duration-200 ease-out"
      onPointerMove={move}
      onPointerLeave={(event) => {
        event.currentTarget.style.transform = ""
      }}
    >
      {children}
    </span>
  )
}
