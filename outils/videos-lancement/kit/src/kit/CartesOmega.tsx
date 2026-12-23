import { Banknote, Boxes, CalendarClock, CreditCard, FileText, Landmark, Mail, MessageSquareReply, PackageCheck, ReceiptEuro, ShoppingCart } from "lucide-react";
import React from "react";
import { Anneau, base, Bouton, Coche, Courbe, Etat, Fantome, Initiales, MENTION, Montant, Niveau, Onglets, Puce, Segments, TITRE, Ton, Variation } from "./Cartes";
import { alpha, C, CHIFFRE, melange, mix, p, useCharte, useF } from "./theme";

/**
 * CARTES COMPLÈTES, prêtes à poser dans <Verre> (sur paysage) ou <Feuille> (sur papier). Données de la démonstration publiée sur omegaai.fr,
 * factures F-2027 à F-2053, 29 éléments à valider, stock, banque. Seule déduction : les ventes par mois et le +28,2 %, tirés de l'histogramme publié. Ce sont des modèles : les adapter, en dessiner d'autres du même niveau.
 */
const Tete: React.FC<{ titre: string; sous?: React.ReactNode; droite?: React.ReactNode; puce?: React.ReactNode; taille?: number }> = ({ titre, sous, droite, puce, taille = 44 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>{puce}<div style={{ flex: 1 }}><div style={{ fontSize: taille, ...TITRE }}>{titre}</div>{sous ? <div style={{ fontSize: 24, color: C.gris, marginTop: 6 }}>{sous}</div> : null}</div>{droite}</div>
);

/** Février, mai, août, novembre, en milliers d'euros : histogramme publié de l'accueil, calé sur 128 400 € en novembre. Quatre points, comme les références : une courbe calme. */
export const VENTES = [38, 64, 66, 100].map((v) => v * 1.284);
export const CarteVentes: React.FC<{ w?: number; h?: number; de: number; periode?: number; repere?: number }> = ({ w = 900, h = 660, de, periode = 0, repere }) => {
  const f = useF();
  return (
    <div style={{ ...base, padding: "38px 44px 0", height: h, boxSizing: "border-box" }}>
      <Tete titre="Ventes" taille={54} droite={<Segments choix={["Mois", "Trim.", "Année"]} actif={periode} taille={27} large={94} />} />
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 24 }}><Montant valeur="128 400" unite="€" taille={84} de={de + 2} /><Variation taille={29} de={de + 14}>+28,2 %</Variation></div>
      <div style={{ marginTop: 34 }}><Courbe w={w - 88} h={h - 38 - 62 - 24 - 96 - 34 - 96} points={VENTES} de={de + 6} duree={30} epais={7} taille={24} min={30} max={134} ys={[[30, "30 k€"], [60, "60 k€"], [90, "90 k€"], [120, "120 k€"]]} xs={["févr.", "mai", "août", "nov."]} repere={repere} /></div>
      <div style={{ position: "absolute", left: 44, right: 44, bottom: 0, height: 78 }}><Fantome t={p(f, de + 20, 10)} formes={[[(w - 88) / 2 - 190, 29, 380, 22]]} /></div>
      <div style={{ position: "absolute", left: 44, right: 44, bottom: 0, height: 78, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 26, color: C.gris2, boxShadow: "inset 0 1.5px 0 #ededf0", opacity: p(f, de + 20, 10) }}><b style={{ color: C.encre, fontWeight: 600 }}>42</b> factures<span style={{ color: "#c4c3c9" }}>·</span><b style={{ color: C.encre, fontWeight: 600 }}>14 870 €</b> à encaisser</div>
    </div>
  );
};

export const FACTURES: { client: string; ref: string; quand: string; montant: string; etat: string; ton: "vert" | "ambre" | "rouge" | "bleu" | "gris" }[] = [
  { client: "Garage Lemaire", ref: "F-2031", quand: "32 jours de retard", montant: "2 150,00", etat: "Relance prête", ton: "ambre" },
  { client: "Plomberie Garnier", ref: "F-2027", quand: "18 jours de retard", montant: "940,00", etat: "Relance prête", ton: "ambre" },
  { client: "Menuiserie Roux", ref: "F-2049", quand: "Virement reçu", montant: "3 860,40", etat: "Rapprochée", ton: "vert" },
  { client: "Atelier Bertin", ref: "F-2053", quand: "Échéance 20 déc.", montant: "2 496,00", etat: "Envoyée", ton: "bleu" },
  { client: "Atelier Bertin", ref: "F-2048", quand: "Réglée", montant: "1 240,00", etat: "Payée", ton: "vert" },
];
/** `coches` : image où chaque ligne se coche. `survol` : ligne sous le curseur (fractionnaire). Dès qu'une ligne est cochée, le bouton d'action naît en haut. */
export const CarteFactures: React.FC<{ w?: number; de: number; coches?: (number | undefined)[]; survol?: number; appui?: number; nu?: boolean }> = ({ w = 1220, de, coches = [], survol = -9, appui = 0, nu }) => {
  const f = useF(), a = useCharte().accent, n = coches.filter((c) => c !== undefined && f >= c).length, prem = Math.min(1e9, ...coches.map((c) => c ?? 1e9)), b = p(f, prem, 10), G = "58px 1.5fr 1.05fr 210px 230px";
  return (
    <div style={{ ...base, width: w }}>
      <div style={{ padding: "32px 40px 24px" }}><Tete titre="Factures clients" taille={46} sous={<><b style={{ color: C.encre, fontWeight: 600 }}>14 870 €</b> à encaisser · 6 factures</>} droite={nu ? null : <div style={{ position: "relative", height: 64, width: 420 }}>
        <div style={{ position: "absolute", right: 0, top: 4, opacity: 1 - b }}><Segments choix={["Toutes", "À relancer", "Payées"]} actif={0} taille={24} large={132} /></div>
        {b > 0 ? <div style={{ position: "absolute", right: 0, top: 0, opacity: Math.min(1, b * 2), transform: `scale(${mix(0.86, 1, b)})`, transformOrigin: "100% 50%" }}><Bouton h={64} principal appui={appui}>Valider {n > 1 ? `les ${n} relances` : "la relance"}</Bouton></div> : null}</div>} /></div>
      <div style={{ display: "grid", gridTemplateColumns: G, alignItems: "center", height: 54, padding: "0 40px", background: "#f8f8fa", boxShadow: "inset 0 1.5px 0 #ececef, inset 0 -1.5px 0 #ececef", fontSize: 20, ...MENTION }}><span /><span>Client</span><span>Échéance</span><span style={{ textAlign: "right" }}>Montant</span><span style={{ textAlign: "right" }}>État</span></div>
      {FACTURES.map((l, i) => {
        const t = p(f, de + 3 + i * 2.2, 12), c = coches[i] === undefined ? 0 : p(f, coches[i]!, 9, (x) => x), s = Math.max(0, 1 - Math.abs(survol - i)), retard = l.ton === "ambre";
        return (
          <div key={l.ref} style={{ position: "relative", boxShadow: i ? "inset 0 1.5px 0 #f0f0f3" : undefined }}><Fantome t={t} formes={[[40, 32, 34, 34], [98, 21, 56, 56], [172, 26, 214, 20], [172, 58, 96, 14], [98 + (w - 578) * 0.588, 38, 190, 20], [-270, 36, 128, 24], [-40, 31, 148, 36]]} />
        <div style={{ display: "grid", gridTemplateColumns: G, alignItems: "center", height: 98, padding: "0 40px", position: "relative", background: c > 0 ? alpha(a, 0.055 * c) : `rgba(246,246,249,${0.9 * s})`, opacity: Math.min(1, t * 1.5), filter: t < 0.97 ? `blur(${(1 - t) * 10}px)` : undefined, transform: `translateY(${(1 - t) * 26}px)` }}>
            {c > 0 ? <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 5, background: a, transform: `scaleY(${c})` }} /> : null}
            <Coche t={c} taille={34} couleur={a} />
            <span style={{ display: "flex", alignItems: "center", gap: 18 }}><Initiales nom={l.client} k={[1, 3, 2, 0, 0][i]} taille={56} /><span><span style={{ display: "block", fontSize: 29, fontWeight: 600, letterSpacing: "-0.024em", lineHeight: 1.15 }}>{l.client}</span><span style={{ fontSize: 22, color: C.gris }}>{l.ref}</span></span></span>
            <span style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 25, fontWeight: 500, color: retard ? "#b3331f" : C.gris2 }}>{retard ? <CalendarClock size={24} strokeWidth={2.2} /> : null}{l.quand}</span>
            <span style={{ justifySelf: "end" }}><Montant valeur={l.montant} unite="€" taille={31} de={de + 6 + i * 2.2} /></span>
            <span style={{ justifySelf: "end" }}><Etat ton={l.ton} taille={22}>{l.etat}</Etat></span>
          </div></div>);
      })}
    </div>
  );
};

export const AVALIDER = [{ nom: "Factures lues", v: 12, c: "#3f82f0" }, { nom: "Messages", v: 8, c: "#22a06b" }, { nom: "Relances", v: 6, c: "#d5132a" }, { nom: "Réponses", v: 3, c: "#f0a63c" }];
/** `choix` : segment détaché et ligne surlignée. */
export const CarteAValider: React.FC<{ de: number; choix?: number; t?: number }> = ({ de, choix, t = 1 }) => {
  const f = useF();
  return (
    <div style={{ ...base, padding: "36px 44px 40px" }}>
      <Tete titre="À valider" taille={54} droite={<span style={{ fontSize: 25, color: C.gris }}>cette nuit</span>} />
      <div style={{ display: "flex", alignItems: "center", gap: 52, marginTop: 32 }}>
        <Anneau taille={290} parts={AVALIDER} de={de + 3} sorti={choix} ecart={t}><Montant valeur="29" taille={86} de={de + 5} /><span style={{ fontSize: 25, fontWeight: 500, color: C.gris, marginTop: -4 }}>éléments</span></Anneau>
        <div style={{ flex: 1 }}>{AVALIDER.map((l, i) => { const u = p(f, de + 8 + i * 2.5, 11), on = choix === i ? t : 0; return (
          <div key={l.nom} style={{ position: "relative", margin: "0 -14px" }}><Fantome t={u} formes={[[22, 26, 19, 19], [59, 23, 190 - i * 18, 24], [-22, 23, 44, 24]]} /><div style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, height: 70, padding: "0 22px", borderRadius: 20, background: alpha(l.c, 0.13 * on), opacity: u, transform: `translateX(${(1 - u) * 34}px)`, filter: u < 0.97 ? `blur(${(1 - u) * 8}px)` : undefined }}>
            <span style={{ width: 19, height: 19, borderRadius: 19, background: l.c, boxShadow: `0 0 0 ${5 * on}px ${alpha(l.c, 0.2)}` }} /><span style={{ flex: 1, fontSize: 31, fontWeight: 500, letterSpacing: "-0.02em", color: melange("#55545b", C.encre, on) }}>{l.nom}</span><span style={{ fontSize: 32, fontWeight: 600, color: on > 0.4 ? l.c : C.encre }}>{l.v}</span>
          </div></div>); })}</div>
      </div>
    </div>
  );
};

/** Relevé qui se rapproche tout seul : à `lien[i]`, la facture correspondante vient se coller au virement. */
export const CarteBanque: React.FC<{ w?: number; de: number; liens?: (number | undefined)[] }> = ({ w = 760, de, liens = [] }) => {
  const f = useF(), O: { nom: string; m: string; i: React.ReactNode; ton: Ton; lie?: string; quand: string }[] = [{ nom: "Virement Atelier Bertin", m: "+1 240,00", i: <Landmark size={27} />, ton: "vert", lie: "F-2048", quand: "ce matin" }, { nom: "Virement Menuiserie Roux", m: "+3 860,40", i: <Landmark size={27} />, ton: "vert", lie: "F-2049", quand: "ce matin" }, { nom: "Loyer du dépôt", m: "−2 300,00", i: <Boxes size={27} />, ton: "violet", lie: "Loyer", quand: "hier" }, { nom: "Carte · carburant", m: "−86,40", i: <CreditCard size={27} />, ton: "gris", quand: "hier" }];
  return (
    <div style={{ ...base, width: w, padding: "36px 42px 26px", boxSizing: "border-box" }}>
      <Tete titre="Banque" taille={50} droite={<Etat ton="vert" taille={23}>À jour</Etat>} />
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 20 }}><Montant valeur="54 210,36" unite="€" taille={72} de={de + 2} /><Courbe w={170} h={58} points={[3, 3.4, 4.3, 4.6, 6]} de={de + 8} epais={4} /></div>
      <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 18, fontSize: 24, fontWeight: 500, color: C.gris2 }}><Niveau w={w - 84 - 232} v={0.75} de={de + 6} h={12} couleurs={["#3a9e6e", "#157a49"]} /><span><b style={{ color: C.encre, fontWeight: 600 }}>9</b> lignes sur 12</span></div>
      <div style={{ marginTop: 20 }}>{O.map((o, i) => { const u = p(f, de + 6 + i * 2.4, 12), k = liens[i] === undefined ? 0 : p(f, liens[i]!, 11); return (
        <div key={o.nom} style={{ position: "relative", boxShadow: "inset 0 1.5px 0 #efeff2" }}><Fantome t={u} formes={[[0, 20, 54, 54], [74, 24, 268 - i * 22, 20], [74, 56, 108, 14], [-1, 34, 132, 24]]} /><div style={{ display: "flex", alignItems: "center", gap: 20, height: 94, opacity: u, filter: u < 0.97 ? `blur(${(1 - u) * 9}px)` : undefined, transform: `translateY(${(1 - u) * 22}px)` }}>
          <Puce taille={54} ton={o.ton}>{o.i}</Puce><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 27, fontWeight: 600, letterSpacing: "-0.022em", lineHeight: 1.18, whiteSpace: "nowrap" }}>{o.nom}</span><span style={{ display: "flex", alignItems: "center", gap: 10, height: 32, fontSize: 21, color: C.gris }}>{o.quand}{o.lie && k > 0 ? <span style={{ display: "inline-flex", alignItems: "center", gap: 7, height: 30, padding: "0 11px 0 9px", borderRadius: 9, background: "#e3f5ea", color: "#177a4b", fontWeight: 600, fontSize: 19, opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * 70}px)`, filter: k < 0.95 ? `blur(${(1 - k) * 6}px)` : undefined }}><ReceiptEuro size={18} strokeWidth={2.4} />{o.lie}</span> : null}</span></span>
          <Montant valeur={o.m} unite="€" taille={29} couleur={o.m[0] === "+" ? "#157a49" : C.encre} doux={o.m[0] === "+" ? "#7bb597" : C.gris} de={de + 9 + i * 2.4} />
        </div></div>); })}</div>
    </div>
  );
};

export const CarteStock: React.FC<{ w?: number; de: number; appui?: number; commande?: number }> = ({ w = 880, de, appui = 0, commande }) => {
  const f = useF(), L: [string, string, string, number][] = [["Câble 2,5 mm²", "340", "m", 0.8], ["Disjoncteur 16 A", "12", "", 0.18], ["Gaine ICTA 20", "150", "m", 0.55], ["Prise 2P+T", "410", "", 0.92]], k = commande === undefined ? 0 : p(f, commande, 10);
  return (
    <div style={{ ...base, width: w, padding: "34px 42px 30px", boxSizing: "border-box" }}>
      <Tete titre="Stock" taille={48} sous="2 dépôts · à jour ce matin" puce={<Puce taille={66} ton="ambre"><Boxes size={35} /></Puce>} droite={<Segments choix={["Tout", "Dépôt 1", "Dépôt 2"]} actif={0} taille={23} large={106} />} />
      <div style={{ marginTop: 22 }}>{L.map(([n, q, u, v], i) => { const t = p(f, de + 4 + i * 2.4, 12), bas = v < 0.25; return (
        <div key={n} style={{ position: "relative" }}><Fantome t={t} formes={[[0, 24, 210 - i * 14, 20], [0, 56, 96, 14], [w - 84 - 466, 39, 212, 14], [-1, 34, 90, 26]]} /><div style={{ display: "grid", gridTemplateColumns: "1fr 236px 230px", alignItems: "center", height: 92, padding: "0 22px", margin: "0 -22px", borderRadius: 22, background: bas ? `rgba(253,240,216,${0.62 * t})` : undefined, position: "relative", opacity: t, filter: t < 0.97 ? `blur(${(1 - t) * 9}px)` : undefined }}>
          {i === 3 ? <span style={{ position: "absolute", left: 22, right: 22, top: 0, height: 1.5, background: "#efeff2" }} /> : null}<span><span style={{ display: "block", fontSize: 28, fontWeight: 600, letterSpacing: "-0.022em" }}>{n}</span><span style={{ fontSize: 22, color: bas ? "#99590a" : C.gris }}>{bas ? "Sous votre seuil" : "En stock"}</span></span>
          <Niveau w={212} v={v} de={de + 8 + i * 2.4} couleurs={bas ? ["#f7b04e", "#e27d10"] : ["#4a4a50", "#19191c"]} seuil={bas ? 0.25 : undefined} />
          <span style={{ justifySelf: "end", display: "flex", alignItems: "center", gap: 18 }}>{bas ? <span style={{ position: "relative", height: 54 }}><span style={{ opacity: 1 - k }}><Bouton h={54} principal appui={appui}><ShoppingCart size={23} strokeWidth={2.4} />Commander</Bouton></span>{k > 0 ? <span style={{ position: "absolute", right: 0, top: 5, opacity: k }}><Etat ton="vert" taille={23}>Commande prête</Etat></span> : null}</span> : <Montant valeur={q} unite={u || undefined} taille={36} de={de + 7 + i * 2.4} />}</span>
        </div></div>); })}</div>
    </div>
  );
};

/** File d'éléments préparés cette nuit : elle s'éteint vers le bas, il en reste toujours. */
export const FilNuit: React.FC<{ w?: number; h?: number; de: number }> = ({ w = 620, h = 560, de }) => {
  const f = useF(), L: [React.ReactNode, Ton, React.ReactNode, string, string][] = [[<Mail size={26} />, "bleu", <>Demande de devis, <b>40 prises</b></>, "Réponse rédigée", "21:04"], [<FileText size={26} />, "noir", <>Facture <b>Sté Électra</b> 8841</>, "Lue et contrôlée", "22:04"], [<Banknote size={26} />, "vert", <>Virement <b>Menuiserie Roux</b></>, "Rapproché", "01:37"], [<Boxes size={26} />, "violet", <>Loyer <b>du dépôt</b></>, "Rapproché", "01:37"], [<MessageSquareReply size={26} />, "rouge", <>Relance <b>Garage Lemaire</b></>, "Prête à partir", "04:12"], [<PackageCheck size={26} />, "ambre", <><b>Disjoncteur 16 A</b> sous le seuil</>, "Commande préparée", "04:12"]];
  return <div style={{ ...base, width: w, height: h, overflow: "hidden", maskImage: "linear-gradient(180deg,#000 68%,transparent 99%)" }}>{L.map(([i, ton, t, d, q], k) => { const u = p(f, de + k * 3, 12); return (
    <div key={k} style={{ position: "relative", boxShadow: k ? "inset 0 1.5px 0 #efeff2" : undefined }}><Fantome t={u} formes={[[0, 22, 54, 54], [74, 26, 300 - k * 16, 20], [74, 58, 140, 14], [-1, 38, 62, 18]]} /><div style={{ display: "flex", alignItems: "center", gap: 20, height: 98, opacity: u, transform: `translateY(${(1 - u) * 30}px)`, filter: u < 0.97 ? `blur(${(1 - u) * 9}px)` : undefined }}><Puce taille={54} ton={ton}>{i}</Puce><span style={{ flex: 1 }}><span style={{ display: "block", fontSize: 26, letterSpacing: "-0.02em", color: "#3c3b41", lineHeight: 1.2, whiteSpace: "nowrap" }}>{t}</span><span style={{ fontSize: 21, color: C.gris }}>{d}</span></span><span style={{ fontFamily: CHIFFRE, fontSize: 21, color: "#a5a4ab", letterSpacing: "-0.04em" }}>{q}</span></div></div>); })}</div>;
};
export { Onglets };
