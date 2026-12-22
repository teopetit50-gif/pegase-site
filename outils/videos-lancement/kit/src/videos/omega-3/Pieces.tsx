import { Clock3, Check, CreditCard, FileText, Landmark, Paperclip, ReceiptEuro, Users, Zap } from "lucide-react";
import React from "react";
import { Avancee, base, Coche, Etat, Fantome, Feuille, Initiales, Montant, Niveau, OMBRE, Puce, TITRE, Ton } from "../../kit/Cartes";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { alpha, C, CARTE, E, melange, mix, ms, p, useCharte, useF } from "../../kit/theme";

const doux = "#8d8c93", filet = "#ececef";

/** ─────────── LA FACTURE : une vraie page A4, 900 × 1273. `lu` : images où chaque zone est lue ; un trait de lecture descend de l'une à l'autre. ─────────── */
export const FACTURE = { w: 900, h: 1273 };
/** zones lues : [x, y, largeur, hauteur] dans la page */
export const ZONES: [number, number, number, number][] = [[64, 60, 300, 84], [584, 232, 252, 88], [64, 742, 772, 62], [64, 808, 772, 62], [64, 882, 772, 84]];
export const Facture: React.FC<{ lu?: readonly number[]; ombre?: boolean }> = ({ lu = [], ombre = true }) => {
  const f = useF(), a = useCharte().accent;
  const ligne = (y: number, g: React.ReactNode, m: string, fort?: boolean) => <div style={{ position: "absolute", left: 64, right: 64, top: y, height: 62, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", fontSize: fort ? 33 : 27, fontWeight: fort ? 600 : 450, letterSpacing: "-0.02em" }}><span style={{ color: fort ? C.encre : "#4a4950" }}>{g}</span><Montant valeur={m} unite="€" taille={fort ? 42 : 29} graisse={fort ? 700 : 600} /></div>;
  return (
    <div style={{ ...base, position: "relative", width: FACTURE.w, height: FACTURE.h, background: "linear-gradient(180deg,#ffffff,#fdfdfc)", borderRadius: 12, boxShadow: ombre ? "0 0 0 1px rgba(24,24,32,.05), 0 3px 8px rgba(24,24,32,.05), 0 60px 110px -34px rgba(24,24,32,.34)" : undefined }}>
      {ZONES.map((z, i) => { const t = lu[i] === undefined ? 0 : p(f, lu[i], ms(190), E.jet); return t > 0 ? <div key={i} style={{ position: "absolute", left: z[0] - 8, top: z[1] - 4, width: (z[2] + 16) * t, height: z[3] + 8, borderRadius: 14, background: alpha(a, 0.085), boxShadow: `inset 0 0 0 2.5px ${alpha(a, 0.5 * (1 - 0.65 * p(f, lu[i] + 9, 12)))}` }} /> : null; })}
      <div style={{ position: "absolute", left: 72, top: 66, display: "flex", alignItems: "center", gap: 18 }}><Puce taille={66} ton="ambre"><Zap size={36} fill="#fff" strokeWidth={0} /></Puce><span style={{ ...TITRE, fontSize: 38 }}>Sté Électra</span></div>
      <div style={{ position: "absolute", right: 84, top: 66, textAlign: "right" }}><div style={{ ...TITRE, fontSize: 54 }}>Facture</div></div>
      <div style={{ position: "absolute", left: 72, top: 176, fontSize: 23, lineHeight: 1.5, color: doux }}>Matériel électrique<br />Service comptabilité clients</div>
      <div style={{ position: "absolute", left: 600, top: 236, width: 236 }}><div style={{ fontSize: 22, color: doux, fontWeight: 500 }}>Numéro</div><div style={{ ...TITRE, fontSize: 42, marginTop: 2 }}>8841</div></div>
      <div style={{ position: "absolute", left: 64, right: 64, top: 356, height: 156, borderRadius: 20, background: "#f7f7f8", display: "grid", gridTemplateColumns: "1.15fr 1fr 1fr", alignItems: "center", padding: "0 30px" }}>
        {[["Facturé à", "Votre entreprise", "Dépôt nord"], ["Commande", "BC-0119", "Livrée, BL-0871"], ["Échéance", "30 jours", "Par prélèvement"]].map(([l, v, s], i) => <div key={l} style={{ paddingLeft: i ? 26 : 0, borderLeft: i ? "1.5px solid #e6e6ea" : undefined }}><div style={{ fontSize: 21, fontWeight: 500, color: doux }}>{l}</div><div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.022em", margin: "4px 0 3px" }}>{v}</div><div style={{ fontSize: 21, color: C.gris2 }}>{s}</div></div>)}
      </div>
      <div style={{ position: "absolute", left: 84, right: 84, top: 556, display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 500, color: doux }}><span>Désignation</span><span>Montant</span></div>
      <div style={{ position: "absolute", left: 64, right: 64, top: 596, height: 2, background: "#dcdce1" }} />
      {([["Disjoncteur 16 A", "480,00"], ["Gaine ICTA 20, couronne 100 m", "360,00"], ["Port", "20,40"]] as const).map(([g, m], i) => <React.Fragment key={g}><div style={{ position: "absolute", left: 84, right: 84, top: 612 + i * 40, height: 36, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#3f3e45", letterSpacing: "-0.015em" }}><span>{g}</span><Montant valeur={m} unite="€" taille={26} graisse={500} /></div></React.Fragment>)}
      {ligne(743, "Hors taxes", "860,40")}{ligne(809, "TVA 20 %", "172,08")}
      <div style={{ position: "absolute", left: 64, right: 64, top: 878, height: 92, borderRadius: 16, boxShadow: `inset 0 0 0 2px ${filet}` }} />{ligne(893, "Toutes taxes", "1 032,48", true)}
      <div style={{ position: "absolute", left: 84, right: 84, top: 1012, fontSize: 22, lineHeight: 1.55, color: doux }}>Règlement par prélèvement à l’échéance.<br />Merci de rappeler le numéro 8841 dans votre courrier.</div>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 96, height: 2, background: filet }} />
      <div style={{ position: "absolute", left: 84, right: 84, bottom: 48, display: "flex", justifyContent: "space-between", fontSize: 21, color: "#a9a8af" }}><span>Sté Électra</span><span>Page 1 sur 1</span></div>
    </div>
  );
};

/** ─────────── LA FICHE LUE : chaque valeur arrive de la facture, par la droite, et prend la place de son squelette. ─────────── */
export const FicheLue: React.FC<{ de: number; lu: readonly number[]; fini: number }> = ({ de, lu, fini }) => {
  const f = useF(), L: [React.ReactNode, Ton, string, React.ReactNode][] = [[<Zap key="z" size={24} fill="#fff" strokeWidth={0} />, "ambre", "Fournisseur", "Sté Électra"], [<FileText key="f" size={25} />, "noir", "Numéro", "8841"], [<ReceiptEuro key="r" size={25} />, "bleu", "Hors taxes", <Montant key="h" valeur="860,40" unite="€" taille={33} />], [<Landmark key="l" size={25} />, "violet", "TVA 20 %", <Montant key="t" valeur="172,08" unite="€" taille={33} />], [<Check key="c" size={27} strokeWidth={3.2} />, "rouge", "Toutes taxes", <Montant key="m" valeur="1 032,48" unite="€" taille={40} graisse={700} />]], k = p(f, fini, 9), arr = p(f, de, ms(420));
  return (
    <div style={{ transform: `translateX(${(1 - arr) * -90}px)`, opacity: Math.min(1, arr * 2) }}><Feuille w={640} r={34}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "30px 36px 24px" }}><span style={{ ...TITRE, fontSize: 42 }}>Facture reçue</span><span style={{ position: "relative", width: 160, height: 44 }}><span style={{ position: "absolute", right: 0, opacity: 1 - k }}><Etat ton="bleu" taille={23}>Lecture</Etat></span><span style={{ position: "absolute", right: 0, opacity: k, transform: `scale(${mix(0.8, 1, k)})` }}><Etat ton="vert" taille={23}>Contrôlée</Etat></span></span></div>
      {L.map(([ic, ton, n, v], i) => { const d = lu[i] + ms(150), t = p(f, d, ms(430)), g = (x: number) => (1 - p(x, d, ms(430))) * 330, fort = i === 4; return (
        <div key={n} style={{ position: "relative", height: fort ? 98 : 80, margin: "0 36px", boxShadow: `inset 0 1.5px 0 ${filet}`, display: "flex", alignItems: "center", gap: 18 }}>
          <Puce taille={48} ton={ton}>{ic}</Puce><span style={{ flex: 1, fontSize: 27, fontWeight: 500, color: "#5b5a62", letterSpacing: "-0.02em" }}>{n}</span>
          {f < d + 6 ? <span style={{ position: "absolute", right: 0, top: "50%", marginTop: -13, width: 150 - i * 6, height: 26, borderRadius: 13, background: "#eeeef1", opacity: 1 - p(f, d, 5) }} /> : null}
          {f > d ? <FlouMouvement vx={vitesse(g, f)} style={{ opacity: Math.min(1, t * 3), transform: `translateX(${g(f)}px)`, fontSize: 33, fontWeight: 600, letterSpacing: "-0.024em" }}>{v}</FlouMouvement> : null}
        </div>); })}
      <div style={{ height: 82, padding: "0 36px", background: melange("#f7f7f8", "#e9f7ef", k), display: "flex", alignItems: "center", gap: 16, fontSize: 25, fontWeight: 500, color: melange("#8d8c93", "#177a4b", k) }}><Coche t={p(f, fini, 10)} taille={36} couleur="#1f8a57" rond />Le total correspond à la commande.</div>
    </Feuille></div>
  );
};

/** ─────────── LE RELEVÉ : la banque à gauche, les pièces à droite, en désordre. Chaque pièce rejoint son mouvement et s'y accroche. ─────────── */
const BANQUE: [string, string, React.ReactNode, Ton][] = [["VIR ATELIER BERTIN", "+1 240,00", <Landmark key="a" size={25} />, "vert"], ["VIR MENUISERIE ROUX", "+3 860,40", <Landmark key="b" size={25} />, "vert"], ["PRLV STÉ ÉLECTRA", "−1 032,48", <Zap key="c" size={24} fill="#fff" strokeWidth={0} />, "ambre"], ["VIR LEMAIRE SAS", "+684,00", <Landmark key="d" size={25} />, "vert"], ["CB CARBURANT", "−86,40", <CreditCard key="e" size={24} />, "gris"]];
const PIECES: [string, string, number, string][] = [["F-2048", "Atelier Bertin", 2, "1 240,00"], ["F-2049", "Menuiserie Roux", 0, "3 860,40"], ["8841", "Sté Électra", 3, "1 032,48"], ["F-2044", "Lemaire SAS", 1, "684,00"], ["Note de frais", "Carburant", 4, "86,40"]];
/** Les trois premières lignes sont rapprochées, les deux dernières proposées : elles attendent un accord. [trait, fond] */
const lie = (i: number) => (i < 3 ? ["#1f8a57", "#eef8f2"] : ["#d48a1c", "#fef8ec"]);
export const RELEVE = { w: 1180, h: 806, y0: 196, pas: 118 };
export const Releve: React.FC<{ de: number; liens: readonly number[]; accueil?: number; fini: number }> = ({ de, liens, accueil = de, fini }) => {
  const f = useF(), n = liens.slice(0, 3).filter((l) => f >= l + 6).length, k = p(f, fini, 9);
  return (
    <Feuille w={RELEVE.w} h={RELEVE.h}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "34px 44px 0" }}><Puce taille={68} ton="vert"><Landmark size={36} /></Puce><span style={{ flex: 1 }}><span style={{ ...TITRE, display: "block", fontSize: 46 }}>Relevé de novembre</span></span><span style={{ position: "relative", width: 230, height: 46 }}><span style={{ position: "absolute", right: 0, opacity: 1 - k }}><Etat ton="bleu" taille={24}>{n} sur 5</Etat></span><span style={{ position: "absolute", right: 0, opacity: k }}><Etat ton="ambre" taille={24}>2 à confirmer</Etat></span></span></div>
      <div style={{ position: "absolute", left: 44, right: 44, top: 142, display: "flex", fontSize: 24, fontWeight: 500, color: doux }}><span style={{ width: 578 }}>Banque</span><span>Pièces</span></div>
      {BANQUE.map(([l, m, ic, ton], i) => { const t = p(f, de + i * 2, 11), u = p(f, liens[i] + 4, 9), y = RELEVE.y0 + i * RELEVE.pas; return (
        <div key={l} style={{ position: "absolute", left: 34, top: y, width: 566, height: 98 }}>
          <Fantome t={t} formes={[[18, 24, 50, 50], [88, 38, 230, 22], [-24, 36, 120, 26]]} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: melange("#ffffff", lie(i)[1], u), boxShadow: u > 0.02 ? `inset 0 0 0 2px ${alpha(lie(i)[0], 0.3 * u)}` : OMBRE.case, display: "flex", alignItems: "center", gap: 18, padding: "0 26px 0 22px", opacity: t }}><Puce taille={50} ton={ton}>{ic}</Puce><span style={{ flex: 1, fontSize: 25, fontWeight: 600, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>{l}</span><Montant valeur={m} unite="€" taille={29} couleur={m[0] === "+" ? "#157a49" : C.encre} doux={m[0] === "+" ? "#7bb597" : undefined} /></div>
        </div>); })}
      {PIECES.map(([r, c, place, m], i) => { const t = p(f, (i === 2 ? accueil : de + 4 + place * 2), 11), g = p(f, liens[i], ms(400), E.milieu), u = p(f, liens[i] + 9, 7), y = mix(RELEVE.y0 + place * RELEVE.pas, RELEVE.y0 + i * RELEVE.pas, g), arc = Math.sin(g * Math.PI), vy = vitesse((x) => mix(place, i, p(x, liens[i], ms(400), E.milieu)) * RELEVE.pas, f); return (
        <FlouMouvement key={r} vy={vy} style={{ position: "absolute", left: mix(620, 598, g) + 18 * arc, top: y, width: mix(526, 548, g), height: 98, zIndex: g > 0 && g < 1 ? 5 : 1 }}>
          {i === 2 ? null : <Fantome t={t} formes={[[24, 38, 190, 22], [-24, 36, 110, 26]]} />}
          <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: melange("#ffffff", lie(i)[1], u), boxShadow: u > 0.02 ? `inset 0 0 0 2px ${alpha(lie(i)[0], 0.3 * u)}` : arc > 0.05 ? OMBRE.carte : OMBRE.case, display: "flex", alignItems: "center", gap: 18, padding: "0 28px", opacity: t }}>
            <FileText size={30} color={melange("#a3a2a9", lie(i)[0], u)} strokeWidth={2.1} /><span style={{ flex: 1, whiteSpace: "nowrap" }}><span style={{ display: "block", fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{r}</span><span style={{ fontSize: 22, color: doux }}>{c}</span></span>{i > 2 && u > 0 ? <span style={{ opacity: u, transform: `translateX(${(1 - u) * 14}px)` }}><Etat ton="ambre" taille={21}>Proposée</Etat></span> : null}<Montant valeur={m} unite="€" taille={27} couleur="#55545b" />
          </div>
          {u > 0 ? <div style={{ position: "absolute", left: -21, top: 27, transform: `scale(${mix(0.3, 1, u)})`, opacity: Math.min(1, u * 2) }}>{i > 2 ? <span style={{ width: 42, height: 42, borderRadius: 21, background: "#fff", boxShadow: "inset 0 0 0 3px #e39a2e", display: "grid", placeItems: "center" }}><Clock3 size={24} color="#b8730f" strokeWidth={2.6} /></span> : <Coche t={p(f, liens[i] + 10, 9)} taille={42} couleur="#1f8a57" rond />}</div> : null}
        </FlouMouvement>); })}
    </Feuille>
  );
};
/** Le compteur sous le verbe. */
export const Compte: React.FC<{ de: number; v: number; sur: number; texte: string }> = ({ de, v, sur, texte }) => { const f = useF(), t = p(f, de, 12); return <div style={{ ...base, opacity: t, transform: `translateY(${(1 - t) * 24}px)` }}><Niveau w={430} h={14} v={v / sur} de={de + 4} couleurs={["#3a9e6e", "#157a49"]} /><div style={{ marginTop: 18, fontSize: 29, fontWeight: 500, color: C.gris2 }}><b style={{ color: C.encre, fontWeight: 600 }}>{Math.round(v)}</b> {texte}</div></div>; };

/** ─────────── LA LETTRE : la demande reçue, puis la réponse qui s'écrit. `ecrit` : nombre de signes déjà posés. `jour` : le mot que l'on corrige. ─────────── */
export const LETTRE = ["Bonjour,", "Voici notre proposition pour vos 40 prises. Nous pouvons passer ", " à 9 h pour la pose.", "Bien à vous,"];
export const LONG = LETTRE.join("").length + 5;
const Barre: React.FC<{ visible?: boolean }> = ({ visible = true }) => { const f = useF(), a = useCharte().accent; return <span style={{ display: "inline-block", width: 4, height: "1.02em", margin: "0 -2px -0.16em 0", borderRadius: 3, background: a, opacity: visible && f % 16 < 11 ? 1 : 0 }} />; };
export const Reponse: React.FC<{ ecrit: number; jour?: React.ReactNode; taille?: number; barre?: boolean }> = ({ ecrit, jour = "mardi", taille = 32, barre }) => {
  const [a, b, c, d] = LETTRE, r = (s: string, n: number) => s.slice(0, Math.max(0, n)); let n = ecrit; const A = r(a, n), na = n; n -= a.length; const B = r(b, n), nb = n; n -= b.length; const J = n > 0, nj = n; n -= 5; const Cc = r(c, n), nc = n; n -= c.length; const D = r(d, n);
  const fin = <Barre visible={barre} />;
  return <div style={{ fontFamily: CARTE, fontSize: taille, lineHeight: 1.5, letterSpacing: "-0.014em", color: "#2b2a30" }}><div>{A}{barre && na <= a.length ? fin : null}</div><div style={{ marginTop: taille * 0.4 }}>{B}{J ? (typeof jour === "string" ? jour.slice(0, Math.max(0, nj)) : jour) : null}{Cc}{barre && nb > 0 && nc <= c.length ? fin : null}</div><div style={{ marginTop: taille * 0.4 }}>{D}{barre && n > 0 ? fin : null}</div></div>;
};
export const Piece: React.FC<{ t?: number; nom: string; taille?: number }> = ({ t = 1, nom, taille = 26 }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 12, height: taille * 2.1, padding: `0 ${taille * 0.8}px 0 ${taille * 0.5}px`, borderRadius: taille * 0.62, background: "#fff", boxShadow: OMBRE.case, fontSize: taille, fontWeight: 600, letterSpacing: "-0.02em", opacity: t, transform: `translateY(${(1 - t) * 22}px) scale(${mix(0.92, 1, t)})` }}><Puce taille={taille * 1.3} ton="rouge"><FileText size={taille * 0.75} /></Puce>{nom}<Paperclip size={taille * 0.82} color="#a3a2a9" /></span>;
export const COURRIER = { w: 940, h: 880 };
export const Courrier: React.FC<{ de: number; ecrit: number; joint: number; fini: number }> = ({ de, ecrit, joint, fini }) => {
  const f = useF(), t = p(f, de, 11), k = p(f, fini, 9), o = p(f, de + 4, 11);
  return (
    <Feuille w={COURRIER.w} h={COURRIER.h}>
      <div style={{ position: "relative", height: 236, background: "linear-gradient(180deg,#f6f6f8,#f3f3f5)", boxShadow: "inset 0 -1.5px 0 #e9e9ed" }}>
        <Fantome t={t} formes={[[40, 34, 60, 60], [122, 40, 260, 24], [122, 76, 190, 18], [122, 128, 560, 62]]} />
        <div style={{ opacity: t }}><div style={{ position: "absolute", left: 40, top: 34 }}><Initiales nom="Atelier Bertin" taille={62} k={0} rond /></div><div style={{ position: "absolute", left: 122, top: 34, right: 40, display: "flex", justifyContent: "space-between" }}><span><span style={{ display: "block", fontSize: 29, fontWeight: 600, letterSpacing: "-0.022em" }}>Demande de devis</span><span style={{ fontSize: 22, color: doux }}>Atelier Bertin</span></span><span style={{ fontSize: 23, color: doux, marginTop: 4 }}>Hier, 21 h 04</span></div>
          <div style={{ position: "absolute", left: 122, top: 122, padding: "17px 26px 18px", borderRadius: "10px 26px 26px 26px", background: "#fff", boxShadow: OMBRE.case, fontSize: 27, letterSpacing: "-0.016em", whiteSpace: "nowrap" }}>Pouvez-vous me faire un devis pour 40 prises ?</div></div>
      </div>
      <div style={{ padding: "26px 40px 0", opacity: o }}>
        {([["À", <span key="a" style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 46, padding: "0 18px 0 8px", borderRadius: 23, background: "#eef3fe", color: "#2456b8", fontWeight: 600 }}><Initiales nom="Atelier Bertin" taille={32} rond />Atelier Bertin</span>], ["Objet", <span key="o" style={{ fontWeight: 600, color: C.encre }}>Votre devis pour 40 prises</span>]] as const).map(([g, v]) => <div key={g} style={{ display: "flex", alignItems: "center", height: 66, gap: 20, fontSize: 26, letterSpacing: "-0.018em", boxShadow: "inset 0 -1.5px 0 #efeff2" }}><span style={{ width: 74, color: doux }}>{g}</span>{v}</div>)}
        <div style={{ marginTop: 26, height: 286 }}><Reponse ecrit={ecrit} barre={f < fini} taille={36} /></div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 34, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Piece t={p(f, joint, 11)} nom="Devis D-0314" /><span style={{ position: "relative", width: 260, height: 50 }}><span style={{ position: "absolute", right: 0, opacity: 1 - k }}><Etat ton="gris" taille={24}>Rédaction</Etat></span><span style={{ position: "absolute", right: 0, opacity: k, transform: `scale(${mix(0.85, 1, k)})` }}><Etat ton="vert" taille={24}>Réponse rédigée</Etat></span></span></div>
    </Feuille>
  );
};
/** Les demandes de la nuit : celle que l'on écrit, et les deux autres. */
export const Demandes: React.FC<{ de: number; faites: readonly number[] }> = ({ de, faites }) => {
  const f = useF(), t = p(f, de, 13), L = [["Atelier Bertin", "Devis pour 40 prises", 0], ["Deux autres demandes", "Prix et délais", 3]] as const;
  return <div style={{ opacity: t, transform: `translateY(${(1 - t) * 40}px)` }}><Feuille w={610} r={32}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 34px 20px" }}><span style={{ ...TITRE, fontSize: 38 }}>Demandes clients</span><Montant valeur="3" taille={40} graisse={700} /></div>
    {L.map(([n, s, k], i) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 18, height: 100, margin: "0 34px", boxShadow: `inset 0 1.5px 0 ${filet}` }}>{i ? <Puce taille={56} ton="gris"><Users size={29} /></Puce> : <Initiales nom={n} taille={56} k={k} />}<span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 28, fontWeight: 600, letterSpacing: "-0.022em", lineHeight: 1.2 }}>{n}</span><span style={{ fontSize: 23, color: doux }}>{s}</span></span><Avancee debut={de + 6} fin={faites[i]} taille={44} /></div>)}
  </Feuille></div>;
};
export const Vignette: React.FC<{ w?: number; genre?: number }> = ({ w = 150, genre = 0 }) => { const G = [["#f7b04e", 5], ["#4c8bf5", 4], ["#35a877", 6], ["#f2485c", 5]] as const, [c, n] = G[genre % 4]; return <div style={{ width: w, height: w * 1.3, borderRadius: w * 0.08, background: "linear-gradient(180deg,#fff,#fbfbfc)", boxShadow: "0 0 0 1px rgba(24,24,32,.07), 0 10px 22px -8px rgba(24,24,32,.3)", padding: w * 0.12, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ width: w * 0.2, height: w * 0.2, borderRadius: w * 0.06, background: c }} /><span style={{ width: w * 0.3, height: w * 0.08, borderRadius: 9, background: "#3b3b40", marginTop: w * 0.05 }} /></div>{Array.from({ length: n }, (_, i) => <span key={i} style={{ display: "flex", justifyContent: "space-between", marginTop: i ? w * 0.075 : w * 0.16 }}><span style={{ width: `${[52, 40, 58, 46, 36, 50][i]}%`, height: w * 0.05, borderRadius: 9, background: "#dcdce1" }} /><span style={{ width: "18%", height: w * 0.05, borderRadius: 9, background: i === n - 1 ? "#3b3b40" : "#e7e7ea" }} /></span>)}</div>; };

