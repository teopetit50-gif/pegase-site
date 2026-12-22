import React from "react";
import { AbsoluteFill } from "remotion";
import { AppWindow, Bell, Boxes, ChevronDown, FileText, Keyboard, Landmark, LayoutGrid, Mail, Plus, Search, Settings, Table2, Users, X as Croix } from "lucide-react";
import { alpha, CARTE, E, INTER, melange, mix } from "../../kit/theme";
import { boite, bosse, borne, lin, Ligne, mesurer, nait, piste, q, useT, Zoom } from "./base";
import { CHAMP, ENCRE, Fleche, OMBRE_CARTE, Roule, ROUGE, Saisie } from "./objets";

const T = 86, S = { taille: T, graisse: 600, chasse: -0.05, police: INTER };

/** 3,7–7,45 s : « Vous avez essayé [ … ] ». La pilule ne bouge pas, son contenu roule. */
export const TitreEssais: React.FC = () => {
  const t = useT(), a = mesurer("Vous avez essayé", S).w, m1 = mesurer("les tableurs.", S).w, m2 = mesurer("un logiciel de plus.", S).w;
  const u = q(t, 4.69, 4.86, E.doux), H = 112, e = 22, ic = 62, p1 = m1 + ic + 20 + 96, p2 = m2 + ic + 20 + 96, P = mix(p1, p2, u), x0 = 960 - (a + e + P) / 2, sort = q(t, 7.366, 7.47, (x) => 1 - (1 - x) ** 1.6);
  const n = q(t, 3.845, 4.02, E.doux), y = 153;
  const mot = (icone: React.ReactNode, texte: string) => <div style={{ height: H, display: "flex", alignItems: "center", gap: 20, paddingLeft: 46, fontFamily: INTER, fontSize: T, fontWeight: 600, letterSpacing: "-0.05em", color: ENCRE, whiteSpace: "nowrap", boxSizing: "border-box" }}>{icone}<span style={{ position: "relative", top: -2 }}>{texte}</span></div>;
  const tuile = (fond: string, el: React.ReactNode) => <div style={{ width: ic, height: ic, borderRadius: 16, background: fond, display: "grid", placeItems: "center", color: "#fff", flexShrink: 0 }}>{el}</div>;
  return (
    <Zoom s={1 + 0.004 * (t - 3.7)} cx={960} cy={300} style={{ opacity: 1 - sort, transformOrigin: "960px 300px" }}>
      <Ligne x={x0} base={184} texte="Vous avez essayé" {...S} lettre={nait(t, [3.7, 3.755, 3.81], 0.18)} />
      {n > 0 ? <div style={{ position: "absolute", left: x0 + a + e, top: y - H / 2, width: P, height: H, borderRadius: H / 2, background: "#fff", overflow: "hidden", opacity: borne(n * 1.5), transform: `translateY(${(1 - n) * 16}px) scale(${mix(0.9, 1, n)})`, filter: n < 0.95 ? `blur(${(1 - n) * 4}px)` : undefined, boxShadow: `0 16px 40px rgba(46,40,34,.1), 0 3px 9px rgba(46,40,34,.05), 0 18px 46px ${alpha(ROUGE, 0.1 * u)}` }}>
        <Roule u={u} h={H} flou={5} avant={mot(tuile("#1b1a1c", <Table2 size={38} strokeWidth={2.2} />), "les tableurs.")} apres={mot(tuile(ROUGE, <AppWindow size={38} strokeWidth={2.2} />), "un logiciel de plus.")} />
      </div> : null}
    </Zoom>
  );
};

/** Champs remplis à la main, l'un après l'autre. [libellé, valeur, début, fin] */
const CHAMPS: [string, string, number, number][] = [["Nom du client", "Serrurerie Dumont", 5.76, 6.12], ["Montant", "1 240,00 €", 6.2, 6.44], ["Note interne", "Rappeler lundi avant midi.", 6.54, 7.12]];
const F0 = 531, F1 = 1395;

const Arriere: React.FC = () => {
  const bloc = (x: number, y: number, w: number, h: number, el?: React.ReactNode) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 10, background: "#fff", border: "1.5px solid #e1dfdb", boxSizing: "border-box", overflow: "hidden" }}>{el}</div>;
  const menu: [React.ReactNode, string][] = [[<LayoutGrid size={17} key="a" />, "Accueil"], [<Users size={17} key="b" />, "Clients"], [<FileText size={17} key="c" />, "Factures"], [<Landmark size={17} key="d" />, "Banque"], [<Boxes size={17} key="e" />, "Stock"], [<Mail size={17} key="f" />, "Courrier"], [<Settings size={17} key="g" />, "Réglages"]];
  return (<div style={{ position: "absolute", inset: 0, background: "#efedea", fontFamily: CARTE, color: "#2c2a28", fontSize: 16, fontWeight: 500 }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 52, background: "#fff", borderBottom: "1.5px solid #e1dfdb", display: "flex", alignItems: "center", gap: 14, padding: "0 190px" }}>
      <AppWindow size={26} /><div style={{ width: 320, height: 32, borderRadius: 8, background: "#efedea", display: "flex", alignItems: "center", gap: 9, padding: "0 12px", color: "#7f7a73" }}><Search size={15} />Rechercher une fiche</div><div style={{ flex: 1 }} /><Bell size={20} /><Users size={20} /><Settings size={20} />
    </div>
    {bloc(190, 72, 180, 330, <div style={{ padding: "14px 14px" }}>{menu.map(([i, n], k) => <div key={n} style={{ display: "flex", gap: 10, alignItems: "center", height: 41, padding: "0 10px", borderRadius: 8, background: k === 2 ? "#efedea" : undefined }}>{i}{n}</div>)}</div>)}
    {bloc(190, 420, 180, 400, <div style={{ padding: 16, lineHeight: "30px" }}>Fiches en attente<br /><b style={{ fontSize: 22 }}>À saisir à la main</b><br />Doublons à vérifier<br />Exports à refaire<br />Mots de passe</div>)}
    {bloc(390, 72, 860, 748, <div>{Array.from({ length: 13 }, (_, i) => <div key={i} style={{ height: 57, borderBottom: "1.5px solid #ebe8e4", display: "flex", alignItems: "center", gap: 18, padding: "0 22px", fontSize: 18 }}><span style={{ width: 20, height: 20, border: "2px solid #c5c0b8", borderRadius: 5 }} /><span style={{ width: 240 }}>{["Transports Lubin", "Garage Martin", "Villa Duret", "Froid Services Ouest", "Boulangerie Ma Mie"][i % 5]}</span><span style={{ flex: 1, color: "#8b867e" }}>Fiche incomplète</span><span style={{ background: "#ffe9a8", borderRadius: 8, padding: "4px 11px", fontSize: 16 }}>À saisir</span></div>)}</div>)}
    {bloc(1270, 72, 170, 380, <div style={{ padding: 16, lineHeight: "34px" }}><b>Rappels</b><br />Double saisie<br />Copier, coller<br />Vérifier<br />Relancer<br />Recommencer<br />Imprimer<br />Classer</div>)}
    {bloc(1270, 470, 170, 350, <div style={{ padding: 16, lineHeight: "34px" }}><b>Modules</b><br />Module devis<br />Module stock<br />Module paie<br />Module mails</div>)}
  </div>);
};

/** 4,9–7,55 s : la carte du tableur devient un jeton, le jeton se range dans une fiche à remplir. */
export const P2Logiciel: React.FC = () => {
  const t = useT(); if (t < 4.86) return null;
  const j = piste(t, [[4.9, 808, 512, 1280, 984, 223], [4.933, 845.5, 543.5, 1268.5, 966.5, 212], [4.967, 850, 552, 1254, 956, 202], [5.0, 834, 564, 1194, 924, 180], [5.033, 806, 581, 1078, 853, 136], [5.067, 748, 572, 940, 764, 96], [5.1, 681.5, 533.5, 814.5, 666.5, 67], [5.133, 623, 474, 721, 572, 49], [5.167, 585, 421, 657, 493, 36], [5.2, 568, 392, 634, 458, 33], [5.24, 562, 379, 626, 443, 32]]);
  const m = piste(t, [[4.98, 870, 590, 1230, 900, 150], [5.033, 799, 521, 1277, 944, 118], [5.067, 709, 466, 1316, 932, 47], [5.1, 627, 419, 1352, 921, 24], [5.133, 572, 384, 1375, 913, 16], [5.167, 545, 368, 1387, 909, 14], [5.2, 532, 359, F1, 904, 14], [5.25, F0, 357, F1, 903, 14]]);
  const fen = q(t, 5.05, 5.18, E.doux), nuit = q(t, 5.13, 5.34, E.doux) * (1 - 0.85 * q(t, 7.37, 7.53, lin)), mo = q(t, 4.98, 5.04, lin), z = 1 + 0.0175 * Math.max(0, t - 5.3), blanc = q(t, 7.47, 7.61, E.doux), int = q(t, 5.14, 5.34, E.doux), pied = q(t, 5.28, 5.46), vif = q(t, 5.78, 5.92, E.doux);
  const c = piste(t, [[5.36, 1240, 690], [5.44, 1190, 640], [5.6, 640, 528], [5.68, 612, 520], [6.02, 616, 524], [6.5, 1130, 700], [7.2, 1150, 720]]), oc = q(t, 5.36, 5.42, lin) * (1 - q(t, 6.12, 6.3, lin)), clic = bosse(t, 5.64, 5.8);
  const iActif = t < 5.7 ? -1 : t < 6.17 ? 0 : t < 6.5 ? 1 : 2, X = F0 + 34, L = F1 - F0 - 68;
  return (
    <AbsoluteFill style={{ opacity: 1 - blanc }}>
      <Zoom s={z} cx={960} cy={600}>
        {fen > 0 ? (
          <div style={{ position: "absolute", left: 159, top: 291, width: 1611, height: 900, borderRadius: "20px 20px 0 0", overflow: "hidden", opacity: fen, boxShadow: OMBRE_CARTE, background: "#fff", transform: `scale(${mix(1.05, 1, fen)})`, transformOrigin: "50% 40%", filter: fen < 0.98 ? `blur(${(1 - fen) * 10}px)` : undefined }}>
            <div style={{ height: 46, background: "#f6f5f2", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", fontFamily: INTER, fontSize: 17, fontWeight: 600, color: "#45423e", letterSpacing: "-0.01em" }}>
              {["#f25f58", "#f7bb2f", "#3fc549"].map((k) => <span key={k} style={{ width: 14, height: 14, borderRadius: 9, background: k }} />)}<span style={{ marginLeft: 16, background: "#fff", borderRadius: 8, padding: "6px 18px" }}>Un logiciel de plus</span>
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 46, bottom: 0 }}><Arriere /><AbsoluteFill style={{ background: "#0a0a0a", opacity: 0.72 * nuit }} /></div>
          </div>) : null}
        <div style={{ ...boite(m), background: "#fff", opacity: mo, boxShadow: `0 30px 70px rgba(0,0,0,${mix(0.08, 0.3, nuit)}), 0 4px 14px rgba(0,0,0,.08)` }} />
        <div style={{ opacity: int }}>
          <div style={{ position: "absolute", left: X + 82, top: 379, fontFamily: INTER, fontWeight: 600, fontSize: 25, letterSpacing: "-0.025em", color: ENCRE }}>Nouvelle fiche client</div>
          <div style={{ position: "absolute", left: X + 82, top: 415, display: "flex", gap: 8, fontFamily: INTER, fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em", color: "#3b3936" }}>{["Saisie manuelle", "Tout est obligatoire"].map((x) => <span key={x} style={{ background: "#ebe9e5", borderRadius: 20, padding: "5px 11px 5px 14px", display: "flex", alignItems: "center", gap: 5 }}>{x}<ChevronDown size={15} strokeWidth={3} /></span>)}</div>
          <Croix size={28} style={{ position: "absolute", left: F1 - 52, top: 379, color: "#3b3936" }} />
          {CHAMPS.map(([nom, val, a, b], i) => {
            const y = 470 + i * 111, on = i === iActif, fini = t > b + 0.04, n = t < a ? 0 : Math.ceil(((t - a) / (b - a)) * val.length), app = q(t, 5.16 + i * 0.05, 5.4 + i * 0.05), final = i === 2 && t > 7.2;
            return (<div key={nom} style={{ opacity: app }}>
              <div style={{ position: "absolute", left: X, top: y, fontFamily: INTER, fontWeight: 600, fontSize: 18, letterSpacing: "-0.01em", color: "#6d6963" }}>{nom} *</div>
              <div style={{ position: "absolute", left: X, top: y + 28, width: L, height: 68, borderRadius: 12, background: on ? "#fff" : CHAMP, border: on ? `2.5px solid ${ENCRE}` : `2px solid ${fini ? "#dedbd5" : "#e7e4de"}`, boxSizing: "border-box" }} />
              <Saisie x={X + 22} base={y + 74} texte={val} n={n} taille={36} graisse={500} chasse={-0.03} epais={final ? 5 : 3} trait={final ? "#ff5a2a" : ENCRE} lueur={final ? 22 : undefined} traitVisible={on && !(final && t >= 7.39) && (n < val.length || final || Math.floor((t - b) * 3.5) % 2 === 0)} />
            </div>);
          })}
        </div>
        <div style={{ opacity: pied }}>
          <div style={{ position: "absolute", left: F0, top: 819, width: F1 - F0, height: 1.5, background: "#e7e4de" }} />
          <div style={{ position: "absolute", left: X, top: 835, height: 52, display: "flex", alignItems: "center", gap: 11, fontFamily: INTER, fontWeight: 600, fontSize: 24, letterSpacing: "-0.025em", color: ROUGE }}><Plus size={24} strokeWidth={2.8} />encore 46 à saisir</div>
          <div style={{ position: "absolute", left: F1 - 34 - 190, top: 836, width: 190, height: 50, borderRadius: 30, display: "grid", placeItems: "center", fontFamily: INTER, fontWeight: 600, fontSize: 22, letterSpacing: "-0.02em", background: melange("#ebe9e5", ROUGE, vif), color: vif > 0.5 ? "#fff" : "#a5a099" }}>Enregistrer</div>
        </div>
        <div style={{ ...boite(j), background: "#121113", display: "grid", placeItems: "center", color: "#fff"}}><Keyboard size={(j[2] - j[0]) * 0.52} strokeWidth={2} style={{ opacity: q(t, 4.86, 4.92, lin) }} /></div>
        <Fleche x={c[0]} y={c[1]} o={oc} appui={clic} />
      </Zoom>
    </AbsoluteFill>
  );
};
