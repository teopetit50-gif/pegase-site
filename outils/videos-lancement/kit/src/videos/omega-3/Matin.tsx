import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bouton } from "../../kit/Cartes";
import { Mots } from "../../kit/Mots";
import { Tuile } from "../../kit/Objets";
import { FlouMouvement, vitesse } from "../../kit/Transitions";
import { amorti, E, INTER, mix, ms, p, useF } from "../../kit/theme";
import { Calque } from "./Bureau";
import { im, lin, q, T } from "./temps";
import { Interface, Suite } from "./Travail";
import DESCENTE from "./descente.json";
import ECRAN from "./ecran.json";

/** Homographie : le rectangle w × h vers quatre coins [haut gauche, haut droit, bas droit, bas gauche]. */
const quad = (w: number, h: number, c: number[][]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = c, dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, D = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / D, k = (dx1 * dy3 - dx3 * dy1) / D;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(",")})`;
};
const S1 = 1.045, PAGE = DESCENTE.length;
/** 27,6 → 35,9 s : on sort de l'écran, il se pose dans l'ordinateur du bureau, au matin ; puis la caméra bascule vers le carnet, où le métier est écrit. */
export const Matin: React.FC = () => {
  const f = useF(), Q = ECRAN.coins, w = (Q[1][0] - Q[0][0] + Q[2][0] - Q[3][0]) / 2, h = (Q[3][1] - Q[0][1] + Q[2][1] - Q[1][1]) / 2, cx = (Q[0][0] + Q[1][0] + Q[2][0] + Q[3][0]) / 4, cy = (Q[0][1] + Q[1][1] + Q[2][1] + Q[3][1]) / 4, H = Math.round((1920 * h) / w), s0 = 1920 / w;
  const g = (x: number) => q(x, T.sortie, T.sortie + 1.15, E.recul), t = g(f), S = (x: number) => Math.exp(mix(Math.log(s0), Math.log(S1), g(x))), s = S(f) * (1 + 0.005 * q(f, T.sortie + 0.9, T.descente, lin)), k = Math.min(1, (1 / s - 1 / s0) / (1 / S1 - 1 / s0)), cadre = { x: mix(cx, 1622, Math.max(0, k)), y: mix(cy, 930, Math.max(0, k)), s };
  // à l'instant de la sortie l'écran est plein cadre et droit ; il prend la perspective de l'ordinateur en 200 ms
  const plein = [[cx - w / 2, cy - H / 2 / s0], [cx + w / 2, cy - H / 2 / s0], [cx + w / 2, cy + H / 2 / s0], [cx - w / 2, cy + H / 2 / s0]], j = q(f, T.sortie, T.sortie + 0.32, E.doux), coins = Q.map((c, i) => [mix(plein[i][0], c[0], j), mix(plein[i][1], c[1], j)]);
  const n = q(f, T.flou, T.flou + 0.75, E.doux), v = vitesse((x) => Math.log(S(x)), f);
  const sig = im(T.flou + 0.28);
  // la descente : une suite calculée en 3D, à partir du même cadre ; l'écran et le mur suivent ses mesures
  const i = Math.max(0, Math.min(PAGE - 1, Math.round((f - im(T.descente)) * 2))), D = DESCENTE[i], bas = f >= im(T.descente), monte = (x: number) => { const a = Math.max(0, Math.min(PAGE - 1.001, (x - im(T.descente)) * 2)), b = Math.floor(a); return mix(DESCENTE[b].h, DESCENTE[b + 1].h, a - b); }, net = q(f, T.descente + PAGE / 60 - 0.22, T.descente + PAGE / 60, lin), pousse = 1 + 0.02 * q(f, T.descente + PAGE / 60 - 0.3, T.fin, lin);
  const ecran = <><div style={{ position: "absolute", left: 0, top: (H - 1080) / 2 }}><Interface haut={H} /></div><div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg,rgba(255,255,255,.2),rgba(255,255,255,0) 42%)", opacity: t }} /></>, boite: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1920, height: H, transformOrigin: "0 0" };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#dfe4e6" }}>
      <AbsoluteFill style={{ filter: n > 0.01 || Math.abs(v) > 0.02 ? `blur(${n * 30 + Math.min(3, Math.abs(v) * 26)}px) brightness(${1 + 0.07 * n})` : undefined, transform: `scale(${1 + 0.05 * n})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: bas ? quad(1920, 1080, D.m) : undefined }}><Calque nom="matin-fond" cadre={cadre} k={0.55} /></div>
        {i < 3 ? <Calque nom="matin-e0" cadre={cadre} /> : null}
        {bas ? <div style={{ position: "absolute", inset: 0, transformOrigin: "34% 52%", transform: `scale(${pousse})` }}>
          <Suite nom="descente" de={im(T.descente)} n={PAGE} tenue style={{ left: 0, top: 0, width: 1920, height: 1080, opacity: Math.min(1, (i + 1) / 3) }} />
          {net > 0 ? <Img src={staticFile("decor/descente/fin.webp")} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: net }} /> : null}
          {D.c[3][1] > -40 ? <div style={{ ...boite, transform: quad(1920, H, D.c), filter: i > 2 ? `blur(${mix(0, 9, i / PAGE)}px)` : undefined }}>{ecran}</div> : null}
        </div> : null}
        {bas ? null : <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${960 - cadre.x * s}px,${540 - cadre.y * s}px) scale(${s})` }}><div style={{ ...boite, transform: quad(1920, H, coins) }}>{ecran}</div></div>}
      </AbsoluteFill>
      {/* la phrase tient au mur : elle sort par le haut quand la caméra bascule */}
      {monte(f) > -640 ? <FlouMouvement vy={vitesse(monte, f) * 0.8} style={{ position: "absolute", left: 1040, top: 118, transform: `translateY(${monte(f) - 5 * q(f, 28, 29.75, lin)}px)` }}><Mots morceaux={["Il leur reste\nl’essentiel :\nleur métier."]} de={im(T.matin)} taille={106} interligne={1.1} aligne="left" couleur="#17191d" /></FlouMouvement> : null}
      <AbsoluteFill style={{ background: "radial-gradient(70% 70% at 50% 50%,rgba(255,255,255,.62),rgba(255,255,255,.26))", opacity: n }} />
      {f > sig ? <Signature de={sig} /> : null}
    </AbsoluteFill>
  );
};
const Signature: React.FC<{ de: number }> = ({ de }) => {
  const f = useF(), t = amorti(f, de, ms(120)), nom = (x: number) => (1 - amorti(x, de + 4, ms(120))) * -190, b = p(f, de + 26, 14), u = p(f, de + 32, 14);
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: INTER, color: "#111214" }}>
      <div style={{ position: "absolute", top: 286, display: "flex", alignItems: "center", gap: 36 }}>
        <div style={{ position: "relative", zIndex: 2, opacity: Math.min(1, t * 2.4), transform: `scale(${mix(0.62, 1, t)})` }}><Tuile taille={148} eclat={0.7} /></div>
        <div style={{ clipPath: "inset(-20% -20% -20% -39px)" }}><FlouMouvement vx={vitesse(nom, f)} style={{ fontSize: 158, fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 1.1, opacity: p(f, de + 4, 6), transform: `translateX(${nom(f)}px)` }}>Omega</FlouMouvement></div>
      </div>
      <div style={{ position: "absolute", top: 506 }}><Mots morceaux={["Les agents font le travail. Vous gardez la main."]} de={de + 13} taille={62} chasse={-0.042} couleur="#111214" /></div>
      <div style={{ position: "absolute", top: 660, display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ opacity: b, transform: `translateY(${(1 - b) * 34}px)` }}><Bouton h={104} principal style={{ borderRadius: 52, padding: "0 54px" }}>Réserver un appel</Bouton></div>
        <div style={{ opacity: u, transform: `translateX(${(1 - u) * -30}px)`, fontSize: 46, fontWeight: 600, letterSpacing: "-0.04em" }}>omegaai.fr</div>
      </div>
    </AbsoluteFill>
  );
};
