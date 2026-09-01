import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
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
          backgroundColor: "#F2F0ED", // bg
        }}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "80%", height: "80%" }}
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