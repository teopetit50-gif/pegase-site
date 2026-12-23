import React from "react";
import { AbsoluteFill } from "remotion";
import { A, Bascule, Boite, borne, C, camera, Coche, E, Filet, melange, mesure, mix, Monde, OMBRE_FEUILLE, Paysage, Phrase, Polices, POLICE, pr, Souris, SYMBOLE, Trajet, Tx, useT, Vue } from "./base";
import { FH, Reel, useEuro, useL, Z } from "./gestes/cadre";
import { GESTES, RELANCES, RELANCES_Y } from "./gestes/tous";

/* Un seul long plan. Toutes les vidéos sont posées dans un même monde ; la caméra y voyage.
   Le paysage du début est la première vidéo ; la caméra y rentre à la fin : le film boucle. */
export const FIN = 38.4;
const PX = 1760, PY = 1200, CW = 1600, CH = 900;
type Carte = { g: string; c: number; l: number; fr: string; en: string };
const CARTES: Carte[] = [
  { g: "paiement", c: 1, l: 0, fr: "Valider un paiement", en: "Approve a payment" }, { g: "banque", c: 2, l: 0, fr: "Rapprocher la banque", en: "Match the bank" }, { g: "devis", c: 3, l: 0, fr: "Préparer un devis", en: "Prepare a quote" }, { g: "bon", c: 4, l: 0, fr: "Remplir un bon d'intervention", en: "Fill in a job sheet" }, { g: "comptes", c: 5, l: 0, fr: "Lire les comptes", en: "Read the accounts" },
  { g: "connexion", c: 0, l: -1, fr: "Votre première connexion", en: "Your first sign-in" }, { g: "tva", c: 1, l: -1, fr: "", en: "" }, { g: "importer", c: 2, l: -1, fr: "", en: "" }, { g: "fournisseur", c: 3, l: -1, fr: "", en: "" }, { g: "mail", c: 4, l: -1, fr: "", en: "" }, { g: "situation", c: 5, l: -1, fr: "", en: "" },
  { g: "inviter", c: 0, l: 1, fr: "", en: "" }, { g: "coordonnees", c: 1, l: 1, fr: "", en: "" }, { g: "decider", c: 2, l: 1, fr: "", en: "" }, { g: "exporter", c: 3, l: 1, fr: "", en: "" }, { g: "acces", c: 4, l: 1, fr: "", en: "" }, { g: "relances", c: 5, l: 1, fr: "Envoyer les relances du jour", en: "Send today's reminders" },
];
/* Les vues. Une vidéo « posée » : 1216 px de large, la phrase au-dessus, son titre dessous. Le dessin reste fin : rien n'est montré de plus près. */
const S1 = 0.76, pose = (c: number, l = 0): Vue => [c * PX, l * PY - 46, 1920 / S1];
const PLEIN: Vue = [0, 0, CW], MUR: Vue = [2.5 * PX, -560, 11250];
const RX = 5 * PX, RY = PY, LOGICIEL: Vue = [RX, RY - 58, 1960], GX = RX + 1400, PORTE: Vue = [GX + 150, RY - 72, 1720];
export const T = { recul: 3.7, play: 5.75, r: [6.6, 8.75, 10.9, 13.05], mur: 15.2, plonge: 18.2, exo: 18.95, part: 23.3, ouvre: 27.7, mur2: 30.3, fin: 33.9 };
/* Vite, puis posé : la caméra plonge en moins d'une seconde et s'arrête net pour laisser lire. */
const TRAJETS: Trajet[] = [
  { de: T.recul, a: T.recul + 1.0, vers: pose(0) },
  ...T.r.map((t, i): Trajet => ({ de: t, a: t + 0.75, vers: pose(i + 1), rho: 0.5 })),
  { de: T.mur, a: T.mur + 1.05, vers: MUR }, { de: T.plonge, a: T.plonge + 0.95, vers: LOGICIEL },
  { de: T.part, a: T.part + 0.95, vers: PORTE, rho: 0.7 }, { de: T.mur2, a: T.mur2 + 1.05, vers: MUR }, { de: T.fin, a: T.fin + 1.0, vers: PLEIN },
];
/* L'heure locale de chaque vidéo : elle joue quand on la regarde, sinon elle attend au bon endroit. */
const local = (g: string, t: number) => {
  const joue = (d: number, de: number, a: number, v = 1) => Math.min(a, Math.max(de, de + (t - d) * v));
  switch (g) {
    case "paiement": return joue(T.r[0] + 0.4, 1.6, 5, 1.4); case "banque": return joue(T.r[1] + 0.4, 1.75, 5, 1.4);
    case "devis": return joue(T.r[2] + 0.4, 1.5, 5.2, 1.65); case "bon": return joue(T.r[3] + 0.4, 2.0, 5.2, 1.75);
    case "relances": return joue(T.exo, 0, 5.2, 1.15); default: return 5;
  }
};

const Lecteur: React.FC<{ x: number; y: number; u: number; k: number; vu: number }> = ({ x, y, u, k, vu }) => {
  const ep = 5 * k, w = CW - vu * 62 * k;
  return <><Boite x={x} y={y - ep / 2} w={w} h={ep} r={ep} fond="#dedfd9" />{u > 0 ? <Boite x={x} y={y - ep / 2} w={Math.max(ep, w * u)} h={ep} r={ep} fond={C.accent} /> : null}<Coche x={x + CW - 18 * k} y={y} t={mix(34, 26, borne((k - 1.3) / 3)) * k} u={vu} e={3} /></>;
};

export const Film: React.FC = () => {
  const t = useT(), d = useL(), eu = useEuro(), vue = camera(t, PLEIN, TRAJETS), [cx, cy, l] = vue, s = 1920 / l, k = 1 / s, hv = (l * 9) / 16;
  const visible = (x: number, y: number, w: number, h: number) => Math.abs(x - cx) < (l + w) / 2 + 40 && Math.abs(y - cy) < (hv + h) / 2 + 40;
  const loin = borne((l - 3600) / 2600), arrondi = 34 * borne((l - CW) / 500), reel = t >= T.mur2 ? 0 : pr(t, T.plonge + 0.4, T.plonge + 1.0, E.milieu);
  const bord = mix(46, 108, loin);
  const vuA = (c: number, li: number) => { const o = T.mur2 + 0.8 + (c + (li + 1)) * 0.075; return pr(t, o, o + 0.45, E.milieu); };
  const barre = (o: Carte | null) => { if (!o) return t > T.mur2 ? 1 : pr(t, T.play + 0.1, T.play + 1.6, E.lin); const i = o.l === 0 && o.c <= 4 ? o.c - 1 : -1; if (i >= 0) return pr(t, T.r[i] + 0.35, (T.r[i + 1] ?? T.mur) + 0.35, E.lin); return pr(t, T.mur2 + 0.6 + (o.c + o.l + 1) * 0.075, T.mur2 + 1.15 + (o.c + o.l + 1) * 0.075, E.milieu); };
  /* le mur se peuple pendant que la caméra recule : chaque rang arrive de son côté, hors du champ, jamais en fondu */
  const entre = (o: Carte) => { if (o.l === 0) return o.c === 5 ? pr(t, T.mur + 0.15, T.mur + 0.85) : 1; const q = T.mur + 0.12 + Math.abs(o.c - 3.6) * 0.08; return pr(t, q, q + 0.8); };
  const play = pr(t, T.recul + 0.75, T.recul + 1.3) * (1 - pr(t, T.play, T.play + 0.4, E.milieu)), appui = t < T.play ? pr(t, T.play - 0.09, T.play, E.lin) : 1 - pr(t, T.play, T.play + 0.25);
  const ouv = pr(t, T.ouvre, T.ouvre + 0.45), relP = t < T.part || t > T.mur2 + 1.2 ? 0 : 1;
  return <AbsoluteFill style={{ background: C.papier }}>
    <Monde vue={vue}>
      {/* la première vidéo : le paysage */}
      {visible(0, 0, CW, CH) ? <><div style={{ position: "absolute", left: -CW / 2, top: -CH / 2, width: CW, height: CH, borderRadius: arrondi, overflow: "hidden", boxShadow: l > CW + 1 ? "0 30px 80px -30px rgba(40,24,48,.34)" : undefined }}><Paysage u={borne((l - CW) / (1920 / S1 - CW))} />
        {play > 0 ? <div style={{ position: "absolute", left: CW / 2 - 58, top: CH / 2 - 58, width: 116, height: 116, borderRadius: 58, background: "#fff", opacity: borne(play * 1.5), transform: `scale(${mix(0.7, 1, play) * (1 - 0.08 * appui)})` }}><svg viewBox="0 0 24 24" style={{ position: "absolute", left: 31, top: 28, width: 60, height: 60 }}><path d="M7 4.500 L19 12 L7 19.500 Z" fill={C.encre} stroke={C.encre} strokeWidth="1.6" strokeLinejoin="round" /></svg></div> : null}</div>
        {l > CW + 20 ? <div style={{ opacity: borne((l - CW - 20) / 300) }}><Lecteur x={-CW / 2} y={CH / 2 + bord} u={barre(null)} k={k} vu={vuA(0, 0)} /><Tx x={-CW / 2} y={CH / 2 + 94} t={36} g={500} o={1 - borne(loin * 4)}>{d("Bienvenue dans Omega", "Welcome to Omega")}</Tx></div> : null}</> : null}
      {/* les messages passent derrière la fenêtre, puis devant la porte */}
      {relP > 0 ? <Porte t={t} ouv={ouv} o={relP} d={d} eu={eu} /> : null}
      {/* les autres vidéos */}
      {CARTES.map((o) => { const x = o.c * PX, y = o.l * PY, u = entre(o); if (u <= 0.001 || (reel >= 1 && o.g !== "relances") || !visible(x, y, CW, CH + 260)) return null; const G = GESTES[o.g], r = o.g === "relances" ? reel : 0;
        return <div key={o.g} style={{ position: "absolute", left: x - CW / 2 + (o.l === 0 ? (1 - u) * 700 : 0), top: y - CH / 2 + o.l * (1 - u) * 620, width: CW, height: CH + 200, opacity: o.g === "relances" ? 1 : 1 - reel }}>
          <div style={{ position: "absolute", width: CW, height: CH, borderRadius: 34, overflow: r > 0 ? "visible" : "hidden", boxShadow: `0 30px 80px -30px rgba(40,24,48,${0.34 * (1 - r)})` }}><Reel.Provider value={{ u: r, exo: true }}><A t={local(o.g, t)}><G /></A></Reel.Provider></div>
          <div style={{ opacity: 1 - r }}><Lecteur x={0} y={CH + bord} u={barre(o)} k={k} vu={vuA(o.c, o.l)} />{o.fr ? <Tx x={0} y={CH + 94} t={36} g={500} o={1 - borne(loin * 4)}>{d(o.fr, o.en)}</Tx> : null}</div></div>; })}
      {/* la main : elle lance la vidéo, puis ouvre les envois */}
      {t > T.recul + 0.6 && t < T.r[0] + 0.6 ? <Souris de={[760, 560]} cles={[[T.play - 0.95, T.play - 0.2, 10, 20], [T.play + 0.2, T.play + 0.9, 330, 250]]} clics={[T.play]} k={0.85} o={pr(t, T.recul + 0.7, T.recul + 1.1) * (1 - pr(t, T.r[0], T.r[0] + 0.35, E.lin))} /> : null}
      {t > T.part + 0.9 && t < T.mur2 + 0.6 ? <Souris de={[GX + 340, RY + 330]} cles={[[T.ouvre - 1.0, T.ouvre - 0.18, GX + 11, RY - 149], [T.ouvre + 0.3, T.ouvre + 1.0, GX + 210, RY - 150]]} clics={[T.ouvre]} k={0.6} o={pr(t, T.ouvre - 1.3, T.ouvre - 0.95) * (1 - pr(t, T.mur2, T.mur2 + 0.3, E.lin))} /> : null}
    </Monde>
    <Mots />
  </AbsoluteFill>;
};

/* La porte des envois. Fermée, rien ne passe ; ouverte, chaque relance rejoint son client. */
const Porte: React.FC<{ t: number; ouv: number; o: number; d: (a: string, b: string) => string; eu: (n: number, k?: number) => string }> = ({ t, ouv, o, d, eu }) => {
  const y0 = RY - 56, pas = 92, w = 312, h = 62;
  return <><div style={{ opacity: o }}><Tx x={GX} y={RY - 204} t={19} g={500} a="c" ch={-0.02}>{d("Envois aux clients", "Sending to customers")}</Tx><Bascule x={GX} y={RY - 158} k={0.62} u={ouv} c={C.accent} />
    <Boite x={GX - 1.25} y={RY - 120} w={2.5} h={mix(340, 0, pr(t, T.ouvre + 0.05, T.ouvre + 0.55, E.milieu))} r={2} fond={C.encre} />
    {RELANCES.map(([n], i) => <React.Fragment key={n}><Tx x={GX + 424} y={y0 + i * pas} t={19} g={500} ch={-0.02} c={melange("#a3a69f", C.encre, pr(t, T.ouvre + 0.95 + i * 0.13, T.ouvre + 1.3 + i * 0.13))}>{n}</Tx></React.Fragment>)}</div>
    {RELANCES.map(([, , m], i) => { const a = T.part + i * 0.07, p = pr(t, a, a + 0.95, E.voyage), b = T.ouvre + 0.32 + i * 0.13, q = pr(t, b, b + 0.8, E.voyage), y = y0 + i * pas, yd = RY + (RELANCES_Y(i) - FH / 2) * Z, x = mix(mix(RX + 260, GX - 40 - w, p), GX + 84, q);
      return <Boite key={i} x={x} y={mix(yd, y, p) - h / 2} w={w} h={h} r={12} ombre={OMBRE_FEUILLE} o={o}><Tx x={20} y={h / 2} t={18} c={C.gris} ch={-0.015}>{d("Relance", "Reminder")}</Tx><Tx x={mix(w - 20, w - 50, q)} y={h / 2} t={18} g={500} a="d" ch={-0.02}>{eu(m)}</Tx><Coche x={w - 29} y={h / 2} t={19} u={pr(t, b + 0.65, b + 1.0, E.lin)} /></Boite>; })}</>;
};

/* Les phrases. Une seule à l'écran, toujours au même endroit. */
const Mots: React.FC = () => {
  const d = useL(), Y = 128, B = "#ffffff", roles = [d("dirigeant", "owner"), d("comptable", "bookkeeper"), d("commercial", "salesperson"), d("technicien", "technician")];
  return <>
    <Phrase l={[[d("Votre équipe change de logiciel.", "Your team is changing software.")]]} y={372} de={0.3} a={1.98} taille={80} couleur={B} />
    <Phrase l={[[d("Qui va lui montrer ?", "Who will show them how?")]]} y={372} de={2.25} a={3.7} taille={80} couleur={B} />
    <Phrase l={[[d("Nous le faisons,", "We will,"), { p: d("en vidéo.", "on video.") }]]} y={Y} de={T.recul + 0.75} a={T.r[0] - 0.15} />
    <Role de={T.r[0] + 0.25} a={T.mur - 0.28} roles={roles} inst={T.r} y={Y} />
    <Phrase l={[[d("Chaque geste a sa vidéo.", "Every task has its video.")]]} y={168} de={T.mur + 0.7} a={T.plonge - 0.22} taille={68} />
    <Phrase l={[[d("Votre équipe s'entraîne sur", "Your team practises on"), { p: d("vos vrais dossiers.", "your real files.") }]]} y={Y} de={T.plonge + 0.7} a={T.part - 0.15} />
    <Phrase l={[[d("Rien ne part", "Nothing goes out"), { p: d("chez vos clients.", "to your customers.") }]]} y={Y + 6} de={T.part + 0.65} a={T.ouvre - 1.55} />
    <Phrase l={[[d("Elle est prête : nous ouvrons les envois.", "They are ready: we turn sending on.")]]} y={Y + 6} de={T.ouvre - 1.3} a={T.mur2 - 0.22} />
    <Phrase l={[[d("Notre but : en quatrième semaine,", "Our goal: by week four,")], [d("chacun travaille seul.", "everyone works on their own.")]]} y={132} de={T.mur2 + 0.7} a={T.fin - 0.25} taille={60} gris={[0]} />
    <Signature />
  </>;
};
/** « Le [comptable] reçoit ses vidéos. » : seul le mot dans sa case change, la case suit sa largeur. */
const Role: React.FC<{ de: number; a: number; roles: string[]; inst: number[]; y: number }> = ({ de, a, roles, inst, y }) => {
  const t = useT(), d = useL(), f = 62, ch = -0.04, l = roles.map((r) => mesure(r, f, 500, ch) + f * 0.6); if (t < de || t > a + 0.7) return null;
  const pas = inst.map((x, i) => (i ? pr(t, x + 0.3, x + 0.85) : 0)), rang = pas.reduce((s, v) => s + v, 0); let w = l[0]; pas.forEach((p, i) => { if (i) w = mix(w, l[i], p); });
  const av = d("Le", "The"), ap = d("reçoit ses vidéos.", "gets their own videos."), m = (n: number) => { const u = pr(t, de + n * 0.055, de + n * 0.055 + 0.62), v = pr(t, a + n * 0.018, a + n * 0.018 + 0.34, E.sortie); return { u, v, dy: (1 - u) * 108 - v * 108 }; };
  const mot = (txt: string, n: number) => <span style={{ overflow: "hidden", height: "1.3em", padding: "0 0.05em", margin: "0 -0.05em" }}><span style={{ display: "inline-block", transform: `translateY(${m(n).dy}%)` }}>{txt}</span></span>, g = m(1);
  return <div style={{ position: "absolute", left: 0, right: 0, top: y - f * 0.65, display: "flex", justifyContent: "center", gap: f * 0.235, fontFamily: POLICE, fontSize: f, fontWeight: 500, letterSpacing: `${ch}em`, lineHeight: 1.3, whiteSpace: "pre", color: C.encre }}>
    {mot(av, 0)}<span style={{ position: "relative", width: w, height: "1.3em" }}><span style={{ position: "absolute", inset: "0.02em 0", borderRadius: "0.42em", background: "#fff", boxShadow: OMBRE_FEUILLE, opacity: borne(borne((g.u - 0.12) * 1.8) * (1 - g.v * 4)), transform: `scale(${mix(0.86, 1, g.u * (1 - g.v))})` }} />
      <span style={{ position: "absolute", inset: 0, overflow: "hidden" }}>{roles.map((r, i) => { const q = i - rang; return Math.abs(q) >= 1 ? null : <span key={r} style={{ position: "absolute", left: "0.3em", top: 0, transform: `translateY(${q * 105 + g.dy}%)` }}>{r}</span>; })}</span></span>
    {ap.split(" ").map((x, i) => <React.Fragment key={x}>{mot(x, 2 + i)}</React.Fragment>)}</div>;
};
/** La fin : on est rentré dans le paysage ; le symbole se trace, la phrase se pose, puis tout s'en va et le film reprend. */
const Signature: React.FC = () => {
  const t = useT(), d = useL(), a = T.fin + 0.85, z = FIN - 0.55, u = pr(t, a, a + 0.8), v = pr(t, z, z + 0.4, E.sortie); if (u <= 0 || v >= 1) return null;
  return <><svg viewBox="0 0 512 512" style={{ position: "absolute", left: 960 - 42, top: 152 + (1 - u) * 46 - v * 30, width: 84, height: 84, opacity: borne(u * 1.6) * (1 - v), transform: `rotate(${(1 - u) * -90}deg)` }}><path d={SYMBOLE} fill="#fff" fillRule="evenodd" /></svg>
    <Phrase l={[[d("Votre équipe formée en vidéo, rôle par rôle.", "Your team trained on video, role by role.")]]} y={304} de={a + 0.1} a={z} taille={60} couleur="#ffffff" cad={0.045} />
    <Tx x={960} y={378} t={26} g={500} a="c" c="#fff" ch={-0.01} o={pr(t, a + 0.6, a + 1.1) * (1 - v)}>omegaai.fr</Tx></>;
};
export { Filet, Polices };
