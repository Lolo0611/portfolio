import { portfolioMarkdown } from "@/app/_data/markdown"
import { SITE_URL } from "@/app/_data/site"

export const dynamic = "force-static"

export function GET() {
  return new Response(portfolioMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${new URL("/", SITE_URL).href}>; rel="canonical"`,
    },
  })
}
