"use client"

import { CSSProperties, useCallback, useRef, useState } from "react"
import { ArrowRight, Download, GitBranch } from "lucide-react"
import { Experience, EXPERIENCES } from "@/app/_data/content"
import { SectionHeading } from "@/app/_components"
import { followPointer } from "@/app/_components/effects/followPointer"
import {
  BRANCH_COLORS,
  GitGraph,
  TRACK_WIDTH,
} from "@/app/_components/effects/GitGraph"
import { id, sections } from "@/app/_components/navigation/section"
import { useScrollEffect } from "@/app/_components/hooks/useScrollEffect"

/** Extra scroll distance per pixel of timeline, for a calmer pace. */
const PACE = 1.2
/** Bottom room covered by the next section's rounded top (pb-10). */
const OVERLAP = 40
const CARD_OFFSET = 20
const CARD_WIDTH = 400

/** Vertical version of a branch, for small screens. */
const Gutter = ({ experience }: { experience: Experience }) => {
  const color = BRANCH_COLORS[experience.kind]
  const isOpen = !experience.graph.to
  const dashed = experience.kind === "next" ? "4 5" : undefined

  return (
    <span aria-hidden className="git-gutter">
      <span className="absolute inset-y-0 left-2 w-0.5 bg-white/40" />
      <svg
        className="absolute top-0 left-2 h-8 w-8 overflow-visible"
        fill="none"
      >
        <path
          d="M1 0C1 18 25 14 25 32"
          stroke={color}
          strokeWidth="2"
          strokeDasharray={dashed}
        />
      </svg>
      <span
        className={`absolute top-8 left-8 border-l-2 ${isOpen ? "bottom-0" : "bottom-8"} ${dashed ? "border-dashed" : ""}`}
        style={{ borderColor: color }}
      />
      {!isOpen && (
        <svg
          className="absolute bottom-0 left-2 h-8 w-8 overflow-visible"
          fill="none"
        >
          <path d="M25 0C25 18 1 14 1 32" stroke={color} strokeWidth="2" />
        </svg>
      )}
      <span
        className="bg-plum absolute top-12 left-[1.6rem] h-3.5 w-3.5 rounded-full border-[3px]"
        style={{ borderColor: color }}
      />
      {isOpen && experience.kind === "projet" && (
        <span
          className="text-ink absolute top-[4.75rem] left-[2.05rem] -translate-x-1/2 rounded-full px-1.5 font-mono text-[0.65rem] leading-5 font-bold"
          style={{ background: color }}
        >
          HEAD
        </span>
      )}
    </span>
  )
}

export const ExperiencesSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(0)

  // On large screens, scrolling walks through the history: the graph slides
  // sideways and the branch being reached lights up.
  const update = useCallback(() => {
    const section = sectionRef.current
    const pin = pinRef.current
    const track = trackRef.current
    const frame = track?.parentElement
    if (!section || !pin || !track || !frame) return

    if (getComputedStyle(pin).position !== "sticky") {
      section.style.height = ""
      track.style.transform = ""
      return
    }

    const distance = Math.max(0, TRACK_WIDTH - frame.clientWidth)
    const length = distance * PACE
    section.style.height = `${length + window.innerHeight + OVERLAP}px`
    const progress = Math.max(
      0,
      Math.min(1, -section.getBoundingClientRect().top / (length || 1)),
    )
    track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`

    // The card closest to a playhead sweeping the whole graph.
    const playhead = progress * TRACK_WIDTH
    const gaps = EXPERIENCES.map((experience) =>
      Math.abs(experience.graph.from + CARD_OFFSET + CARD_WIDTH / 2 - playhead),
    )
    setFocused(gaps.indexOf(Math.min(...gaps)))
  }, [])

  useScrollEffect(update)

  return (
    <section
      ref={sectionRef}
      id={id.EXPERIENCE}
      className="sheet bg-plum text-paper scroll-mt-[-88px] pb-10"
    >
      <div ref={pinRef} className="timeline-pin py-24">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Expériences & formations"
              title="Mon"
              accent="parcours"
            />
            <div className="flex flex-col gap-3 md:items-end">
              <ul className="text-lilac flex gap-5 font-mono text-xs">
                {(["formation", "projet"] as const).map((kind) => (
                  <li key={kind} className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: BRANCH_COLORS[kind] }}
                    />
                    {kind === "formation" ? "formations" : "projets"}
                  </li>
                ))}
              </ul>
              <a href="/CV.pdf" download="CV" className="btn btn-ghost w-fit">
                Télécharger mon CV
                <Download className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-4 lg:mt-6">
            <div ref={trackRef} className="git-track">
              <GitGraph experiences={EXPERIENCES} focused={focused} />

              <p
                aria-hidden
                className="git-gutter text-ink relative -left-2.5 w-fit rounded-full bg-white px-2 font-mono text-[0.65rem] leading-5 font-bold"
              >
                main
              </p>
              <ol>
                {EXPERIENCES.map((experience, i) => (
                  <li
                    key={experience.ref}
                    data-side={experience.graph.side}
                    data-focus={focused === i ? "" : undefined}
                    className="git-commit relative flow-root pl-14"
                    style={
                      {
                        "--x": `${experience.graph.from + CARD_OFFSET}px`,
                        "--branch": BRANCH_COLORS[experience.kind],
                      } as CSSProperties
                    }
                  >
                    <Gutter experience={experience} />

                    <article
                      onPointerMove={followPointer}
                      className="spot bg-ink relative my-6 rounded-2xl border border-white/10 px-4 pt-5 pb-4 transition-all duration-500"
                    >
                      <p className="bg-plum absolute -top-2.5 right-4 z-10 flex items-center gap-1.5 rounded-full border border-(--branch) px-2.5 font-mono text-[0.7rem] leading-5 text-(--branch)">
                        <GitBranch aria-hidden className="h-3 w-3" />
                        {experience.ref}
                      </p>

                      <h3 className="font-display text-base leading-tight font-bold">
                        {experience.title}
                      </h3>
                      <p className="text-lilac mt-1 text-xs">
                        {experience.place}
                        <span aria-hidden className="mx-1.5 opacity-50">
                          |
                        </span>
                        <span className="whitespace-nowrap">
                          {experience.date}
                        </span>
                      </p>

                      {experience.points.length > 0 && (
                        <ul className="mt-3 space-y-2 border-t border-white/10 pt-3 text-[0.8125rem] leading-snug">
                          {experience.points.map((point) => (
                            <li
                              key={point.text}
                              className="flex items-start gap-2.5"
                            >
                              <point.icon
                                aria-hidden
                                className="mt-px h-4 w-4 shrink-0 text-(--branch)"
                              />
                              {point.text}
                            </li>
                          ))}
                        </ul>
                      )}

                      {experience.kind === "next" && (
                        <a
                          href={sections.CONTACT}
                          className="text-amber mt-3 inline-flex items-center gap-2 border-t border-white/10 pt-3 text-sm hover:underline"
                        >
                          Écrire la suite ensemble
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
