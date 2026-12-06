import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/og";
import { palette } from "@/lib/palette";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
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
      <LogoMark size={size.width * 0.8} />
    </div>,
    {
      ...size,
    }
  );
}
