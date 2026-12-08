"use client"

import { useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid } from "lucide-react"
import { PROJECTS } from "@/app/_data/content"
import { SectionHeading } from "@/app/_components"
import { Carousel } from "@/app/_components/effects/Carousel"
import { ProjectSheet } from "@/app/_components/ProjectSheet"
import { id } from "@/app/_components/navigation/section"

export const PortfolioSection = () => {
  const [active, setActive] = useState(0)
  const sheetRefs = useRef<(HTMLDialogElement | null)[]>([])
  const step = (delta: number) =>
    setActive((active + delta + PROJECTS.length) % PROJECTS.length)

  return (
    <section id={id.PORTFOLIO} className="sheet fit bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl">
        <div className="fit-head flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Portfolio" title="Mes" accent="projets" />
          <ul className="flex flex-wrap gap-1.5 sm:gap-2">
            {PROJECTS.map((item, i) => (
              <li key={item.client}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                    i === active
                      ? "bg-ink-soft border-white/40"
                      : "text-lilac hover:border-lilac/50 border-white/10"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: item.accent }}
                  />
                  {item.client}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid items-center gap-x-8 gap-y-3 min-[600px]:grid-cols-[1.15fr_1fr] lg:mt-8 lg:grid-cols-[1.4fr_1fr] lg:gap-x-14">
          <div className="relative min-w-0">
            <Carousel
              projects={PROJECTS}
              active={active}
              onChange={setActive}
            />
            {[
              { delta: -1, label: "Projet précédent", Icon: ArrowLeft },
              { delta: 1, label: "Projet suivant", Icon: ArrowRight },
            ].map(({ delta, label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => step(delta)}
                className={`bg-ink/70 hover:border-lilac absolute top-[42%] z-[120] flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 backdrop-blur transition-colors ${
                  delta < 0 ? "left-0" : "right-0"
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          {/* Every project is in the HTML, so that search engines read it. */}
          <div aria-live="polite" className="min-w-0">
            {PROJECTS.map((project, i) => (
              <article
                key={project.client}
                hidden={i !== active}
                className="rise min-w-0"
              >
                <p
                  className="font-mono text-xs tracking-[0.25em] uppercase"
                  style={{ color: project.accent }}
                >
                  {project.client}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold lg:text-3xl">
                  {project.title}
                </h3>
                <p className="text-lilac mt-2 text-sm lg:text-base">
                  {project.description}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm lg:mt-5 lg:space-y-2.5">
                  {project.highlights.map((highlight, j) => (
                    <li
                      key={highlight}
                      className="rise flex gap-2.5"
                      style={{ animationDelay: `${250 + j * 150}ms` }}
                    >
                      <span aria-hidden style={{ color: project.accent }}>
                        ✦
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
                <ul className="fit-optional mt-3 flex flex-wrap gap-1.5 lg:mt-5 lg:gap-2">
                  {project.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-xs lg:px-3 lg:py-1"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2 lg:mt-6">
                  {project.features && (
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => {
                        const sheet = sheetRefs.current[i]
                        sheet?.showModal()
                        // Not on the close button, which would be ringed at once.
                        sheet?.focus()
                      }}
                      className="btn btn-primary"
                    >
                      Voir la fiche
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${project.features ? "btn-ghost" : "btn-primary"}`}
                    >
                      Visiter le site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {PROJECTS.map(
        (project, i) =>
          project.features && (
            <ProjectSheet
              key={project.client}
              ref={(sheet) => {
                sheetRefs.current[i] = sheet
              }}
              project={project}
            />
          ),
      )}
    </section>
  )
}
