import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/og";
import { palette } from "@/lib/palette";

// Image metadata
export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

// Same mark as app/icon.tsx, inset so iOS's rounded mask doesn't clip it.
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: palette.bg,
      }}
    >
      <LogoMark size={112} />
    </div>,
    {
      ...size,
    }
  );
}
