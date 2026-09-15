import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.roleLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time, so the shared link always matches the site. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#08080a",
          color: "#f3f3f6",
          padding: "88px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -180,
            width: 820,
            height: 820,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, transparent 0 40%, rgba(142,140,245,0.22) 54%, transparent 70%)",
          }}
        />
        <div style={{ fontSize: 26, color: "#8e8cf5", marginBottom: 26 }}>{site.role}</div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: "-0.04em" }}>
            {site.first}
          </div>
          <div style={{ fontSize: 104, fontWeight: 400, letterSpacing: "-0.04em", color: "#d6d6de" }}>
            {site.last}
          </div>
        </div>
        <div style={{ fontSize: 27, color: "#9e9ea9", marginTop: 38 }}>
          TypeScript · React · React Native · Next.js · Node.js
        </div>
      </div>
    ),
    size,
  );
}
