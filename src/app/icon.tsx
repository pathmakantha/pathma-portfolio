import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Generated at build time, so the favicon always matches the site's palette. */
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
          background: "#08080a",
          color: "#8e8cf5",
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
          borderRadius: 14,
        }}
      >
        P
      </div>
    ),
    size,
  );
}
