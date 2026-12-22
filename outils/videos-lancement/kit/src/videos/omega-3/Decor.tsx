import React from "react";
import { Img, staticFile } from "remotion";
import { mix } from "../../kit/theme";
import { Pellicule } from "./objets";
import { useT } from "./base";

/** Les trois vues du même bureau, en calques : l'avant bouge plus que le fond, la profondeur se sent. */
const VUES = {
  nuit: { calques: ["fond", "bureau", "avant"], w: 2156, h: 1213, lampe: [-227, -396] },
  serre: { calques: ["fond", "bureau"], w: 1360, h: 842, lampe: [0, 0] },
  matin: { calques: ["fond", "bureau"], w: 1360, h: 842, lampe: [0, 0] },
} as const;
const PROFONDEUR: Record<string, number> = { fond: 0.55, bureau: 1, avant: 1.5 };

/** Vue centrée dans sa boîte de w × h. s : grossissement ; (dx, dy) : déplacement de la caméra, réparti selon la profondeur. */
export const Decor: React.FC<{ vue: keyof typeof VUES; w: number; h: number; s?: number; dx?: number; dy?: number; cx?: number; cy?: number; halo?: number; grain?: number; style?: React.CSSProperties; filtre?: string }> = ({ vue, w, h, s = 1, dx = 0, dy = 0, cx = 0, cy = 0, halo = 0, grain = 1, style, filtre }) => {
  const v = VUES[vue], t = useT(), base = Math.max(w / 1920 / (v.w === 2156 ? 1 : 1260 / 1920), h / (v.w === 2156 ? 1080 : 780));
  const frais = 1 + 0.02 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", background: "#0b0705", ...style }}>
      <div style={{ position: "absolute", left: w / 2, top: h / 2, width: 0, height: 0, transform: `scale(${s * base}) translate(${-cx}px,${-cy}px)`, filter: filtre }}>
        {v.calques.map((c) => { const k = PROFONDEUR[c]; return <Img key={c} src={staticFile(`decor/bureau-${vue}-${c}.webp`)} style={{ position: "absolute", left: -v.w / 2, top: -v.h / 2, width: v.w, height: v.h, transform: `translate(${dx * k}px,${dy * k}px) scale(${mix(1, 1 + (s - 1) * 0.12, k - 0.55)})` }} />; })}
        {halo > 0 ? <div style={{ position: "absolute", left: v.lampe[0] - 620, top: v.lampe[1] - 560, width: 1240, height: 1240, mixBlendMode: "screen", opacity: halo * frais, background: "radial-gradient(circle,rgba(255,176,92,.42) 0%,rgba(255,132,54,.2) 16%,rgba(255,96,30,.07) 38%,rgba(255,80,20,0) 66%)" }} /> : null}
      </div>
      {grain > 0 ? <Pellicule force={grain} /> : null}
    </div>
  );
};
