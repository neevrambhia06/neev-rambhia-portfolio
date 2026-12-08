import { ImageResponse } from "next/og";
import { ogOptions, ogSize, SocialCard } from "@/lib/og";
import { palette } from "@/lib/palette";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    <SocialCard>
      <div
        style={{
          display: "flex",
          fontSize: 168,
          fontWeight: 700,
          letterSpacing: -7,
          lineHeight: 0.9,
        }}
      >
        {profile.name.toLowerCase()}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 28,
          maxWidth: 980,
          fontSize: 38,
          lineHeight: 1.3,
          color: palette.textMuted,
        }}
      >
        {profile.role}
      </div>
    </SocialCard>,
    await ogOptions()
  );
}
