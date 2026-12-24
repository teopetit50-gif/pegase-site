/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/blog/Couverture.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { ReactNode } from "react";
import "@/components/blog/Couverture.css";

/* ══════════════════════════════════════════════════════════════════════
   Les couvertures des articles (23/12/2026). Teo : « j'aime pas les photos,
   ne prends pas des photos libres d'images ». Plus aucune photo sur le
   blog : chaque article a son dessin, fait ici, qui montre son sujet au
   dessin du logiciel. Une forme par article ; le bleu pâle va sur ce
   qu'il faut regarder, et la grille le garde pour l'article en tête. Un nouvel article = une entrée de plus dans
   DESSINS. Noms, numéros et montants sont inventés.
   ══════════════════════════════════════════════════════════════════════ */

const DESSINS = {
  /* une question, deux réponses */
  deuxReponses: (
    <div className="cv-deux">
      <p className="cv-bulle">Where is my order?</p>
      <div className="cv-case">
        <b>Chatbot</b>
        <p>Our orders ship within five days.</p>
        <span>Left for you to check</span>
      </div>
      <div className="cv-case" data-vif>
        <b>AI agent</b>
        <p>Your order left this morning. You will receive it on Thursday.</p>
        <span>Order found</span>
      </div>
    </div>
  ),
  /* une facture à qui il manque un numéro */
  facture: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Invoice 0412</b>
        <b>€1,840.00</b>
      </p>
      <dl>
        <div>
          <dt>Customer</dt>
          <dd>Comptoir du Midi</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>12 rue des Halles</dd>
        </div>
        <div data-vif>
          <dt>SIREN</dt>
          <dd>To be completed</dd>
        </div>
      </dl>
    </div>
  ),
  /* les clients qu'on n'a pas revus */
  anciensClients: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Customers to win back</b>
        <span>Last purchase</span>
      </p>
      <dl>
        <div data-vif>
          <dt>Garage du Lac</dt>
          <dd>14 months ago</dd>
        </div>
        <div>
          <dt>Comptoir du Midi</dt>
          <dd>11 months ago</dd>
        </div>
        <div>
          <dt>Atelier Morel</dt>
          <dd>9 months ago</dd>
        </div>
      </dl>
      <p className="cv-pied">Three messages ready to review</p>
    </div>
  ),
  /* le suivi d'un devis, de l'envoi au dernier message */
  suiviDevis: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Quote 218</b>
        <span>No reply</span>
      </p>
      <ol className="cv-frise">
        <li>
          <b>Sent</b>
          <span>Monday 2</span>
        </li>
        <li data-vif>
          <b>First message</b>
          <span>Thursday 5</span>
        </li>
        <li>
          <b>Second message</b>
          <span>Monday 9</span>
        </li>
        <li>
          <b>Last message</b>
          <span>Monday 23</span>
        </li>
      </ol>
    </div>
  ),
  /* l'heure de la demande, l'heure des réponses */
  heures: (
    <ol className="cv-heures">
      <li>
        <span>Saturday, 7:42 pm</span>
        <b>A customer asks for a quote</b>
      </li>
      <li data-vif>
        <span>Saturday, 7:43 pm</span>
        <b>Your reply is ready</b>
      </li>
      <li>
        <span>Monday, 9:10 am</span>
        <b>Another company replies</b>
      </li>
    </ol>
  ),
  /* les pièces d'un dossier de subvention */
  dossier: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Chèque TIC application</b>
        <span>3 steps out of 4</span>
      </p>
      <div className="cv-jauge">
        <i />
      </div>
      <dl>
        <div>
          <dt>Administrative documents</dt>
          <dd>Received</dd>
        </div>
        <div>
          <dt>Project description</dt>
          <dd>Written</dd>
        </div>
        <div>
          <dt>Detailed quote</dt>
          <dd>Ready</dd>
        </div>
        <div>
          <dt>Decision by the Region</dt>
          <dd>Pending</dd>
        </div>
      </dl>
    </div>
  ),
  /* où sont les données : quatre réponses */
  donnees: (
    <dl className="cv-quatre">
      <div data-vif>
        <dt>Hosting</dt>
        <dd>Paris, France</dd>
      </div>
      <div>
        <dt>Your space</dt>
        <dd>Separate from other customers</dd>
      </div>
      <div>
        <dt>Your data</dt>
        <dd>Encrypted</dd>
      </div>
      <div>
        <dt>If you leave</dt>
        <dd>Full export, then deletion</dd>
      </div>
    </dl>
  ),
  /* les factures en attente, par ancienneté */
  attente: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Outstanding invoices</b>
        <b>€14,630.00</b>
      </p>
      <ol className="cv-barres">
        <li style={{ ["--l" as string]: "55%" }}>
          <span>Under 30 days</span>
          <b>€8,050.00</b>
        </li>
        <li style={{ ["--l" as string]: "32%" }}>
          <span>30 to 60 days</span>
          <b>€4,740.00</b>
        </li>
        <li style={{ ["--l" as string]: "13%" }} data-vif>
          <span>Over 60 days</span>
          <b>€1,840.00</b>
        </li>
      </ol>
    </div>
  ),
} satisfies Record<string, ReactNode>;

export type Dessin = keyof typeof DESSINS;

/* Décor : le titre de l'article est toujours écrit à côté. */
export default function Couverture({ dessin }: { dessin: Dessin }) {
  return (
    <div className="cv" aria-hidden>
      {DESSINS[dessin]}
    </div>
  );
}
