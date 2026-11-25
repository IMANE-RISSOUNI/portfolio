import { ImageResponse } from "next/og";
import { LogoArtwork, logoLight } from "../components/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#f2f6fc",
      }}
    >
      <LogoArtwork size={128} colors={logoLight} />
    </div>,
    size,
  );
}
