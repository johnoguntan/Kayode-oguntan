import { ImageResponse } from "next/og";
import { PERSON } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafaf9",
          padding: "72px 80px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "44% 56% 61% 39% / 46% 42% 58% 54%",
              background: "linear-gradient(135deg, #d7263d 0%, #b91e33 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 700,
              color: "#fff8f6",
            }}
          >
            KO
          </div>
          <div style={{ fontSize: 20, color: "#52525b" }}>{PERSON.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#18181b",
              lineHeight: 1.05,
              display: "flex",
            }}
          >
            {PERSON.name}
          </div>
          <div style={{ fontSize: 30, color: "#3f3f46", display: "flex" }}>
            Full-stack developer and cloud engineer.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            fontSize: 18,
            color: "#9a9a97",
          }}
        >
          <div style={{ display: "flex" }}>$</div>
          <div style={{ display: "flex" }}>whoami</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
