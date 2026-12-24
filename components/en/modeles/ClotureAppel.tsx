/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/modeles/ClotureAppel.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import Dessin from "@/components/en/charte/Dessins";
import "@/components/modeles/ClotureAppel.css";

/* ══════════════════════════════════════════════════════════════════════
   <ClotureAppel> — la carte d'appel qui ferme /modeles

   Partie de `cta10` de shadcnblocks (14/09/2026) : une carte sombre, le
   titre et la phrase, deux boutons, puis trois faits sous un filet.
   24/12/2026 — la photo de fond (`brief.jpg`) et ses deux voiles partent,
   Teo ne veut plus de photos de banque d'images. À droite, un dessin : le
   site en ligne et la première demande qui en arrive (charte/Dessins.tsx).
   Les boutons passent sous la phrase. Les textes ne changent pas.
   ══════════════════════════════════════════════════════════════════════ */

/* Les trois objections à un premier rendez-vous, tombées avant d'être
   posées : le temps, le coût, l'échelle. 15/09 : le Chèque TIC laisse la
   place au multi-enseignes — il reste traité en pleine page sur
   /tarifs/site, mais en tête de clôture il signait « aide aux TPE ». */
const FAITS = [
  { fort: "One hour", doux: "by video call or on site" },
  { fort: "Free", doux: "and no commitment" },
  { fort: "Several websites", doux: "one contact for all of them" },
];

export default function ClotureAppel() {
  return (
    <div className="ca-carte relative isolate overflow-hidden rounded-[18px] border border-white/10 bg-[color:var(--m-sombre)] text-white">
      {/* ——— haut de carte : l'argument et les boutons à gauche, le dessin à droite ——— */}
      <div className="ca-haut">
        <div className="ca-argument">
          {/* 28/08 — pas de promesse d'entretien : la phrase vise le démarrage.
              24ch : « Votre vitrine démarre en / deux minutes » en deux lignes
              à partir de lg ; trois sur téléphone, où la colonne fait 286 px. */}
          <h2 data-intertitre className="m-h2 max-w-[24ch] text-white">
             Put your website to work. </h2>
          {/* Cinq lignes à 390 : hérité de la Cloture, où la phrase faisait
              déjà cinq lignes ; le texte est conservé tel quel. */}
          <p className="mt-5 max-w-[52ch] text-[clamp(0.95rem,1.3vw,1.1rem)] leading-relaxed text-white/70">
             Choose a template, we write all the content. Every request is followed from the first click to payment. </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
          {/* 02/09 (Teo) : comme le « Commencer » du hero, direct vers l'offre
              site — pas l'aiguillage à trois cartes.
              `justify-between` : quand le bouton est plein largeur (sous sm),
              la pastille reste calée au bord droit comme dans le hero au lieu
              de suivre le texte au centre — avec `pl-6 pr-2.5`, un centrage
              aurait décalé le groupe de 7 px vers la droite. */}
          <Link
            href="/tarifs/site"
            className="ca-btn ca-btn--principal m-btn-clair w-full justify-between py-3 pl-6 pr-2.5 sm:w-auto"
          >
             Get started <span className="m-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
                  stroke="#fff"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

          {/* 07/12/2026 — plus aucun prix public (Teo) : le lien mène aux
              trois formules, chiffrées à l'audit.
              01/09 — le prix du site est public (/tarifs/site) : la clôture
              le mentionne sans vendre, le lien porte la transaction ailleurs.
              Contour léger du second bouton du hero (« Voir les N modèles »),
              pour que les deux contours ne pèsent pas le même poids. */}
          <Link
            href="/tarifs/site"
            className="ca-btn w-full justify-center border border-white/25 px-6 py-3 text-white/90 transition-colors hover:border-white/45 hover:text-white sm:w-auto"
          >
             See the three plans </Link>

          <p className="text-[13px] leading-relaxed text-white/55 sm:basis-full">
             Three plans, priced during the call and paid once. Several brands or a need outside the catalog: on quote. </p>
          </div>
        </div>

        <Dessin nom="site" />
      </div>

      {/* ——— pied de carte : les trois faits ———
          Filet au-dessus, puis trois colonnes séparées par des filets
          verticaux à partir de sm. En dessous ils s'empilent : trois
          colonnes de 90 px sur un téléphone donneraient des mots coupés.
          Poids 400 sur les chiffres, comme la Cloture et le bandeau de
          faits de la page : tout .modeles tient au 400, la hiérarchie se
          fait par la taille. */}
      <ul className="mt-12 grid list-none grid-cols-1 gap-y-6 border-t border-white/10 p-0 pt-8 sm:grid-cols-3 sm:gap-y-0">
        {FAITS.map((f, i) => (
          <li
            key={f.fort}
            data-reveal
            className={
              i > 0
                ? "sm:border-l sm:border-white/10 sm:pl-6"
                : "sm:pr-6"
            }
          >
            <p className="text-[clamp(1.25rem,1.7vw,1.5rem)] leading-tight text-white">
              {f.fort}
            </p>
            <p className="mt-1.5 text-[13.5px] text-white/70">{f.doux}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
