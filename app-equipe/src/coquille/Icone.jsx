import { TRACES } from './traces.js';

/** Une icône. Celles de l'image gardent leur balisage d'origine, attribut pour attribut. */
export function Icone({ nom, taille, className = '', ...reste }) {
  const trace = TRACES[nom];
  if (!trace) return null;
  const corps = { __html: trace.corps };
  // Une icône cliquable porte un nom ; les autres sont décoratives.
  const cache = reste['aria-label'] ? undefined : 'true';
  if (trace.attrs) {
    // Les trois dessins de l'image hors du jeu Solar : leurs attributs propres (taille comprise).
    const dimensions = taille ? { width: taille, height: taille } : {};
    return <svg {...trace.attrs} {...dimensions} className={className || undefined} aria-hidden={cache} {...reste} dangerouslySetInnerHTML={corps} />;
  }
  const cote = (taille || 16) + 'px';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      className={`solar solar-${nom}${className ? ' ' + className : ''}`}
      style={{ width: cote, height: cote }}
      color="var(--solar-color, currentColor)"
      strokeWidth="var(--solar-stroke-width, 1.5)"
      aria-hidden={cache}
      {...reste}
      dangerouslySetInnerHTML={corps}
    />
  );
}
