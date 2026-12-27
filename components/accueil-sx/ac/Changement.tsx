import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "./Bloc";
import Tete from "./Tete";

/* Nous faisons le changement à votre place (27/12/2026) : quatre moments sur
   une même ligne, chacun avec ce que le client a sous les yeux ce jour-là. */

const ETAPES = [
  { nom: "La visite", texte: "Nous venons voir comment vous travaillez." },
  { nom: "La reprise", texte: "Vos clients, vos articles et vos factures sont déjà dedans." },
  { nom: "La formation", texte: "Chacun a les vidéos de son poste et s'entraîne sur vos vrais dossiers." },
  { nom: "Le démarrage", texte: "Votre équipe travaille, et nous faisons le point chaque mois." },
];

function Vue({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="ac-fen ac-rdv">
        <span>
          <small>Janvier</small>
          <b>13</b>
        </span>
        <div>
          <strong>Omega chez vous</strong>
          <p>Mardi, 9 h</p>
        </div>
        <ul>
          <li>Le comptoir avec Karim</li>
          <li>Le dépôt avec Maya</li>
          <li>Les factures avec Alice</li>
        </ul>
      </div>
    );
  if (i === 1)
    return (
      <div className="ac-fen ac-reprise">
        <p>
          Clients <b>1 240</b>
        </p>
        <p>
          Articles <b>3 618</b>
        </p>
        <p>
          Factures <b>8 902</b>
        </p>
        <small>Repris de votre ancien logiciel</small>
      </div>
    );
  if (i === 2)
    return (
      <div className="ac-fen ac-cours">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/formation/gestes/banque.jpg" alt="" loading="lazy" decoding="async" />
          <svg viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="22" fill="#121212" />
            <path d="M18 15l11 7-11 7z" fill="#fff" />
          </svg>
        </figure>
        <strong>Rapprocher la banque</strong>
        <small>Pour Alice, comptable</small>
      </div>
    );
  return (
    <div className="ac-fen ac-lundi">
      <div className="ac-barre">
        <strong>Lundi, 8 h</strong>
        <span>Tout le monde est là</span>
      </div>
      {[
        ["am", "Alice", "12 factures à valider"],
        ["mm", "Maya", "Les relances sont prêtes"],
        ["pg", "Paul", "Le point du matin"],
      ].map(([cle, nom, texte]) => (
        <p key={cle}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/accueil-sx/avatar-${cle}.svg`} alt="" width={26} height={26} />
          <b>{nom}</b>
          <span>{texte}</span>
        </p>
      ))}
    </div>
  );
}

export default function Changement() {
  return (
    <Bloc id="changement" nom="changement">
      <Tete pastille="Installation et formation" titre="Nous faisons le changement à votre place." suite="Votre équipe arrive dans un logiciel prêt." />
      <ol className="ac-frise" data-ac-scene="frise">
        {ETAPES.map((e, i) => (
          <li key={e.nom}>
            <Reduit facteur={0.62}>
              <div className="ac-moment" aria-hidden="true">
                <Vue i={i} />
              </div>
            </Reduit>
            <i aria-hidden="true" />
            <div>
              <h3>{e.nom}</h3>
              <p>{e.texte}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="ac-pied-lien">
        <Lien href="/formation">Voir la formation</Lien>
      </div>
    </Bloc>
  );
}
