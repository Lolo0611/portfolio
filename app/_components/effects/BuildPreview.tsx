import { FileCode, Folder, Lock, Settings } from "lucide-react"

const ADDRESS = ["l’architecture", "localhost:3000", "votre-projet.fr"]

const RENDERING = {
  Statique: { hint: "HTML figé", color: "text-lilac border-lilac/50" },
  SSG: { hint: "généré au build", color: "text-amber border-amber/50" },
  SSR: { hint: "à chaque requête", color: "text-rose border-rose/50" },
}

type Entry = {
  name: string
  depth?: number
  file?: "code" | "config"
  mode?: keyof typeof RENDERING
  note?: string
}

/** The repository of a Next.js front-end, with how each route is rendered. */
const TREE: Entry[] = [
  { name: "app/" },
  { name: "a-propos/", depth: 1, mode: "Statique" },
  { name: "produits/[slug]/", depth: 1, mode: "SSG" },
  { name: "compte/", depth: 1, mode: "SSR" },
  { name: "features/", note: "panier, compte" },
  { name: "components/", note: "UI partagée" },
  { name: "services/", note: "API Nest.js" },
  { name: "next.config.ts", file: "config" },
]

/** The route being coded in the second step. */
const EDITED = "produits/[slug]/"

/** Fades a block of the page in, one after the other. */
const appear = (shown: boolean, order: number) => ({
  className: `transition-all duration-300 ease-out ${shown ? "" : "translate-y-3 opacity-0"}`,
  style: { transitionDelay: shown ? `${80 + order * 50}ms` : "0ms" },
})

/**
 * One window at three moments: the repository (step 0), the code next to its
 * preview (step 1), then the site online on web and mobile (step 2).
 */
export const BuildPreview = ({ step }: { step: number }) => {
  const planning = step === 0
  const built = step > 0
  const live = step > 1
  const header = appear(built, 0)
  const hero = appear(built, 1)
  const api = appear(built, 5)

  return (
    <div aria-hidden className="relative pb-5">
      <div className="shadow-ink/25 border-ink/10 bg-ink overflow-hidden rounded-2xl border shadow-2xl">
        <div className="bg-ink-soft text-paper flex h-9 items-center gap-3 px-3">
          <span className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
          </span>
          <span
            key={step}
            className="swap flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white/10 px-3 py-0.5 font-mono text-[0.7rem] whitespace-nowrap"
          >
            {live && <Lock className="h-3 w-3" />}
            {ADDRESS[step]}
          </span>
          <span
            className={`flex items-center gap-1.5 font-mono text-[0.7rem] whitespace-nowrap transition-opacity duration-300 ${live ? "" : "opacity-0"}`}
          >
            <i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            en ligne
          </span>
        </div>

        <div className="@container relative aspect-4/3">
          {/* Repository: full width, then an editor sidebar, then gone. */}
          <div
            className={`blueprint text-paper absolute inset-y-0 left-0 overflow-hidden font-mono text-[clamp(9px,2.7cqw,14px)] whitespace-nowrap transition-[width] duration-500 ease-out ${["w-full", "w-[38%]", "w-0"][step]}`}
          >
            <div className="flex h-full w-[100cqw] flex-col justify-between p-[3.5cqw]">
              <ul className="space-y-[1.6cqw]">
                {TREE.map((entry) => {
                  const Icon =
                    entry.file === "config"
                      ? Settings
                      : entry.mode
                        ? FileCode
                        : Folder
                  const edited = !planning && entry.name === EDITED
                  return (
                    <li
                      key={entry.name}
                      className={`flex items-center gap-[1.5cqw] rounded px-[1cqw] py-[0.4cqw] transition-colors duration-300 ${edited ? "bg-violet/50 w-[34cqw]" : ""}`}
                      style={{ marginLeft: `${(entry.depth ?? 0) * 3}cqw` }}
                    >
                      <Icon className="text-lilac h-[1.1em] w-[1.1em] shrink-0" />
                      {entry.name}
                      <span
                        className={`ml-auto transition-opacity duration-200 ${planning ? "" : "opacity-0"}`}
                      >
                        {entry.mode && (
                          <b
                            className={`rounded-full border px-[1.5cqw] font-medium ${RENDERING[entry.mode].color}`}
                          >
                            {entry.mode}
                          </b>
                        )}
                        {entry.note && (
                          <span className="text-lilac/70">{entry.note}</span>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <dl
                className={`grid grid-cols-3 gap-[2cqw] border-t border-white/15 pt-[2.5cqw] transition-opacity duration-200 ${planning ? "" : "opacity-0"}`}
              >
                {Object.entries(RENDERING).map(([mode, { hint, color }]) => (
                  <div key={mode}>
                    <dt className={`font-bold ${color}`}>{mode}</dt>
                    <dd className="text-lilac/70 text-[0.85em]">{hint}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Preview of the page being built. */}
          <div
            className={`absolute inset-y-0 right-0 overflow-hidden bg-white transition-[width] duration-500 ease-out ${["w-0", "w-[62%]", "w-full"][step]}`}
          >
            <div className="flex h-full flex-col gap-2 p-3">
              <div
                {...header}
                className={`${header.className} bg-paper flex h-[11%] items-center justify-between rounded-lg px-3`}
              >
                <i className="bg-violet h-3 w-3 rounded-full" />
                <span className="flex gap-2">
                  <i className="bg-ink/20 h-1.5 w-6 rounded-full" />
                  <i className="bg-ink/20 h-1.5 w-6 rounded-full" />
                  <i className="bg-ink/20 h-1.5 w-6 rounded-full" />
                </span>
              </div>

              <div
                {...hero}
                className={`${hero.className} from-violet via-rose to-amber flex flex-1 flex-col justify-center gap-2 rounded-lg bg-linear-to-br px-4`}
              >
                <i className="h-3 w-1/2 rounded-full bg-white" />
                <i className="h-2 w-2/5 rounded-full bg-white/70" />
                <i className="bg-ink mt-1 h-5 w-20 rounded-full" />
              </div>

              <div className="grid h-[28%] grid-cols-3 gap-2">
                {[0, 1, 2].map((card) => {
                  const motion = appear(built, 2 + card)
                  return (
                    <div
                      key={card}
                      {...motion}
                      className={`${motion.className} bg-paper flex flex-col justify-end gap-1.5 rounded-lg p-2`}
                    >
                      <i className="bg-violet/30 flex-1 rounded" />
                      <i className="bg-ink/25 h-1.5 w-3/4 rounded-full" />
                    </div>
                  )
                })}
              </div>

              <p
                {...api}
                className={`${api.className} bg-ink text-paper flex h-[10%] items-center gap-2 rounded-lg px-3 font-mono text-[0.65rem] whitespace-nowrap`}
              >
                <span className="text-emerald-400">200</span>
                GET /api/products
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The mobile app shows up once it ships. */}
      <div
        className={`border-ink bg-paper absolute right-[-0.5rem] bottom-0 flex aspect-9/18 w-[22%] flex-col gap-1.5 rounded-[1.25rem] border-[5px] p-1.5 shadow-2xl transition-all duration-400 ease-out ${live ? "translate-y-0 opacity-100 delay-150" : "translate-y-8 opacity-0"}`}
      >
        <i className="bg-ink mx-auto h-1.5 w-1/3 rounded-full" />
        <i className="from-violet via-rose to-amber h-2/5 rounded-lg bg-linear-to-br" />
        <i className="bg-violet/30 flex-1 rounded-md" />
        <i className="bg-violet/30 flex-1 rounded-md" />
        <i className="bg-ink h-3.5 rounded-full" />
      </div>
    </div>
  )
}
