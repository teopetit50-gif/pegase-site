import { Check } from "lucide-react";
import React from "react";
import { BOITES, centre, Fenetre, Morceau, surScene, Vue } from "../../kit/omega";
import { arrive, borne, Curseur, ENCRE, GRIS, Rond, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { onde } from "../film/final";
import { M, PlanI, Recul, useI } from "../film/pieces";
import { Cle } from "../film/produit";
import { piste } from "../film/suit";
import { clic, Deux, entre, F, fuit, glisse, main, monte, vient, voyage } from "./base";

/* ── Un client signe son devis : la signature se trace, l'heure s'inscrit ── */
const SIGNATURE = "M6,58C20,30 34,8 42,12C52,17 28,56 24,66C22,72 34,54 46,44C54,37 58,42 53,51C49,59 56,60 66,48C74,38 80,38 77,47C74,56 82,57 90,45C97,34 104,20 108,22C113,25 98,54 100,58C103,63 116,40 124,41C130,42 122,56 130,55C142,53 156,40 184,30";
const DETAIL: [string, string, string][] = [["Bureau réglable", "6", "4\u00a0320,00 €"], ["Chaise de réunion", "8", "720,00 €"], ["Caisson à tiroirs", "4", "410,00 €"]];
const DevisClient: React.FC<{ trace: number; signe: number }> = ({ trace: p, signe }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 600, borderRadius: 18, background: "#fff", color: ENCRE, boxShadow: "0 0 0 1px rgba(40,30,20,.08), 0 40px 90px -40px rgba(70,40,18,.32)" }}>
    <Rond r={17} signe="#fff" style={{ position: "absolute", left: 34, top: 33 }} /><T x={80} y={43} t={15.6} g={600}>Maison Laurent SAS</T><T x={80} y={63} t={12.8} c={GRIS}>Mobilier et fournitures</T>
    <T x={486} y={43} t={15.6} g={600} a="d">Devis D-0312</T><T x={486} y={63} t={12.8} c={GRIS} a="d">Pour Roux Conseil</T>
    <i style={{ position: "absolute", left: 34, top: 98, width: 452, height: 34, borderRadius: 7, background: "#f8f5f1" }} /><T x={48} y={115} t={12.6} c="#7d7a76" g={500}>Article</T><T x={336} y={115} t={12.6} c="#7d7a76" g={500} a="d">Quantité</T><T x={472} y={115} t={12.6} c="#7d7a76" g={500} a="d">Montant</T>
    {DETAIL.map(([a, q, m], k) => <React.Fragment key={a}><T x={48} y={158 + k * 47} t={15.4}>{a}</T><T x={336} y={158 + k * 47} t={15.4} c="#5d5f63" a="d">{q}</T><T x={472} y={158 + k * 47} t={15.4} g={500} a="d">{m}</T><i style={{ position: "absolute", left: 34, top: 181 + k * 47, width: 452, height: 1, background: "#f0ece7" }} /></React.Fragment>)}
    <T x={48} y={302} t={15.4} c="#5d5f63">18 articles, hors taxes</T><T x={472} y={302} t={25} g={600} e={-0.035} a="d">{"5\u00a0450,00 €"}</T>
    <div style={{ position: "absolute", left: 34, top: 346, width: 452, height: 218, borderRadius: 13, background: "#fdfaf7", boxShadow: `inset 0 0 0 ${1 + 0.6 * signe}px ${signe > 0.5 ? "#f3b48c" : "#ebe5de"}` }}>
      <T x={22} y={30} t={14.6} g={600}>Bon pour accord</T>
      <svg width={310} height={138} viewBox="0 0 190 84" style={{ position: "absolute", left: 72, top: 38, overflow: "visible" }}><path d={SIGNATURE} fill="none" stroke="#1c2a5e" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={p > 0 ? 1 : 0} /></svg>
      <i style={{ position: "absolute", left: 22, top: 170, width: 408, height: 1, background: "#e6dfd7" }} /><T x={22} y={194} t={13} c={GRIS}>Anne-Marie Roux, Roux Conseil</T>
      <div style={{ position: "absolute", right: 20, top: 181, height: 26, display: "flex", alignItems: "center", gap: 7, fontSize: 13.4, fontWeight: 550, color: "#dc7434", opacity: borne(signe * 1.6), transform: `translateY(${(1 - signe) * 8}px)` }}><Check size={15} strokeWidth={2.4} />Signé à 9 h 04</div>
    </div>
  </div>
);

/* ── Le devis signé se range dans la fiche du client ; on entre dans « Activité », où la suite s'écrit toute seule, à la même minute ──
      La fenêtre est celle de la page d'accueil (kit/omega.tsx). Deux repos : la fenêtre entière, puis la colonne. */
const LOIN = { s: 0.86, x: 113, y: 18.5 }, PRES = { s: 2, x: -1156, y: -860 };
const SUITE = [0, 59, 99, 110, 142, 153].map((d) => F.devis + 94 + d);
export const Fil: React.FC = () => {
  const t = useI(), A = F.devis, Z = F.rien; if (t < A || t >= Z) return null;
  const p = glisse(t, A + 72), e = entre(t, A), [dx, dy] = surScene(LOIN, BOITES["fiche-devis"].x + 22, BOITES["fiche-devis"].y + 25), s = Math.pow(0.05, p) * (1 + 0.3 * e), cx = 916 + (dx - 916) * p, cy = 360 + (dy - 360) * p;
  const arr = entre(t, A + 81), vu = borne((t - A - 81) / 3.4), q = glisse(t, A + 128), v = voyage(q, LOIN, PRES);
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {vu > 0 && <div style={{ opacity: vu, transformOrigin: `${dx}px ${dy}px`, position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `scale(${1 + 0.34 * arr})` }}><Fenetre nom="fiche" {...v} ombre={1 - q}>
      <Morceau nom="fiche-devis" o={borne((t - A - 88) / 4)} />{SUITE.map((d, k) => <Morceau key={k} nom={`fiche-a${k + 1}`} o={borne((t - d) / 5)} dy={(1 - arrive(t, d, 10)) * 9} />)}
    </Fenetre></div>}
    {q > 0 && <i style={{ position: "absolute", left: -600, top: -400, width: 1216, height: 1520, opacity: q, background: `linear-gradient(90deg,#fff ${66 + 32.4 * q}%,rgba(255,255,255,0))` }} />}
    {t < A + 93 && <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 600, transformOrigin: "260px 300px", transform: `translate(${cx - 260}px,${cy - 300 + 90 * e}px) scale(${s})`, opacity: borne((t - A + 0.6) / 2.6) * (1 - borne((t - A - 88) / 4)) }}><DevisClient trace={piste(t, [[A + 26, 0], [A + 28, 0.03], [A + 34, 0.2], [A + 42, 0.52], [A + 50, 0.84], [A + 54, 0.96], [A + 57, 1]])} signe={arrive(t, A + 59, 8)} /></div>}
    <Deux de={A + 4} a={A + 72} x={84} y={286} t={66} un="Un client signe" deux="son devis." retard={9} />
    <Deux de={A + 146} a={A + 186} x={64} y={296} t={57} un="La commande" deux="part." />
    <Deux de={A + 191} a={A + 230} x={64} y={296} t={57} un="Le stock" deux="se met à jour." />
    <Deux de={A + 234} a={Z + 20} x={64} y={296} t={57} un="La facture" deux="est prête." />
  </Recul></PlanI>;
};

/* ── Vous relisez. Vous validez. : un seul clic, le vôtre, et les étapes qui restent se cochent ── */
const TITRE_HAUT: React.CSSProperties = { position: "absolute", left: 0, width: 1280, top: 44, height: 64, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, ...TITRE, color: "#111214" };
/** Un titre au centre, remplacé par le suivant. */
const Haut: React.FC<{ de: number; a: number; mots: [string, number][]; cle?: string; q?: number }> = ({ de, a, mots, cle, q = 0 }) => { const t = useI(), s = borne((t - a) / 5); return t < de - 1 || t > a + 5 ? null : <div style={{ ...TITRE_HAUT, gap: 12, opacity: 1 - s, transform: `translateY(${-18 * s * s}px)` }}><span style={{ display: "flex", gap: 9.5 }}>{mots.map(([m, d]) => <M key={m} de={de + d} dy={20}>{m}</M>)}</span>{cle && <Cle de={de + q} t={46}>{cle}</Cle>}</div>; };
const VALIDE = { s: 1.09, x: 182, y: 130 };
export const Matin: React.FC = () => {
  const t = useI(), A = F.matin, Z = F.groupe; if (t < A || t >= Z) return null;
  const C = A + 100, y = vient(t, A), b = BOITES["facture-bouton"], c = centre("facture-bouton"), [bx, by] = surScene(VALIDE, c[0] + 40, c[1] + 5), m = main(t, [[0, 0, 1150, 790], [A + 62, A + 92, bx, by], [C + 40, C + 66, 1190, 790]]), D = [C + 3, C + 15, C + 24, C + 33];
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${y}px)` }}>
    <Fenetre nom="facture-0" {...VALIDE} etats={D.map((d, k) => [`facture-${k + 1}`, borne((t - d) / 1.2)])}>
      <i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: 6, background: "#000", opacity: 0.22 * clic(t, C) }} />
      {D.map((d, k) => t > d && t < d + 14 ? <Morceau key={k} nom="facture-case" en={`facture-c${k + 3}`} o={borne((t - d) / 2)} k={0.5 + 0.5 * arrive(t, d, 7)} ox="50% 54%" /> : null)}
    </Fenetre>
    <Haut de={A + 5} a={A + 80} mots={[["Vous", 0], ["relisez.", 4]]} /><Haut de={A + 86} a={Z + 20} mots={[["Vous", 0]]} cle="validez." q={5} /></div>
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}</Recul></PlanI>;
};

/* ── Une société ou dix, tout est là : la même fenêtre, une société, une autre, puis toutes ── */
const GROUPE = { s: 0.8, x: 208, y: 128 }, GAUCHE = 184;
export const Groupe: React.FC = () => {
  const t = useI(), A = F.groupe, Z = F.sien; if (t < A || t >= Z) return null;
  const C1 = A + 32, C2 = A + 64, p = piste(t - C2 - 3, [[0, -36], [3, -20], [6, 0], [9, 20], [12, 38], [15, 55], [19, 75], [23, 94], [27, 112], [33, 138]]), g = BOITES["groupe-tous"], f = (k: number) => `linear-gradient(${k}deg,#000 ${p - 9}%,transparent ${p + 11}%)`;
  const cache = p > 116 ? undefined : `${f(226)} ${GAUCHE}px 44px/${g.l - GAUCHE}px ${g.h - 44}px no-repeat,${f(192)} 0 0/${GAUCHE}px ${g.h}px no-repeat,${f(226)} ${GAUCHE}px 0/${g.l - GAUCHE}px 44px no-repeat`;
  const N = (nom: string, d: number): [number, number] => surScene(GROUPE, BOITES[nom].x + d, BOITES[nom].y + BOITES[nom].h / 2 + 3), m = main(t, [[0, 0, 760, 800], [A + 6, A + 28, ...N("groupe-n-alpes", 112)], [C1 + 12, C2 - 4, ...N("groupe-n-holding", 112)], [C2 + 8, C2 + 30, 130, 800]]);
  return <PlanI de={A} a={Z}><Recul s={1 + 0.4 * entre(t, A)} dy={monte(t, Z)}>
    <Fenetre nom="groupe-laurent" {...GROUPE} etats={[["groupe-alpes", borne((t - C1 - 2) / 1.6)]]}>
      {p > -8 && <div style={{ position: "absolute", left: 0, top: 0, width: g.l, height: g.h, WebkitMask: cache }}><Vue nom="groupe-tous" /></div>}
      {p > -36 && p < 138 && <><i style={{ position: "absolute", left: GAUCHE, top: 1, width: g.l - GAUCHE - 1, height: g.h - 2, borderRadius: "0 11px 11px 0", background: onde(226, p) }} /><i style={{ position: "absolute", left: 1, top: 1, width: GAUCHE - 1, height: g.h - 2, borderRadius: "11px 0 0 11px", background: onde(192, p, 0.74) }} /></>}
    </Fenetre><Haut de={A + 3} a={Z + 20} mots={[["Une", 0], ["société", 3], ["ou", 6.5], ["dix,", 9.5]]} cle="tout est là." q={16} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * (clic(t, C1) + clic(t, C2))} />}</Recul></PlanI>;
};
