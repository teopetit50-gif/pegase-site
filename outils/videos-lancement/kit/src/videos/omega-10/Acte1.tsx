import React from "react";
import { MessageSquareText, Package, ReceiptText, CircleAlert } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { E, amorti, mix, ms, p, useF } from "../../kit/theme";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { Balaye, halo, Lettres, lin, mel, Roule, T, UI, VerreNuit, VOIX } from "./Pieces";

/* ───────── 0-30 · le titre pèse ───────── */
const COUPE1 = 30, D1 = ms(290);
const fuite = (q: number) => -760 * Math.max(0, (q - COUPE1 + D1) / D1) ** 3;
export const Geant: React.FC = () => {
  const f = useF(), v = f > COUPE1 - D1 ? vitesse(fuite, f) : 0;
  const lettre = (dy: number, tau: number) => (i: number): React.CSSProperties => { const t = 1 - Math.exp(-(f + 3.2 - i * 0.55) / tau); return { transform: `translateY(${(1 - t) * dy}px)` }; };
  return (
    <AbsoluteFill style={{ transform: `scale(${1 + f * 0.0016})` }}>
      <FlouMouvement vx={v} style={{ position: "absolute", inset: 0, transform: `translateX(${fuite(f)}px)` }}>
        <div style={{ filter: "drop-shadow(0 0 7px rgba(255,255,255,.62)) drop-shadow(0 0 30px rgba(255,235,225,.3))" }}>
          <Lettres texte="Votre" taille={452} pose={lettre(150, 4.6)} style={{ position: "absolute", left: 118, top: 26, color: "#fff", lineHeight: 1 }} />
          <Lettres texte="logiciel" taille={452} pose={lettre(236, 5.6)} style={{ position: "absolute", left: 384, top: 452, color: "#fff", lineHeight: 1 }} />
        </div>
      </FlouMouvement>
    </AbsoluteFill>
  );
};

/* ───────── 30-76 · la phrase ───────── */
export const Phrase: React.FC = () => {
  const f = useF(), g = (q: number) => 210 * Math.exp(-(q - COUPE1) / ms(100)), v = -vitesse(g, f);
  const h = p(f, 60, 14, E.chute);
  return (
    <AbsoluteFill style={{ transform: `translateY(${-h * 210}px) scale(${1 + (f - 30) * 0.0016})`, alignItems: "center", justifyContent: "center", filter: h > 0 ? `blur(${h * 7}px)` : undefined }}>
      <FlouMouvement vx={v} style={{ transform: `translateX(${g(f)}px)` }}>
        <div style={{ ...VOIX, fontSize: 150, color: "#fff", textAlign: "center", lineHeight: 1.14, filter: halo(0.75) }}>
          <div><Balaye de={20} duree={2} a={62} dureeSortie={9}>Votre logiciel</Balaye></div>
          <div><Balaye de={29} duree={17} a={64} dureeSortie={9} teinte={T.braise} flou={9}>vous donne du travail.</Balaye></div>
        </div>
      </FlouMouvement>
    </AbsoluteFill>
  );
};

/* ───────── 66-135 · les tâches s'empilent ───────── */
const TACHES = [
  { I: ReceiptText, qui: "Comptabilité", n: "12", quoi: "factures à saisir.", h: "08:05", dx: 96 },
  { I: MessageSquareText, qui: "Clients", n: "8", quoi: "messages à traiter.", h: "08:20", dx: -118 },
  { I: Package, qui: "Dépôt", n: "38", quoi: "articles à vérifier.", h: "08:40", dx: 52 },
];
export const COUPE2 = 135;
const ARR = [67, 84, 101], HC = 212, PAS = HC + 26;
export const Pile: React.FC = () => {
  const f = useF(), pose = (q: number, k: number) => amorti(q, ARR[k], 4.4);
  const n = (q: number) => pose(q, 0) + pose(q, 1) + pose(q, 2);
  /* la pile se tasse à chaque arrivée : les intervalles se referment, puis se rouvrent sans rebond */
  const tasse = (q: number) => ARR.slice(1).reduce((s, a) => s + (q < a + 2 ? 0 : p(q, a + 2, 3.5, E.jet) * Math.exp(-Math.max(0, q - a - 5.5) / 7)), 0);
  const Y = (q: number, k: number) => 540 + (k - (Math.max(1, n(q)) - 1) / 2) * (PAS - 15 * tasse(q)) + (1 - pose(q, k)) * 560;
  /* la caméra avance dans la dernière carte ; la coupe tombe en pleine avancée */
  const av = p(f, COUPE2 - 11, 11, E.chute), s = 1 + (f - 66) * 0.0011 + av * 0.62, r = av;
  const foyer = Y(f, 2);
  return (
    <AbsoluteFill style={{ transformOrigin: `${960 + 52}px ${foyer}px`, transform: `translate(${-52 * av}px, ${(470 - foyer) * av}px) scale(${s})` }}>
      {TACHES.map((c, k) => {
        if (f < ARR[k]) return null;
        const y = Y(f, k), w = 900, der = k === 2, d = ARR[k], o = p(f, d, 3.5, lin) * (der ? 1 : 1 - r * 1.3);
        const blanc = der ? r : 0;
        return (
          <FlouMouvement key={k} vy={vitesse((q) => Y(q, k), f) * 0.8} style={{ position: "absolute", left: 960 + c.dx - w / 2, top: y - HC / 2, width: w, height: HC, opacity: Math.max(0, o) }}>
            <VerreNuit w={w} h={HC} r={46} v={0.1} style={blanc > 0 ? { background: `rgba(253,224,224,${0.12 + 0.88 * blanc})` } : undefined}>
              <div style={{ ...UI, position: "absolute", left: 46, top: 40, display: "flex", alignItems: "center", gap: 15, fontSize: 35, fontWeight: 430, color: blanc > 0 ? mel("#d8cfcb", "#a07c7a", blanc) : "rgba(255,255,255,.66)", opacity: 1 - blanc }}>
                <c.I size={35} strokeWidth={1.7} /><Balaye de={d + 2} duree={8} couleur={"rgba(255,255,255,.66)"} teinte={T.braise} flou={3}>{c.qui}</Balaye>
              </div>
              <div style={{ ...UI, position: "absolute", left: 44, top: 96, fontSize: 60, fontWeight: 480, letterSpacing: "-0.03em", color: "#fff", opacity: 1 - blanc }}><Balaye de={d + 4} duree={11} teinte={T.braise} flou={4}><b style={{ fontWeight: 620 }}>{c.n}</b> {c.quoi}</Balaye></div>
              <div style={{ ...UI, position: "absolute", right: 42, top: 44, fontSize: 28, fontWeight: 430, letterSpacing: 0, color: "rgba(255,255,255,.44)", opacity: (1 - blanc) * p(f, d + 9, 8, lin) }}>{c.h}</div>
            </VerreNuit>
          </FlouMouvement>
        );
      })}
    </AbsoluteFill>
  );
};

/* ───────── 135-236 · la journée, et demain ───────── */
const L1 = 1290, H1 = 588;
const COCHES = [161, 167, 173], DEMAIN = 190, FERME = 222;
const Case: React.FC<{ t: number }> = ({ t }) => (
  <svg width={62} height={62} viewBox="0 0 62 62" style={{ display: "block", flexShrink: 0 }}>
    <circle cx="31" cy="31" r="27.5" fill={T.rouge} fillOpacity={t} stroke={mel("#dba6a2", T.rouge, t)} strokeWidth="4.5" />
    {t > 0.02 ? <path d="M19.5 31.8 L27.4 39.6 L43 23" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p(t, 0.25, 0.75, lin)} 2`} /> : null}
  </svg>
);
export const Journee: React.FC = () => {
  const f = useF();
  /* arrivée : la carte continue l'avancée du plan précédent */
  const pose = 1 - 0.13 * Math.exp(-(f - COUPE2) / 4.2), derive = 1 + (f - COUPE2) * 0.0013;
  /* sortie : grisée, floue, translucide, elle monte et disparaît (mesuré : 160 ms) */
  const g = p(f, FERME + 3, 7, lin), mt = p(f, FERME + 5, 9, E.chute), part = p(f, FERME + 8, 6, lin);
  if (f >= FERME + 15) return null;
  const rosit = 1 - amorti(f, COUPE2 + 6, 7), fond = mel(mel(T.rose, "#fbc3bf", rosit * p(f, COUPE2 + 1, 5, lin)), "#6f7475", g);
  /* pastille : du coin bas droit, elle remonte le bord en trois images */
  const pm = p(f, 143, 4.5, E.jet), pf = p(f, FERME, 4, E.chute), px = 1290 - 398 + 58, py = mix(H1 - 60, -54, pm), pulse = Math.exp(-Math.max(0, f - DEMAIN - 5) / 6) * p(f, DEMAIN + 3, 2.5, lin);
  const fait = p(f, 175, 5, lin) * (1 - p(f, DEMAIN + 2, 3, lin));
  return (
    <AbsoluteFill style={{ transformOrigin: "960px 440px", transform: `scale(${pose * derive})` }}>
      <div style={{ position: "absolute", left: 960 - L1 / 2, top: 132, width: L1, height: H1, transform: `translateY(${-mt * 420}px) rotate(${mt * -1.5}deg)`, opacity: (1 - part) * (1 - 0.35 * g), filter: g > 0 ? `blur(${g * 13}px)` : undefined }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 72, background: fond, boxShadow: `inset 0 0 0 3px ${mel("#f7cdc4", "#a4a9aa", g)}, 0 0 0 4px ${mel("#ec9d8b", "#8d9293", g)}, 0 0 0 6.5px rgba(150,34,14,.55), 0 0 70px rgba(255,86,40,${0.34 * (1 - g) + 0.3 * pulse}), 0 50px 100px -30px rgba(0,0,0,.6)` }} />
        <div style={{ position: "absolute", inset: 0, opacity: 1 - 0.85 * p(f, FERME, 6, lin) }}>
          <div style={{ ...UI, position: "absolute", left: 78, top: 56, fontSize: 62, fontWeight: 460, letterSpacing: "-0.03em", color: "#9c706d" }}>
            <Roule de={DEMAIN} duree={9} h={78} avant="Lundi" apres="Mardi" />
          </div>
          {TACHES.map((c, k) => {
            const t = p(f, COCHES[k], 5, E.jet) * (1 - p(f, DEMAIN + 3 + k * 2.2, 4, lin)), d = COUPE2 + 1 + k * 3.4;
            return (
              <div key={k} style={{ ...UI, position: "absolute", left: 78, right: 78, top: 170 + k * 124, height: 124, display: "flex", alignItems: "center", gap: 34, borderTop: "2.5px solid rgba(160,60,50,.13)" }}>
                <Case t={t} />
                <span style={{ position: "relative", fontSize: 62, fontWeight: 500, letterSpacing: "-0.032em", opacity: 1 - 0.55 * t }}>
                  <Balaye de={d} duree={11} couleur={T.encre} teinte="#e0341a" flou={5}>{c.n} {c.quoi.replace(".", "")}</Balaye>
                  <span style={{ position: "absolute", left: -4, top: "54%", height: 4.5, borderRadius: 4, width: `calc(${t * 100}% + ${8 * t}px)`, background: T.encre }} />
                </span>
                <span style={{ marginLeft: "auto", fontSize: 36, fontWeight: 440, color: "#a98682" }}><Balaye de={d + 5} duree={9} couleur="#a98682" teinte="#e0341a" flou={3}>{c.qui}</Balaye></span>
              </div>
            );
          })}
        </div>
        {f >= 143 && pf < 1 ? (
          <FlouMouvement vy={pm < 1 ? 60 * (1 - pm) : 0} style={{ position: "absolute", left: px, top: py, width: 398, height: 120, transform: `rotate(${(1 - amorti(f, 143, 3)) * -9}deg) scale(${(1 - pf * 0.86) * (1 + 0.06 * pulse)}, ${1 - pf * 0.6})`, opacity: 1 - p(f, FERME + 3, 2, lin) }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 60, background: `radial-gradient(90% 160% at 4% 108%,rgba(255,118,72,${0.5 * (1 - fait)}) 0%,transparent 46%),linear-gradient(98deg,${mel("#7c1204", "#744540", fait)} 0%,${mel("#b3240c", "#8d5a53", fait)} 55%,${mel("#d9421c", "#9c675e", fait)} 100%)`, boxShadow: `0 0 0 4px ${mel("#ffb08a", "#d9b3aa", fait)}, 0 0 ${26 + 46 * pulse}px rgba(255,92,40,${0.55 * (1 - fait) + 0.4 * pulse}), 0 26px 44px -12px rgba(110,16,4,.5), inset 0 2px 0 rgba(255,220,190,.38)` }} />
            <div style={{ ...UI, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontSize: 48, fontWeight: 500, color: "#fff", opacity: (1 - pf * 2) * (1 - 0.35 * fait) }}><CircleAlert size={52} strokeWidth={1.9} color={mel("#ff9d76", "#ffd2b8", fait)} />À faire</div>
          </FlouMouvement>
        ) : null}
      </div>
      <div style={{ ...VOIX, position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 128, color: "#fff", filter: halo(0.75) }}>
        <Balaye de={180} duree={17} a={FERME - 2} dureeSortie={9} teinte={T.braise} flou={8}>Et demain, il recommence.</Balaye>
      </div>
    </AbsoluteFill>
  );
};
