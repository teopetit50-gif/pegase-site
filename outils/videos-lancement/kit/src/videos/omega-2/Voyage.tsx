import { Banknote, BookOpenCheck, Boxes, FileText, House, Landmark, ReceiptEuro, Search, ShoppingCart } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { base, Initiales, Montant, OMBRE, TITRE } from "../../kit/Cartes";
import { Tuile } from "../../kit/Objets";
import { alpha, C, E, mix } from "../../kit/theme";
import { CARTES, Coque, ROUTE } from "./Cartes6";
import { camera, CH, CW, ecart, FEN, fil, ORDRE, origine, PASSAGE, pointA, RECUL, tete } from "./fil";
import { Flou, lisse, q, useT } from "./outils";

const A = "#dc1230";
/** La fenêtre qui se referme autour des six cartes pendant le recul : barre latérale, en-tête, papier. */
const Cadre: React.FC<{ u: number }> = ({ u }) => {
  const W = FEN.droite - FEN.gauche, H = FEN.bas - FEN.haut, m = (1 - u) * 900, menu: [React.ReactNode, string][] = [[<House key="0" size={38} />, "Accueil"], [<FileText key="1" size={38} />, "Ventes"], [<Boxes key="2" size={38} />, "Stock"], [<ShoppingCart key="3" size={38} />, "Achats"], [<ReceiptEuro key="4" size={38} />, "Factures"], [<Landmark key="5" size={38} />, "Banque"], [<BookOpenCheck key="6" size={38} />, "Comptabilité"]];
  return (
    <div style={{ ...base, position: "absolute", left: FEN.gauche - m, top: FEN.haut - m * 0.6, width: W + 2 * m, height: H + 1.2 * m, borderRadius: 60, background: "#f3f4f6", opacity: Math.min(1, u * 2.2), boxShadow: "0 0 0 2px rgba(28,36,48,.06), 0 10px 24px rgba(28,44,48,.08), 0 140px 220px -60px rgba(28,44,48,.42), inset 0 3px 0 #fff", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 426 + m, background: "linear-gradient(180deg,#ffffff,#fafafb)", boxShadow: "inset -2px 0 0 #e7e7ec" }}><div style={{ position: "absolute", right: 30, top: 40 + m * 0.6, width: 366 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 18px", borderRadius: 28, background: "#fff", boxShadow: OMBRE.pouce }}><Tuile taille={76} eclat={0.2} /><div><div style={{ ...TITRE, fontSize: 42 }}>Omega</div><div style={{ fontSize: 28, color: C.gris2, whiteSpace: "nowrap" }}>Votre entreprise</div></div></div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, height: 80, margin: "34px 0 26px", padding: "0 26px", borderRadius: 24, background: "#f0f0f3", color: C.gris2, fontSize: 32 }}><Search size={34} />Rechercher</div>
        {menu.map(([i, n], k) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 22, height: 90, padding: "0 26px", borderRadius: 24, marginBottom: 8, fontSize: 36, fontWeight: k === 1 ? 600 : 500, color: k === 1 ? C.encre : C.gris2, background: k === 1 ? "#fff" : undefined, boxShadow: k === 1 ? OMBRE.pouce : undefined }}><span style={{ display: "grid", color: k === 1 ? A : undefined }}>{i}</span>{n}</div>)}
      </div><div style={{ position: "absolute", right: 48, bottom: 44 + m * 0.6, width: 330, display: "flex", alignItems: "center", gap: 20 }}><Initiales nom="Vous" taille={74} k={0} rond /><div><div style={{ fontSize: 34, fontWeight: 600 }}>Vous</div><div style={{ fontSize: 27, color: C.gris2 }}>Vous décidez</div></div></div></div>
      <div style={{ position: "absolute", left: 470 + m, right: 44 + m, top: 42 + m * 0.6, height: 110, display: "flex", alignItems: "center" }}><div><div style={{ ...TITRE, fontSize: 58 }}>Lemaire SAS</div><div style={{ fontSize: 32, color: C.gris2, marginTop: 6 }}>Un devis accepté, six écrans à jour</div></div><div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 20, height: 84, padding: "0 32px", borderRadius: 26, background: "#fff", boxShadow: OMBRE.pouce, fontSize: 34, fontWeight: 600 }}><Banknote size={40} color={A} />2 150,00 €</div></div>
    </div>
  );
};

/** Le voyage : un monde, une caméra, un trait. Aucune coupe entre 16,3 s et la fin. */
export const Voyage: React.FC = () => {
  const t = useT(), v = camera(t), a = camera(t - 1 / 120), b = camera(t + 1 / 120), e = ecart(t), F = fil(e), F1 = fil(1), u = q(t, RECUL[0], RECUL[1], E.milieu), s1 = tete(t), total = F1.cumul[F1.cumul.length - 1];
  // La longueur parcourue vaut pour le tracé écarté : on la rapporte au tracé serré, morceau par morceau.
  const s = s1 >= total - 1 ? F.cumul[F.cumul.length - 1] : e > 0.999 ? s1 : (s1 / total) * F.cumul[F.cumul.length - 1], [hx, hy] = pointA(F, s);
  const vx = Math.abs(b.x - a.x) * v.s, vy = Math.abs(b.y - a.y) * v.s, L = F.cumul[F.cumul.length - 1], n = F.cumul.findIndex((c) => c > s), pts = [...F.pts.slice(0, n < 0 ? undefined : n), [hx, hy]], d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L");
  const vue = (x: number, y: number, w: number, h: number) => (x - v.x) * v.s < 1010 && (x + w - v.x) * v.s > -1010 && (y - v.y) * v.s < 600 && (y + h - v.y) * v.s > -600;
  const dehors = ORDRE.reduce((m, k) => { const o = origine(k, e); return Math.min(m, 1 - Math.min(lisse(-90, -10, hx - o.x), lisse(-90, -10, o.x + CW - hx), lisse(-90, -10, hy - o.y), lisse(-90, -10, o.y + CH - hy))); }, 1), roule = t > 18.2 && s < L - 40, porte = q(t, ROUTE[0], ROUTE[0] + 0.15) * (1 - q(t, ROUTE[1] - 0.05, ROUTE[1] + 0.15));
  const couche = (dessus: boolean) => ORDRE.map((k) => { const o = origine(k, e), K = CARTES[k]; return vue(o.x, o.y, CW, CH) ? <div key={k} style={{ position: "absolute", left: o.x, top: o.y }}><Coque dessus={dessus}><K dessus={dessus} /></Coque></div> : null; });
  const monde: React.CSSProperties = { transformOrigin: "0 0", transform: `translate(${960 - v.x * v.s}px,${540 - v.y * v.s}px) scale(${v.s})` }, flou = (enfants: React.ReactNode) => <Flou sx={vx * 0.2} sy={vy * 0.2} style={{ position: "absolute", inset: 0, overflow: t > RECUL[1] ? "visible" : "hidden" }}><AbsoluteFill style={monde}>{enfants}</AbsoluteFill></Flou>;
  // Une fois la fenêtre posée elle s'incline : rogner le calque couperait son ombre d'un trait droit.
  // La caméra suit la tête du trait : elle reste nette, c'est le monde qui file.
  return (<>
    {flou(<>
      {u > 0 ? <Cadre u={u} /> : null}
      {couche(false)}
      {t > PASSAGE.devis[0] ? <svg style={{ position: "absolute", left: 0, top: 0, width: 10, height: 10, overflow: "visible" }}><path d={d} transform="translate(0 5)" fill="none" stroke="rgba(80,20,32,.07)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={A} strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
    </>)}
    <AbsoluteFill style={monde}>
      {roule ? <div style={{ position: "absolute", left: hx - 13, top: hy - 13, width: 26, height: 26, borderRadius: 26, background: A, boxShadow: `0 0 0 5px #fff, 0 6px 14px 2px ${alpha(A, 0.45)}`, transform: `scale(${q(t, 18.2, 18.5) * (1 - porte)})` }} /> : null}
      {roule && dehors > 0.02 ? <div style={{ ...base, position: "absolute", left: hx - 120, top: hy - 96, width: 240, height: 66, borderRadius: 40, background: "#fff", display: "grid", placeItems: "center", boxShadow: "0 0 0 1px rgba(28,36,48,.05), 0 20px 34px -12px rgba(28,44,48,.34)", opacity: dehors, transform: `translateY(${mix(20, 0, dehors)}px) scale(${mix(0.9, 1, dehors)})` }}><Montant valeur="2 150,00" unite="€" taille={36} /></div> : null}
    </AbsoluteFill>
    {flou(couche(true))}
  </>);
};
