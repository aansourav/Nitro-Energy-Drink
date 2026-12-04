import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const bolt =
  "M16.2 1.2 23.4 9.6 29.2 14.6 21.2 16.2 24.2 30.6 7.2 17.4 13.8 15.8 9.4 7.2Z";
const facet = "M16.2 6.4 20.2 12.2 15.4 17.2 18.4 24.2 13 16 17.4 14.2Z";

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
        <path fill="#000" d={facet} />
      </svg>
    </div>,
    { ...size },
  );
}
