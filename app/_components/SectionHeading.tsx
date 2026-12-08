import { Reveal } from "@/app/_components/effects/Reveal"

type SectionHeadingProps = {
  eyebrow: string
  title: string
  accent: string
}

export const SectionHeading = ({
  eyebrow,
  title,
  accent,
}: SectionHeadingProps) => {
  return (
    <Reveal>
      <p className="mb-4 font-mono text-xs tracking-[0.35em] uppercase opacity-60">
        {eyebrow}
      </p>
      <h2 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight md:text-7xl lg:text-8xl">
        {title}{" "}
        <span className="text-gradient pr-[0.15em] font-serif font-normal italic">
          {accent}
        </span>
      </h2>
    </Reveal>
  )
}
