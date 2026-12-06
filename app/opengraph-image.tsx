import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/og";
import { palette } from "@/lib/palette";
import { profile } from "@/content/profile";

export const alt = "Neev Rambhia, AI/ML engineer and full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
        backgroundColor: palette.bg,
        color: palette.text,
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
            color: palette.textMuted,
          }}
        >
          {roles.map((role, i) => (
            <div key={role} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    backgroundColor: palette.accent,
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
          borderTop: `2px solid ${palette.text}`,
          paddingTop: 24,
          fontSize: 26,
          color: palette.textMuted,
          letterSpacing: 1,
        }}
      >
        <div style={{ display: "flex" }}>neevrdev.vercel.app</div>
        <div
          style={{
            display: "flex",
            width: 48,
            height: 6,
            backgroundColor: palette.accent,
          }}
        />
      </div>
    </div>,
    { ...size }
  );
}
