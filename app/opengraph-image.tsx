import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = "Neev Rambhia, AI/ML engineer and full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#F2F0ED";
const INK = "#0A0A0A";
const MUTED = "#4A4845";
const ACCENT = "#D34B36";

function LogoMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="4" width="6" height="24" fill={INK} />
      <rect x="22" y="4" width="6" height="24" fill={INK} />
      <path d="M4 4 L10 4 L28 28 L22 28 Z" fill={ACCENT} />
    </svg>
  );
}

export default function OpengraphImage() {
  const roles = profile.role
    .split("•")
    .map((r) => r.trim())
    .filter(Boolean);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: BG,
        color: INK,
        padding: "72px 80px 64px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <LogoMark size={96} />
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 112,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            marginTop: 32,
            fontSize: 36,
            color: MUTED,
          }}
        >
          {roles.map((role, i) => (
            <div key={role} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    backgroundColor: ACCENT,
                    margin: "0 22px",
                  }}
                />
              )}
              {role}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `2px solid ${INK}`,
          paddingTop: 24,
          fontSize: 26,
          color: MUTED,
          letterSpacing: 1,
        }}
      >
        <div style={{ display: "flex" }}>neevrdev.vercel.app</div>
        <div
          style={{
            display: "flex",
            width: 48,
            height: 6,
            backgroundColor: ACCENT,
          }}
        />
      </div>
    </div>,
    { ...size }
  );
}
