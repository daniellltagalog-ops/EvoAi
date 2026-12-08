import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #131316 0%, #1e1b2e 100%)",
          borderRadius: "110px",
        }}
      >
        <div
          style={{
            fontSize: 320,
            fontWeight: 900,
            background: "linear-gradient(135deg, #22d3ee, #a855f7, #ec4899)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          E
        </div>
      </div>
    ),
    { ...size }
  );
}
