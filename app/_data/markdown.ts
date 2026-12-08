import {
  ABOUT,
  CONTACT,
  EXPERIENCES,
  OWNERSHIP,
  PROJECTS,
  QUALITIES,
  STACK,
} from "@/app/_data/content"

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n")

/** The portfolio as plain Markdown, for LLMs, built from the site content. */
export const portfolioMarkdown = () => {
  const projects = PROJECTS.map((project) =>
    [
      `### ${project.client} — ${project.title} (${project.period})`,
      project.description,
      list(project.highlights),
      project.features &&
        `Fonctionnalités sur lesquelles j’ai travaillé :\n\n${list(
          project.features.map(
            (feature) =>
              `**${feature.title}** (${feature.supports.join(", ")}) : ${feature.text}`,
          ),
        )}`,
      `Technologies : ${project.chips.join(", ")}`,
      project.url && `Site : ${project.url}`,
    ]
      .filter(Boolean)
      .join("\n\n"),
  )

  // The last entry ("Et maintenant ?") is a teaser, not an experience.
  const experiences = [...EXPERIENCES]
    .filter((experience) => experience.points.length > 0)
    .reverse()
    .map((experience) =>
      [
        `### ${experience.date} — ${experience.title}`,
        `${experience.kind === "formation" ? "Formation" : "Expérience professionnelle"} · ${experience.place}`,
        list(experience.points.map((point) => point.text)),
      ].join("\n\n"),
    )

  const stack = STACK.map(
    (group) => `- **${group.name}** : ${group.items.join(", ")}`,
  ).join("\n")

  return `${[
    "# Laura Scolan — Développeuse front-end",
    "> Développeuse front-end spécialisée en React, Next.js et React Native.",
    ABOUT,
    OWNERSHIP.sentence,
    list(OWNERSHIP.steps.map((step) => `${step.title} : ${step.detail}`)),
    "## Qualités",
    list(QUALITIES),
    "## Stack technique",
    stack,
    "## Projets",
    ...projects,
    "## Parcours",
    ...experiences,
    "## Contact",
    list([
      `Email : ${CONTACT.email}`,
      `LinkedIn : ${CONTACT.linkedin}`,
      `GitHub : ${CONTACT.github}`,
      `Localisation : ${CONTACT.location}`,
      "CV (PDF) : /CV.pdf",
    ]),
  ].join("\n\n")}\n`
}
