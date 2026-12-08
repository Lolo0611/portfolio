import { CONTACT, STACK } from "@/app/_data/content"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/app/_data/site"

/** Structured data telling search engines who this page is about. */
export const PersonSchema = () => {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: SITE_NAME,
      jobTitle: "Développeuse front-end",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: new URL("/laura-cutout.webp", SITE_URL).href,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Paris",
        addressCountry: "FR",
      },
      worksFor: { "@type": "Organization", name: "Enéance" },
      alumniOf: ["ENSC", "Université de Sherbrooke"].map((name) => ({
        "@type": "CollegeOrUniversity",
        name,
      })),
      knowsAbout: STACK.flatMap((group) => group.items),
      sameAs: [CONTACT.linkedin, CONTACT.github],
    },
  }

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so that no content can close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
