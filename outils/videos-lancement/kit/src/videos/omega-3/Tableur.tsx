import React from "react";
import { CARTE } from "../../kit/theme";
import { borne, flouV, q, useT } from "./base";
import { ROUGE } from "./objets";

/** Le tableur que tout le monde connaît : des couleurs partout, des lignes qui s'ajoutent sans fin. Dessiné, aucune marque. */
const CLIENTS = ["Serrurerie Dumont", "Transports Lubin", "Garage Martin", "Froid Services Ouest", "Boulangerie Ma Mie", "Villa Duret"], MONTANTS = ["1 240,00 €", "2 150,00 €", "486,20 €", "2 496,00 €", "1 850,00 €", "940,00 €", "1 384,32 €"];
const ETATS: [string, string, string][] = [["À relancer", "#ffe9a8", "#6d5200"], ["En retard", "#ffc9c4", "#8f1712"], ["Voir le mail", "#dfe6f5", "#33425f"], ["À vérifier", "#ffd9b0", "#7a3f00"], ["Payé ?", "#d5efd9", "#1f5b31"], ["En retard", "#ffc9c4", "#8f1712"], ["À relancer", "#ffe9a8", "#6d5200"]];
const H = 57, COL = [62, 316, 190, 212];
export const Tableur: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useT(), u = Math.max(0, t - 3.45), n = 8.6 + 2.6 * u + 6.2 * u * u, defile = (n - 11.1) * H, vit = (2.6 + 12.4 * u) * H / 60, k = Math.max(w / 780, 1), dernier = Math.floor(n), frac = n - dernier;
  const lignes = Array.from({ length: 15 }, (_, i) => dernier - 13 + i).filter((i) => i >= 0 && i <= dernier);
  const bas = Math.max(0, defile);
  return (
    <div style={{ position: "absolute", left: w / 2, top: 0, width: 780, height: Math.max(860, h / k), marginLeft: -390, transform: `scale(${k})`, transformOrigin: "50% 0", background: "#fff", fontFamily: CARTE, color: "#1d1c1b", letterSpacing: "-0.012em" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 118, bottom: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 780, transform: `translateY(${-bas}px)`, filter: flouV(Math.min(7, vit * 0.28 - 1)) }}>
          {lignes.map((i) => {
            const e = ETATS[(i * 5 + 2) % ETATS.length], neuf = i === dernier, c = CLIENTS[(i * 5 + 1) % CLIENTS.length], m = MONTANTS[(i * 3) % MONTANTS.length], v = neuf ? borne(frac * 2.2) : 1;
            return (
              <div key={i} style={{ position: "absolute", top: i * H, left: 0, width: 780, height: H, display: "flex", fontSize: 26, fontWeight: 500, borderBottom: "1.5px solid #e2dfda", boxSizing: "border-box", background: (i * 7) % 5 === 1 ? "#fff3f1" : (i * 7) % 5 === 3 ? "#fffbea" : "#fff", opacity: neuf ? borne(frac * 5) : 1 }}>
                <div style={{ width: COL[0], background: "#f3f1ed", color: "#98938b", display: "grid", placeItems: "center", fontSize: 20, borderRight: "1.5px solid #dcd8d2", boxSizing: "border-box" }}>{i + 1}</div>
                <div style={{ width: COL[1], padding: "0 16px", lineHeight: `${H - 2}px`, whiteSpace: "nowrap", overflow: "hidden", borderRight: "1.5px solid #e8e5e0", boxSizing: "border-box" }}>{neuf ? c.slice(0, Math.ceil(v * c.length)) : c}</div>
                <div style={{ width: COL[2], padding: "0 16px", lineHeight: `${H - 2}px`, textAlign: "right", borderRight: "1.5px solid #e8e5e0", boxSizing: "border-box", whiteSpace: "nowrap" }}>{v > 0.6 ? m : ""}</div>
                <div style={{ width: COL[3], display: "grid", placeItems: "center start", background: v > 0.8 ? e[1] : undefined, color: e[2], paddingLeft: 18, boxSizing: "border-box", fontWeight: 600, fontSize: 25, whiteSpace: "nowrap" }}>{v > 0.8 ? e[0] : ""}</div>
                {neuf ? <div style={{ position: "absolute", left: COL[0] - 1, top: -1, width: COL[1], height: H - 1, border: `3px solid ${ROUGE}`, boxSizing: "border-box" }} /> : null}
              </div>);
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 72, background: "#1b1a1c", color: "#fff", display: "flex", alignItems: "center", gap: 16, padding: "0 30px", fontSize: 27, fontWeight: 600, boxSizing: "border-box" }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2.500" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></svg>
        Suivi clients (copie) (copie)
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 72, height: 46, background: "#f3f1ed", borderBottom: "1.5px solid #d6d2cb", boxSizing: "border-box", display: "flex", color: "#7b766e", fontSize: 20, fontWeight: 600 }}>
        {["", "Client", "Montant", "État"].map((c, i) => <div key={i} style={{ width: COL[i], display: "grid", placeItems: i ? "center start" : "center", paddingLeft: i ? 16 : 0, borderRight: i < 3 ? "1.5px solid #dcd8d2" : undefined, boxSizing: "border-box" }}>{c}</div>)}
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - q(t, 3.5, 3.95), background: "#0b0705" }} />
    </div>
  );
};
