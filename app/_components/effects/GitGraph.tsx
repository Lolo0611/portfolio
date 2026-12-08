import { Experience } from "@/app/_data/content"

export const TRACK_WIDTH = 2900
const HEIGHT = 500
const MAIN_Y = 250
const RAIL = 26
const CARD_GAP = 14

export const BRANCH_COLORS = {
  formation: "var(--color-lilac)",
  projet: "var(--color-rose)",
  next: "var(--color-amber)",
}

/** A git ref label, as in a graphical git client. */
const Ref = ({
  x,
  y,
  name,
  color,
}: {
  x: number
  y: number
  name: string
  color: string
}) => (
  <g>
    <rect x={x} y={y - 13} width="64" height="26" rx="13" fill={color} />
    <text
      x={x + 32}
      y={y + 4.5}
      textAnchor="middle"
      fill="var(--color-ink)"
      className="font-mono text-[13px] font-bold"
    >
      {name}
    </text>
  </g>
)

/**
 * Horizontal git graph: every study and project branches off main, and merges
 * back when it ends.
 */
export const GitGraph = ({
  experiences,
  focused,
}: {
  experiences: Experience[]
  focused: number
}) => {
  const lastMerge = Math.max(...experiences.map((e) => e.graph.to ?? 0))

  return (
    <svg
      aria-hidden
      width={TRACK_WIDTH}
      height={HEIGHT}
      className="git-graph"
      fill="none"
    >
      <path
        d={`M0 ${MAIN_Y}H${lastMerge + 400}`}
        stroke="white"
        strokeOpacity="0.55"
        strokeWidth="3"
      />
      <path
        d={`M${lastMerge + 400} ${MAIN_Y}H${TRACK_WIDTH}`}
        stroke="white"
        strokeOpacity="0.4"
        strokeWidth="3"
        strokeDasharray="4 8"
      />
      <Ref x={0} y={MAIN_Y + 24} name="main" color="white" />
      <Ref x={TRACK_WIDTH - 64} y={MAIN_Y} name="main" color="white" />

      {experiences.map((experience, i) => {
        const { from, to, side } = experience.graph
        const direction = side === "up" ? -1 : 1
        const rail = MAIN_Y + RAIL * direction
        const color = BRANCH_COLORS[experience.kind]
        const node = from + 52
        // An open branch (still running) just stops, without merging back.
        const end = to
          ? `H${to - 44}C${to - 20} ${rail} ${to - 20} ${MAIN_Y} ${to} ${MAIN_Y}`
          : `H${Math.min(from + 440, TRACK_WIDTH)}`

        return (
          <g key={experience.ref}>
            <path
              d={`M${from} ${MAIN_Y}C${from + 24} ${MAIN_Y} ${from + 24} ${rail} ${from + 44} ${rail}${end}`}
              stroke={color}
              strokeWidth="3"
              strokeDasharray={experience.kind === "next" ? "4 8" : undefined}
            />
            <path
              d={`M${node} ${rail}v${CARD_GAP * direction}`}
              stroke={color}
              strokeWidth="2"
            />
            <circle cx={from} cy={MAIN_Y} r="5" fill="white" />
            {to && <circle cx={to} cy={MAIN_Y} r="5" fill={color} />}
            <circle
              cx={node}
              cy={rail}
              r={focused === i ? 10 : 6}
              stroke={color}
              strokeWidth="3"
              fill={focused === i ? color : "var(--color-plum)"}
              className="transition-all duration-300"
            />
            {!to && experience.kind === "projet" && (
              <>
                <circle
                  cx={from + 440}
                  cy={rail}
                  r="7"
                  fill={color}
                  className="origin-center animate-ping [transform-box:fill-box]"
                />
                <Ref x={from + 440} y={rail} name="HEAD" color={color} />
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}
