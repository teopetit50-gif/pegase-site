import React from "react";
import { Bulle, ENCRE, NOIR, SARCELLE, Scene, Symbole, T, arrive, borne, fondu, mix, piste, useS } from "./base";

/* ——— 88,1 à 93,0 s · le petit signe se replie et devient le symbole ; le nom sort du flou de gauche à droite (images 88,5, 89,75, 90,5 et 91,5) ——— */
const NOM = [..."Omega"], TS = 168, LN = 376, ECART = 36, X0 = 640 - (TS + ECART + LN) / 2;
const Signature: React.FC = () => {
  const s = useS(), plie = piste(s, [[89.6, 0], [89.72, 0.45], [89.85, 0.8], [90, 1]]), k = piste(s, [[89.6, 0.62], [89.75, 0.7], [89.95, 0.84], [90.3, 1]]), cx = piste(s, [[90.05, 640], [90.3, 560], [90.5, X0 + TS / 2 + 118], [90.75, X0 + TS / 2 + 40], [91.1, X0 + TS / 2 + 4], [91.3, X0 + TS / 2]]), cy = piste(s, [[89.6, 326], [89.75, 325], [90, 346], [90.4, 352]]);
  return <>
    {plie < 0.35 ? <div style={{ position: "absolute", left: 640 - 51, top: 352 - 45, opacity: fondu(s, 88.12, 0.1) * (1 - borne(plie / 0.34)), transform: `scale(${1 - 0.35 * plie},${1 - 0.6 * plie}) translateY(${-20 * plie}px)` }}><Bulle l={102} trait={8.3} /></div> : null}
    {plie > 0 ? <div style={{ position: "absolute", left: cx - TS / 2, top: cy - TS / 2, opacity: borne((plie - 0.15) * 3), transform: `rotate(${mix(-120, 0, arrive(s, 89.6, 0.75))}deg) scale(${k})` }}><Symbole l={TS} /></div> : null}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${cx - (X0 + TS / 2)}px)` }}><T x={X0 + TS + ECART} y={391} t={128.5} g={480} e={-0.012}>{NOM.map((l, i) => { const p = fondu(s, 90.2 + i * 0.085, 0.5); return <span key={i} style={{ display: "inline-block", opacity: borne(p * 1.25 + (s > 90.2 ? 0.16 * fondu(s, 90.2, 0.2) : 0)), filter: p < 1 ? `blur(${(1 - p) * 24}px)` : undefined, transform: `translateX(${(1 - p) * -14}px)` }}>{l}</span>; })}</T></div>
  </>;
};
/* ——— notre dernier plan, absent de l'exemple : la même police et la même place que « Omega travaille. » ——— */
const Demandez: React.FC = () => {
  const s = useS(), e = arrive(s, 93.02, 0.45), b = fondu(s, 93.45, 0.3);
  return <><T x={640} y={372} t={82} a="c" serif c={NOIR} e={-0.012} style={{ opacity: borne(e * 1.6), marginTop: (1 - e) * 10 }}>Demandez.</T><T x={640} y={440} t={27} a="c" c={SARCELLE} e={0.006} style={{ opacity: b }}>omegaai.fr</T></>;
};
export const Fin: React.FC = () => { const s = useS(); return <>
  <Scene de={88.1} a={93.02}><div style={{ opacity: 1 - fondu(s, 92.86, 0.15), color: ENCRE }}><Signature /></div></Scene>
  <Scene de={93} a={99}><Demandez /></Scene>
</>; };
