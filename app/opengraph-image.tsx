import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { SITE_TITLE } from "@/app/_data/site"

export const alt = SITE_TITLE
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Preview shown when the site is shared (LinkedIn, Slack, messages…). */
export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/laura-cutout.png"))

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "linear-gradient(120deg, #0d0615 45%, #26123f)",
        color: "#f5f0fa",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 70,
          bottom: -70,
          width: 480,
          height: 480,
          borderRadius: 240,
          background: "linear-gradient(180deg, #8a57c9, #170c25)",
        }}
      />
      {/* A plain <img>: this markup is rendered to a PNG, not to the page. */}
      <img
        alt=""
        src={`data:image/png;base64,${photo.toString("base64")}`}
        width={384}
        height={590}
        style={{ position: "absolute", right: 118, bottom: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05 }}>
          Laura Scolan
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 42 }}>
          Développeuse front-end
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 36,
            color: "#ffd166",
          }}
        >
          React · Next.js · React Native
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            width: 140,
            height: 6,
            borderRadius: 3,
            background: "linear-gradient(90deg, #c5ade3, #ff6fb5, #ffd166)",
          }}
        />
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 28,
            color: "#c5ade3",
          }}
        >
          Paris, France
        </div>
      </div>
    </div>,
    size,
  )
}
