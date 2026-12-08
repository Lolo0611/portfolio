import { ABOUT, QUALITIES } from "@/app/_data/content"
import { ScrollText } from "@/app/_components/effects/ScrollText"
import { Reveal } from "@/app/_components/effects/Reveal"

export const AboutSection = () => {
  return (
    <div className="bg-paper text-ink">
      <div className="mx-auto max-w-5xl px-6 pt-24 pb-32 md:pt-32 md:pb-40">
        <ScrollText
          text={ABOUT}
          className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-5xl"
        />
        <ul className="mt-12 flex flex-wrap gap-3">
          {QUALITIES.map((quality, i) => (
            <li key={quality}>
              <Reveal delay={i * 70}>
                <span className="border-violet/30 hover:bg-violet block rounded-full border px-5 py-2 text-sm font-medium transition-colors hover:text-white">
                  {quality}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
