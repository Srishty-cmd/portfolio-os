import { ImageResponse } from "next/og";

export const alt = "SRISHTY.OS — Full Stack Developer portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#04060A",
          backgroundImage:
            "linear-gradient(to right, rgba(182,255,59,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(182,255,59,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#E8F0FF",
          fontFamily: "monospace",
          border: "4px solid rgba(182,255,59,0.45)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#7C8BA3" }}>
          <span>[SYS: NOMINAL]</span>
          <span style={{ color: "#8B5CFF" }}>NODE_STATUS: ONLINE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#7C8BA3" }}>&gt; hello, world. i am</div>
          <div style={{ fontSize: 170, fontWeight: 800, color: "#B6FF3B", lineHeight: 1, letterSpacing: -4 }}>
            SRISHTY.OS
          </div>
          <div style={{ marginTop: 24, fontSize: 38 }}>Full Stack Developer · BCA &apos;27</div>
          <div style={{ marginTop: 10, fontSize: 28, color: "#8B5CFF" }}>MERN · Next.js · Three.js · Jamshedpur, India</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24 }}>
          <span style={{ border: "2px solid #B6FF3B", color: "#B6FF3B", padding: "6px 16px" }}>[ PORTFOLIO ]</span>
          <span style={{ border: "2px solid #FF4D6D", color: "#FF4D6D", padding: "6px 16px" }}>[ OPEN TO CONNECT ]</span>
        </div>
      </div>
    ),
    size,
  );
}
