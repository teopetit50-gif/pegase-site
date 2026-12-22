import React from "react";
import { ArrowUp, Building2, ChevronDown, FileText, Landmark, PackageCheck, PenLine, Plus, ScanLine } from "lucide-react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { E, amorti, mix, ms, p, useF } from "../../kit/theme";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { Arc, Balaye, CHIF, Coche10, halo, Lettres, lin, Lueur, mel, T, UI, VerreNuit } from "./Pieces";

/* ───────── 232-296 · « Omega vous en enlève. » ───────── */
const OUVRE = 283, PH = "Omega vous en enlève.";
export const Enleve: React.FC = () => {
  const f = useF(), k = p(f, OUVRE, 11, E.chute), m = p(f, OUVRE + 5, 6, lin), r = m * 60;
  if (f >= OUVRE + 11) return null;
  const masque = m > 0 ? `linear-gradient(90deg,#000 ${50 - r - 12}%,transparent ${50 - r}%,transparent ${50 + r}%,#000 ${50 + r + 12}%)` : undefined;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${1 + (f - 232) * 0.0014})`, maskImage: masque, WebkitMaskImage: masque }}>
      <div style={{ filter: halo(0.8) }}>
        <Lettres texte={PH} taille={166} style={{ color: "#fff" }} pose={(i, n) => {
          /* les lettres ne viennent pas dans l'ordre : trois vagues entrelacées, comme des reflets qui se rassemblent */
          const d = 231.5 + (i % 3) * 2.1 + i * 0.32, t = f <= d ? 0 : 1 - Math.exp(-(f - d) / 3.6), o = p(f, d, 2.6, lin), c = p(f, d + 4, 8, E.doux);
          const vague = Math.sin(i * 0.82 + (f - 232) * 0.13) * 13 * Math.exp(-(f - d) / 15);
          const cote = i < 10 ? -1 : 1, ecart = cote * k * (150 + Math.abs(i - 10) * 26);
          return { color: mel(T.turqVif, "#ffffff", c), opacity: o, filter: o < 1 ? `blur(${(1 - o) * 10}px)` : undefined, transform: `translate(${ecart}px, ${(1 - t) * (96 + (i % 4) * 26) + vague}px) rotate(${(1 - t) * (i % 2 ? 7 : -7)}deg)` };
        }} />
      </div>
    </AbsoluteFill>
  );
};

/* ───────── 288-345 · la même carte, blanche : le champ de saisie ───────── */
export const MACRO = 345, FRAPPE = 316, DEMANDE = "Préparez la journée de demain.";
const W = 1300, H = 372;
/** Combien de lettres sont tapées : la cadence respire, un temps d'arrêt après chaque mot. */
const TEMPS = (() => { let t = FRAPPE; return [...DEMANDE].map((ch, i) => { const d = t; t += (t < MACRO ? 1.55 : 2.35) + (ch === " " ? 0.9 : 0) + ((i * 7) % 3) * 0.28; return d; }); })();
export const FIN_FRAPPE = TEMPS[TEMPS.length - 1];
const tapees = (f: number) => TEMPS.filter((t) => t <= f).length;
export const Champ: React.FC = () => {
  const f = useF(), d = 288, l = (q: number) => mix(W * 0.2, W, amorti(q, d, ms(125))), h = mix(H * 0.72, H, amorti(f, d, ms(95))), w = l(f), v = vitesse(l, f) / 2;
  const b = p(f, d + 1, 14, lin) * 1.7, c = p(f, d + 6, 12, E.jet), masque = c < 1 ? `linear-gradient(90deg,#000 ${c * 135 - 35}%,transparent ${c * 135}%)` : undefined;
  const n = tapees(f), z = p(f, MACRO - 8, 8, E.chute), s = 1 + (f - d) * 0.0012 + z * 0.5, env = p(f, d + 9, 6, E.jet);
  return (
    <AbsoluteFill style={{ transformOrigin: "600px 470px", transform: `scale(${s})` }}>
      <FlouMouvement vx={v * 0.8} style={{ position: "absolute", left: 960 - w / 2, top: 540 - h / 2, width: w, height: h, opacity: p(f, d, 1.5, lin) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 52, background: `linear-gradient(90deg,#fff ${b * 100 - 80}%,${mel("#ffffff", T.turqClair, 0.55)} ${b * 100}%)`, boxShadow: "0 0 0 4px rgba(150,172,174,.62), 0 0 0 5px rgba(255,255,255,.14), 0 0 90px rgba(63,227,221,.16), 0 50px 110px -34px rgba(0,0,0,.75), inset 0 -2px 0 rgba(8,40,42,.05)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "50%", top: "50%", width: W, height: H, transform: "translate(-50%,-50%)", maskImage: masque, WebkitMaskImage: masque }}>
            <div style={{ ...UI, position: "absolute", left: 62, top: 54, fontSize: 56, fontWeight: 430, letterSpacing: "-0.03em", color: T.encre, display: "flex", alignItems: "center", height: 72 }}>
              {n > 0 ? <span style={{ whiteSpace: "pre" }}>{DEMANDE.slice(0, n)}</span> : null}
              <span style={{ width: 4, height: 66, borderRadius: 3, background: T.encre, marginLeft: 3, opacity: n > 0 || Math.floor((f - d) / 7) % 2 === 0 ? 1 : 0 }} />
              {n === 0 ? <span style={{ color: "#a3a3a8", marginLeft: 6 }}>Que faut-il préparer ?</span> : null}
            </div>
            <div style={{ position: "absolute", left: 46, right: 46, bottom: 42, display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ width: 90, height: 90, borderRadius: 50, display: "grid", placeItems: "center", boxShadow: "inset 0 0 0 2.5px #e6e6e8", color: "#1b1b1d" }}><Plus size={40} strokeWidth={1.7} /></span>
              <span style={{ ...UI, height: 90, borderRadius: 50, padding: "0 36px 0 28px", display: "flex", alignItems: "center", gap: 18, background: "#f2f2f3", fontSize: 40, fontWeight: 480, color: T.encre }}><Img src={staticFile("logo/omega-noir.png")} style={{ width: 46, height: 46 }} />Omega</span>
              <span style={{ ...UI, height: 90, display: "flex", alignItems: "center", gap: 14, marginLeft: 16, fontSize: 36, fontWeight: 440, color: "#85858b" }}><Building2 size={36} strokeWidth={1.7} />Tous les services<ChevronDown size={30} strokeWidth={1.9} /></span>
              <span style={{ marginLeft: "auto", width: 90, height: 90, borderRadius: 50, background: n > 0 ? "linear-gradient(180deg,#2b2b2e,#070708)" : "#c9cbcd", display: "grid", placeItems: "center", color: "#fff", transform: `scale(${env})`, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,.22)" }}><ArrowUp size={44} strokeWidth={2} /></span>
            </div>
          </div>
        </div>
      </FlouMouvement>
    </AbsoluteFill>
  );
};

/* ───────── 345-420 · la saisie en macro ───────── */
export const TRAVAIL = 420;
export const Macro: React.FC = () => {
  const f = useF(), n = tapees(f), txt = DEMANDE.slice(0, n), der = TEMPS[Math.max(0, n - 1)] ?? 0;
  const arr = 1 - 0.2 * Math.exp(-(f - MACRO + 1) / ms(250)); /* elle continue de grossir après la coupe */
  /* la caméra suit le curseur : il avance vers la droite pendant la frappe, puis tout file vers la gauche */
  const bord = mix(1330, 1610, p(f, MACRO, FIN_FRAPPE - MACRO + 6, E.doux)), fuite = (q: number) => -1500 * Math.max(0, (q - TRAVAIL + 9) / 9) ** 3, v = f > TRAVAIL - 9 ? vitesse(fuite, f) : 0;
  const pousse = Math.exp(-Math.max(0, f - der) / 1.6) * 7, fini = p(f, FIN_FRAPPE + 1, 16, E.doux);
  const T0 = 246, encre = `linear-gradient(270deg,${mel("#34dfd9", T.encre, fini)} 0,${mel(T.turq, T.encre, fini)} ${T0 * 1.1}px,${mel("#0c4f50", T.encre, fini)} ${T0 * 2.2}px,${T.encre} ${T0 * 3.4}px)`;
  const ligne = (flou: boolean) => (
    <span aria-hidden={flou} style={{ ...UI, position: "absolute", right: 0, top: 0, fontSize: T0, fontWeight: 440, letterSpacing: "-0.042em", lineHeight: `${T0 * 1.3}px`, whiteSpace: "pre", padding: "0 0.05em 0 0.1em", backgroundImage: encre, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: flou ? "blur(13px)" : undefined }}>{txt}</span>
  );
  const g0 = 600 + 1100 * (1 - 1 / arr), net = `linear-gradient(90deg,transparent ${g0 + 10}px,#000 ${g0 + 430}px)`, trouble = `linear-gradient(90deg,#000 ${g0 + 40}px,transparent ${g0 + 430}px)`;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 100% at 60% 40%,#fbfaf8,#f7f5f2)", overflow: "hidden" }}>
      <FlouMouvement vx={v} style={{ position: "absolute", inset: 0, transform: `translateX(${fuite(f)}px)` }}>
        <AbsoluteFill style={{ transformOrigin: "1100px 540px", transform: `scale(${arr * (1 + (f - MACRO) * 0.0009)})` }}>
          {[net, trouble].map((m, i) => <AbsoluteFill key={i} style={{ left: -600, width: 2520, paddingLeft: 600, boxSizing: "border-box", maskImage: v ? undefined : m, WebkitMaskImage: v ? undefined : m, opacity: v && i ? 0 : 1 }}><div style={{ position: "absolute", left: 600 + bord - pousse, top: 540 - T0 * 0.68, width: 0 }}>{ligne(i === 1)}</div></AbsoluteFill>)}
          <div style={{ position: "absolute", left: bord - pousse + 14, top: 540 - 146, width: 15, height: 284, borderRadius: 4, background: `linear-gradient(180deg,${T.turqClair},${T.turqVif})`, opacity: f < FIN_FRAPPE + 5 || Math.floor((f - FIN_FRAPPE - 5) / 6) % 2 === 1 ? 1 : 0.12 }} />
        </AbsoluteFill>
      </FlouMouvement>
    </AbsoluteFill>
  );
};

/* ───────── 420-560 · le travail ───────── */
const VERBES = [
  { I: ScanLine, v: "Lire", r: " les factures reçues.", d: "12 factures fournisseurs" },
  { I: Landmark, v: "Rapprocher", r: " la banque.", d: "3 mouvements du compte courant" },
  { I: PackageCheck, v: "Vérifier", r: " les stocks.", d: "2 dépôts" },
  { I: PenLine, v: "Rédiger", r: " les réponses.", d: "3 demandes de clients" },
];
export const PAS_E = 31, E0 = 428, debutE = (k: number) => E0 + k * PAS_E, FIN_E = E0 + 4 * PAS_E; /* 552 */
const etiq: React.CSSProperties = { ...UI, fontSize: 30, fontWeight: 440, color: "rgba(255,255,255,.56)" };
const val: React.CSSProperties = { ...UI, fontSize: 42, fontWeight: 500, letterSpacing: "-0.03em", color: "#fff", fontFeatureSettings: CHIF };
const filet = "1.6px solid rgba(255,255,255,.11)";
const LC = 850;
const Tete: React.FC<{ I: React.FC<{ size?: number; strokeWidth?: number; color?: string }>; titre: string; sous: string; fait: number; etat: string }> = ({ I, titre, sous, fait, etat }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "36px 42px 30px" }}>
    <span style={{ width: 74, height: 74, borderRadius: 22, display: "grid", placeItems: "center", background: "linear-gradient(200deg,rgba(255,255,255,.24),rgba(255,255,255,.08))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.2)" }}><I size={38} strokeWidth={1.7} color="#fff" /></span>
    <span><span style={{ ...val, display: "block", lineHeight: 1.12 }}>{titre}</span><span style={{ ...etiq, display: "block" }}>{sous}</span></span>
    <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
      <span style={{ ...etiq, color: mel("#8fa3a3", T.turqVif, fait) }}>{fait > 0.4 ? etat : "En cours"}</span>
      {fait > 0.02 ? <Coche10 t={fait} taille={42} /> : <Arc taille={36} />}
    </span>
  </div>
);
/** 1 · la facture se lit : un trait turquoise descend, chaque valeur s'allume à son passage. */
const Facture: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), t = p(f, d + 2, 16, E.doux), y = 150 + t * 330, L = [["Hors taxes", "860,40 €"], ["TVA 20 %", "172,08 €"], ["Toutes taxes", "1 032,48 €"]];
  return (
    <VerreNuit w={LC} h={496} r={44} v={0.1}>
      <Tete I={FileText} titre="Facture 8841" sous="Sté Électra" fait={p(f, d + 17, 7, lin)} etat="Lue" />
      {L.map(([a, b], i) => { const o = p(t, 0.2 + i * 0.27, 0.14, lin), fin = i === 2; return <div key={a} style={{ margin: "0 42px", height: 106, borderTop: filet, display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ ...etiq, fontSize: 36, color: fin ? "#fff" : etiq.color }}>{a}</span><span style={{ ...val, fontWeight: fin ? 620 : 480, color: mel("#4d5f61", mel("#ffffff", T.turqVif, 1 - p(t, 0.34 + i * 0.27, 0.3, lin)), o), filter: o < 1 ? `blur(${(1 - o) * 5}px)` : undefined }}>{b}</span></div>; })}
      {t > 0 && t < 1 ? <><div style={{ position: "absolute", left: 0, right: 0, top: y - 90, height: 90, background: "linear-gradient(180deg,transparent,rgba(63,227,221,.17))" }} /><div style={{ position: "absolute", left: 0, right: 0, top: y, height: 3, background: `linear-gradient(90deg,transparent,${T.turqVif} 12%,${T.turqVif} 88%,transparent)`, boxShadow: `0 0 22px ${T.turqVif}` }} /></> : null}
    </VerreNuit>
  );
};
/** 2 · le virement rejoint sa facture. */
const Banque: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), P = [["Menuiserie Roux", "Virement", "F-2049", "3 860,40 €"], ["Atelier Bertin", "Virement", "F-2048", "1 240,00 €"]];
  return (
    <VerreNuit w={LC} h={500} r={44} v={0.1}>
      <Tete I={Landmark} titre="Compte courant" sous="Virements reçus" fait={p(f, d + 15, 7, lin)} etat="Rapproché" />
      {P.map(([nom, a, ref, m], i) => {
        const q = d + 2 + i * 5, g = p(f, q, 10, E.milieu), ok = p(f, q + 8, 6, lin), ec = (1 - g) * 30;
        const bloc = (x: number, h: React.ReactNode, b: React.ReactNode, dr?: boolean) => <span style={{ flex: 1, height: 144, borderRadius: 28, padding: "0 28px", boxSizing: "border-box", background: `rgba(${Math.round(mix(255, 63, ok))},${Math.round(mix(255, 227, ok))},${Math.round(mix(255, 221, ok))},${0.07 + 0.07 * ok})`, boxShadow: `inset 0 0 0 1.6px rgba(${Math.round(mix(255, 63, ok))},227,221,${0.12 + 0.34 * ok})`, transform: `translateX(${x}px)`, display: "flex", flexDirection: "column", justifyContent: "center", gap: 5, textAlign: dr ? "right" : "left" }}>{h}{b}</span>;
        return (
          <div key={nom} style={{ position: "relative", margin: `${i ? 18 : 4}px 34px 0`, display: "flex", gap: 14 }}>
            {bloc(-ec, <span style={{ ...etiq, fontSize: 28 }}>{nom}</span>, <span style={{ ...val, fontSize: 40 }}>+{m}</span>)}
            {bloc(ec, <span style={{ ...etiq, fontSize: 28 }}>Facture {ref}</span>, <span style={{ ...val, fontSize: 40 }}>{m}</span>, true)}
            <span aria-label={a} style={{ position: "absolute", left: "50%", top: "50%", width: 54, height: 54, marginLeft: -27, marginTop: -27, borderRadius: 40, background: "#0b1a1b", display: "grid", placeItems: "center", transform: `scale(${p(f, q + 7, 5, E.jet)})`, boxShadow: "0 0 0 2px rgba(63,227,221,.5)" }}><Coche10 t={p(f, q + 7, 8, lin)} taille={40} /></span>
          </div>
        );
      })}
    </VerreNuit>
  );
};
/** 3 · les niveaux se remplissent ; celui qui passe sous son seuil est repéré. */
const Stock: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), A: [string, string, number, number][] = [["Câble 2,5 mm²", "340 m", 0.82, 0.35], ["Disjoncteur 16 A", "12", 0.16, 0.38], ["Gaine ICTA 20", "150 m", 0.6, 0.3]];
  return (
    <VerreNuit w={LC} h={510} r={44} v={0.1}>
      <Tete I={PackageCheck} titre="Stocks" sous="2 dépôts" fait={p(f, d + 16, 7, lin)} etat="Vérifiés" />
      {A.map(([n, q, v, s], i) => {
        const t = p(f, d + 3 + i * 3.2, 14, E.arrivee), bas = v < s, al = bas ? p(f, d + 13, 6, lin) : 0, c = bas ? mel("#2fc9c4", "#ffb35c", al) : "#2fc9c4";
        return (
          <div key={n} style={{ margin: "0 42px", height: 112, borderTop: filet, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}><span style={{ ...etiq, fontSize: 36, color: "#fff" }}>{n}</span><span style={{ display: "flex", gap: 18, alignItems: "baseline" }}>{bas ? <span style={{ ...etiq, color: "#ffb35c", opacity: al }}>À commander</span> : null}<span style={{ ...val, fontSize: 36 }}>{q}</span></span></div>
            <div style={{ position: "relative", height: 10, borderRadius: 6, background: "rgba(255,255,255,.12)" }}><div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${v * t * 100}%`, borderRadius: 6, background: `linear-gradient(90deg,${mel("#0a6f6e", c, bas ? al : 0.2)},${c})`, boxShadow: `0 0 18px ${bas ? "rgba(255,179,92,.35)" : "rgba(63,227,221,.35)"}` }} /><div style={{ position: "absolute", left: `${s * 100}%`, top: -7, width: 3, height: 24, borderRadius: 2, background: "rgba(255,255,255,.62)" }} /></div>
          </div>
        );
      })}
    </VerreNuit>
  );
};
/** 4 · la réponse s'écrit sous la demande. */
const REP = "Bonjour, voici notre proposition\npour vos 40 prises.";
const Reponse: React.FC<{ d: number }> = ({ d }) => {
  const f = useF(), n = Math.round(p(f, d + 5, 17, lin) * REP.length), fini = p(f, d + 22, 8, lin);
  return (
    <VerreNuit w={LC} h={508} r={44} v={0.1}>
      <Tete I={PenLine} titre="Demande de devis" sous="Reçue hier à 21 h 04" fait={fini} etat="Rédigée" />
      <div style={{ ...UI, margin: "2px 42px 0", padding: "0 0 0 24px", borderLeft: "4px solid rgba(255,255,255,.22)", fontSize: 34, fontWeight: 430, lineHeight: 1.36, color: "rgba(255,255,255,.6)" }}>« Pouvez-vous me faire un devis<br />pour 40 prises ? »</div>
      <div style={{ ...UI, position: "absolute", left: 34, right: 34, bottom: 34, height: 178, borderRadius: 28, background: "#fdfdfc", color: T.encre, padding: "34px 34px", boxSizing: "border-box", fontSize: 41, fontWeight: 460, lineHeight: 1.34, letterSpacing: "-0.03em", whiteSpace: "pre", boxShadow: "0 26px 50px -22px rgba(0,0,0,.6)" }}>
        {REP.slice(0, n)}<span style={{ display: "inline-block", width: 3.5, height: 44, marginLeft: 3, verticalAlign: "-8px", background: fini > 0 ? "transparent" : T.turq }} />
      </div>
    </VerreNuit>
  );
};
const CARTES = [Facture, Banque, Stock, Reponse];
/** Où se trouve l'icône de la dernière étape quand la caméra s'arrête : c'est elle qui deviendra le disque. */
export const ICONE = { x: 208, y: 744 };
const PASY = 186, X0 = 176;
const YL = (k: number) => 330 + k * PASY;
/** La caméra descend d'un cran à chaque étape. */
const descente = (f: number) => [1, 2, 3].reduce((s, k) => s + p(f, debutE(k) - 7, 17, E.recul) * [30, 60, 86][k - 1], 0);
export const Travail: React.FC = () => {
  const f = useF(), arr = (q: number) => 620 * Math.exp(-(q - TRAVAIL) / ms(115)), v = -vitesse(arr, f), y = descente(f), part = FIN_E + 1;
  const s = p(f, part, 10, E.chute);
  return (
    <AbsoluteFill>
      <FlouMouvement vx={v} style={{ position: "absolute", inset: 0, transform: `translateX(${arr(f)}px)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, transform: `translateY(${-y}px)` }}>
          <div style={{ ...UI, position: "absolute", left: X0, top: 176, fontSize: 58, fontWeight: 470, letterSpacing: "-0.034em", color: "#fff" }}><Balaye de={TRAVAIL - 6} duree={6} a={debutE(3) - 7} dureeSortie={9}>{DEMANDE}</Balaye></div>
          {VERBES.map((e, k) => {
            const d = debutE(k) - 5; if (f < d) return null;
            const pos = p(f, d + 9, 11, E.doux), bl = p(f, d + 11, 12, lin), fait = k < 3 && f > debutE(k + 1) - 6, dim = fait ? 0.62 : 1, x = (1 - amorti(f, d, 3.4)) * 46 + (1 - pos) * 26;
            return (
              <div key={k} style={{ position: "absolute", left: X0 + x, top: YL(k), display: "flex", alignItems: "flex-start", opacity: mix(1, dim, fait ? p(f, debutE(k + 1) - 6, 12, lin) : 0) }}>
                <span style={{ width: 64, height: 64, display: "grid", placeItems: "center", opacity: p(f, d, 5, lin) * (k === 3 ? (f >= part + 1 ? 0 : 1) : 1 - s) }}><e.I size={50} strokeWidth={1.6} color={mel(T.turqVif, "#ffffff", bl)} /></span>
                <span style={{ marginLeft: 30 }}>
                  <span style={{ ...UI, display: "block", fontSize: 54, fontWeight: 460, letterSpacing: "-0.034em", lineHeight: "64px" }}>
                    <Balaye de={d} duree={10} a={part + k * 0.8} dureeSortie={8} couleur={mel(T.turqVif, "#ffffff", bl)} flou={5}>{e.v}</Balaye><span style={{ whiteSpace: "pre" }}> </span><Balaye de={d + 4} duree={12} a={part + 1.5 + k * 0.8} dureeSortie={8} couleur={mel(T.turqVif, "#b4bcbd", bl)} flou={5}>{e.r.trim()}</Balaye>
                  </span>
                  <span style={{ ...UI, display: "block", marginTop: 6, fontSize: 34, fontWeight: 430, lineHeight: "44px" }}><Balaye de={d + 8} duree={11} a={part + 1 + k * 0.8} dureeSortie={7} couleur="#7e8a8c" flou={3}>{e.d}</Balaye></span>
                </span>
              </div>
            );
          })}
          {f > E0 + 6 && f < part + 6 ? (() => { const k = Math.min(3, Math.floor((f - E0 + 5) / PAS_E)), yy = YL(k) + 146 , o = p(f, debutE(k) + 4, 6, lin) * (1 - p(f, k < 3 ? debutE(k + 1) - 9 : part - 4, 4, lin)); return <div style={{ position: "absolute", left: X0 + 14, top: yy, display: "flex", alignItems: "center", gap: 40, opacity: o }}><Arc taille={34} couleur="#ffffff" opacite={0.6} /><Lueur style={{ ...UI, fontSize: 34, fontWeight: 430 }}>Omega travaille</Lueur></div>; })() : null}
        </div>
        {/* les cartes montent bien plus vite que le texte : elles sont plus près */}
        {CARTES.map((K, k) => {
          /* la carte sortante part 120 ms avant l'entrante : jamais deux verres l'un sur l'autre */
          const d = debutE(k) - 4.5, a = k < 3 ? debutE(k + 1) - 8 : part - 1;
          if (f < d || f > a + 9) return null;
          const g = (q: number) => (1 - amorti(q, d, 4.2)) * 560 - (q > a ? p(q, a, 9, (x) => x ** 2.2) * 780 : 0) - (q - d) * 0.9, o = p(f, d, 5, lin) * (1 - p(f, a + 2, 6, lin)), rec = p(f, a, 12, lin);
          return (
            <FlouMouvement key={k} vy={vitesse(g, f) * 0.9} style={{ position: "absolute", right: 116, top: 540 - 252, width: LC, opacity: o, transform: `translateY(${g(f)}px) scale(${1 + (f - d) * 0.0011 - rec * 0.05})`, transformOrigin: "60% 50%" }}><K d={d + 2.5} /></FlouMouvement>
          );
        })}
      </FlouMouvement>
    </AbsoluteFill>
  );
};
