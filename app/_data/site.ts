/**
 * Public address of the site, used by share previews, the sitemap and the
 * canonical URL. Set NEXT_PUBLIC_SITE_URL where the site is built; on Vercel
 * the production domain is used when it is not set.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const SITE_NAME = "Laura Scolan"

export const SITE_TITLE =
  "Laura Scolan — Développeuse front-end React & Next.js à Paris"

export const SITE_DESCRIPTION =
  "Développeuse front-end à Paris (React, Next.js, React Native). Projets Burger King France, Unilabs et Itsu, de l’architecture à la mise en production."
