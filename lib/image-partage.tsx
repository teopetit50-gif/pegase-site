import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/* L'image qu'affichent WhatsApp, LinkedIn et iMessage quand on partage une
   page (23/12/2026). Fond blanc, encre noire, le signe d'Omega sans carré :
   l'accueil d'aujourd'hui. L'ancienne disait encore « Douze moteurs
   d'automatisation ». Une image par langue : app/opengraph-image.tsx et
   app/en/opengraph-image.tsx. */
export const TAILLE_PARTAGE = { width: 1200, height: 630 };

export async function imagePartage(titre: string, texte: string) {
  const signe = await readFile(path.join(process.cwd(), "public", "icones", "omega-apple.png"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "68px 80px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${signe.toString("base64")}`} width={76} height={76} alt="" />
          <div style={{ fontSize: 40, fontWeight: 600, color: "#121212", letterSpacing: "-0.02em" }}>Omega</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.06, color: "#000000", letterSpacing: "-0.035em", maxWidth: 980 }}>
            {titre}
          </div>
          <div style={{ marginTop: 30, fontSize: 30, lineHeight: 1.42, color: "#6f726b", maxWidth: 960 }}>{texte}</div>
        </div>
      </div>
    ),
    TAILLE_PARTAGE,
  );
}
