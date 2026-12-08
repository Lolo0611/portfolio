"use client"

import { CSSProperties, Ref, useId, useState } from "react"
import { X } from "lucide-react"
import { Project, Support } from "@/app/_data/content"
import { followPointer } from "@/app/_components/effects/followPointer"

/** Detail sheet of a project: its big features, filterable by device. */
export const ProjectSheet = ({
  project,
  ref,
}: {
  project: Project
  ref: Ref<HTMLDialogElement>
}) => {
  const [filter, setFilter] = useState<Support | null>(null)
  const titleId = useId()
  const features = project.features ?? []
  const supports = [...new Set(features.flatMap((item) => item.supports))]
  // The first feature is twice as wide, so that the grid has no hole.
  const columns = features.length > 5 ? "lg:grid-cols-4" : "lg:grid-cols-3"

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-labelledby={titleId}
      // A click on the backdrop lands on the dialog itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="project-sheet bg-ink-soft text-paper backdrop:bg-ink/80 m-auto w-[min(70rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain rounded-3xl border border-white/15 backdrop:backdrop-blur-sm"
      style={{ "--glow": project.accent } as CSSProperties}
    >
      <div className="p-5 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className="font-mono text-xs tracking-[0.25em] uppercase"
              style={{ color: project.accent }}
            >
              {project.client}
            </p>
            <h3
              id={titleId}
              className="font-display mt-2 text-2xl font-extrabold md:text-4xl"
            >
              {project.title}
            </h3>
            <p className="text-lilac mt-2 text-sm">
              {project.period} · {project.chips.join(" · ")}
            </p>
          </div>
          <form method="dialog">
            <button
              aria-label="Fermer la fiche"
              className="hover:border-lilac grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <p className="text-sm font-medium">
            Les grandes fonctionnalités sur lesquelles j’ai travaillé
          </p>
          <div
            role="group"
            aria-label="Filtrer par support"
            className="flex flex-wrap gap-1.5"
          >
            {[null, ...supports].map((support) => (
              <button
                key={support ?? "all"}
                type="button"
                aria-pressed={filter === support}
                onClick={() => setFilter(support)}
                className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                  filter === support
                    ? "bg-paper text-ink border-transparent"
                    : "text-lilac hover:border-lilac/60 border-white/15"
                }`}
              >
                {support ?? "Tout"}
              </button>
            ))}
          </div>
        </div>

        <ul className={`mt-4 grid gap-3 sm:grid-cols-2 ${columns}`}>
          {features.map((feature, i) => {
            const dimmed = filter && !feature.supports.includes(filter)
            return (
              <li
                key={feature.title}
                onPointerMove={followPointer}
                className={`spot bg-ink rise relative flex flex-col rounded-2xl border border-white/10 p-4 transition-opacity duration-300 md:p-5 ${i === 0 ? "feature-lead sm:col-span-2" : ""} ${dimmed ? "opacity-25" : ""}`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <h4 className="font-display text-lg leading-tight font-bold">
                  {feature.title}
                </h4>
                <p className="text-lilac mt-2 mb-4 text-sm leading-relaxed">
                  {feature.text}
                </p>
                <p
                  className="mt-auto flex flex-wrap gap-1.5 font-mono text-[0.7rem]"
                  style={{ color: project.accent }}
                >
                  {feature.supports.map((support) => (
                    <span
                      key={support}
                      className="rounded-full border border-current/40 px-2 leading-5"
                    >
                      {support}
                    </span>
                  ))}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </dialog>
  )
}
