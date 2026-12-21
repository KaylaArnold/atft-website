import { ImageResponse } from "next/og"
import { JDS_TAGLINE, JDS_TITLE } from "@/lib/jds"

export const dynamic = "force-static"

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, padding: 82, color: "#F9F6F0", background: "linear-gradient(120deg, #122821, #204332)", border: "12px solid #C9A84C" }}>
      <span style={{ color: "#E8C96A", fontSize: 24, letterSpacing: 4 }}>ATFT · LAUNCHING SUMMER 2027</span>
      <span style={{ fontSize: 67, lineHeight: 1.12, fontWeight: 700 }}>{JDS_TITLE}</span>
      <span style={{ fontSize: 31, color: "#E8C96A" }}>{JDS_TAGLINE}</span>
    </div>,
    { width: 1200, height: 630 }
  )
}
