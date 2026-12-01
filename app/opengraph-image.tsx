import { ImageResponse } from "next/og";
import { hero } from "@/constants/home";
import { site } from "@/constants/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpengraphImage = () => {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0d1117",
          color: "#e6edf3",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>
          <span style={{ color: "#58a6ff" }}>~/</span>
          {site.handle}
        </div>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.2, letterSpacing: -1 }}>
          {hero.headline}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 30 }}>
          <span style={{ fontWeight: 700 }}>{site.name}</span>
          <span style={{ color: "#8b949e" }}>{site.role}</span>
        </div>
      </div>
    ),
    size,
  );
}

export default OpengraphImage
