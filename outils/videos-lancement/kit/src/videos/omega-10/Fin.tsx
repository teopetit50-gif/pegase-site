import React from "react";
import { ArrowRight } from "lucide-react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { amorti, E, mix, p, useF } from "../../kit/theme";
import { NUIT } from "./Acte3";
import { Balaye, Coche10, halo, Iris10, lin, T, UI, VerreNuit, VOIX } from "./Pieces";

/* ───────── 872-975 · « Du travail en moins. Pour tout le monde. » ───────── */
/** Une tâche par équipe. z : profondeur (1 = net). `t` : image où elle se coche, puis elle s'efface. */
const EQUIPES = [
  { n: "12", quoi: "factures à saisir", qui: "Comptabilité", x: 404, y: 190, z: 1, t: 886 },
  { n: "38", quoi: "articles à vérifier", qui: "Dépôt", x: 1424, y: 906, z: 1.12, t: 892 },
  { n: "8", quoi: "messages à traiter", qui: "Clients", x: 1512, y: 204, z: 0.88, t: 896 },
  { n: "6", quoi: "relances à écrire", qui: "Commerce", x: 470, y: 900, z: 0.94, t: 901 },
  { n: "14", quoi: "factures à payer", qui: "Achats", x: 962, y: 112, z: 0.66, t: 907 },
  { n: "3", quoi: "demandes à lire", qui: "Accueil", x: 856, y: 736, z: 0.68, t: 899 },
  { n: "3", quoi: "virements à rapprocher", qui: "Trésorerie", x: 1664, y: 742, z: 0.6, t: 904 },
];
const LE = 610, HE = 152;
/** Montée d'une carte, décalage vertical compris : la coche volante s'en sert pour se poser juste. */
const monte = (f: number, i: number) => { const e = EQUIPES[i], d = 876 + i * 1.3 + (i ? random(`d${i}`) * 2 : 0), q = p(f, e.t + 9, 12, E.chute); return { d, q, dy: (1 - amorti(f, d, i ? 5 : 3)) * (i ? 150 : 60) * e.z - (f - d) * 0.42 * e.z - q * 96 }; };
export const LOGO = 975;
export const MoinsDeTravail: React.FC = () => {
  const f = useF(), s = 1 + (f - NUIT) * 0.0012, part = p(f, LOGO - 11, 11, E.chute);
  return (
    <AbsoluteFill style={{ transform: `scale(${s + part * 0.05})` }}>
      {EQUIPES.map((e, i) => {
        const { d, q, dy } = monte(f, i), o = p(f, d, 6, lin), c = i ? p(f, e.t, 8, lin) : f >= NUIT + 13 ? 1 : 0, W = LE, H = HE, net = Math.abs(1 - e.z);
        if (f < d || q >= 1) return null;
        const flou = Math.max(0, net - 0.12) * 13 + q * 14 + (1 - o) * 10;
        return (
          <div key={i} style={{ position: "absolute", left: e.x - W / 2, top: e.y - H / 2, width: W, height: H, opacity: o * (1 - q) * mix(0.62, 1, Math.min(1, e.z)), filter: flou > 0.3 ? `blur(${flou}px)` : undefined, transform: `translateY(${dy}px) scale(${e.z * (1 - q * 0.08)})` }}>
            <VerreNuit w={W} h={H} r={40} v={0.1}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 26, padding: "0 36px" }}>
                {i || c ? <Coche10 t={c} taille={62} vide="rgba(255,255,255,.5)" /> : <span style={{ width: 62, height: 62 }} />}
                <span style={UI}>
                  <span style={{ position: "relative", display: "inline-block", fontSize: 42, fontWeight: 480, letterSpacing: "-0.032em", color: "#fff", opacity: 1 - 0.4 * c }}>{e.n} {e.quoi}<span style={{ position: "absolute", left: -3, top: "54%", height: 3.5, borderRadius: 3, width: `${p(f, e.t + 2, 7, E.jet) * 101}%`, background: "#fff" }} /></span>
                  <span style={{ display: "block", fontSize: 30, fontWeight: 430, color: "rgba(255,255,255,.55)" }}>{e.qui}</span>
                </span>
              </div>
            </VerreNuit>
          </div>
        );
      })}
      <div style={{ ...VOIX, position: "absolute", left: 0, right: 0, top: 540 - 206, textAlign: "center", fontSize: 178, lineHeight: 1.16, color: "#fff", filter: halo(0.85) }}>
        <div><Balaye de={881} duree={16} a={LOGO - 11} dureeSortie={9} flou={10}>Du travail en moins.</Balaye></div>
        <div><Balaye de={921} duree={16} a={LOGO - 9} dureeSortie={9} flou={10}>Pour tout le monde.</Balaye></div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────── 975-1080 · Omega ───────── */
export const Signature: React.FC = () => {
  const f = useF(), d = LOGO - 2, t = (k: number, n = 16) => p(f, d + k, n, E.jet), eteint = 1 - 0.78 * p(f, d + 20, 26, E.doux), s = 1 + (f - d) * 0.0007;
  const CX = 960, CY = 298, R = 118, tr = (k: number, n?: number) => ({ pathLength: 1, strokeDasharray: `${t(k, n)} 2` }), or = p(f, d + 5, 13, E.jet);
  return (
    <AbsoluteFill style={{ transform: `scale(${s})` }}>
      {/* traits de construction du symbole */}
      {/* les deux anneaux du symbole, à l'échelle du cadre : verre très léger, arête éclairée côté lumière */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 1 - 0.3 * p(f, d + 24, 30, E.doux) }}>
        <defs>
          <linearGradient id="verre10" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8fffc" stopOpacity=".13" /><stop offset=".5" stopColor="#ffffff" stopOpacity=".035" /><stop offset="1" stopColor="#ffffff" stopOpacity=".06" /></linearGradient>
          <linearGradient id="arete10" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dffffc" stopOpacity=".7" /><stop offset=".45" stopColor="#ffffff" stopOpacity=".16" /><stop offset="1" stopColor="#ffffff" stopOpacity=".34" /></linearGradient>
        </defs>
        {[1, -1].map((c, i) => { const g = `rotate(${c * (44 + (1 - amorti(f, d + 3, 9)) * 16)} ${CX} 540)`, x = 1500, y = 560; return <g key={c} transform={g}>
          <path fillRule="evenodd" d={`M${CX - x} 540a${x} ${y} 0 1 0 ${2 * x} 0a${x} ${y} 0 1 0 ${-2 * x} 0Z M${CX - x + 190} 540a${x - 190} ${y - 150} 0 1 0 ${2 * (x - 190)} 0a${x - 190} ${y - 150} 0 1 0 ${-2 * (x - 190)} 0Z`} fill="url(#verre10)" opacity={p(f, d + 7 + i * 2, 14, E.doux)} />
          <ellipse cx={CX} cy={540} rx={x} ry={y} fill="none" stroke="url(#arete10)" strokeWidth="1.8" {...tr(2 + i * 2, 22)} />
          <ellipse cx={CX} cy={540} rx={x - 190} ry={y - 150} fill="none" stroke="url(#arete10)" strokeWidth="1.6" {...tr(4 + i * 2, 22)} />
        </g>; })}
      </svg>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: eteint }}>
        <g fill="none" stroke="#fff" strokeWidth="1.6" strokeOpacity=".42">
          <circle cx={CX} cy={CY} r={R} {...tr(0)} /><circle cx={CX} cy={CY} r={R * 1.92} {...tr(2, 20)} strokeOpacity=".2" /><circle cx={CX} cy={CY} r={R * 3.3} {...tr(3, 24)} strokeOpacity=".12" />
          {[45, -45].map((a) => <line key={a} x1={CX - 1300} y1={CY} x2={CX + 1300} y2={CY} transform={`rotate(${a} ${CX} ${CY})`} {...tr(1, 20)} strokeOpacity=".2" />)}
          <line x1={CX} y1={-20} x2={CX} y2={1100} {...tr(2, 20)} strokeOpacity=".16" /><line x1={-20} y1={CY} x2={1940} y2={CY} {...tr(2, 20)} strokeOpacity=".16" />
          <rect x={CX - R} y={CY - R} width={2 * R} height={2 * R} {...tr(4)} strokeOpacity=".3" fill="#fff" fillOpacity={0.03 * t(4)} /><rect x={CX - R} y={CY - R} width={2 * R} height={2 * R} transform={`rotate(45 ${CX} ${CY})`} {...tr(5)} strokeOpacity=".24" />
        </g>
      </svg>
      <Img src={staticFile("logo/omega-blanc.png")} style={{ position: "absolute", left: CX - 122, top: CY - 122, width: 244, height: 244, opacity: or, filter: `blur(${(1 - or) * 12}px) drop-shadow(0 0 ${26}px rgba(150,245,240,.34))`, transform: `rotate(${(1 - amorti(f, d + 5, 6)) * -45}deg) scale(${mix(0.86, 1, amorti(f, d + 5, 6))})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 458, textAlign: "center", ...UI, fontSize: 172, fontWeight: 600, letterSpacing: "-0.058em", color: "#fff", lineHeight: 1.1 }}><Balaye de={d + 9} duree={15} flou={10}>Omega</Balaye></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 676, textAlign: "center", ...VOIX, fontSize: 66, color: "#fff", filter: halo(0.5) }}><Balaye de={d + 19} duree={18} flou={5}>Les agents font le travail. Vous gardez la main.</Balaye></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 846, display: "flex", justifyContent: "center", alignItems: "center", gap: 44, ...UI }}>
        <div style={{ height: 104, borderRadius: 60, padding: "0 30px 0 46px", background: "linear-gradient(180deg,#ffffff,#e9f3f2)", color: T.encre, display: "flex", alignItems: "center", gap: 22, fontSize: 42, fontWeight: 560, letterSpacing: "-0.032em", opacity: p(f, d + 31, 7, lin), transform: `translateY(${(1 - amorti(f, d + 31, 5)) * 54}px)`, boxShadow: "0 0 70px rgba(63,227,221,.28), 0 26px 50px -20px rgba(0,0,0,.7)", position: "relative", overflow: "hidden" }}>
          Réserver un appel<span style={{ width: 56, height: 56, borderRadius: 40, background: T.encre, display: "grid", placeItems: "center" }}><ArrowRight size={32} color="#fff" strokeWidth={2.1} /></span>
          {(() => { const r = p(f, d + 50, 22, E.doux); return r > 0 && r < 1 ? <span style={{ position: "absolute", top: -40, bottom: -40, width: 110, left: `${mix(-30, 118, r)}%`, transform: "rotate(18deg)", background: "linear-gradient(90deg,transparent,rgba(63,227,221,.42),transparent)", filter: "blur(5px)" }} /> : null; })()}
        </div>
        <span style={{ fontSize: 42, fontWeight: 470, color: "#fff" }}><Balaye de={d + 36} duree={11} flou={4}>omegaai.fr</Balaye></span>
      </div>
    </AbsoluteFill>
  );
};

/** Le trou s'ouvre depuis la coche et ramène la nuit. La coche reste un instant devant, puis se pose sur la première tâche. */
export const Trou: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useF();
  return f < NUIT + 24 ? <Iris10 de={NUIT} x={960} y={540}>{children}</Iris10> : <>{children}</>;
};
export const CocheVole: React.FC = () => {
  const f = useF(), t = p(f, NUIT, 13, E.recul), e = EQUIPES[0];
  if (f < NUIT || f >= NUIT + 13) return null;
  const s = 1 + (f - NUIT) * 0.0012, px = 960 + (e.x - LE / 2 + 36 + 31 - 960) * s, py = 540 + (e.y + monte(f, 0).dy - 540) * s;
  const x = mix(960, px, t), y = mix(540, py, t) - Math.sin(t * Math.PI) * 60, c = mix(132, 62 * s, t);
  return <div style={{ position: "absolute", left: x - c / 2, top: y - c / 2 }}><Coche10 t={1} taille={c} /></div>;
};
