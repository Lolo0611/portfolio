"use client"

import { useState } from "react"
import { STACK } from "@/app/_data/content"
import { SectionHeading } from "@/app/_components"
import { TagGraph } from "@/app/_components/effects/TagGraph"
import { Reveal } from "@/app/_components/effects/Reveal"
import { id } from "@/app/_components/navigation/section"

export const StackTechnique = () => {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ?? selected

  return (
    <section
      id={id.TECH_STACK}
      className="sheet bg-ink text-paper overflow-hidden px-5 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Stack technique" title="Mes" accent="outils" />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <TagGraph groups={STACK} active={active} />
            <p
              aria-hidden
              className="text-lilac/60 mt-2 text-center font-mono text-xs"
            >
              ← faites tourner le graphe →
            </p>
          </div>

          <ul className="flex flex-col gap-3">
            {STACK.map((group, i) => (
              <li key={group.name}>
                <Reveal delay={i * 80}>
                  <button
                    type="button"
                    aria-pressed={selected === group.name}
                    onClick={() =>
                      setSelected(selected === group.name ? null : group.name)
                    }
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setHovered(group.name)
                    }}
                    onPointerLeave={() => setHovered(null)}
                    className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 ${
                      active === group.name
                        ? "bg-ink-soft translate-x-1 border-white/40"
                        : "border-white/10"
                    }`}
                  >
                    <span className="font-display flex items-center gap-3 text-xl font-bold">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ background: group.color }}
                      />
                      {group.name}
                    </span>
                    <span className="text-lilac mt-1 block text-sm">
                      {group.description}
                    </span>
                    <span className="mt-3 block font-mono text-xs leading-relaxed opacity-80">
                      {group.items.join(" · ")}
                    </span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
