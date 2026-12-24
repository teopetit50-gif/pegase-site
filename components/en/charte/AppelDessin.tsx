/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/charte/AppelDessin.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { ReactNode } from "react";
import Dessin, { type NomDessin } from "@/components/en/charte/Dessins";

/* La fin de page : le titre et le bouton à gauche, un dessin à droite, sur
   l'encre du site. Prend la place de la photo de fin de page (Photo.tsx,
   22/12/2026), retirée le 24/12 : Teo ne veut plus de photos de banque
   d'images. */
export default function AppelDessin({
  dessin,
  titre,
  chapo,
  points,
  actions,
}: {
  dessin: NomDessin;
  titre: ReactNode;
  chapo?: ReactNode;
  points?: readonly string[];
  actions: ReactNode;
}) {
  return (
    <section className="ch-section">
      <div className="ch-bloc ch-appel-fin" data-gutter-guide="bottom">
        <div className="ch-appel-cadre">
          <div className="ch-appel-texte">
            <h2 className="ch-titre">{titre}</h2>
            {chapo && <p>{chapo}</p>}
            <div className="ch-actions">{actions}</div>
            {points && (
              <ul>
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
          <Dessin nom={dessin} />
        </div>
      </div>
    </section>
  );
}
