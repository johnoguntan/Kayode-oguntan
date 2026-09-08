import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fafaf9",
        }}
      >
        <div
          style={{
            width: 148,
            height: 148,
            borderRadius: "44% 56% 61% 39% / 46% 42% 58% 54%",
            background: "linear-gradient(135deg, #d7263d 0%, #b91e33 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: 1,
              color: "#fff8f6",
            }}
          >
            KO
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
