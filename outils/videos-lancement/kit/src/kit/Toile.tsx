import React, { useLayoutEffect, useRef } from "react";
import { adoucir, sousImages } from "./flou";
import { AbsoluteFill, getInputProps, staticFile, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";
import { Scene, Verre } from "./Verre";

/** Images nécessaires à une scène : elles se chargent à la demande, l'image attend qu'elles soient là. */
const besoins = (s: Scene) => { const n = new Set<string>(["gobo"]); if (s.fond.ciel) n.add(`art${s.fond.ciel[0]}`); if (s.fond.photo && s.fond.photo.a > 0) { ["bureau0", "bureau1", "bureau2"].forEach((x) => n.add(x)); const j = Math.floor(Math.max(0, s.fond.photo.jour)); n.add(`jour${j}`); n.add(`jour${Math.min(j + 1, JOURS - 1)}`); } if (s.fond.photo2 && s.fond.photo2.a > 0) n.add(s.fond.photo2.nom); for (const a of s.feuilles) { if (a.art !== undefined) n.add(`art${a.art}`); if (a.contenu) n.add(a.contenu); if (a.contenu2) n.add(a.contenu2); } return n; };
/** nombre d'éclairages rendus du bureau (jour0 … jourN) */ export const JOURS = 13;
const chemin = (n: string) => staticFile(`omega6/${/^(art|jour|bureau|gobo)/.test(n) ? "" : "tex/"}${n}.webp`);
/** `scene(f)` : f en base 30. Le flou de mouvement moyenne plusieurs instants (toute la durée de l’image à 60 i/s, comme un obturateur à 180° à 30 i/s) ; leur nombre se calcule seul (`flou.ts`). `rapide` : [début, fin, minimum] pour ce qui bouge sans feuille, comme la photo. */
export const Toile: React.FC<{ scene: (f: number) => Scene; rapide?: [number, number, number][]; echelle?: number }> = ({ scene, rapide = [], echelle: ech = 1 }) => {
  const br = !!(getInputProps() as { brouillon?: boolean }).brouillon, echelle = br ? 0.5 : ech; // --props='{"brouillon":true}' : moitié moins de points, flou de mouvement grossier
  const im = useCurrentFrame(), { fps, width, height } = useVideoConfig(), cv = useRef<HTMLCanvasElement>(null), v = useRef<Verre | null>(null), { delayRender, continueRender, cancelRender } = useDelayRender();
  useLayoutEffect(() => {
    const h = delayRender(`matière ${im}`, { timeoutInMilliseconds: 180000 }), f = (im * 30) / fps, pas = 30 / fps, voulu = Math.max(sousImages(scene, f, pas), rapide.find(([a, b]) => f >= a && f < b)?.[2] ?? 1), K = br ? Math.ceil(voulu / 4) : voulu; let fini = false;
    const go = async () => {
      if (!v.current) v.current = new Verre(cv.current!);
      const S = Array.from({ length: K }, (_, i) => scene(f + (K > 1 ? ((i + 0.5) / K - 0.5) * pas : 0))), n = new Set<string>(); adoucir(S); S.forEach((s) => besoins(s).forEach((x) => n.add(x)));
      await Promise.all([...n].filter((x) => !v.current!.tx.has(x)).map(async (x) => { const i = new Image(); i.src = chemin(x); await i.decode().catch(() => { throw new Error("image absente : " + x); }); if (!v.current!.tx.has(x)) v.current!.charge(x, i, /^art/.test(x)); }));
      if (fini) return; v.current.rend(S, im); continueRender(h);
    };
    go().catch((e) => cancelRender(e)); return () => { fini = true; continueRender(h); };
  }, [im, fps, scene, rapide, delayRender, continueRender, cancelRender]);
  return <AbsoluteFill><canvas ref={cv} width={width * echelle} height={height * echelle} style={{ width, height }} /></AbsoluteFill>;
};
