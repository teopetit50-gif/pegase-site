import { Archive, Folder, Image as Photo, Inbox, Search, Send, Star } from "lucide-react";
import React from "react";
import { arrive, borne, Cles, Curseur, ENCRE, GRIS, T } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { Aube, Etiquette } from "../film/debut";
import { Forme, mele, PlanI, Recul, useI } from "../film/pieces";
import { piste } from "../film/suit";
import { entre, fuit, glisse, main, vient } from "../travail/base";
import { Coche, Ecran, F, Haut, Saisie } from "./base";

const FILET = "#ece7e1", BRUN = "#94755f", VIDE = "#fbf8f5";

/* ── Le relevé de la banque, pointé à la main dans un tableur ── */
const R = { x: 138.5, y: 126, l: 1003, h: 548, tete: 102, H: 44 };
const COL = { date: 30, tiers: 138, nature: 356, montant: 668, piece: 728, coche: 950 };
const LIGNES: [string, string, string, string, string][] = [
  ["3 nov.", "Axelia", "Assurance", "546,20", "AX-1187"], ["5 nov.", "SCI des Quais", "Loyer de novembre", "1\u00a0850,00", "Q-0411"], ["12 nov.", "Route Express", "Livraison", "284,40", "R-2208"], ["18 nov.", "Imprimerie Colin", "Catalogues", "760,00", "C-0957"],
  ["23 nov.", "Net Service", "Entretien", "318,00", ""], ["24 nov.", "Garage Perrin", "Véhicules", "412,50", ""], ["25 nov.", "Maison Leroux", "Fournitures", "148,00", ""], ["26 nov.", "Route Express", "Livraison", "319,80", ""], ["27 nov.", "Fleurs Dumont", "Réception", "96,00", ""], ["30 nov.", "Transports Girard", "Livraison", "1\u00a0118,00", ""]];
/** L'instant où l'on passe à chaque ligne : la cinquième ne trouve pas sa pièce. */
const PASSE = [22, 34, 45, 55, 66].map((d) => F.banque + d), MANQUE = 4;
const Releve: React.FC = () => {
  const t = useI(), n = PASSE.filter((d) => t >= d).length - 1, y = (r: number) => R.tete + R.H * (r + 0.5);
  return <Ecran x={R.x} y={R.y} l={R.l} h={R.h}>
    <T x={30} y={34} t={21} g={650} e={-0.03}>Relevé de novembre</T><T x={246} y={35.5} t={14.4} c={BRUN} g={500}>Maison Laurent SAS</T>{["Fichier", "Édition", "Insertion", "Données"].map((v, k) => <T key={v} x={694 + k * 74} y={34} t={13} c="#6f6b67">{v}</T>)}
    <i style={{ position: "absolute", left: 0, top: 64, width: R.l, height: 38, background: "#f5f1ec", borderTop: `1px solid ${FILET}` }} />
    {([["Date", COL.date], ["Tiers", COL.tiers], ["Nature", COL.nature], ["Débit", COL.montant, "d"], ["Pièce", COL.piece], ["Pointé", COL.coche, "c"]] as [string, number, "c" | "d"][]).map(([v, x, a]) => <T key={v} x={x} y={83} t={13} g={600} c="#6f6a65" a={a ?? "g"}>{v}</T>)}
    <div style={{ position: "absolute", left: 0, top: R.tete, width: R.l, height: R.H * 10, background: "#fff" }} />
    {LIGNES.map((_, r) => <i key={r} style={{ position: "absolute", left: 0, top: R.tete + R.H * (r + 1), width: R.l, height: 1, background: "#efeae4" }} />)}
    {n >= 0 && n < MANQUE && <span style={{ position: "absolute", left: 0, top: R.tete, width: R.l, height: R.H, background: "#fff4ec", boxShadow: "inset 0 0 0 1.6px #f0905a", transform: `translateY(${n * R.H}px)` }} />}
    {LIGNES.map((L, r) => <React.Fragment key={r}>
      <T x={COL.date} y={y(r)} t={14.6} c="#6a6661">{L[0]}</T><T x={COL.tiers} y={y(r)} t={14.6} c="#2c2a28" g={500}>{L[1]}</T><T x={COL.nature} y={y(r)} t={14.6} c="#6a6661">{L[2]}</T><T x={COL.montant} y={y(r)} t={14.6} c="#2c2a28" a="d">{L[3]}</T>
      {r < MANQUE && <><Saisie x={COL.piece} y={y(r)} t={14.6} c="#2a1f18" de={PASSE[r] + 1.5} v={L[4]} /><Coche x={COL.coche} y={y(r)} de={PASSE[r] + 7} /></>}</React.Fragment>)}
  </Ecran>;
};

/* ── La même ligne, partout où l'on cherche sa pièce ── */
const E = { x: 138.5, y: 74.5, l: 1003, h: 571 }, CHAMP = { x: 300, y: 19, l: 460, h: 42 };
const MAILS: [string, string, string, string][] = [["Net Service", "Passage de l’équipe mardi matin", "Bonjour, nous passerons mardi entre", "17 nov."], ["Net Service", "Notre nouveau numéro de téléphone", "Merci de noter le changement", "2 nov."], ["Net Service", "Horaires pendant les travaux", "Voici les horaires de vos bureaux", "28 oct."], ["Accueil", "Re : contrat Net Service", "Je vous le renvoie demain", "14 sept."], ["Net Service", "Merci pour votre confiance", "Toute l’équipe vous remercie", "9 sept."], ["Net Service", "Votre contrat d’entretien", "Vous trouverez les conditions", "1er sept."]];
const Messagerie: React.FC<{ de: number }> = ({ de }) => { const t = useI(); return <>
  <i style={{ position: "absolute", left: 0, top: 80, width: 206, height: 491, background: "#f7f3ef" }} /><i style={{ position: "absolute", left: 0, top: 80, width: E.l, height: 1, background: FILET }} />
  <T x={30} y={41} t={21} g={650} e={-0.03}>Messagerie</T>
  {([["Réception", Inbox], ["Suivis", Star], ["Envoyés", Send], ["Archives", Archive]] as const).map(([v, I], k) => <React.Fragment key={v}>{!k && <i style={{ position: "absolute", left: 14, top: 98, width: 178, height: 38, borderRadius: 9, background: "#ece5de" }} />}<I size={16} strokeWidth={1.8} color={k ? "#8b8580" : "#3a3633"} style={{ position: "absolute", left: 28, top: 109 + k * 44 }} /><T x={56} y={117 + k * 44} t={14.6} g={k ? 400 : 550} c={k ? "#6f6a65" : ENCRE}>{v}</T></React.Fragment>)}
  <div style={{ opacity: borne((t - de) / 1.6) }}><T x={236} y={106} t={13.4} c={GRIS}>6 messages trouvés</T>
    {MAILS.map(([q, o, s, d], k) => <React.Fragment key={k}><i style={{ position: "absolute", left: 206, top: 130 + k * 73, width: 797, height: 1, background: "#efeae4" }} /><T x={236} y={155 + k * 73} t={15} g={600}>{q}</T><T x={236} y={178 + k * 73} t={14.2} c="#5d5955">{o}</T><T x={560} y={178 + k * 73} t={14.2} c="#a39e98">{s}</T><T x={970} y={155 + k * 73} t={13.2} c="#a39e98" a="d">{d}</T></React.Fragment>)}</div></>; };
const DOCS: [string, 0 | 1][] = [["scan_0417.pdf", 0], ["facture.pdf", 0], ["facture (2).pdf", 0], ["IMG_2231.jpg", 1], ["Sans titre.pdf", 0], ["facture_ok.pdf", 0], ["scan_0418.pdf", 0], ["a_classer.pdf", 0], ["IMG_2240.jpg", 1], ["facture_def.pdf", 0]];
const Dossier: React.FC = () => <>
  <Folder size={22} strokeWidth={1.8} color="#8b8580" style={{ position: "absolute", left: 30, top: 29 }} /><T x={64} y={41} t={21} g={650} e={-0.03}>Factures de novembre</T><T x={290} y={42.5} t={14.4} c={BRUN} g={500}>Dossier partagé</T><T x={970} y={41} t={14} c={GRIS} a="d">10 fichiers</T>
  <i style={{ position: "absolute", left: 0, top: 80, width: E.l, height: 491, background: VIDE, borderTop: `1px solid ${FILET}` }} />
  {DOCS.map(([n, p], k) => { const x = 46 + (k % 5) * 186, y = 108 + Math.floor(k / 5) * 228; return <div key={n} style={{ position: "absolute", left: x, top: y, width: 166, height: 206 }}>
    <span style={{ position: "absolute", left: 23, top: 0, width: 120, height: 160, borderRadius: 7, background: p ? "#efe9e3" : "#fff", boxShadow: "0 0 0 1px rgba(60,40,25,.1), 0 10px 20px -12px rgba(70,45,25,.3)", display: "grid", placeItems: "center" }}>{p ? <Photo size={30} strokeWidth={1.5} color="#b5ada5" /> : <svg width={120} height={160}>{[[16, 18, 34], [16, 40, 60], [16, 50, 48], [16, 76, 88], [16, 90, 88], [16, 104, 88], [70, 128, 34]].map(([a, b, l], j) => <rect key={j} x={a} y={b + ((k * 5 + j) % 3)} width={l - ((k * 7 + j * 3) % 11)} height={j ? 4 : 9} rx={2} fill={j ? "#e2dcd5" : "#cfc7be"} />)}</svg>}</span>
    <T x={83} y={182} t={14} c="#5d5955" a="c">{n}</T></div>; })}</>;
const FIL: [number, string, string, number][] = [[1, "Bonjour, qui a la facture\nde Net Service ?", "9 h 12", 60], [0, "Pas moi.", "10 h 40", 0], [0, "Moi non plus.", "14 h 05", 0]];
const Telephone: React.FC<{ de: number }> = ({ de }) => { const t = useI(), Y = [104, 196, 264]; return <>
  <i style={{ position: "absolute", left: 0, top: 0, width: 327, height: 580, background: "linear-gradient(180deg,#fbeee5,#f8f5f2 34%,#f6f3f0)" }} /><i style={{ position: "absolute", left: 0, top: 0, width: 327, height: 78, background: "rgba(255,255,255,.72)", borderBottom: "1px solid rgba(120,90,70,.1)" }} />
  <T x={163.5} y={34} t={16.4} g={620} a="c" e={-0.02}>Équipe</T><T x={163.5} y={55} t={12.2} c={GRIS} a="c">6 participants</T>
  {FIL.map(([moi, v, h], k) => { const d = de + k * 8, L = v.split("\n"), e = arrive(t, d, 7); return <div key={k} style={{ position: "absolute", left: moi ? undefined : 18, right: moi ? 18 : undefined, top: Y[k], opacity: borne((t - d) / 1.6), transform: `translateY(${(1 - e) * 12}px)` }}>
    <div style={{ padding: "10px 14px", borderRadius: 17, background: moi ? "#fbd9c4" : "#fff", boxShadow: moi ? undefined : "0 0 0 1px rgba(120,90,70,.08)", fontSize: 15.4, lineHeight: "20px", letterSpacing: "-.02em", color: "#2a1f18", whiteSpace: "pre" }}>{L.map((l) => <div key={l}>{l}</div>)}</div>
    <div style={{ marginTop: 4, padding: "0 6px", fontSize: 11.4, color: "#a39e98", textAlign: moi ? "right" : "left" }}>{h}</div></div>; })}
  <span style={{ position: "absolute", left: 18, top: 524, width: 291, height: 38, borderRadius: 19, background: "#fff", boxShadow: "inset 0 0 0 1px rgba(120,90,70,.12)" }}><T x={16} y={19} t={14} c="#a39e98">Message</T></span></>; };

/** Écarts entre les écrans : à l'arrêt, un seul est visible. */
const D1 = 1200, D2 = 1310;
export const Banque: React.FC = () => {
  const t = useI(), A = F.banque, C = F.cherche, Z = F.recule; if (t < A || t >= Z) return null;
  const V1 = C + 58, V2 = C + 96, y = vient(t, A), p = glisse(t, C - 5), reste = 1 - borne((t - C + 5) / 4), trou = borne((t - PASSE[MANQUE]) / 1.4);
  const monde = -D1 * glisse(t, V1) - D2 * glisse(t, V2), cx = E.x + CHAMP.x + CHAMP.l / 2, cy = E.y + CHAMP.y + CHAMP.h / 2, y0 = R.y + R.tete + R.H * (MANQUE + 0.5);
  const lerp = (a: number, b: number) => a + (b - a) * p, xt = lerp(R.x + COL.tiers, E.x + CHAMP.x + 46), yt = lerp(y0, cy), fond = mele("#f47a3e", "#ffffff", (p - 0.72) / 0.26);
  const mot = (d: number) => ({ k: piste(t, [[d, 0.2], [d + 2, 0.34], [d + 3.5, 0.6], [d + 5, 0.85], [d + 7, 0.97], [d + 10, 1], [d + 14, 1]]), o: borne((t - d - 0.5) / 2) });
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translate(${monde}px,${y}px)` }}>
    {reste > 0 && <div style={{ opacity: reste }}><Releve /></div>}
    {t > C + 3 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: borne((t - C - 3) / 3), transformOrigin: `${cx}px ${cy}px`, transform: `scale(${1 + 0.3 * entre(t, C + 3)})` }}><Ecran {...E} dessus={<Etiquette x={E.l / 2} y={E.h / 2 + 22} t={36} {...mot(C + 28)}>Pas ici.</Etiquette>}><Messagerie de={C + 18} /></Ecran></div>}
    {trou > 0 && <div style={{ opacity: trou }}><Forme x={lerp(640, cx)} y={yt} l={lerp(R.l, CHAMP.l)} h={lerp(R.H, CHAMP.h)} r={lerp(0, 11)} fond={fond} />
      {p > 0.7 && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={lerp(640, cx) - lerp(R.l, CHAMP.l) / 2 + 0.8} y={yt - lerp(R.H, CHAMP.h) / 2 + 0.8} width={lerp(R.l, CHAMP.l) - 1.6} height={lerp(R.H, CHAMP.h) - 1.6} rx={lerp(0, 10.4)} fill="none" stroke="#f0905a" strokeWidth={1.6} /></svg>}
      <Search size={17} color="#94755f" style={{ position: "absolute", left: cx - CHAMP.l / 2 + 17, top: cy - 8.5, opacity: borne(p * 12 - 11) }} />
      <T x={xt} y={yt} t={lerp(14.6, 16)} g={550} c={mele("#fffaf0", "#2a1f18", (p - 0.72) / 0.2)}>Net Service</T>
      <div style={{ opacity: reste }}><T x={R.x + COL.date} y={y0} t={14.6} c="#fff1e6">23 nov.</T><T x={R.x + COL.nature} y={y0} t={14.6} c="#fff1e6">Entretien</T><T x={R.x + COL.montant} y={y0} t={14.6} g={550} c="#fffaf0" a="d">318,00</T><Saisie x={R.x + COL.piece} y={y0} t={14.6} c="#fffaf0" g={600} de={PASSE[MANQUE] + 5} v="introuvable" /></div></div>}
    {t > V1 + 2 && <Ecran {...E} x={E.x + D1} dessus={<Etiquette x={E.l / 2} y={E.h / 2 + 22} t={36} {...mot(V1 + 8)}>Ici non plus.</Etiquette>}><Dossier /><Aube de={V1 + 5} cx={26} cy={66} duree={10} /></Ecran>}
    {t > V2 + 2 && <Ecran x={640 - 163.5 + D1 + D2} y={70} l={327} h={580} dessus={<Etiquette x={163.5} y={404} t={32} {...mot(V2 + 26)}>Personne ne l’a.</Etiquette>}><Telephone de={V2 + 9} /><Aube de={V2 + 5} cx={8} cy={4} duree={10} /></Ecran>}
    <Haut de={A + 5} a={PASSE[MANQUE] + 2} mots={[["Vous", 0], ["pointez", 3], ["la", 6.5], ["banque", 8.5]]} cle="ligne par ligne." q={16} />
    <Haut de={PASSE[MANQUE] + 8} a={C - 6} mots={[["Il", 0], ["manque", 3]]} cle="une facture." q={9} />
  </div></Recul></PlanI>;
};

/* ── Le calendrier : la clôture se déplace d'une semaine, puis devient la barre qui écrit la question ── */
const K = { x: 138.5, y: 126, l: 1003, h: 548, tete: 92, L: 1003 / 7, H: 114 };
const JOURS = [30, ...Array.from({ length: 27 }, (_, k) => k + 1)], NOTES: Record<number, string> = { 4: "Paie", 10: "Comité de groupe", 15: "TVA", 18: "Inventaire", 24: "Congés" };
const Calendrier: React.FC<{ vide: number }> = ({ vide }) => <Ecran {...K}>
  <T x={30} y={31} t={21} g={650} e={-0.03}>Décembre 2026</T><T x={204} y={32.5} t={14.4} c={BRUN} g={500}>Service comptable</T>
  <i style={{ position: "absolute", left: 0, top: 60, width: K.l, height: 32, background: "#f5f1ec", borderTop: `1px solid ${FILET}` }} />{["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim."].map((v, k) => <T key={v} x={K.L * k + 14} y={76} t={12.6} g={600} c="#7d7873">{v}</T>)}
  <i style={{ position: "absolute", left: 0, top: K.tete, width: K.L * 5, height: 456, background: "#fff" }} />
  {JOURS.map((j, k) => { const x = (k % 7) * K.L, y = K.tete + Math.floor(k / 7) * K.H, n = k ? NOTES[j] : undefined; return <React.Fragment key={k}><i style={{ position: "absolute", left: x, top: y, width: K.L, height: K.H, boxShadow: `inset -1px -1px 0 ${FILET}` }} /><T x={x + 14} y={y + 17} t={13.4} g={500} c={k % 7 > 4 || !k ? "#b9b3ac" : "#5d5955"}>{j}</T>{n && <span style={{ position: "absolute", left: x + 7, top: y + 32, width: K.L - 14, height: 26, borderRadius: 7, background: "#f3eee9" }}><T x={9} y={13} t={12.6} c="#77716b">{n}</T></span>}</React.Fragment>; })}
  <svg width={K.L - 12} height={74} style={{ position: "absolute", left: K.L + 6, top: K.tete + 31, opacity: vide }}><rect x={1} y={1} width={K.L - 14} height={72} rx={9} fill="#fff8f3" stroke="#f3b48c" strokeWidth={1.4} strokeDasharray="5 4" /></svg>
</Ecran>;
/** Bord droit de chaque lettre, à 1 px de corps (Geist 500, −0,055 em) ; outil : mesure dans un navigateur. */
const PHRASE = "Et si rien n’attendait", BORD = [0.516, 0.871, 1.059, 1.531, 1.732, 1.92, 2.231, 2.422, 2.933, 3.469, 3.657, 4.193, 4.356, 4.818, 5.138, 5.478, 5.989, 6.512, 7.055, 7.557, 7.722, 8.077], CORPS = 66, SUITE = "la fin du mois ?", L3 = 330, X0 = 640 - (8.077 * CORPS + 18 + L3) / 2;
const GONFLE: Cles = [[-1, 5], [0, 5], [0.8, 12], [1.4, 34], [2, 78], [2.7, 124], [3.4, 172], [4, 208], [5, 258], [6, 288], [8, 312], [11, 325], [13, L3], [20, L3]];
export const Recule: React.FC = () => {
  const t = useI(), A = F.recule, B = F.attend, Z = F.voici; if (t < A || t >= Z) return null;
  const x0 = K.x + K.L + 6, y0 = K.y + K.tete + 31, l = K.L - 12, h = 74, X = x0 + l * 0.6, Y = y0 + 46, m = main(t, [[0, 0, 1010, 800], [A + 18, A + 40, X, Y], [A + 46, A + 62, X, Y + K.H], [A + 68, A + 90, 1010, 800]]), pris = arrive(t, A + 42, 4) - arrive(t, A + 63, 5), dy = t < A + 46 ? 0 : t < A + 62 ? m.y - Y : K.H;
  const p = glisse(t, B - 5), reste = 1 - borne((t - B + 5) / 4), DE = B + 16, pas = 1.24, Q = [...PHRASE].map((_, k) => DE + k * pas), tx = Q.reduce((x, q, k) => { const c = borne((t - q + 0.7) / 1.7); return x + (BORD[k] - (BORD[k - 1] ?? 0)) * CORPS * c * c * (3 - 2 * c); }, 0), G = DE + 22 * pas + 2.6, g = piste(t - G, GONFLE);
  const lg = p < 1 ? l + (5 - l) * p : g, hg = p < 1 ? h + (60 - h) * p : 60 + 2.5 * borne((t - G) / 5), ecrit = 6 * borne((t - DE) / 2) + 12 * borne((t - G) / 5), gx = p < 1 ? x0 + (X0 - x0) * p : X0 + tx + ecrit, gy = y0 + dy + h / 2, s = 1 + 0.035 * pris;
  return <PlanI de={A} a={Z}><Recul s={(1 + 0.4 * entre(t, A)) * fuit(t, Z)}>
    {reste > 0 && <div style={{ opacity: reste }}><Calendrier vide={borne((t - A - 46) / 3)} /></div>}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: `${X}px ${gy}px`, transform: `scale(${s})` }}>
      <Forme x={gx + lg / 2} y={gy + (360 - gy) * p} l={lg} h={hg} r={9.5 + (2 - 9.5) * p + 7.5 * borne((t - G) / 3)} fond={t < G ? mele("#f77332", "#111214", p * 2 - 1) : mele("#111214", "#f77332", (t - G) / 1.3)} />
      {reste > 0 && <div style={{ opacity: reste, position: "absolute", left: 0, top: 0, transform: `translateY(${dy}px)` }}><T x={x0 + 12} y={y0 + 19} t={15.4} g={600} c="#fffaf0" e={-0.03}>Clôture</T><T x={x0 + 12} y={y0 + 38} t={13.4} g={500} c="#fffaf0" e={-0.02}>de novembre</T><T x={x0 + 12} y={y0 + 57} t={12} c="#ffe6d6">3 sociétés</T></div>}</div>
    {t > DE - 1 && <div style={{ position: "absolute", left: 0, top: 360, fontSize: CORPS, ...TITRE, lineHeight: 1.2, whiteSpace: "pre", transform: `translate(${X0}px,-50%)` }}>{[...PHRASE].map((c, k) => { const v = Math.max(borne((tx + 6 - BORD[k] * CORPS) / 110), borne((t - G) / 8)); const w = BORD[k] - (BORD[k - 1] ?? 0), passe = (tx / CORPS - (BORD[k - 1] ?? 0)) / w; return <span key={k} style={{ opacity: borne(passe * 2.5 - 1.5), color: v < 0.5 ? mele("#f77332", "#a8502a", v * 2) : mele("#a8502a", "#111214", v * 2 - 1) }}>{c}</span>; })}</div>}
    {t > G + 2 && <div style={{ position: "absolute", left: 0, top: 360, fontSize: 43, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.2, whiteSpace: "pre", color: "#fffaf0", transform: `translate(${X0 + 8.077 * CORPS + 18 + 27}px,-50%)` }}>{[...SUITE].map((c, k) => { const q = G + 3 + k * 0.7; return <span key={k} style={{ display: "inline-block", opacity: borne((t - q) / 1.4), transform: `translateX(${(1 - arrive(t, q, 5)) * 9}px)` }}>{c}</span>; })}</div>}
    <Haut de={A + 4} a={B - 6} mots={[["Et", 0], ["la", 2.5], ["clôture", 5], ["recule", 9]]} cle="d’une semaine." q={15} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.06 * pris} />}
  </Recul></PlanI>;
};
