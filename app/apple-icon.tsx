import { ImageResponse } from "next/og";

// Image metadata
export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

// Same mark as app/icon.tsx, inset so iOS's rounded mask doesn't clip it.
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
          backgroundColor: "#F2F0ED", // bg
        }}
      >
        <svg
          width={112}
          height={112}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left Pillar */}
          <rect x="4" y="4" width="6" height="24" fill="#0A0A0A" />

          {/* Right Pillar */}
          <rect x="22" y="4" width="6" height="24" fill="#0A0A0A" />

          {/* Diagonal Plane - Accent */}
          <path d="M4 4 L10 4 L28 28 L22 28 Z" fill="#D34B36" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
