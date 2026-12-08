import { ArrowRight, Download } from "lucide-react"
import { id, sections } from "@/app/_components/navigation/section"
import { ParticleName } from "@/app/_components/effects/ParticleName"
import { Portrait } from "@/app/_components/effects/Portrait"
import { Magnetic } from "@/app/_components/effects/Magnetic"

const NAME = ["LAURA", "SCOLAN"]

export const ProfileSection = () => {
  return (
    <section
      id={id.PROFILE}
      className="bg-ink text-paper relative flex min-h-svh items-center overflow-hidden px-5 pt-24 pb-16"
    >
      <div aria-hidden className="absolute inset-0">
        <div className="aurora bg-violet/50 -top-40 -left-32 h-136 w-136" />
        <div className="aurora bg-rose/25 right-0 -bottom-48 h-120 w-120 [animation-delay:-7s]" />
        <div className="aurora bg-amber/15 top-1/3 left-1/2 h-80 w-80 [animation-delay:-12s]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0">
          <p className="rise text-lilac mb-4 font-mono text-xs tracking-[0.3em] uppercase">
            Bonjour, je suis
          </p>

          <ParticleName lines={NAME} />

          <p className="rise font-display mt-8 max-w-2xl text-2xl leading-snug font-medium [animation-delay:600ms] md:text-3xl">
            Développeuse front-end{" "}
            <span className="text-gradient block w-fit pr-[0.15em] font-serif text-[1.15em] italic">
              React, Next.js & React Native
            </span>
          </p>

          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:900ms]">
            <Magnetic>
              <a href={sections.PORTFOLIO} className="btn btn-primary">
                Voir mes projets
                <ArrowRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="/CV.pdf" download="CV" className="btn btn-ghost">
                Télécharger mon CV
                <Download className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="rise mx-auto w-64 [animation-delay:400ms] sm:w-80 lg:w-full lg:max-w-sm">
          <Portrait />
        </div>
      </div>
    </section>
  )
}
