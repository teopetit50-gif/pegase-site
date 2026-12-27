import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "./Bloc";
import Tete from "./Tete";

/* Donnez à chacun son écran (27/12/2026). Elle remplace « Gardez vos
   outils » (Teo : « on parle pas de ça. Tu peux dire qu'il y a la
   possibilité, mais sinon on vend l'ERX »).

   Une même commande, celle de l'Hôtel des Palmes enregistrée plus haut dans
   Gestion.tsx, passe de main en main : la ligne bleu pâle la suit d'un écran
   à l'autre. Les cinq écrans sont en éventail, celui de la personne choisie
   devant (moteur.ts pose --d, le rang par rapport à elle, et --a, sa valeur
   absolue). Les connexions tiennent en une ligne, au pied. */

const EQUIPE = [
  { cle: "rl", nom: "Rémi", role: "Commercial", texte: "Ses clients, ses devis et ce qu'il doit relancer." },
  { cle: "mm", nom: "Maya", role: "Dépôt", texte: "Ce qu'elle prépare ce matin, et ce qui va manquer." },
  { cle: "lb", nom: "Léo", role: "Livreur", texte: "Sa tournée, sur son téléphone." },
  { cle: "am", nom: "Alice", role: "Comptable", texte: "Les paiements reçus et les écritures à valider." },
  { cle: "pg", nom: "Paul", role: "Dirigeant", texte: "Ses chiffres, et ce qui attend son accord." },
];

type Ligne = { nom: string; note: string; valeur: ReactNode; fil?: boolean };

function Lignes({ lignes }: { lignes: Ligne[] }) {
  return (
    <ul className="ac-lignes">
      {lignes.map((l) => (
        <li key={l.nom} className={l.fil ? "fil" : undefined}>
          <strong>{l.nom}</strong>
          <span>{l.note}</span>
          <b>{l.valeur}</b>
        </li>
      ))}
    </ul>
  );
}

function Omega({ children }: { children: ReactNode }) {
  return (
    <div className="ac-omega">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-pegase.png" alt="" width={16} height={16} />
      <span>{children}</span>
    </div>
  );
}

function Barre({ titre, note }: { titre: string; note: string }) {
  return (
    <div className="ac-barre">
      <strong>{titre}</strong>
      <span>{note}</span>
    </div>
  );
}

const ECRANS: ReactNode[] = [
  <>
    <Barre titre="Mes devis" note="4 en cours" />
    <Lignes
      lignes={[
        { nom: "Hôtel des Palmes", note: "Signé lundi", valeur: "3 960 €", fil: true },
        { nom: "Résidence Bellevue", note: "Envoyé hier", valeur: "1 240 €" },
        { nom: "Garage du Lac", note: "Relance prête", valeur: "2 380 €" },
        { nom: "Café des Arts", note: "À chiffrer", valeur: "860 €" },
      ]}
    />
    <Omega>Le dépôt a reçu la commande de l&apos;Hôtel des Palmes.</Omega>
  </>,
  <>
    <Barre titre="À préparer" note="3 commandes ce matin" />
    <div className="ac-prepa">
      <p>
        <strong>Hôtel des Palmes</strong>
        <span>Livraison à 10 h 30</span>
      </p>
      <Lignes
        lignes={[
          { nom: "Chaise en teck", note: "Allée B", valeur: "12", fil: true },
          { nom: "Table de terrasse", note: "Allée D", valeur: "3", fil: true },
        ]}
      />
      <span className="ac-noir">Commande prête</span>
    </div>
    <Omega>Il restera 6 tables de terrasse. La commande au fournisseur est prête.</Omega>
  </>,
  <>
    <Barre titre="Ma tournée" note="3 arrêts" />
    <div className="ac-arrets">
      <p>
        <strong>Villa Corail</strong>
        <span>Livré à 9 h 10</span>
      </p>
      <div>
        <strong>Hôtel des Palmes</strong>
        <span>12 chaises, 3 tables</span>
        <svg viewBox="0 0 180 54" fill="none" stroke="#202322" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 38c8-20 17-31 20-26 4 7-14 29-9 30 6 1 12-19 17-18 4 1-4 15 1 16 5 0 8-13 13-13 4 0-2 12 3 13 6 1 9-23 16-29 5-4 5 5-1 14-5 8-8 14-3 15 7 1 13-14 19-14 5 0-2 12 4 13 9 1 21-9 48-12" />
        </svg>
        <small>Signé par Mme Roux</small>
      </div>
      <span className="ac-noir">Livraison terminée</span>
      <p>
        <strong>Restaurant du Port</strong>
        <span>11 h 30</span>
      </p>
    </div>
  </>,
  <>
    <Barre titre="La banque ce matin" note="4 mouvements" />
    <Lignes
      lignes={[
        { nom: "Hôtel des Palmes", note: "Facture F-2418", valeur: "+ 3 960 €", fil: true },
        { nom: "Villa Corail", note: "Facture F-2411", valeur: "+ 1 240 €" },
        { nom: "Loyer du dépôt", note: "Bail de janvier", valeur: "− 1 800 €" },
        { nom: "Transport", note: "Facture vérifiée", valeur: "− 240 €" },
      ]}
    />
    <Omega>Chaque paiement a retrouvé sa facture. Les écritures attendent votre accord.</Omega>
  </>,
  <>
    <Barre titre="Ce matin" note="2 accords à donner" />
    <div className="ac-chiffres">
      <p>
        <span>Encaissé cette semaine</span>
        <b>5 200 €</b>
      </p>
      <p>
        <span>Marge du mois</span>
        <b>31 %</b>
      </p>
    </div>
    <Lignes
      lignes={[
        { nom: "Hôtel des Palmes", note: "Livré, payé", valeur: "Marge 34 %", fil: true },
        { nom: "Achat de 20 tables", note: "Demandé par Maya", valeur: <i className="ac-blanc">Valider</i> },
        { nom: "Remise de 5 %", note: "Demandée par Rémi", valeur: <i className="ac-blanc">Valider</i> },
      ]}
    />
    <Omega>Tout le reste est à jour.</Omega>
  </>,
];

/* le rang d'un écran autour de celui qu'on regarde, de -2 à 2 */
const rang = (i: number) => (i > EQUIPE.length / 2 ? i - EQUIPE.length : i);

export default function Equipe() {
  return (
    <Bloc id="equipe" nom="equipe">
      <Tete
        pastille="Votre équipe"
        titre="Donnez à chacun son écran."
        suite="Toute l'équipe sur le même ERX."
        chapo="Rémi vend, Maya prépare, Léo livre, Alice encaisse. Ils suivent la même commande, sans s'appeler."
      />
      <Reduit ecran={720} marges={0}>
        <div className="ac-scene ac-equipe-scene" data-ac-vues="equipe" data-ac-scene="equipe" aria-hidden="true">
          {EQUIPE.map((p, i) => (
            <div
              key={p.cle}
              className={`ac-fen ac-poste${p.cle === "lb" ? " tel" : ""}${i === 0 ? " la" : ""}`}
              style={{ "--d": rang(i), "--a": Math.abs(rang(i)) } as CSSProperties}
              data-ac-vue
            >
              {ECRANS[i]}
            </div>
          ))}
        </div>
      </Reduit>
      <div className="ac-equipe-qui" role="group" aria-label="Choisissez une personne de l'équipe" data-ac-onglets="equipe">
        {EQUIPE.map((p, i) => (
          <button key={p.cle} type="button" aria-pressed={i === 0}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/accueil-sx/avatar-${p.cle}.svg`} alt="" width={34} height={34} />
            <strong>{p.nom}</strong>
            <small>{p.role}</small>
            <span>{p.texte}</span>
          </button>
        ))}
      </div>
      <div className="ac-pied-lien ac-equipe-pied">
        <Lien href="/offres#postes">Voir ce qui change, poste par poste</Lien>
        <p>
          Un outil à garder ? <Link href="/integrations">Omega peut s&apos;y brancher.</Link>
        </p>
      </div>
    </Bloc>
  );
}
