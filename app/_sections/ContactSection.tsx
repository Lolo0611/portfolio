"use client"

import { FormEvent, useState } from "react"
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from "lucide-react"
import { CONTACT } from "@/app/_data/content"
import { SectionHeading } from "@/app/_components"
import { Magnetic } from "@/app/_components/effects/Magnetic"
import { Reveal } from "@/app/_components/effects/Reveal"
import { id } from "@/app/_components/navigation/section"

export const ContactSection = () => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  // No backend: the form opens the visitor's mail client, pre-filled.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio — ${data.get("name")}`)
    const body = encodeURIComponent(
      `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`,
    )
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id={id.CONTACT}
      className="sheet bg-plum text-paper overflow-hidden px-5 py-24 md:py-32"
    >
      <div aria-hidden className="absolute inset-0">
        <div className="aurora bg-violet/40 -bottom-40 left-1/4 h-120 w-120" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Et si on restait"
          accent="en contact ?"
        />

        <div className="mt-14 grid gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="text-lilac max-w-md text-lg">
              Vous avez une opportunité ou un poste à proposer ? N’hésitez pas à
              me contacter, je serais ravie d’échanger avec vous.
            </p>

            <Magnetic>
              <button
                type="button"
                onClick={copyEmail}
                className="font-display hover:text-amber mt-8 flex cursor-pointer items-center gap-3 text-left text-xl font-bold break-all transition-colors sm:text-3xl"
              >
                {CONTACT.email}
                {copied ? (
                  <Check className="text-amber h-6 w-6 shrink-0" />
                ) : (
                  <Copy className="h-6 w-6 shrink-0 opacity-60" />
                )}
              </button>
            </Magnetic>
            <p aria-live="polite" className="text-lilac/60 mt-2 text-sm">
              {copied ? "Adresse copiée !" : "Cliquez pour copier"}
            </p>

            <ul className="mt-10 flex flex-wrap gap-3">
              <li>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="btn btn-ghost">
                  <Mail className="h-4 w-4" />
                  Écrire
                </a>
              </li>
            </ul>
            <p className="text-lilac mt-8 flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4" />
              {CONTACT.location}
            </p>
          </Reveal>

          <Reveal delay={150}>
            <form onSubmit={submit} className="flex flex-col gap-6">
              <label className="text-sm font-medium">
                Nom
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="field"
                  placeholder="Votre nom"
                />
              </label>
              <label className="text-sm font-medium">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="field"
                  placeholder="Votre email"
                />
              </label>
              <label className="text-sm font-medium">
                Message
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="field resize-none"
                  placeholder="Votre message..."
                />
              </label>
              <button type="submit" className="btn btn-primary w-fit">
                Envoyer
                <Send className="h-4 w-4" />
              </button>
              <p className="text-lilac/60 text-xs">
                Le message s’ouvre dans votre messagerie, prêt à partir.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
