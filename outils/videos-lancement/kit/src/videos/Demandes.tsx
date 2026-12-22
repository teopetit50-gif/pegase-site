import { ArrowUp, Calendar, Check, Clock, FileText, Inbox, Mail, MessageCircle, MessageCircleWarning, Paperclip, Phone, Tag } from "lucide-react";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Morceau, Mots } from "../kit/Mots";
import { Curseur, Ecrin, Tuile } from "../kit/Objets";
import { Liste, Roue, S } from "../kit/Sobre";
import { AvecCharte, C, GEIST, Plan } from "../kit/theme";

/**
 * FILM 3, « LES DEMANDES CLIENTS ». Images posées, une par plan de la référence 2 ; l'instant de la référence est écrit devant chaque plan.
 * Teo, 22/12 au soir, devant le logiciel entier : « y a trop d'infos dessus, c'est compliqué, et la finition est nulle ». D'où la règle de ce fichier :
 * une carte blanche par image, une seule chose à lire, trois lignes au plus, un noir, deux gris, une seule touche de rouge, un seul bouton, noir.
 * Chaque carte part d'un composant 21st.dev, son numéro est écrit devant. Pas de menu, pas de pastille d'état, pas de tuile de couleur, pas de fenêtre en miniature.
 * Tout ce qui s'affiche vient de la démonstration publiée sur omegaai.fr (Atelier Bertin, dix demandes).
 */
const T = 80;
const MONO: React.CSSProperties = { fontFamily: "Geist Mono", fontWeight: 500, letterSpacing: ".16em" };
/** Une seule police dans le film. Les pièces communes du kit écrivent leurs cartes en Fira : ici elles passent en Geist, comme les titres. Les légendes `mono` gardent la chasse fixe de la même famille. */
const UNE_POLICE = `.une *:not(.mono){font-family:${GEIST} !important}`;
const ROUGE = "#ee3d33", geist: React.CSSProperties = { fontFamily: GEIST, letterSpacing: "-0.035em", color: C.encre };
const A: React.FC<{ x: number; y: number; w?: number; h?: number; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, mono, style, children }) => <div className={mono ? "mono" : undefined} style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>;

/* ————— les fonds : trois en tout ————— */
/** La butte, son bureau vide et le téléphone rouge. `bas` descend la butte sous l'image. */
const Butte: React.FC<{ bas?: number; flou?: number; dx?: number; zoom?: number }> = ({ bas = 0, flou = 0, dx = 0, zoom = 1 }) => {
  const st: React.CSSProperties = { position: "absolute", inset: "-9%", width: "118%", height: "118%" };
  return <AbsoluteFill style={{ background: "#6f9fb0", overflow: "hidden" }}><Img src={staticFile("decor/accueil-ciel.webp")} style={st} /><Img src={staticFile("decor/accueil-sol.webp")} style={{ ...st, transform: `translate(${dx}px,${bas}px) scale(${zoom})`, transformOrigin: "50% 92%", filter: `saturate(.78) brightness(1.08)${flou ? ` blur(${flou}px)` : ""}` }} /></AbsoluteFill>;
};
/** Nuages et herbe. Net et tramé pour la révélation, très flou derrière les cartes. Le ciel est agrandi : de gros nuages, comme la référence. */
const Nuages: React.FC<{ flou?: number; trame?: boolean; ciel?: string; sol?: number }> = ({ flou = 0, trame, ciel = "none", sol = 0 }) => {
  const st: React.CSSProperties = { position: "absolute", inset: "-9%", width: "118%", height: "118%" };
  return (<AbsoluteFill style={{ background: "#7fa3b4", overflow: "hidden" }}><AbsoluteFill style={{ filter: flou ? `blur(${flou}px)` : undefined, transform: flou ? "scale(1.06)" : undefined }}>
    <Img src={staticFile("decor/cumulus-ciel.webp")} style={{ ...st, transform: ciel }} />{trame ? <Img src={staticFile("decor/cumulus-ciel-trame.webp")} style={{ ...st, transform: ciel }} /> : null}
    <Img src={staticFile("decor/nuages-sol.webp")} style={{ ...st, transform: `translateY(${sol}px)`, filter: trame ? "saturate(.66) sepia(.12) brightness(1.4) contrast(.92) drop-shadow(0 -4px 1px rgba(255,255,255,.92)) drop-shadow(0 -3px 1px rgba(255,255,255,.75))" : "saturate(.56) sepia(.1) brightness(1.3) contrast(.84)" }} />
  </AbsoluteFill></AbsoluteFill>);
};
const Papier: React.FC = () => <AbsoluteFill style={{ background: "#f3f2ee" }} />;

/* ————— la phrase ————— */
const Phrase: React.FC<{ m: Morceau[]; y: number; taille?: number; clair?: boolean; opacite?: number; x?: number; graisse?: number }> = ({ m, y, taille = 57, clair, opacite = 1, x = 0, graisse = 600 }) => (
  <div style={{ position: "absolute", left: x, right: -x, top: y - taille * 0.58, display: "flex", justifyContent: "center", opacity: opacite, filter: clair ? "drop-shadow(0 2px 12px rgba(10,40,60,.26))" : undefined }}><Mots de={0} taille={taille} graisse={graisse} couleur={clair ? "#ffffff" : C.encre} morceaux={m} /></div>
);
/** Le mot en pastille. */
const Past: React.FC<{ h?: number; children: React.ReactNode; w?: number; verre?: boolean; style?: React.CSSProperties }> = ({ h = 76, children, w, verre, style }) => (
  <span style={{ ...geist, height: h, width: w, padding: w ? 0 : `0 ${h * 0.34}px 0 ${h * 0.2}px`, borderRadius: h, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: h * 0.17, margin: `0 ${h * 0.13}px`, fontSize: h * 0.52, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap", boxSizing: "border-box",
    ...(verre ? { color: "#fff", background: "linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.17))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.42), 0 12px 30px rgba(12,44,60,.14)", backdropFilter: "blur(10px)" } : { background: "#fff", boxShadow: "0 8px 24px rgba(20,24,30,.13), 0 1px 3px rgba(20,24,30,.07)" }), ...style }}>{children}</span>
);
const el = (n: React.ReactNode, poids = 4): Morceau => ({ el: n, poids });
/** Un canal : une icône au trait, grise. Jamais de carré de couleur. */
const Canal: React.FC<{ t: number; genre: "courriel" | "message" | "formulaire" | "appel"; c?: string }> = ({ t, genre, c = S.gris }) => { const I = { courriel: Mail, message: MessageCircle, formulaire: FileText, appel: Phone }[genre]; return <I size={t} color={c} strokeWidth={2} style={{ flex: "none" }} />; };
const Omega: React.FC<{ h?: number }> = ({ h = 76 }) => <Past h={h}><Tuile taille={h * 0.7} eclat={0} />Omega</Past>;
/** Des initiales, grises. */
const Rond: React.FC<{ nom: string; t: number }> = ({ nom, t }) => <span style={{ width: t, height: t, borderRadius: t, background: "#f0f0f0", color: S.gris, display: "grid", placeItems: "center", fontSize: t * 0.36, fontWeight: 600, letterSpacing: "-.02em", flex: "none" }}>{nom.split(" ").map((m) => m[0]).join("").slice(0, 2)}</span>;
/** Petite courbe rouge, la même du premier plan à la pastille. */
const COURBE = "M0 259 L210 242 L380 229 L500 210 L610 183 L800 160 L910 122 L1100 76 L1290 14 L1330 4";
const Trait: React.FC<{ w: number; e: number; point?: boolean }> = ({ w, e, point }) => <svg width={w} height={w * 0.2} viewBox="-10 -10 1360 280" style={{ overflow: "visible" }}><path d={COURBE} fill="none" stroke={ROUGE} strokeWidth={e} strokeLinecap="round" strokeLinejoin="round" />{point ? <circle cx={1330} cy={4} r={e * 1.15} fill={ROUGE} /> : null}</svg>;
const Coins: React.FC<{ g: string; d?: string }> = ({ g, d }) => (<><A mono x={63} y={1003} style={{ ...MONO, fontSize: 21, color: "#fff" }}>{g}</A>{d ? <div className="mono" style={{ position: "absolute", right: 63, top: 1003, ...MONO, fontSize: 21, color: "#fff" }}>{d}</div> : null}</>);

/* ————— les cartes ————— */
const OMBRE = "0 2px 6px rgba(10,20,30,.07), 0 44px 90px -30px rgba(10,24,30,.42)";
/** La carte blanche, centrée. */
const Blanche: React.FC<{ y: number; w: number; h?: number; r?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ y, w, h, r = 44, style, children }) => <A x={(1920 - w) / 2} y={y} w={w} h={h} style={{ ...geist, letterSpacing: "-.03em", color: S.encre, boxSizing: "border-box", borderRadius: r, background: "#fff", boxShadow: OMBRE, ...style }}>{children}</A>;
/** Un message (31788, « Notification Stack ») : un rond, un nom, une phrase, et rien d'autre. `k` : l'échelle. */
const Avis: React.FC<{ nom: string; children: React.ReactNode; k?: number; droite?: React.ReactNode }> = ({ nom, children, k = 1, droite }) => <div style={{ display: "flex", alignItems: "center", gap: 30 * k, height: 176 * k, padding: `0 ${44 * k}px`, boxSizing: "border-box" }}><Rond nom={nom} t={92 * k} /><div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 42 * k, fontWeight: 600, letterSpacing: "-.04em", lineHeight: 1.2 }}>{nom}</div><div style={{ fontSize: 37 * k, color: S.gris, marginTop: 5 * k, lineHeight: 1.25, whiteSpace: "nowrap" }}>{children}</div></div>{droite}</div>;
/** Le bouton : noir, un seul par image. */
const Noir: React.FC<{ h?: number; children: React.ReactNode }> = ({ h = 104, children }) => <span style={{ height: h, padding: `0 ${h * 0.46}px`, borderRadius: h * 0.27, background: S.noir, color: "#fafafa", display: "inline-flex", alignItems: "center", fontSize: h * 0.38, fontWeight: 600, letterSpacing: "-.03em", flex: "none" }}>{children}</span>;
/** L'étiquette qui dépasse de la carte (exemple `ramp`, 22,9 s). La tuile rouge est la seule couleur. */
const Etiquette: React.FC<{ x: number; y: number; t?: number; children: React.ReactNode }> = ({ x, y, t = 38, children }) => <A x={x} y={y} h={t * 2.2} style={{ ...geist, display: "flex", alignItems: "center", gap: t * 0.44, padding: `0 ${t * 0.8}px 0 ${t * 0.46}px`, borderRadius: t * 0.6, background: "#fff", fontSize: t, fontWeight: 600, whiteSpace: "nowrap", boxShadow: "0 0 0 1.5px rgba(10,20,30,.06), 0 22px 44px -12px rgba(10,24,30,.36)" }}><Tuile taille={t * 1.3} eclat={0} />{children}</A>;

/* ═════════════ LES PLANS ═════════════ */

/** 0,6 s · le compteur géant qui roule sur le ciel, une courbe rouge dessous. */
const Rouleau: React.FC<{ x: number; d: string[]; pos: number; flou?: number; c?: string }> = ({ x, d, pos, flou = 0, c = "#fff" }) => {
  const H = 330; return <A x={x} y={262} w={232} h={360} style={{ overflow: "hidden", maskImage: "linear-gradient(180deg,transparent 1%,#000 13%,#000 87%,transparent 99%)" }}><div style={{ position: "absolute", left: 0, right: 0, top: 15 - pos * H, filter: flou ? `url(#v${flou})` : undefined, color: c }}>{d.map((q, i) => <div key={i} style={{ height: H, lineHeight: `${H}px`, textAlign: "center" }}>{q}</div>)}</div></A>;
};
const P1 = () => (<><Butte bas={620} /><svg width={0} height={0} style={{ position: "absolute" }}>{[5, 16, 34].map((s) => <filter key={s} id={`v${s}`} x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation={`${s / 9} ${s}`} /></filter>)}</svg>
  <div style={{ ...geist, fontSize: 344, fontWeight: 600, letterSpacing: "-0.05em", color: "#fff", filter: "drop-shadow(0 12px 26px rgba(12,48,66,.24))" }}>
    <Rouleau x={372} d={["2"]} pos={0} /><Rouleau x={572} d={["1"]} pos={0} /><A x={822} y={262} h={360} style={{ lineHeight: "360px" }}>h</A>
    <Rouleau x={1078} d={["3", "4", "5"]} pos={0.86} flou={5} c="#ffe4df" /><Rouleau x={1306} d={["5", "6", "7", "8"]} pos={1.72} flou={34} c="#ff8f84" /></div>
  <A x={226} y={664}><Trait w={1390} e={12.5} point /></A><Coins g="DEMANDES · EN DIRECT" d="ATELIER FERMÉ" /></>);

/** 2,8 s · la phrase et sa pastille de verre ; en bas, le bureau vide. */
const P2 = () => (<><Butte /><Phrase clair y={327} taille={42} m={["À", el(<Past verre h={78}><Canal t={38} genre="courriel" c="#fff" /><span className="mono" style={{ ...MONO, fontSize: 32, fontWeight: 600, letterSpacing: "0" }}>21 h 47</span><span style={{ marginTop: -6 }}><Trait w={100} e={52} point /></span></Past>, 6), "un client vous écrit."]} /><Phrase clair y={411} taille={40} opacite={0.6} m={["L’atelier est fermé."]} />
  <A x={1207} y={628}><Past verre h={56} style={{ margin: 0, fontSize: 25, gap: 10 }}><span style={{ width: 12, height: 12, borderRadius: 9, background: ROUGE }} />Personne à l’accueil</Past></A><svg style={{ position: "absolute", left: 1340, top: 692 }} width={6} height={170}><line x1={3} y1={0} x2={3} y2={148} stroke="#fff" strokeWidth={2.5} strokeDasharray="1 8" strokeLinecap="round" /><circle cx={3} cy={160} r={3} fill="#fff" /></svg>
  <Coins g="ATELIER BERTIN · FERMÉ" d="RÉOUVERTURE À 8 h 30" /></>);

/** 4,8 s · quatre points, une phrase qui se tape. */
const P3 = () => (<><Papier />{[[474, 377], [1446, 377], [474, 704], [1446, 704]].map(([x, y], i) => <A key={i} x={x - 6} y={y - 6} w={12} h={12} style={{ borderRadius: 9, background: "#111" }} />)}
  <Phrase y={540} taille={61} m={["Et vous le lirez ", { t: "{ ", couleur: "#aba9a4" }, "demain…", el(<span style={{ width: 4, height: 62, background: ROUGE, margin: "0 -6px" }} />, 1), { t: " }", couleur: "#aba9a4" }]} /></>);

/** 6,2 s · dix demandes, dix messages qui s'accumulent autour de la phrase. */
const Vol: React.FC<{ x: number; y: number; k: number; w: number; nom: string; flou?: number; o?: number; children: React.ReactNode }> = ({ x, y, k, w, nom, flou = 0, o = 1, children }) => <A x={x} y={y} w={w * k} style={{ ...geist, letterSpacing: "-.03em", borderRadius: 40 * k, background: "#fff", opacity: o, filter: flou ? `blur(${flou}px)` : undefined, boxShadow: "0 24px 50px -16px rgba(40,38,30,.2), 0 2px 6px rgba(40,38,30,.05)" }}><Avis nom={nom} k={k}>{children}</Avis></A>;
const P4 = () => (<><Papier />
  <Vol x={760} y={40} k={0.5} w={880} nom="James Whitfield" flou={5} o={0.6}>Opening hours on Saturday?</Vol><Vol x={-150} y={470} k={0.56} w={800} nom="Paul Girard" flou={5} o={0.6}>Rappelez-moi.</Vol><Vol x={1650} y={452} k={0.56} w={800} nom="Nouveau message" flou={5} o={0.6}>J’ai pris les mesures.</Vol><Vol x={1560} y={-30} k={0.5} w={760} nom="Sophie Garnier" flou={6} o={0.5}>Le volet est tombé.</Vol><Vol x={40} y={985} k={0.5} w={700} nom="Karim B." flou={6} o={0.5}>C’est combien ?</Vol><Vol x={800} y={950} k={0.5} w={760} nom="Bernard" flou={5} o={0.6}>Un rendez-vous ?</Vol>
  <Vol x={130} y={112} k={0.9} w={690} nom="Marie Durand">Ouverts samedi ?</Vol><Vol x={1140} y={176} k={0.9} w={740} nom="Karim B.">Un devis pour les deux ?</Vol><Vol x={104} y={752} k={0.9} w={690} nom="Hélène Roux">Pose non terminée</Vol><Vol x={1090} y={786} k={0.9} w={780} nom="Luc Martin">Un devis pour ma cuisine ?</Vol>
  <Phrase y={538} taille={78} m={["Dix demandes plus tard…"]} /></>);

/** 8,5 s · la grande barre, la question posée dedans. */
const P5 = () => (<><Butte flou={17} bas={20} /><A mono x={204} y={374} style={{ ...MONO, fontSize: 30, letterSpacing: ".12em", color: "#fff" }}>21 h 47 · COURRIEL DE MARIE DURAND</A>
  <A x={32} y={436} w={1820} h={206} style={{ borderRadius: 103, background: "rgba(246,249,252,.9)", boxShadow: "0 30px 70px -12px rgba(16,48,64,.34), 0 4px 14px rgba(16,48,64,.1)", display: "flex", alignItems: "center", gap: 30, padding: "0 78px", boxSizing: "border-box" }}><Canal t={70} genre="courriel" /><span style={{ ...geist, fontSize: 84, fontWeight: 500, letterSpacing: "-0.045em" }}>Êtes-vous ouverts samedi matin ?</span></A></>);

/** 9,7 s · la matinée enfermée dans la pastille. */
const P6 = () => (<><Papier /><Phrase y={532} taille={44} m={["Voilà votre", el(<Past h={98} style={{ gap: 30, padding: "0 42px", margin: "0 12px", boxShadow: "0 26px 50px rgba(30,28,22,.16), 0 3px 8px rgba(30,28,22,.06)" }}><Canal t={42} genre="courriel" /><Canal t={42} genre="message" /><Canal t={42} genre="appel" /></Past>, 5), "matinée."]} /><Phrase y={641} taille={29} graisse={500} opacite={0.5} m={["Entre-temps, le client a écrit ailleurs."]} /></>);

/** 10,9 s · la place vide, en pointillé. */
const P7 = () => (<><Papier /><Phrase y={532} taille={51} m={["Et si tout tenait dans", el(<Past h={98} w={162} style={{ boxShadow: "0 26px 50px rgba(30,28,22,.2), 0 3px 8px rgba(30,28,22,.08)", gap: 14 }}><Inbox size={36} color="#77757b" strokeWidth={1.9} /><span style={{ width: 66, height: 66, borderRadius: 17, background: "#fdeae8", border: "2.5px dashed #f0a29c", boxSizing: "border-box" }} /></Past>), "un seul logiciel ?"]} /></>);

/** 12,1 s · le nom, sur le ciel tramé et l'herbe nette. */
const P8 = () => (<><Nuages trame ciel="none" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}><Past verre h={150} style={{ borderRadius: 44, margin: 0, padding: "0 40px 0 29px", gap: 26, fontSize: 76, letterSpacing: "-0.05em", backdropFilter: "blur(14px)", filter: "drop-shadow(0 14px 30px rgba(14,46,62,.26))" }}><Tuile taille={92} eclat={0.2} />Omega<Inbox size={56} strokeWidth={1.7} color="rgba(255,255,255,.82)" style={{ marginLeft: 14 }} /></Past></AbsoluteFill></>);

/** 13,9 s · le message du client (51755, « Chat Composer ») : la phrase, un trombone, un bouton. */
const P9 = () => (<><Nuages flou={24} /><Phrase clair y={139} m={["Un client vous écrit."]} />
  <Blanche y={388} w={1160} h={356} style={{ padding: "54px 60px" }}><div style={{ fontSize: 60, fontWeight: 500, letterSpacing: "-.045em", display: "flex", alignItems: "center" }}>Êtes-vous ouverts samedi matin ?<span style={{ width: 3.5, height: 66, background: ROUGE, marginLeft: 8 }} /></div>
    <Paperclip size={46} color={S.clair} strokeWidth={2} style={{ position: "absolute", left: 60, bottom: 62 }} /><span style={{ position: "absolute", right: 44, bottom: 44, width: 92, height: 92, borderRadius: 28, background: S.noir, display: "grid", placeItems: "center" }}><ArrowUp size={48} color="#fff" strokeWidth={2.4} /></span></Blanche>
  <Curseur taille={76} cles={[{ f: -20, x: 1448, y: 672 }]} /></>);

/** 15,0 s · très près de la barre : la tuile, énorme, et le curseur. */
const P10 = () => (<AbsoluteFill style={{ background: "radial-gradient(60% 70% at 55% 48%,#ffffff 30%,#f3f3f5 100%)" }}><A x={0} y={0} w={1920} h={215} style={{ background: "linear-gradient(180deg,#dadae2,#e2e2e9)" }} /><A x={0} y={850} w={1920} h={11} style={{ background: "#dcdce5" }} /><A x={0} y={861} w={1920} h={219} style={{ background: "#f4f4f3" }} />
  <A x={-300} y={296} w={921} h={486} style={{ borderRadius: 243, background: "#efeff2" }} /><A x={280} y={436}><Mail size={206} color="#5b5b62" strokeWidth={1.75} /></A>
  <A x={791} y={292} w={517} h={517} style={{ borderRadius: 142, background: "#f0f0f2" }} /><A x={891} y={393}><Tuile taille={316} eclat={0.3} /></A>
  <A x={1146} y={352} w={104} h={104} style={{ ...geist, borderRadius: 99, background: "#17181b", color: "#fff", display: "grid", placeItems: "center", fontSize: 62, fontWeight: 600, boxShadow: "0 0 0 11px #f0f0f2" }}>1</A>
  {[457, 538, 620].map((y) => <A key={y} x={1628} y={y - 12} w={24} h={24} style={{ borderRadius: 99, background: "#5b5b62" }} />)}<Curseur taille={164} cles={[{ f: -20, x: 1152, y: 672 }]} />
  <Phrase y={126} m={["Sa demande arrive dans", el(<Omega />)]} /></AbsoluteFill>);

/** 16,7 s · la liste de tâches (28423, « Agent Todo List ») : deux lignes finies, une en cours, seule en noir. */
const P11 = () => (<><Nuages flou={24} /><Phrase clair y={139} m={[el(<Omega />), "prépare la réponse."]} />
  <A x={410} y={318} style={{ borderRadius: 51, boxShadow: OMBRE }}><Liste w={1100} k={3.2} titre="La question de Marie" taches={[{ nom: "Lire la question", debut: -90, fin: -60 }, { nom: "Trouver la fiche des horaires", debut: -60, fin: -30 }, { nom: "Rédiger la réponse", debut: 0, fin: 1e9 }]} /></A></>);

/** 17,6 s · la réponse seule (20077, « Message Draft »), et l'étiquette qui dépasse (exemple `ramp`, 22,9 s). */
const P11b = () => (<><Nuages flou={24} />
  <Blanche y={196} w={1240} h={688}><div style={{ padding: "50px 66px 40px" }}><div style={{ fontSize: 52, fontWeight: 600, letterSpacing: "-.045em" }}>Ouverts samedi ?</div><div style={{ fontSize: 36, color: S.gris, marginTop: 8 }}>À Marie Durand</div></div><div style={{ height: 2, background: S.filet }} />
    <div style={{ padding: "44px 66px 0", fontSize: 44, lineHeight: 1.42 }}>Bonjour,<br />Oui, l’atelier vous accueille le samedi<br />de 9 h à 12 h.</div><div style={{ position: "absolute", right: 48, bottom: 46 }}><Noir>Valider</Noir></div></Blanche>
  <Etiquette x={1246} y={470}>Préparée par Omega</Etiquette><Curseur taille={70} cles={[{ f: -20, x: 1518, y: 818 }]} /></>);

/** 18,6 s · un chiffre (53474, « Stat Card ») ; dessous, un trait par demande, celui de Marie en rouge. */
const P12 = () => (<><Nuages flou={24} /><Phrase clair y={139} m={["Voici les demandes de la", el(<Past><Calendar size={40} color={S.gris} strokeWidth={2} />semaine.</Past>)]} />
  <Blanche y={284} w={1060} h={572}><div style={{ padding: "52px 70px 0", display: "flex", alignItems: "baseline", gap: 30 }}><span style={{ fontSize: 230, fontWeight: 600, letterSpacing: "-.065em", lineHeight: 1 }}>41</span><span style={{ fontSize: 46, color: S.gris }}>demandes reçues</span></div>
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 68, height: 130, display: "flex", justifyContent: "space-between" }}>{Array.from({ length: 41 }, (_, i) => <span key={i} style={{ width: 10, borderRadius: 9, background: i === 40 ? ROUGE : "#dedede" }} />)}</div></Blanche></>);

/** 19,9 s · la roue envoyée par Teo : une part choisie, les autres grises. */
const ic = (I: typeof Mail) => (c: string, t: number) => <I size={t} color={c} strokeWidth={1.7} />;
const P13 = () => (<><Nuages flou={24} /><Phrase clair y={117} m={[el(<Omega />), "les trie sujet par sujet."]} />
  <Blanche y={204} w={800} h={800} r={60} style={{ display: "grid", placeItems: "center" }}><Roue R={312} choix={0} secteurs={[{ icone: ic(Clock), nom: "Horaires", sous: "" }, { icone: ic(FileText), nom: "Devis", sous: "" }, { icone: ic(Tag), nom: "Tarifs", sous: "" }, { icone: ic(Calendar), nom: "Rendez-vous", sous: "" }, { icone: ic(MessageCircleWarning), nom: "Réclamation", sous: "" }]} /><div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontSize: 36, color: S.gris }}>2 demandes</div></Blanche></>);

/** 21,6 s · la demande de Marie vue de près : une ligne nette, le reste flou, d'après l'exemple `ramp`, 15,6 s. */
const Lue: React.FC<{ y: number; t: number; flou?: number; o?: number; g?: number; children: React.ReactNode }> = ({ y, t, flou = 0, o = 1, g = 400, children }) => <A x={164} y={y} style={{ ...geist, fontSize: t, lineHeight: 1, fontWeight: g, letterSpacing: "-.04em", whiteSpace: "nowrap", opacity: o, filter: flou ? `blur(${flou}px)` : undefined }}>{children}</A>;
const P14 = () => (<><Nuages flou={24} /><Phrase clair y={117} m={["Il lit la question de", el(<Past><Rond nom="Marie Durand" t={52} />Marie.</Past>)]} />
  <A x={150} y={206} w={1900} h={1000} style={{ background: "#fff", borderRadius: 44, overflow: "hidden", boxShadow: OMBRE }}>
    <Lue y={96} t={72} flou={7} o={0.5}>Bonjour,</Lue><Lue y={226} t={72} flou={4.5} o={0.55}>Je voudrais passer voir les échantillons de plans de travail.</Lue>
    <Lue y={384} t={84} g={600}>Êtes-vous ouverts samedi matin ?</Lue><Lue y={560} t={72} flou={4.8} o={0.55}>Merci,</Lue><Lue y={690} t={72} flou={7.5} o={0.5}>Marie</Lue></A></>);

/** 23,4 s · deux messages (31788), lus. */
const Lu = <Check size={50} color={S.clair} strokeWidth={2.2} style={{ flex: "none" }} />;
const P15 = () => (<><Nuages flou={24} /><Phrase clair y={139} m={["Celles de", el(<Past><Rond nom="Karim B." t={52} />Karim</Past>), "et de", el(<Past><Rond nom="Luc Martin" t={52} />Luc</Past>), "aussi."]} />
  <Blanche y={342} w={1120}><Avis nom="Karim B." droite={Lu} k={1.08}>Un devis pour la porte et la serrure ?</Avis></Blanche><Blanche y={564} w={1120}><Avis nom="Luc Martin" droite={Lu} k={1.08}>Un devis pour ma cuisine en chêne ?</Avis></Blanche></>);

/** 25,9 s · la phrase d'étape, et les comptes en pastilles. */
const P16 = () => (<><Papier /><div style={{ position: "absolute", inset: 0 }}><Phrase y={349} taille={84} m={["Vous retrouvez"]} /><Phrase y={455} taille={84} m={["toutes vos", el(<Past h={122} style={{ fontSize: 61, letterSpacing: "-0.04em", gap: 20, padding: "0 42px 0 38px" }}><Canal t={56} genre="courriel" /><Canal t={56} genre="message" /><Canal t={56} genre="appel" /><span style={{ marginLeft: 12 }}>demandes clients</span></Past>, 8)]} /></div>
  <A x={0} y={624} w={1920} style={{ display: "flex", justifyContent: "center", gap: 28 }}>{([["courriel", "3 courriels"], ["message", "4 messages"], ["formulaire", "2 formulaires"], ["appel", "1 appel"]] as const).map(([g, t]) => <Past key={g} h={88} style={{ margin: 0, background: "#fbfbf9", gap: 16, padding: "0 32px 0 26px", fontSize: 38, fontWeight: 500, boxShadow: "0 6px 18px rgba(40,38,30,.1), 0 0 0 1px rgba(40,38,30,.03)" }}><Canal t={42} genre={g} />{t}</Past>)}</A></>);

/** 29,3 s · la pile (29327, « Notification Stack ») : une réponse devant, les autres derrière, et leur nombre. */
const P17 = () => (<><Nuages flou={24} /><Phrase clair y={139} m={["Les réponses sont", el(<Past><Check size={44} color={S.encre} strokeWidth={2.8} />prêtes.</Past>)]} />
  <Blanche y={336} w={1160} h={462} r={72} style={{ background: "#f1f1f1" }}>
    <A x={84} y={96} w={992} h={190} style={{ background: "#fff", borderRadius: 44, opacity: 0.55, boxShadow: "0 2px 8px rgba(10,20,30,.08)" }} /><A x={58} y={64} w={1044} h={194} style={{ background: "#fff", borderRadius: 46, opacity: 0.8, boxShadow: "0 2px 8px rgba(10,20,30,.08)" }} />
    <A x={32} y={32} w={1096} style={{ background: "#fff", borderRadius: 48, boxShadow: "0 3px 10px rgba(10,20,30,.08)" }}><Avis nom="Luc Martin" k={1.12}>Notre agenceur revient vers vous.</Avis></A>
    <A x={46} y={332} style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 46, fontWeight: 600, letterSpacing: "-.04em" }}><span style={{ width: 84, height: 84, borderRadius: 99, background: ROUGE, color: "#fff", display: "grid", placeItems: "center", fontSize: 44 }}>4</span>réponses à valider</A></Blanche></>);

/** 32,2 s · une ligne et un bouton (49026, « Cooldown ring »). */
const P18 = () => (<><Nuages flou={24} /><Phrase clair y={139} m={["Il ne vous reste qu’à", el(<Past><Tuile taille={50} eclat={0} />valider.</Past>)]} />
  <Blanche y={452} w={1260} h={236} r={66} style={{ display: "grid", alignItems: "center" }}><Avis nom="Marie Durand" k={1.16} droite={<Noir h={122}>Valider</Noir>}>Oui, le samedi de 9 h à 12 h.</Avis></Blanche>
  <Curseur taille={78} cles={[{ f: -20, x: 1508, y: 616 }]} /></>);

/** 34,3 s · l'anneau (52857, « Progress Ring »). */
const P19 = () => { const R = 246, n = 2 * Math.PI * R; return (<><Nuages flou={24} /><Phrase clair y={117} m={["Vous voyez ce qui est", el(<Past><Check size={44} color={S.encre} strokeWidth={2.8} />répondu.</Past>)]} />
  <Blanche y={222} w={760} h={760} r={60} style={{ display: "grid", placeItems: "center" }}><svg width={600} height={600} viewBox="-300 -300 600 600"><circle r={R} fill="none" stroke="#efefef" strokeWidth={40} /><circle r={R} fill="none" stroke={ROUGE} strokeWidth={40} strokeLinecap="round" strokeDasharray={`${(n * 33) / 41} ${n}`} transform="rotate(-90)" /></svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 190, fontWeight: 600, letterSpacing: "-.065em", lineHeight: 1 }}>33</span><span style={{ fontSize: 46, color: S.gris, marginTop: 6 }}>sur 41</span></div></Blanche></>); };

/** 36,4 s · la butte revient, deux lignes. */
const P20 = () => (<><Butte /><Phrase clair y={308} taille={43} m={["Reçue à 21 h."]} /><Phrase clair y={364} taille={43} m={["Prête à 21 h."]} /></>);

/** 37,8 s · le bouton de verre. */
const P21 = () => (<><Butte bas={64} dx={-6} /><Phrase clair y={280} taille={43} m={["Répondez à vos clients"]} /><Phrase clair y={338} taille={43} opacite={0.6} m={["même après la fermeture."]} />
  <A x={0} y={429} w={1920} style={{ display: "flex", justifyContent: "center" }}><Past verre h={140} style={{ padding: "0 66px 0 68px", gap: 28, margin: 0, fontSize: 43, letterSpacing: "-0.045em" }}><Tuile taille={64} eclat={0.2} />Réserver un appel<span style={{ width: 2, height: 46, background: "rgba(255,255,255,.4)", marginLeft: -2 }} /><span style={{ color: "rgba(255,255,255,.72)", fontWeight: 500 }}>Offert</span></Past></A>
  <Curseur taille={54} cles={[{ f: -20, x: 1216, y: 536 }]} /><Phrase clair y={641} taille={30} graisse={500} m={["omegaai.fr"]} /></>);

/** 39,7 s · la tuile dans son écrin, les nuages, l'adresse. */
const P22 = () => (<><AbsoluteFill style={{ overflow: "hidden" }}><Img src={staticFile("decor/cumulus-fin.webp")} style={{ position: "absolute", inset: "-9%", width: "118%", height: "118%", filter: "blur(1.2px) brightness(1.09)" }} /></AbsoluteFill><A x={0} y={217} w={1920} style={{ display: "flex", justifyContent: "center" }}><Ecrin taille={288} /></A><Phrase clair y={704} taille={48} m={["omegaai.fr", el(<span style={{ width: 3, height: 52, background: ROUGE, margin: "0 -4px" }} />, 1)]} /></>);

const P = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P11b, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22];
/** L'instant de la référence pour chaque plan, dans l'ordre. */
export const INSTANTS = [0.6, 2.8, 4.8, 6.2, 8.5, 9.7, 10.9, 12.1, 13.9, 15.0, 16.7, 17.6, 18.6, 19.9, 21.6, 23.4, 25.9, 29.3, 32.2, 34.3, 36.4, 37.8, 39.7];
export const DUREE_DEMANDES = T * P.length;
export const Demandes: React.FC = () => <AbsoluteFill className="une"><style>{UNE_POLICE}</style><AvecCharte charte="ref2">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
