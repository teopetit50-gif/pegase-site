/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Situations.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — trois situations de départ (24/12/2026)

   Trois cartes : le texte en haut, le dessin de la situation dessous. Les
   trois photos de bureau d'avant (12/12) sont parties, Teo ne veut plus de
   photos de banque d'images. Chaque dessin (charte/Dessins.tsx) montre ce
   que dit sa carte. Les mots : SITUATIONS (textes.ts). Le style : `gs-`,
   dans app/garder-ou-remplacer/garder.css.
   ══════════════════════════════════════════════════════════════════════ */
import Dessin from "@/components/en/charte/Dessins";
import { AMORCES, SITUATIONS } from "@/components/en/garder/textes";
import { Amorce, Conteneur, SECTION, Titre } from "@/components/garder/ui";

export default function Situations() {
  return (
    <section id="situations" data-monde="clair" className={SECTION} aria-labelledby="situations-titre">
      <Conteneur>
        <header className="mb-10 flex flex-col gap-4 sm:mb-12 md:mb-16">
          <Amorce>{AMORCES.situations}</Amorce>
          <Titre id="situations-titre">{SITUATIONS.titre}</Titre>
        </header>
        <div className="gs-grille">
          {SITUATIONS.cartes.map((c) => (
            <article key={c.titre} className="gs-carte">
              <div className="gs-texte">
                <p>{c.amorce}</p>
                <h3>{c.titre}</h3>
                <ul>
                  {c.signes.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="gs-dessin">
                <Dessin nom={c.dessin} />
              </div>
            </article>
          ))}
        </div>
      </Conteneur>
    </section>
  );
}
