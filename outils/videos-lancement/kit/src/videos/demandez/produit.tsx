import { CornerDownLeft } from "lucide-react";
import React from "react";
import { Img, staticFile } from "remotion";
import { BOITES, Fenetre, Morceau, surScene } from "../../kit/omega";
import DETAIL from "../../../public/ecrans/demandez.json";
import { borne, Curseur } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { clic, Deux, entre, fuit, glisse, main, monte, vient, voyage, Vue } from "../travail/base";
import { G, Haut } from "./base";

/* ── La barre : le vrai bouton « Demander à l'IA » de la page d'accueil, qui s'agrandit. Le texte est photographié dans la page (outils/ecrans.cjs, `question`). ── */
type Texte = "question-bouton" | "question-1" | "question-2";
const HB = 29, ICONE = 28.6, U = 92 / HB;
/** x, y : le coin en haut à gauche ; u : la taille d'un pixel du site ; l : la largeur, à l'écran ; n : les lettres déjà tapées. */
const Barre: React.FC<{ x: number; y: number; u: number; l: number; texte: Texte; n: number; ecrit?: boolean; touche?: number; ombre?: number }> = ({ x, y, u, l, texte, n, ecrit, touche = 0, ombre = 1 }) => {
  const L = DETAIL[texte], b = BOITES[texte], bout = n <= 0 ? ICONE : L[Math.min(n, L.length) - 1] + 0.3, h = HB * u;
  return <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px,${y}px)` }}>
    <svg width={l} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: ombre > 0 ? `drop-shadow(0 26px 30px rgba(60,40,25,${0.13 * ombre}))` : undefined }}><defs><linearGradient id="bord7" x1="0" y1="0" x2="1" y2="0">{["#2d00f7", "#f4001d", "#f21a00", "#dd3700", "#f06a00", "#f28900"].map((c, k) => <stop key={c} offset={k / 5} stopColor={c} />)}</linearGradient></defs><rect x={0.5 * u} y={0.5 * u} width={l - u} height={h - u} rx={5.5 * u} fill="#fff" stroke="url(#bord7)" strokeWidth={u} /></svg>
    <Img src={staticFile(`ecrans/${texte}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, transformOrigin: "0 0", transform: `scale(${u})`, clipPath: `inset(0 ${b.l - bout}px 0 0)` }} />
    {ecrit && <i style={{ position: "absolute", left: 0, top: 0, width: 3, height: 46, borderRadius: 1.5, background: "#f07a42", transform: `translate(${(n <= 0 ? 31.4 : bout + 1) * u}px,${h / 2 - 23}px)` }} />}
    {texte !== "question-bouton" && <span style={{ position: "absolute", left: 0, top: 0, width: 52, opacity: borne((u / U - 0.62) / 0.24), height: 52, borderRadius: 13, display: "grid", placeItems: "center", transform: `translate(${l - 46 * (u / U) - 26}px,${h / 2 - 26}px) scale(${(u / U) * (1 - 0.1 * touche)})`, background: n >= L.length ? "#f77332" : "#f5f1ed" }}><CornerDownLeft size={24} strokeWidth={2.1} color={n >= L.length ? "#fff" : "#b3ada7"} /></span>}
  </div>;
};
const lettres = (t: number, de: number, pas: number) => Math.max(0, Math.floor((t - de) / pas) + 1);

/* ── 7 · Dans Omega, un bouton. On clique, il devient la question. ── */
const LOIN: Vue = { s: 0.8, x: 208, y: 128 }, BOUTON = { x: 937.4, y: 13, l: 122.6, h: HB }, L1 = 782;
const PRES: Vue = { s: U, x: 640 - L1 / 2 - BOUTON.x * U, y: 360 - (BOUTON.y + HB / 2) * U };
export const DEMANDE = { clic: G.demande + 58, tape: G.demande + 84, pas: 1.15, entree: G.demande + 137 };
export const Demande: React.FC = () => {
  const t = useI(), A = G.demande, Z = G.reponse; if (t < A || t >= Z) return null;
  const { clic: C, tape, pas, entree } = DEMANDE, p = glisse(t, C + 2), v = voyage(p, LOIN, PRES), [bx, by] = surScene(LOIN, BOUTON.x + 70, BOUTON.y + 19), m = main(t, [[0, 0, 1000, 790], [A + 24, A + 52, bx, by], [C + 5, C + 26, 1240, 800]]), n = lettres(t, tape, pas), fini = t > tape + 34 * pas;
  return <PlanI de={A} a={Z}><Recul s={1 + 0.4 * entre(t, A)} dy={monte(t, Z)}>
    {p < 0.7 && <div style={{ opacity: 1 - borne((p - 0.06) / 0.5) }}><Fenetre nom="groupe-tous" {...v} ombre={1 - borne(p * 3)} /></div>}
    <Haut de={A + 4} a={C + 1} mots={[["Dans", 0], ["Omega,", 4]]} cle="demandez." q={9} />
    {t >= C && <Barre x={v.x + BOUTON.x * v.s} y={v.y + BOUTON.y * v.s} u={v.s * (1 - 0.02 * clic(t, entree))} l={BOUTON.l * v.s + (L1 - BOUTON.l * U) * p} texte={p > 0.45 ? "question-1" : "question-bouton"} n={p > 0.45 ? n : 99} ecrit={t > tape - 6 && !fini} touche={clic(t, entree)} ombre={p} />}
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}
  </Recul></PlanI>;
};

/* ── 8 et 9 · La fiche du client arrive : la réponse, puis la ligne qui la prouve ── */
const FICHE: Vue = { s: 0.86, x: 113, y: 21.6 }, B = BOITES["livraison-bandeau"], MOTS = DETAIL.mots, cadre = BOITES["livraison-mots"];
const REPONSE: Vue = { s: 1.85, x: 640 - (B.x + B.l / 2) * 1.85, y: 404 - (B.y + B.h / 2) * 1.85 }, ACTIVITE: Vue = { s: 2, x: -1150, y: -812 };
export const REPOND = { pres: G.reponse + 56, mots: G.reponse + 84, pas: 1.7, preuve: G.reponse + 172 };
/** Un cache blanc dans la fenêtre : on ne voit plus que ce qu'on lit. */
const Cache: React.FC<{ o: number; x: number; y: number; l: number; h: number; fond?: string }> = ({ o, x, y, l, h, fond = "#fff" }) => o <= 0 ? null : <i style={{ position: "absolute", left: x, top: y, width: l, height: h, background: fond, opacity: o }} />;
export const Reponse: React.FC = () => {
  const t = useI(), A = G.reponse, Z = G.combien; if (t < A || t >= Z) return null;
  const { pres, mots, pas, preuve } = REPOND, p = glisse(t, pres), q = glisse(t, preuve), v = q > 0 ? voyage(q, REPONSE, ACTIVITE) : voyage(p, FICHE, REPONSE), seul = p * (1 - q), voile = borne((t - preuve - 26) / 6) * 0.66;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, A)}px)` }}><Fenetre nom="livraison" {...v} ombre={1 - p}>
      {[1, 2, 3, 4, 5].map((k) => <Morceau key={k} nom={`livraison-a${k}`} />)}
      <Morceau nom="livraison-cadre" o={borne((t - mots + 5) / 1.5)} />
      {t > mots - 1 && MOTS.map(([x, y, l, h], k) => { const o = borne((t - mots - k * pas) / 3); return o <= 0 ? null : <Img key={k} src={staticFile("ecrans/livraison-mots.webp")} style={{ position: "absolute", left: cadre.x, top: cadre.y, width: cadre.l, height: cadre.h, opacity: o, clipPath: `inset(${y - 4}px ${cadre.l - x - l - 1.6}px ${cadre.h - y - h - 4}px ${x - 1.2}px)` }} />; })}
      <Cache o={seul} x={-400} y={-300} l={2100} h={300 + B.y - 3} /><Cache o={seul} x={-400} y={B.y + B.h + 1} l={2100} h={1000} /><Cache o={seul} x={-400} y={B.y - 4} l={400 + B.x - 1} h={B.h + 6} /><Cache o={seul} x={B.x + B.l + 1} y={B.y - 4} l={900} h={B.h + 6} />
      <Cache o={q} x={-400} y={-300} l={1284} h={1500} /><Cache o={q} x={880} y={-300} l={900} h={742} />
      {[0, 1, 2, 3].map((k) => <Cache key={k} o={voile} x={886} y={BOITES["livraison-a1"].y + k * 51.84} l={330} h={51.9} />)}
    </Fenetre></div>
    <Haut de={pres + 18} a={preuve} mots={[["Vous", 0], ["avez", 3.4]]} cle="la réponse." q={8} y={172} />
    <Deux de={preuve + 19} a={Z + 20} x={64} y={296} t={57} un="Et la preuve," deux="juste à côté." retard={7} />
  </Recul></PlanI>;
};

/* ── 10 · Une autre question, tapée de la même façon ── */
const L2 = 904;
export const COMBIEN = { tape: G.combien + 13, pas: 0.9, entree: G.combien + 60 };
export const Combien: React.FC = () => {
  const t = useI(), A = G.combien, Z = G.solde; if (t < A || t >= Z) return null; const { tape, pas, entree } = COMBIEN;
  return <PlanI de={A} a={Z}><Recul s={1} dy={vient(t, A) + monte(t, Z)}><Barre x={640 - L2 / 2} y={360 - 46} u={U * (1 - 0.02 * clic(t, entree))} l={L2} texte="question-2" n={lettres(t, tape, pas)} ecrit={t > tape - 6 && t < tape + 43 * pas} touche={clic(t, entree)} /></Recul></PlanI>;
};

/* ── 11 · La trésorerie du mois : la fenêtre entière, puis le montant ── */
const TRESO: Vue = { s: 1.34, x: 640 - 401 * 1.34, y: 360 - 224.5 * 1.34 }, m1 = BOITES["tresorerie-m1"], m2 = BOITES["tresorerie-m2"];
const MONTANT: Vue = { s: 3.1, x: 96 - m1.x * 3.1, y: 366 - (m2.y + m2.h / 2) * 3.1 };
export const SOLDE = { pres: G.solde + 56 };
export const Solde: React.FC = () => {
  const t = useI(), A = G.solde, Z = G.arrete; if (t < A || t >= Z) return null; const { pres } = SOLDE, p = glisse(t, pres), v = voyage(p, TRESO, MONTANT);
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, A)}px)` }}><Fenetre nom="tresorerie" {...v} ombre={1 - p}>
      <Cache o={p} x={-60} y={-60} l={1100} h={m1.y + 50} /><Cache o={p} x={m1.x + 215} y={-60} l={900} h={700} /><Cache o={p} x={-60} y={m2.y + m2.h + 6} l={1100} h={500} />
      {p > 0 && <><Cache o={borne(p * 3)} x={m1.x - 6} y={m1.y - 6} l={220} h={m2.y + m2.h - m1.y + 12} /><Morceau nom="tresorerie-m1" o={1 - borne((p - 0.3) / 0.4)} /><Morceau nom="tresorerie-m2" /></>}
    </Fenetre></div>
    <Deux de={pres + 19} a={Z + 20} x={690} y={296} t={57} un="Un chiffre." deux="Plus de « je crois »." retard={12} />
  </Recul></PlanI>;
};
