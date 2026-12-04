import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const bolt =
  "M17 1.2 22.4 9.2 30.4 14.4 21.6 16.8 23.2 30.8 11 19.2 17.2 16.4 12.4 7.6Z";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="148" height="148" viewBox="0 0 32 32">
        <path fill="#e0e600" d={bolt} />
      </svg>
    </div>,
    { ...size },
  );
}
