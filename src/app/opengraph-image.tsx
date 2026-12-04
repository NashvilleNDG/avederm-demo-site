import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Avenue Dermatology: physician-led, direct-pay dermatology in Midtown Nashville.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/images/skin-morning-light.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FBF8F3", color: "#1F1C19", padding: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 600, padding: "28px 40px 28px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 26, border: "1.5px solid #B8955F", display: "flex", alignItems: "center", justifyContent: "center", color: "#8C6B3E", fontSize: 30 }}>A</div>
            <div style={{ fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "#6B645B" }}>Avenue Dermatology</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 66, lineHeight: 1.05, letterSpacing: -2 }}>Thoughtful skin health,</div>
            <div style={{ fontSize: 66, lineHeight: 1.05, letterSpacing: -2, color: "#8C6B3E" }}>practiced with precision.</div>
            <div style={{ width: 64, height: 2, background: "#B8955F", marginTop: 34, marginBottom: 22 }} />
            <div style={{ fontSize: 26, color: "#6B645B" }}>Physician-led · Direct-pay · Nashville</div>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, borderRadius: 28, overflow: "hidden" }}>
          
          <img src={src} width={520} height={550} style={{ objectFit: "cover", width: "100%", height: "100%" }} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
