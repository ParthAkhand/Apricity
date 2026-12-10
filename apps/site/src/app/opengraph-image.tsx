import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getSettings } from "@/lib/api";

export const alt = "Apricity Digital: Redefining Cities with AI-Driven Innovation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Site-wide share image: the live logo, the brand line and the tagline on the dark canvas with the spotlight hues. */
export default async function OgImage() {
  const s = await getSettings();
  const logo = await readFile(path.join(process.cwd(), "public", "apricity-logo.png"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#FFFFFF",
          backgroundColor: "#090909",
          backgroundImage:
            "radial-gradient(circle at 92% 8%, rgba(106,76,245,0.75), transparent 45%), radial-gradient(circle at 100% 90%, rgba(212,77,240,0.55), transparent 40%), radial-gradient(circle at 60% 120%, rgba(255,85,119,0.5), transparent 40%)",
        }}
      >
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={145} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 0.95, letterSpacing: -3, maxWidth: 760 }}>{s.tagline}</div>
          <div style={{ marginTop: 28, fontSize: 32 }}>{`${s.name}, a ${s.parentCompany} company`}</div>
        </div>
      </div>
    ),
    size,
  );
}
