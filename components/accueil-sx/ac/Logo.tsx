import type { SimpleIcon } from "simple-icons";

/** Un logo de marque, à sa couleur (simple-icons). */
export function Logo({ icone, taille }: { icone: SimpleIcon; taille: number }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} fill={`#${icone.hex}`} role="img" aria-label={icone.title}>
      <path d={icone.path} />
    </svg>
  );
}
