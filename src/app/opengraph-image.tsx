import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { PERSON, AVAILABILITY } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${PERSON.name}, ${PERSON.role}`;

// The share card, in the site's own language: warm paper, pixel words on chips.
export default async function OpengraphImage() {
  const pixel = await readFile(
    path.join(process.cwd(), "node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-500-normal.woff"),
  );
  const chip = (text: string, bg: string, pill: boolean, size = 64) => (
    <div
      style={{
        display: "flex",
        background: bg,
        borderRadius: pill ? 999 : 6,
        padding: `${size * 0.04}px ${size * 0.32}px ${size * 0.14}px`,
        fontSize: size,
        lineHeight: 1,
      }}
    >
      {text}
    </div>
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F6F2EA",
          color: "#121212",
          padding: "56px 72px",
          fontFamily: "Pixelify",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 10,
                background: "#121212",
                color: "#F6F2EA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                position: "relative",
              }}
            >
              KO
              <div style={{ position: "absolute", top: 9, right: 9, width: 10, height: 10, borderRadius: 5, background: "#3FCF8E" }} />
            </div>
            <div style={{ display: "flex", fontSize: 30 }}>{PERSON.name}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#D3F0DF", padding: "10px 16px", borderRadius: 6, fontSize: 22 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: "#0B7A4B" }} />
            {AVAILABILITY.headline}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            {chip("Full-stack", "#EAE4D8", false)}
            {chip("products,", "#E5DEF7", true)}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            {chip("and the", "#EAE4D8", false)}
            {chip("cloud", "#D3F0DF", true)}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            {chip("they run on.", "#EAE4D8", false)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, fontSize: 24, alignItems: "flex-start" }}>
          <div style={{ display: "flex", color: "#F6F2EA", background: "#121212", padding: "6px 16px", borderRadius: 999 }}>{PERSON.role}</div>
          <div style={{ display: "flex", color: "#121212", background: "#FFE45C", padding: "6px 14px", borderRadius: 6 }}>Lagos · WAT (UTC+1)</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Pixelify", data: pixel, weight: 500, style: "normal" }] },
  );
}
