import { ImageResponse } from "next/og";

export const alt = "Avenue Dermatology: physician-led, direct-pay dermatology in Midtown Nashville. Look closer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const rings = [60, 110, 160, 210, 260, 310, 360];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0B0C0F", color: "#ECEEF2", position: "relative", padding: 64, flexDirection: "column", justifyContent: "space-between" }}>
        {rings.map((r) => (
          <div key={r} style={{ position: "absolute", left: 860 - r, top: 300 - r, width: r * 2, height: r * 2, borderRadius: "50%", border: "1px solid rgba(236,238,242,0.10)" }} />
        ))}
        <div style={{ position: "absolute", left: 720, top: 160, width: 280, height: 280, borderRadius: "50%", border: "2px solid #9C8CFF", background: "rgba(156,140,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#D6FF3F" }} />
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#8D919B", textTransform: "uppercase" }}>Avenue Dermatology · Nashville, TN</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.9, letterSpacing: -6 }}>Look</div>
          <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.9, letterSpacing: -6, color: "#D6FF3F" }}>closer.</div>
          <div style={{ fontSize: 28, marginTop: 28, color: "#ECEEF2" }}>Physician-led · Direct-pay · Every price listed</div>
        </div>
      </div>
    ),
    size,
  );
}
