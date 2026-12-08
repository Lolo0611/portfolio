import { navItems } from "@/app/_components/navigation/section"

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink border-lilac/15 text-lilac/70 border-t px-6 py-10 text-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <p>&copy; {currentYear} Laura Scolan. Tous droits réservés.</p>
        <ul className="flex flex-wrap justify-center gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:text-paper transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/portfolio.md"
          type="text/markdown"
          className="hover:text-paper underline underline-offset-4 transition-colors"
        >
          Version Markdown pour IA
        </a>
      </div>
    </footer>
  )
}
