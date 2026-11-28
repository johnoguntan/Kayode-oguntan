import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121212", color: "#F6F2EA", fontFamily: "monospace", fontSize: 64, fontWeight: 700, position: "relative" }}>
        KO
        <div style={{ position: "absolute", top: 30, right: 30, width: 18, height: 18, borderRadius: 9, background: "#3FCF8E" }} />
      </div>
    ),
    { ...size },
  );
}
