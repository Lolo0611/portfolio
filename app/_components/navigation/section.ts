export const id = {
  PROFILE: "profile",
  PORTFOLIO: "portfolio",
  EXPERIENCE: "experience",
  TECH_STACK: "tech-stack",
  CONTACT: "contact",
}

export const sections = {
  PROFILE: `#${id.PROFILE}`,
  PORTFOLIO: `#${id.PORTFOLIO}`,
  EXPERIENCE: `#${id.EXPERIENCE}`,
  TECH_STACK: `#${id.TECH_STACK}`,
  CONTACT: `#${id.CONTACT}`,
}

export const navItems = [
  { label: "Profil", href: sections.PROFILE },
  { label: "Projets", href: sections.PORTFOLIO },
  { label: "Parcours", href: sections.EXPERIENCE },
  { label: "Stack", href: sections.TECH_STACK },
  { label: "Contact", href: sections.CONTACT },
]
