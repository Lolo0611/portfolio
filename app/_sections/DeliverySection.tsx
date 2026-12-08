"use client"

import { useCallback, useRef, useState } from "react"
import { OWNERSHIP } from "@/app/_data/content"
import { BuildPreview } from "@/app/_components/effects/BuildPreview"
import { useScrollEffect } from "@/app/_components/hooks/useScrollEffect"

const { sentence, steps } = OWNERSHIP
const keywords = steps.map((step) => step.title.toLowerCase())
/** The sentence cut around its three keywords, which become buttons. */
const parts = sentence.split(new RegExp(`(${keywords.join("|")})`))
/** Bottom room covered by the next section's rounded top (pb-10). */
const OVERLAP = 40

/** Scrolling takes one screen from its plan to production. */
export const DeliverySection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)

  /** Scroll distance during which the content stays pinned, 0 if it doesn't. */
  const travel = () => {
    const section = sectionRef.current
    const pin = pinRef.current
    if (!section || !pin || getComputedStyle(pin).position !== "sticky")
      return 0
    return section.offsetHeight - OVERLAP - window.innerHeight
  }

  const update = useCallback(() => {
    const length = travel()
    if (!length) return
    const progress = -sectionRef.current!.getBoundingClientRect().top / length
    setStep(Math.max(0, Math.min(2, Math.floor(progress * 3))))
  }, [])

  useScrollEffect(update)

  const goTo = (index: number) => {
    const length = travel()
    if (!length) return setStep(index)
    const top = sectionRef.current!.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (length * (index + 0.5)) / 3 })
  }

  return (
    <section
      ref={sectionRef}
      className="sheet delivery bg-paper text-ink pb-10"
    >
      <div ref={pinRef} className="delivery-pin">
        <h2 className="sr-only">De l’architecture à la mise en production</h2>
        <div className="mx-auto grid w-full max-w-6xl items-center gap-6 min-[600px]:grid-cols-2 min-[600px]:gap-8 lg:gap-16">
          <div>
            <p className="font-display text-2xl leading-[1.45] font-bold tracking-tight lg:text-4xl lg:leading-[1.45]">
              {parts.map((part, i) => {
                const index = keywords.indexOf(part)
                // “l’” moves next to its word so a line never splits them.
                if (index < 0) return part.replace(/l’$/, "")
                return (
                  <span key={part} className="whitespace-nowrap">
                    {parts[i - 1].endsWith("l’") && "l’"}
                    <button
                      type="button"
                      aria-pressed={index === step}
                      onClick={() => goTo(index)}
                      className={`-mx-0.5 cursor-pointer rounded-md px-1 text-left transition-colors duration-200 ${
                        index === step
                          ? "bg-violet text-white"
                          : "text-violet decoration-violet/40 underline decoration-dotted underline-offset-4"
                      }`}
                    >
                      {part}
                    </button>
                  </span>
                )
              })}
            </p>

            <div className="mt-5 flex gap-2" aria-hidden>
              {steps.map((item, i) => (
                <span
                  key={item.title}
                  className={`h-1 w-10 rounded-full transition-colors duration-200 ${i <= step ? "bg-violet" : "bg-ink/15"}`}
                />
              ))}
            </div>
            <div aria-live="polite" className="mt-3 min-h-12">
              {steps.map((item, i) => (
                <p
                  key={item.title}
                  hidden={i !== step}
                  className="swap text-ink/70 text-sm lg:text-lg"
                >
                  {item.detail}
                </p>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[min(36rem,70svh)]">
            <BuildPreview step={step} />
          </div>
        </div>
      </div>
    </section>
  )
}
