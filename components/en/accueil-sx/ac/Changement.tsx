/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Changement.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "@/components/accueil-sx/ac/Bloc";
import Tete from "@/components/accueil-sx/ac/Tete";

/* Nous faisons le changement à votre place (27/12/2026) : quatre moments sur
   une même ligne, chacun avec ce que le client a sous les yeux ce jour-là. */

const ETAPES = [
  { nom: "The visit", texte: "We come and see how you work." },
  { nom: "The data move", texte: "Your customers, items and invoices are already in." },
  { nom: "The training", texte: "Everyone gets the videos for their role and practices on your real files." },
  { nom: "Go-live", texte: "Your team works, and we check in every month." },
];

function Vue({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="ac-fen ac-rdv">
        <span>
          <small>January</small>
          <b>13</b>
        </span>
        <div>
          <strong>Omega at your place</strong>
          <p>Tuesday, 9 am</p>
        </div>
        <ul>
          <li>The counter with Karim</li>
          <li>The warehouse with Maya</li>
          <li>Invoices with Alice</li>
        </ul>
      </div>
    );
  if (i === 1)
    return (
      <div className="ac-fen ac-reprise">
        <p>
           Customers <b>1,240</b>
        </p>
        <p>
           Items <b>3,618</b>
        </p>
        <p>
           Invoices <b>8,902</b>
        </p>
        <small>Moved from your old software</small>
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
        <strong>Reconcile the bank</strong>
        <small>For Alice, accountant</small>
      </div>
    );
  return (
    <div className="ac-fen ac-lundi">
      <div className="ac-barre">
        <strong>Monday, 8 am</strong>
        <span>Everyone is here</span>
      </div>
      {[
        ["am", "Alice", "12 invoices to approve"],
        ["mm", "Maya", "Follow-ups are ready"],
        ["pg", "Paul", "The morning briefing"],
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
      <Tete pastille="Setup and training" titre="We make the switch for you." suite="Your team walks into software that's ready." />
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
        <Lien href="/en/formation">See the training</Lien>
      </div>
    </Bloc>
  );
}
