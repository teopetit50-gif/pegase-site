/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/charte/Dessins.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { ReactNode } from "react";
import "@/components/charte/Dessins.css";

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
          <b>Your software</b>
          <span>Unchanged</span>
        </p>
        <dl>
          <div>
            <dt>Customers</dt>
            <dd>In place</dd>
          </div>
          <div>
            <dt>Invoices</dt>
            <dd>In place</dd>
          </div>
          <div>
            <dt>Inventory</dt>
            <dd>In place</dd>
          </div>
        </dl>
      </div>
      <p className="ds-plus">
        <b>Quote follow-up</b>
        <span>Added by Omega</span>
      </p>
    </div>
  ),
  /* /garder-ou-remplacer : le même client dans trois logiciels */
  doublons: (
    <div>
      <ul className="ds-doublons">
        <li>
          <span>Sales software</span>
          <b>Garage du Lac</b>
        </li>
        <li>
          <span>Spreadsheet</span>
          <b>Garage du Lac (Jean)</b>
        </li>
        <li>
          <span>Accounting</span>
          <b>GARAGE LAC</b>
        </li>
      </ul>
      <p className="ds-legende">One customer, entered three times</p>
    </div>
  ),
  /* /garder-ou-remplacer : un logiciel gardé, un autre remplacé, le reste plus tard */
  etapes: (
    <div className="ds-feuille">
      <p className="ds-mois">
        <span>January</span>
        <span>February</span>
        <span>March</span>
        <span>April</span>
      </p>
      <ol className="ds-etapes">
        <li>
          <b>Accounting</b>
          <span>Kept</span>
        </li>
        <li data-vif>
          <b>Sales</b>
          <span>In Omega</span>
        </li>
        <li data-apres>
          <b>Inventory</b>
          <span>Later</span>
        </li>
      </ol>
    </div>
  ),
  /* /offres : le chiffre qui manque, et d'où il vient */
  manque: (
    <div className="ds-manque">
      <div className="ds-feuille">
        <p className="ds-tete">
          <b>End of November</b>
        </p>
        <dl>
          <div>
            <dt>Expected</dt>
            <dd>€23,500.00</dd>
          </div>
          <div>
            <dt>Received</dt>
            <dd>€18,460.00</dd>
          </div>
          <div data-total>
            <dt>Missing</dt>
            <dd>€5,040.00</dd>
          </div>
        </dl>
      </div>
      <ul className="ds-causes">
        <li>
          <b>Quote 218</b>
          <span>No reply</span>
          <b>€3,200.00</b>
        </li>
        <li>
          <b>Invoice 0412</b>
          <span>Never followed up</span>
          <b>€1,840.00</b>
        </li>
      </ul>
    </div>
  ),
  /* /tarifs : ce que vous nous dites, ce que nous répondons, le non compris */
  reponses: (
    <div className="ds-feuille ds-reponses">
      <p className="ds-tete">
        <span>You tell us</span>
        <span>We answer</span>
      </p>
      <dl>
        <div>
          <dt>Chase unpaid invoices</dt>
          <dd>
            <b>Yes</b>, you approve </dd>
        </div>
        <div>
          <dt>Enter supplier invoices</dt>
          <dd>
            <b>Yes</b>, you approve </dd>
        </div>
        <div>
          <dt>Redo Monday&apos;s spreadsheet</dt>
          <dd>
            <b>Yes</b>, it stays up to date </dd>
        </div>
        <div>
          <dt>Negotiate with a supplier</dt>
          <dd>
            <b>No</b>, that stays with you </dd>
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
          <span>Chairs</span>
          <span>Workshop</span>
        </p>
        <div className="ds-page">
          <p>Furniture made to last.</p>
          <b>Request a quote</b>
        </div>
      </div>
      <div className="ds-demande">
        <b>New request</b>
        <p>An oak table for six.</p>
        <span>Quote ready to review</span>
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
