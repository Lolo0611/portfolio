import { PointerEvent } from "react"

/**
 * Tells a `.spot` card where the pointer is, for its reflection and border.
 * Percentages stay right when the card is scaled or tilted.
 */
export const followPointer = (event: PointerEvent<HTMLElement>) => {
  const card = event.currentTarget
  const { left, top, width, height } = card.getBoundingClientRect()
  card.style.setProperty("--mx", `${((event.clientX - left) / width) * 100}%`)
  card.style.setProperty("--my", `${((event.clientY - top) / height) * 100}%`)
}
