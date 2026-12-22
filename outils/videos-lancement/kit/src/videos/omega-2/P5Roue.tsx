import React from "react";
import { Blocks, BookOpenText, Boxes, FileText, Landmark, ShoppingCart, TrendingUp } from "lucide-react";
import { Img, staticFile } from "remotion";
import { Papier } from "../../kit/Scene";
import { E, INTER, mix } from "../../kit/theme";
import { cles, entre, Flou, Frappe, lin, q, useT } from "./outils";

/** 9,6 → 12 s. « Et si tout tenait / dans un seul logiciel ? » : la roue des métiers tourne et s'arrête sur Omega. */
const ITEMS = [["Ventes", TrendingUp, "#2f6fe0", "#fff"], ["Achats", ShoppingCart, "#f07a35", "#fff"], ["Stock", Boxes, "#ffffff", "#2f6fe0"], ["Banque", Landmark, "#1f9d63", "#fff"], ["Comptabilité", BookOpenText, "#33333a", "#fff"], ["Documents", FileText, "linear-gradient(160deg,#8a5cf0,#e14f8e)", "#fff"]] as const;
const FIN = 11, PAS = 149;
const tour = (t: number) => cles(t, [[10.44, 0], [10.6, 1], [10.84, 1], [10.97, 2], [11.03, 2], [11.12, 3], [11.15, 3.1], [11.5, FIN]], E.doux) + (t > 11.5 ? -0.05 * Math.sin((t - 11.5) * 26) * Math.exp(-(t - 11.5) * 16) : 0);
export const P5Roue: React.FC = () => {
  const t = useT(); if (!entre(t, 9.62, 12.02)) return null;
  const g = tour(t), v = Math.abs(tour(t + 1 / 120) - tour(t - 1 / 120)) * PAS, ent = 0.1 * q(t, 9.64, 9.74, lin) + 0.9 * q(t, 9.92, 10.12, E.doux), vo = q(t, 9.62, 9.82, lin), so = q(t, 11.62, 11.94, E.doux), n = Math.round(g), nom = n >= FIN ? "Omega" : ITEMS[((n % 6) + 6) % 6][0];
  const lt = Math.abs(g - n), lev = q(t, 11.66, 11.9, E.recul);
  return (<div style={{ position: "absolute", inset: 0, opacity: q(t, 9.62, 9.68, lin) * (1 - q(t, 11.66, 11.96, E.doux)), maskImage: vo < 1 ? `linear-gradient(90deg,transparent ${mix(40, -760, vo)}px,#000 ${mix(640, 0, vo)}px)` : undefined }}><Papier>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - so, filter: so > 0.02 ? `blur(${so * 30}px)` : undefined }}>
      <div style={{ position: "absolute", left: 470, top: 420, width: 520, height: 380, borderRadius: 400, background: "radial-gradient(closest-side,rgba(255,190,206,.52),rgba(255,190,206,0))", opacity: ent }} />
      <div style={{ position: "absolute", left: 1010, top: 330, width: 640, height: 500, borderRadius: 400, background: "radial-gradient(closest-side,rgba(206,198,250,.50),rgba(206,198,250,0))", opacity: ent }} />
      <div style={{ position: "absolute", left: 960, top: 601, width: 0, height: 0, opacity: ent, transform: `translateY(${(1 - ent) * 60}px) scale(${mix(0.94, 1, ent)})`, filter: ent < 0.97 ? `blur(${(1 - ent) * 9}px)` : undefined }}>
        <div style={{ position: "absolute", left: -288, top: -77, width: 716, height: 154, borderRadius: 44, background: "linear-gradient(90deg,rgba(255,247,249,.92),rgba(255,255,255,.86) 40%,rgba(248,247,255,.9))", boxShadow: "0 26px 60px rgba(120,96,170,.14), 0 5px 16px rgba(60,50,80,.09), inset 0 0 0 1px rgba(255,255,255,.95)" }} />
        <div style={{ position: "absolute", left: -124, top: -77, width: 1, height: 154, background: "rgba(200,190,214,.35)" }} />
        <Blocks size={64} strokeWidth={1.7} color="#2a2a2f" style={{ position: "absolute", left: -237, top: -34 }} />
        <div style={{ position: "absolute", left: -160, top: 0, width: 98, height: 0, borderTop: "3px dotted rgba(220,18,48,.5)", clipPath: `inset(-4px ${100 - 100 * q(t, 10.15, 10.55)}% -4px 0)` }} />
        <div style={{ position: "absolute", left: -163 + 98 * ((t * 1.35) % 1), top: -4, width: 9, height: 9, borderRadius: 9, background: "#dc1230", opacity: t > 10.1 ? Math.sin(Math.PI * ((t * 1.35) % 1)) : 0 }} />
        <Flou sx={0} sy={v * 0.42} style={{ position: "absolute", left: -60, top: -460, width: 120, height: 920, }}>
          {Array.from({ length: 9 }).map((_, k) => { const i = Math.floor(g) - 4 + k; if (i > FIN) return null; const y = 460 + (i - g) * PAS, d = Math.abs(i - g), s = mix(1, 0.92, Math.min(1, d)), fl = Math.max(0, d - 0.5) * 1.5;
            if (i === FIN) return <div key={i} style={{ position: "absolute", left: 60 - 57, top: y - 57, width: 114, height: 114, borderRadius: 26, background: "linear-gradient(180deg,#f8372a,#ec1100 45%)", boxShadow: "0 14px 34px rgba(236,17,0,.28)", opacity: 1 - lev }}><Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", inset: "17%", width: "66%" }} /></div>;
            const [, Ic, fond, c] = ITEMS[((i % 6) + 6) % 6];
            return <div key={i} style={{ position: "absolute", left: 60 - 53, top: y - 53, width: 106, height: 106, borderRadius: 99, background: fond, display: "grid", placeItems: "center", transform: `scale(${s})`, opacity: cles(d, [[0, 1], [1, 0.94], [2, 0.6], [2.7, i < g ? 0 : 0.34], [3.6, 0]], lin), filter: fl > 0.4 ? `blur(${fl}px)` : undefined, boxShadow: "0 10px 26px rgba(40,36,60,.16)" }}><Ic size={52} color={c} strokeWidth={2.1} /></div>; })}
        </Flou>
        <Flou sx={0} sy={v * 0.3} style={{ position: "absolute", left: 95, top: -36, fontFamily: INTER, fontWeight: 600, fontSize: 55, lineHeight: "72px", letterSpacing: "-.045em", color: "#17171a", opacity: 1 - Math.min(0.75, lt * 2), transform: `translateY(${(n - g) * 46}px)`, whiteSpace: "pre" }}>{nom}</Flou>
      </div>
      <Frappe taille={66} couleur="#141416" chaud="#dc1230" interligne={1.18} style={{ position: "absolute", left: 0, right: 0, top: 63, opacity: mix(0.3, 1, q(t, 9.92, 10.02, lin)) }} lignes={[
        [{ t: "Et", de: 9.78 }, { t: "si", de: 9.98 }, { t: "tout", de: 10.05 }, { t: "tenait", de: 10.14 }],
        [{ t: "dans", de: 10.27 }, { t: "un", de: 10.4 }, { t: "seul", de: 10.52 }, { t: "logiciel ?", de: 10.66 }],
      ]} />
    </div>
  </Papier></div>);
};
void lin;
