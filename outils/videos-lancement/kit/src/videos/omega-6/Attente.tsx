import React from "react";
import { continueRender, delayRender, getRemotionEnvironment, useCurrentFrame } from "remotion";

/**
 * Rien n'est capturé avant d'être peint. Au rendu, les premières images d'un onglet partaient parfois incomplètes : une phrase, une étiquette ou toute une feuille manquait pendant une image.
 * Les premières images d'un onglet, et celles où l'on saute à un autre endroit du film, laissent donc au navigateur le temps de finir ; les suivantes attendent deux tours de peinture.
 */
export const Attente: React.FC = () => {
  const f = useCurrentFrame(), vues = React.useRef(0), avant = React.useRef(-99);
  React.useLayoutEffect(() => {
    if (!getRemotionEnvironment().isRendering) return;
    const h = delayRender("peinture de l'image", { timeoutInMilliseconds: 180000 }), saut = Math.abs(f - avant.current) > 12, long = saut || vues.current < 4;
    vues.current = saut ? 0 : vues.current + 1; avant.current = f;
    let n = long ? 6 : 2, fini = false; const suite = () => { if (fini) return; if (n-- > 0) requestAnimationFrame(suite); else { fini = true; continueRender(h); } };
    const m = setTimeout(() => document.fonts.ready.then(suite), long ? 300 : 0);
    return () => { clearTimeout(m); if (!fini) { fini = true; continueRender(h); } };
  }, [f]);
  return null;
};
