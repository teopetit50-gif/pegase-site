import type { ReactNode } from "react";
import "./Dessins.css";

/* ══════════════════════════════════════════════════════════════════════
   Les dessins des pages (24/12/2026). Teo, le 23/12 : « j'aime pas les
   photos, ne prends pas des photos libres d'images ». Chaque photo de
   banque d'images laisse sa place à un dessin fait ici, qui montre ce que
   dit le texte posé à côté. Le blog a les siens (blog/Couverture.tsx).

   Gris et noir seulement : l'élément noir est ce qu'Omega apporte, ou ce
   qu'il faut regarder. Le bleu pâle reste aux panneaux des pages.
   Noms, numéros et montants sont inventés.
   ══════════════════════════════════════════════════════════════════════ */

const DESSINS = {
  /* /garder-ou-remplacer : le logiciel ne bouge pas, une ligne s'ajoute */
  ajout: (
    <div className="ds-ajout">
      <div className="ds-feuille">
        <p className="ds-tete">
          <b>Votre logiciel</b>
          <span>Inchangé</span>
        </p>
        <dl>
          <div>
            <dt>Clients</dt>
            <dd>En place</dd>
          </div>
          <div>
            <dt>Factures</dt>
            <dd>En place</dd>
          </div>
          <div>
            <dt>Stock</dt>
            <dd>En place</dd>
          </div>
        </dl>
      </div>
      <p className="ds-plus">
        <b>Suivi des devis</b>
        <span>Ajouté par Omega</span>
      </p>
    </div>
  ),
  /* /garder-ou-remplacer : le même client dans trois logiciels */
  doublons: (
    <div>
      <ul className="ds-doublons">
        <li>
          <span>Logiciel de vente</span>
          <b>Garage du Lac</b>
        </li>
        <li>
          <span>Tableur</span>
          <b>Garage du Lac (Jean)</b>
        </li>
        <li>
          <span>Comptabilité</span>
          <b>GARAGE LAC</b>
        </li>
      </ul>
      <p className="ds-legende">Un seul client, saisi trois fois</p>
    </div>
  ),
  /* /garder-ou-remplacer : un logiciel gardé, un autre remplacé, le reste plus tard */
  etapes: (
    <div className="ds-feuille">
      <p className="ds-mois">
        <span>Janvier</span>
        <span>Février</span>
        <span>Mars</span>
        <span>Avril</span>
      </p>
      <ol className="ds-etapes">
        <li>
          <b>Comptabilité</b>
          <span>Gardée</span>
        </li>
        <li data-vif>
          <b>Ventes</b>
          <span>Dans Omega</span>
        </li>
        <li data-apres>
          <b>Stock</b>
          <span>Plus tard</span>
        </li>
      </ol>
    </div>
  ),
  /* /offres : le chiffre qui manque, et d'où il vient */
  manque: (
    <div className="ds-manque">
      <div className="ds-feuille">
        <p className="ds-tete">
          <b>Fin novembre</b>
        </p>
        <dl>
          <div>
            <dt>Prévu</dt>
            <dd>23&nbsp;500,00&nbsp;€</dd>
          </div>
          <div>
            <dt>Encaissé</dt>
            <dd>18&nbsp;460,00&nbsp;€</dd>
          </div>
          <div data-total>
            <dt>Il manque</dt>
            <dd>5&nbsp;040,00&nbsp;€</dd>
          </div>
        </dl>
      </div>
      <ul className="ds-causes">
        <li>
          <b>Devis 218</b>
          <span>Sans réponse</span>
          <b>3&nbsp;200,00&nbsp;€</b>
        </li>
        <li>
          <b>Facture 0412</b>
          <span>Jamais relancée</span>
          <b>1&nbsp;840,00&nbsp;€</b>
        </li>
      </ul>
    </div>
  ),
  /* /tarifs : ce que vous nous dites, ce que nous répondons, le non compris */
  reponses: (
    <div className="ds-feuille ds-reponses">
      <p className="ds-tete">
        <span>Vous nous dites</span>
        <span>Nous répondons</span>
      </p>
      <dl>
        <div>
          <dt>Relancer les impayés</dt>
          <dd>
            <b>Oui</b>, vous validez
          </dd>
        </div>
        <div>
          <dt>Saisir les factures</dt>
          <dd>
            <b>Oui</b>, vous validez
          </dd>
        </div>
        <div>
          <dt>Refaire le tableau du lundi</dt>
          <dd>
            <b>Oui</b>, il se tient à jour
          </dd>
        </div>
        <div>
          <dt>Négocier avec un fournisseur</dt>
          <dd>
            <b>Non</b>, cela reste à vous
          </dd>
        </div>
      </dl>
    </div>
  ),
  /* /modeles : le site en ligne, et la première demande qui en arrive */
  site: (
    <div className="ds-site">
      <div className="ds-fenetre">
        <p className="ds-barre">
          <b>Atelier Morel</b>
          <span>Tables</span>
          <span>Chaises</span>
          <span>Atelier</span>
        </p>
        <div className="ds-page">
          <p>Des meubles faits pour durer.</p>
          <b>Demander un devis</b>
        </div>
      </div>
      <div className="ds-demande">
        <b>Nouvelle demande</b>
        <p>Une table en chêne, six places.</p>
        <span>Devis prêt à relire</span>
      </div>
    </div>
  ),
} satisfies Record<string, ReactNode>;

export type NomDessin = keyof typeof DESSINS;

/* Décor : ce qu'il montre est toujours écrit à côté. Il remplit son cadre. */
export default function Dessin({ nom }: { nom: NomDessin }) {
  return (
    <div className="ds" aria-hidden>
      {DESSINS[nom]}
    </div>
  );
}
