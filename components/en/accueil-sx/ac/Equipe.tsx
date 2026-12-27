/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Equipe.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "@/components/accueil-sx/ac/Bloc";
import Tete from "@/components/accueil-sx/ac/Tete";

/* Donnez à chacun son écran (27/12/2026). Elle remplace « Gardez vos
   outils » (Teo : « on parle pas de ça. Tu peux dire qu'il y a la
   possibilité, mais sinon on vend l'ERX »).

   Une même commande, celle de l'Hôtel des Palmes enregistrée plus haut dans
   Gestion.tsx, passe de main en main : la ligne bleu pâle la suit d'un écran
   à l'autre. Les cinq écrans sont en éventail, celui de la personne choisie
   devant (moteur.ts pose --d, le rang par rapport à elle, et --a, sa valeur
   absolue). Les connexions tiennent en une ligne, au pied. */

const EQUIPE = [
  { cle: "rl", nom: "Rémi", role: "Sales", texte: "His customers, his quotes and who to chase." },
  { cle: "mm", nom: "Maya", role: "Warehouse", texte: "What she prepares this morning, and what will run short." },
  { cle: "lb", nom: "Léo", role: "Delivery driver", texte: "His round, on his phone." },
  { cle: "am", nom: "Alice", role: "Accountant", texte: "Payments received and entries to approve." },
  { cle: "pg", nom: "Paul", role: "Business owner", texte: "His numbers, and what needs his approval." },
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
    <Barre titre="My quotes" note="4 open" />
    <Lignes
      lignes={[
        { nom: "Hôtel des Palmes", note: "Signed Monday", valeur: "€3,960", fil: true },
        { nom: "Résidence Bellevue", note: "Sent yesterday", valeur: "€1,240" },
        { nom: "Garage du Lac", note: "Reminder ready", valeur: "€2,380" },
        { nom: "Café des Arts", note: "To be priced", valeur: "€860" },
      ]}
    />
    <Omega>The warehouse has the Hôtel des Palmes order.</Omega>
  </>,
  <>
    <Barre titre="To prepare" note="3 orders this morning" />
    <div className="ac-prepa">
      <p>
        <strong>Hôtel des Palmes</strong>
        <span>Delivery at 10:30 am</span>
      </p>
      <Lignes
        lignes={[
          { nom: "Teak chair", note: "Aisle B", valeur: "12", fil: true },
          { nom: "Patio table", note: "Aisle D", valeur: "3", fil: true },
        ]}
      />
      <span className="ac-noir">Order ready</span>
    </div>
    <Omega>6 patio tables will be left. The supplier order is ready.</Omega>
  </>,
  <>
    <Barre titre="My round" note="3 stops" />
    <div className="ac-arrets">
      <p>
        <strong>Villa Corail</strong>
        <span>Delivered at 9:10 am</span>
      </p>
      <div>
        <strong>Hôtel des Palmes</strong>
        <span>12 chairs, 3 tables</span>
        <svg viewBox="0 0 180 54" fill="none" stroke="#202322" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 38c8-20 17-31 20-26 4 7-14 29-9 30 6 1 12-19 17-18 4 1-4 15 1 16 5 0 8-13 13-13 4 0-2 12 3 13 6 1 9-23 16-29 5-4 5 5-1 14-5 8-8 14-3 15 7 1 13-14 19-14 5 0-2 12 4 13 9 1 21-9 48-12" />
        </svg>
        <small>Signed by Mrs. Roux</small>
      </div>
      <span className="ac-noir">Delivery complete</span>
      <p>
        <strong>Restaurant du Port</strong>
        <span>11:30 am</span>
      </p>
    </div>
  </>,
  <>
    <Barre titre="The bank this morning" note="4 transactions" />
    <Lignes
      lignes={[
        { nom: "Hôtel des Palmes", note: "Invoice F-2418", valeur: "+€3,960", fil: true },
        { nom: "Villa Corail", note: "Invoice F-2411", valeur: "+€1,240" },
        { nom: "Warehouse rent", note: "January lease", valeur: "−€1,800" },
        { nom: "Shipping", note: "Invoice checked", valeur: "−€240" },
      ]}
    />
    <Omega>Every payment found its invoice. The entries are waiting for your approval.</Omega>
  </>,
  <>
    <Barre titre="This morning" note="2 approvals to give" />
    <div className="ac-chiffres">
      <p>
        <span>Collected this week</span>
        <b>€5,200</b>
      </p>
      <p>
        <span>This month&apos;s margin</span>
        <b>31%</b>
      </p>
    </div>
    <Lignes
      lignes={[
        { nom: "Hôtel des Palmes", note: "Delivered, paid", valeur: "34% margin", fil: true },
        { nom: "Purchase of 20 tables", note: "Requested by Maya", valeur: <i className="ac-blanc">Approve</i> },
        { nom: "5% discount", note: "Requested by Rémi", valeur: <i className="ac-blanc">Approve</i> },
      ]}
    />
    <Omega>Everything else is up to date.</Omega>
  </>,
];

/* le rang d'un écran autour de celui qu'on regarde, de -2 à 2 */
const rang = (i: number) => (i > EQUIPE.length / 2 ? i - EQUIPE.length : i);

export default function Equipe() {
  return (
    <Bloc id="equipe" nom="equipe">
      <Tete
        pastille="Your team"
        titre="Give everyone their own screen."
        suite="The whole team on the same ERX."
        chapo="Rémi sells, Maya prepares, Léo delivers, Alice collects. They follow the same order, without a single call."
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
      <div className="ac-equipe-qui" role="group" aria-label="Choose someone on the team" data-ac-onglets="equipe">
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
        <Lien href="/en/offres#postes">See what changes, role by role</Lien>
        <p>
           A tool you want to keep? <Link href="/en/integrations">Omega can connect to it.</Link>
        </p>
      </div>
    </Bloc>
  );
}
