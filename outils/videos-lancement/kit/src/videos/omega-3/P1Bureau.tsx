import React from "react";
import { AbsoluteFill } from "remotion";
import { E, mix } from "../../kit/theme";
import { bosse, boite, lin, Ligne, mesurer, monte, nait, piste, q, useT } from "./base";
import { INTER } from "../../kit/theme";
import { Decor } from "./Decor";
import { OMBRE_CARTE } from "./objets";
import { Tableur } from "./Tableur";

const PHRASE = "Gérer une entreprise, c’est du travail.", CORPS = 72;

/** 0–2,2 s : le titre dans son cadre de visée. Les coins se posent, les filets se tracent, les poignées apparaissent. */
const Visee: React.FC = () => {
  const t = useT(), l = mesurer(PHRASE, { taille: CORPS, graisse: 600, chasse: -0.045, police: INTER }).w, k = 25 * (1 - q(t, 0, 0.13)), o = (1 - q(t, 2.2, 2.3, lin)) * q(t, 0, 0.05, lin);
  const x0 = 960 - l / 2 - 72, x1 = 960 + l / 2 + 72, y0 = 756, y1 = 928, m = 11, u = q(t, 0.13, 0.36, E.doux), u2 = q(t, 0.2, 0.42, E.doux), pt = q(t, 0.38, 0.48);
  const coin = (x: number, y: number, a: number, b: number) => <path key={`${a}${b}`} d={`M${x + a * 36} ${y}H${x}V${y + b * 36}`} fill="none" stroke="#fff" strokeWidth="3.6" />;
  return (<div style={{ opacity: o }}>
    <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
      {coin(x0 - m - k, y0 - m - k, 1, 1)}{coin(x1 + m + k, y0 - m - k, -1, 1)}{coin(x0 - m - k, y1 + m + k, 1, -1)}{coin(x1 + m + k, y1 + m + k, -1, -1)}
      <g stroke="rgba(255,255,255,.52)" strokeWidth="1.5" fill="none">
        <path d={`M${x0} ${y0}H${x1}`} pathLength={1} strokeDasharray={`${u} 2`} /><path d={`M${x1} ${y0}V${y1}`} pathLength={1} strokeDasharray={`${u2} 2`} />
        <path d={`M${x1} ${y1}H${x0}`} pathLength={1} strokeDasharray={`${u} 2`} /><path d={`M${x0} ${y1}V${y0}`} pathLength={1} strokeDasharray={`${u2} 2`} />
      </g>
      {[[960, y0], [960, y1], [x0, (y0 + y1) / 2], [x1, (y0 + y1) / 2]].map(([x, y], i) => <rect key={i} x={x - 4.5 * pt} y={y - 4.5 * pt} width={9 * pt} height={9 * pt} rx="1.5" fill="#fff" />)}
    </svg>
    <Ligne x={960} ancre="c" base={866} texte={PHRASE} taille={CORPS} chasse={-0.045} couleur="#fff" lettre={monte(t, 0.08, CORPS, { pas: 0.045, lettre: 0.006, duree: 0.3 })} ombre="0 2px 22px rgba(0,0,0,.35)" />
  </div>);
};

/** 2,3–3,4 s : la flèche dessinée à la main, de la phrase vers la lampe encore allumée. */
const VersLaLampe: React.FC = () => {
  const t = useT(), u = q(t, 2.5, 2.7, E.doux), tete = q(t, 2.63, 2.76), o = 1 - q(t, 3.38, 3.46, lin), corde = "M1254 898C1348 838 1392 700 1346 566C1306 450 1218 384 1106 354";
  return (<div style={{ opacity: o }}>
    <Ligne x={960} ancre="c" base={957} texte="Surtout après 19 h." taille={66} chasse={-0.045} couleur="#fff" lettre={nait(t, [2.29, 2.38, 2.47, 2.52], 0.16)} ombre="0 2px 20px rgba(0,0,0,.4)" />
    <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 2px 9px rgba(0,0,0,.28))" }}>
      {u > 0 ? <path d={corde} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" pathLength={1} strokeDasharray={`${u * 0.985} 2`} /> : null}
      {tete > 0 ? <path d="M1074 338L1137 333L1114 385Z" fill="#fff" stroke="#fff" strokeWidth="4" strokeLinejoin="round" style={{ transformOrigin: "1118px 358px", transform: `scale(${tete})` }} /> : null}
    </svg>
  </div>);
};

/** 0–4,8 s : l'image plein cadre, la coupe sèche, puis la fermeture en carte ; le tableur prend la place de la photo. */
export const P1Bureau: React.FC = () => {
  const t = useT();
  const b = piste(t, [[3.4, 0, 0, 1920, 1080, 0], [3.453, 10, 5, 1909, 1096, 26], [3.533, 57, 37, 1860, 1122, 40], [3.633, 294, 159, 1626, 1136, 42], [3.733, 432, 228, 1488, 1130, 42], [3.833, 510, 270, 1410, 1124, 42], [3.933, 549, 288, 1371, 1118, 41], [4.033, 564, 297, 1356, 1112, 40], [4.18, 569, 298, 1351, 1110, 40], [4.7, 561, 283, 1359, 1114, 40], [4.767, 566, 286, 1356, 1104, 46], [4.8, 600, 318, 1344, 1083, 86], [4.833, 666, 380, 1324, 1066, 110], [4.867, 744, 450, 1301, 1022, 176], [4.9, 811, 509, 1277, 987, 223], [4.933, 846, 544, 1269, 967, 212], [4.967, 850, 552, 1254, 956, 202]]);
  const w = b[2] - b[0], h = b[3] - b[1], plein = t < 3.4, photo = 1 - q(t, 3.47, 3.64, E.doux), serre = t >= 2.2;
  const s = serre ? 1.32 * (1 + 0.05 * (t - 2.2)) : 1 + 0.021 * t, dx = serre ? mix(7, -7, (t - 2.2) / 1.2) : mix(11, -11, t / 2.2);
  return (
    <AbsoluteFill>
      <div style={{ ...boite(b), overflow: "hidden", background: "#fff", boxShadow: plein ? undefined : OMBRE_CARTE }}>
        {!plein ? <Tableur w={w} h={h} /> : null}
        {photo > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: photo, filter: photo < 1 ? `blur(${(1 - photo) * 16}px)` : undefined }}>
            <div style={{ position: "absolute", left: w / 2 - 960, top: h / 2 - 540, width: 1920, height: 1080, transform: plein ? undefined : `scale(${Math.max(w / 1920, h / 1080)})` }}>
              <Decor vue="nuit" w={1920} h={1080} s={s} cx={serre ? -150 : 0} cy={serre ? -197 : 0} dx={dx} dy={serre ? 0 : mix(-3, 5, t / 2.2)} halo={1} />
              <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(6,3,2,0) 48%,rgba(6,3,2,.5) 76%,rgba(6,3,2,.78) 100%)" }} />
              <AbsoluteFill style={{ background: "radial-gradient(75% 80% at 50% 45%,rgba(0,0,0,0) 55%,rgba(4,2,1,.42) 100%)" }} />
              {t < 2.32 ? <Visee /> : null}{t >= 2.2 ? <VersLaLampe /> : null}
            </div>
          </div>) : null}
        {t > 4.78 ? <AbsoluteFill style={{ background: "#121113", opacity: q(t, 4.8, 4.91, E.doux) }} /> : null}
        {!plein && t < 4.78 ? <AbsoluteFill style={{ borderRadius: b[4], boxShadow: `inset 0 0 0 1px rgba(40,30,20,${0.07 * (1 - bosse(t, 3.4, 3.7))})` }} /> : null}
      </div>
    </AbsoluteFill>
  );
};
