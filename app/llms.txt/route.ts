import { portfolioMarkdown } from "@/app/_data/markdown"

export const dynamic = "force-static"

// Same content as /portfolio.md, at the address LLM tools look for.
export function GET() {
  return new Response(portfolioMarkdown(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
