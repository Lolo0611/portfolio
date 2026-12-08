"use client"

import { useCallback, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { navItems, sections } from "@/app/_components/navigation/section"
import { useScrollEffect } from "@/app/_components/hooks/useScrollEffect"

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [active, setActive] = useState(sections.PROFILE)
  const progressRef = useRef<HTMLDivElement>(null)

  const update = useCallback(() => {
    const limit = document.documentElement.scrollHeight - window.innerHeight
    if (progressRef.current) {
      const progress = limit > 0 ? window.scrollY / limit : 0
      progressRef.current.style.transform = `scaleX(${progress})`
    }

    const current = [...navItems].reverse().find((item) => {
      const element = document.querySelector(item.href)
      return (
        element &&
        element.getBoundingClientRect().top < window.innerHeight * 0.5
      )
    })
    const atBottom = limit - window.scrollY < 4
    setActive(atBottom ? sections.CONTACT : (current?.href ?? sections.PROFILE))
  }, [])

  useScrollEffect(update)

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden
        className="from-violet via-rose to-amber fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-linear-to-r"
        style={{ transform: "scaleX(0)" }}
      />
      <nav
        aria-label="Navigation principale"
        className="text-paper fixed inset-x-3 top-3 z-50 mx-auto md:w-fit"
      >
        <div className="bg-ink/70 flex items-center justify-between gap-3 rounded-full border border-white/10 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <a
            href={sections.PROFILE}
            aria-label="Retour en haut de page"
            className="bg-paper text-ink font-display grid h-10 w-10 place-items-center rounded-full text-sm font-extrabold"
          >
            LS
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "true" : undefined}
                  className={`block rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    active === item.href
                      ? "bg-violet text-white"
                      : "text-lilac hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/10 md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <ul className="bg-ink/95 rise mt-2 rounded-3xl border border-white/10 p-3 backdrop-blur-xl md:hidden">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-display block rounded-2xl px-4 py-3 text-2xl font-bold ${
                    active === item.href ? "bg-violet text-white" : "text-lilac"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </>
  )
}
