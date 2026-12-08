"use client"

import { useCallback, useRef } from "react"
import { useScrollEffect } from "@/app/_components/hooks/useScrollEffect"

/** Words light up one after the other as the paragraph scrolls into view. */
export const ScrollText = ({
  text,
  className,
}: {
  text: string
  className?: string
}) => {
  const ref = useRef<HTMLParagraphElement>(null)

  const update = useCallback(() => {
    const element = ref.current
    if (!element) return
    const { top, height } = element.getBoundingClientRect()
    const start = window.innerHeight * 0.85
    const end = window.innerHeight * 0.45
    const progress = (start - top) / (start - end + height)
    const words = element.querySelectorAll<HTMLElement>("[data-word]")
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    words.forEach((word, i) => {
      const lit = still || progress * words.length > i
      word.style.opacity = lit ? "1" : "0.14"
    })
  }, [])

  useScrollEffect(update)

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} data-word className="transition-opacity duration-300">
          {word}{" "}
        </span>
      ))}
    </p>
  )
}
