import type { ReactNode } from "react";
import "./Couverture.css";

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
      <p className="cv-bulle">Où en est ma commande&nbsp;?</p>
      <div className="cv-case">
        <b>Chatbot</b>
        <p>Nos commandes partent sous cinq jours.</p>
        <span>À vous de vérifier</span>
      </div>
      <div className="cv-case" data-vif>
        <b>Agent IA</b>
        <p>Votre commande est partie ce matin. Vous la recevez jeudi.</p>
        <span>Commande retrouvée</span>
      </div>
    </div>
  ),
  /* une facture à qui il manque un numéro */
  facture: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Facture 0412</b>
        <b>1&nbsp;840,00&nbsp;€</b>
      </p>
      <dl>
        <div>
          <dt>Client</dt>
          <dd>Comptoir du Midi</dd>
        </div>
        <div>
          <dt>Adresse</dt>
          <dd>12 rue des Halles</dd>
        </div>
        <div data-vif>
          <dt>SIREN</dt>
          <dd>À compléter</dd>
        </div>
      </dl>
    </div>
  ),
  /* les clients qu'on n'a pas revus */
  anciensClients: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Clients à revoir</b>
        <span>Dernier achat</span>
      </p>
      <dl>
        <div data-vif>
          <dt>Garage du Lac</dt>
          <dd>Il y a 14 mois</dd>
        </div>
        <div>
          <dt>Comptoir du Midi</dt>
          <dd>Il y a 11 mois</dd>
        </div>
        <div>
          <dt>Atelier Morel</dt>
          <dd>Il y a 9 mois</dd>
        </div>
      </dl>
      <p className="cv-pied">Trois messages prêts à relire</p>
    </div>
  ),
  /* le suivi d'un devis, de l'envoi au dernier message */
  suiviDevis: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Devis 218</b>
        <span>Sans réponse</span>
      </p>
      <ol className="cv-frise">
        <li>
          <b>Envoyé</b>
          <span>Lundi 2</span>
        </li>
        <li data-vif>
          <b>Premier message</b>
          <span>Jeudi 5</span>
        </li>
        <li>
          <b>Deuxième message</b>
          <span>Lundi 9</span>
        </li>
        <li>
          <b>Dernier message</b>
          <span>Lundi 23</span>
        </li>
      </ol>
    </div>
  ),
  /* l'heure de la demande, l'heure des réponses */
  heures: (
    <ol className="cv-heures">
      <li>
        <span>Samedi, 19 h 42</span>
        <b>Un client demande un devis</b>
      </li>
      <li data-vif>
        <span>Samedi, 19 h 43</span>
        <b>Votre réponse est prête</b>
      </li>
      <li>
        <span>Lundi, 9 h 10</span>
        <b>Une autre entreprise lui répond</b>
      </li>
    </ol>
  ),
  /* les pièces d'un dossier de subvention */
  dossier: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Dossier Chèque TIC</b>
        <span>3 étapes sur 4</span>
      </p>
      <div className="cv-jauge">
        <i />
      </div>
      <dl>
        <div>
          <dt>Pièces administratives</dt>
          <dd>Reçues</dd>
        </div>
        <div>
          <dt>Description du projet</dt>
          <dd>Rédigée</dd>
        </div>
        <div>
          <dt>Devis détaillé</dt>
          <dd>Prêt</dd>
        </div>
        <div>
          <dt>Décision de la Région</dt>
          <dd>En attente</dd>
        </div>
      </dl>
    </div>
  ),
  /* où sont les données : quatre réponses */
  donnees: (
    <dl className="cv-quatre">
      <div data-vif>
        <dt>Hébergement</dt>
        <dd>Paris, en France</dd>
      </div>
      <div>
        <dt>Votre espace</dt>
        <dd>Séparé des autres clients</dd>
      </div>
      <div>
        <dt>Vos données</dt>
        <dd>Chiffrées</dd>
      </div>
      <div>
        <dt>Si vous partez</dt>
        <dd>Export complet, puis effacement</dd>
      </div>
    </dl>
  ),
  /* les factures en attente, par ancienneté */
  attente: (
    <div className="cv-feuille">
      <p className="cv-tete">
        <b>Factures en attente</b>
        <b>14&nbsp;630,00&nbsp;€</b>
      </p>
      <ol className="cv-barres">
        <li style={{ ["--l" as string]: "55%" }}>
          <span>Moins de 30 jours</span>
          <b>8&nbsp;050,00&nbsp;€</b>
        </li>
        <li style={{ ["--l" as string]: "32%" }}>
          <span>30 à 60 jours</span>
          <b>4&nbsp;740,00&nbsp;€</b>
        </li>
        <li style={{ ["--l" as string]: "13%" }} data-vif>
          <span>Plus de 60 jours</span>
          <b>1&nbsp;840,00&nbsp;€</b>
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
