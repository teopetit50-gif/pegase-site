import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import type { Post } from "@/lib/content";

/* ══════════════════════════════════════════════════════════════════════
   /blog : pièces partagées entre la liste et les pages article. Les
   couvertures sont des dessins depuis le 23/12/2026 (Couverture.tsx) ; la
   couverture composée avec sa photo et son astérisque est retirée.
   ══════════════════════════════════════════════════════════════════════ */

/* Temps de lecture calculé depuis le corps (≈ 200 mots/minute, arrondi
   au supérieur) — aucune valeur saisie à la main, donc jamais fausse. */
export function tempsLecture(post: Post): number {
  const mots = post.body
    .flatMap((b) => [b.h, b.q, b.p, ...(b.liste ?? []), ...(b.etapes ?? []), ...(b.tableau?.lignes.flat() ?? [])])
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(mots / 200));
}

export function IconeCalendrier({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}

/* ——— bandeau CTA de fin de page (gris doux, arrondi 16, centré) ——— */
export function BlogCta() {
  /* 25/11/2026 — l'appel final du blog prend le bandeau d'appel de la
     charte (components/charte/Appel.tsx) et son bouton blanc. Ne sert
     qu'aux pages du blog, toutes deux dans <Cadre>. Texte inchangé ; le
     lien va droit à l'audit (/commencer y redirigeait). */
  return (
    <Appel
      titre="Et pour votre entreprise&nbsp;?"
      chapo="Un article parle en général. L'appel parle de vous : en une heure, nous chiffrons ce que vous coûte votre tâche la plus lourde."
      actions={
        <Bouton href="/reserver-un-audit" icone="calendrier">
          Réserver un appel
        </Bouton>
      }
    />
  );
}
