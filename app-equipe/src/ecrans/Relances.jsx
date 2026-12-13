// La carte « Relances prêtes » de l'écran Aujourd'hui (item 24 de la liste des automatisations, 03/12/2026).
// Claude les prépare chaque matin (skill relances, outil ranger_relances) ; ici, la personne les fait une à une.
// Rien ne part d'ici : le message s'ouvre dans WhatsApp ou dans Mail, la personne l'envoie elle-même,
// puis clique sur « Fait » (un mail envoyé depuis l'écran Mail compte tout seul). Voir src/lib/relances.js.
import { useState } from 'react';
import { Carte } from '../coquille/Carte.jsx';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, BoutonIcone, actionnable, copier, dire, tenter } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { useGoogle } from '../google/lien.js';
import { aujourdHui, ecartJours, jourCourt, versDate } from '../lib/dates.js';
import { MOTIFS, TON_PALIER, commentRelance, iconeRelance, relancesAffichees } from '../lib/relances.js';
import { aller } from '../lib/route.js';
import { numeroWhatsApp, ouvrirConversation, useWhatsApp } from '../whatsapp/lien.js';

const TOUS = '';

/** Le geste principal d'une relance : ouvrir le message prêt, appeler, ou ouvrir la fiche. */
function GestePrincipal({ relance, fiche }) {
  const google = useGoogle();
  const wa = useWhatsApp();
  const copie = async (pourquoi) => {
    await copier(relance.texte || '');
    dire(`${pourquoi} Le texte est copié : collez-le où vous voulez l'envoyer.`);
  };
  if (relance.geste === 'message' && relance.canal === 'whatsapp') {
    const numero = numeroWhatsApp(fiche?.telephone);
    const ouvrir = async () => {
      if (!wa.disponible || !numero) return copie(!numero ? "La fiche n'a plus de numéro lisible." : "WhatsApp s'ouvre dans l'app Mac.");
      try {
        await ouvrirConversation(numero, relance.texte || '');
        aller('whatsapp');
      } catch (e) {
        dire(e.message, { erreur: true });
      }
    };
    return <Bouton plein icone="chat-round-line-outline" onClick={ouvrir}>Ouvrir dans WhatsApp</Bouton>;
  }
  if (relance.geste === 'message' && relance.canal === 'mail') {
    const ecrire = () => {
      if (!fiche?.email) return copie("La fiche n'a plus d'adresse e-mail.");
      if (!google.relie || !google.mail || !google.envoi) return copie("L'envoi de mails depuis l'app n'est pas autorisé (page Mail).");
      aller(`mail?boite=recus&relance=${relance.id}`);
    };
    return <Bouton plein icone="letter-outline" onClick={ecrire}>Écrire le mail</Bouton>;
  }
  if (relance.geste === 'appel' && fiche?.telephone) {
    return (
      <a className="eq-bouton is-plein" href={`tel:${fiche.telephone.replace(/[^\d+]/g, '')}`}>
        <Icone nom="phone-outline" taille={14} />
        Appeler · {fiche.telephone}
      </a>
    );
  }
  return <Bouton icone="arrow-right-up-outline" onClick={() => aller(`clients/${relance.client_id}`)}>Ouvrir la fiche</Bouton>;
}

/** Une relance, repliée sur une ligne : à qui et pourquoi. Un clic déplie le message prêt et les gestes. */
function Ligne({ relance, fiche, jour, ouverte, basculer }) {
  const depot = useDepot();
  const [travail, setTravail] = useState(false);
  const faire = async (ecrire, reussite) => {
    setTravail(true);
    await tenter(ecrire, reussite);
    setTravail(false);
  };
  const retard = relance.motif === 'action_en_retard' && relance.action_le ? -ecartJours(relance.action_le, versDate(jour)) : 0;
  return (
    <li className={`eq-relance${ouverte ? ' is-ouverte' : ''}`}>
      <div className="eq-relance-tete" {...actionnable(basculer)} aria-expanded={ouverte}>
        <span className="eq-relance-icone">
          <Icone nom={iconeRelance(relance)} taille={14} />
        </span>
        <strong>{fiche?.nom || 'Fiche introuvable'}</strong>
        <small>{[MOTIFS[relance.motif], commentRelance(relance), relance.pour].filter(Boolean).join(' · ')}</small>
        {relance.palier && (
          <span className={`platform-status ${TON_PALIER[relance.palier] || ''}`}>
            <i />
            {relance.palier}
          </span>
        )}
        {retard > 0 && (
          <span className="platform-status is-muted">
            <i />
            {retard} j de retard
          </span>
        )}
        <Icone nom="alt-arrow-down-outline" taille={14} />
      </div>
      {ouverte && (
        <div className="eq-relance-corps">
          {relance.pourquoi && <p className="eq-relance-pourquoi">{relance.pourquoi}</p>}
          {relance.texte && (
            <blockquote className="eq-relance-texte">
              {relance.objet && <b>{relance.objet}</b>}
              {relance.texte}
            </blockquote>
          )}
          {relance.suite && (
            <small className="eq-relance-suite">
              Ensuite : {relance.suite}
              {relance.suite_le && ` · ${jourCourt(relance.suite_le)}`}
            </small>
          )}
          <div className="eq-relance-gestes">
            <GestePrincipal relance={relance} fiche={fiche} />
            <Bouton icone="check-outline" disabled={travail} onClick={() => faire(() => depot.faireRelance(relance.id), 'Relance faite : notée dans le suivi de la fiche')}>
              Fait
            </Bouton>
            <BoutonIcone icone="arrow-right-up-outline" libelle="Ouvrir la fiche" onClick={() => aller(`clients/${relance.client_id}`)} />
            <BoutonIcone icone="close-circle-outline" libelle="Écarter cette relance" disabled={travail} onClick={() => faire(() => depot.ecarterRelance(relance.id), 'Relance écartée')} />
          </div>
        </div>
      )}
    </li>
  );
}

/** La carte « Relances prêtes » de l'accueil : une ligne par relance, dépliée au clic. */
export function BlocRelances() {
  const etat = useEtat();
  const depot = useDepot();
  const [qui, setQui] = useState(TOUS);
  const [ouverte, setOuverte] = useState(null);
  const [voirEcartees, setVoirEcartees] = useState(false);
  const jour = aujourdHui();
  const parId = new Map(etat.clients.map((c) => [c.id, c]));
  const { jour: prepareLe, aFaire, faites, ecartees } = relancesAffichees(etat.relances, jour);
  const personnes = [...new Set(aFaire.map((r) => r.pour).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
  const choisi = qui && personnes.includes(qui) ? qui : TOUS;
  const visibles = choisi ? aFaire.filter((r) => r.pour === choisi) : aFaire;
  const bilan = [faites.length && `${faites.length} faite${faites.length > 1 ? 's' : ''}`, ecartees.length && `${ecartees.length} écartée${ecartees.length > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
  const anciennes = aFaire.length > 0 && prepareLe !== jour && <span className="eq-carte-note">Préparées le {jourCourt(prepareLe)}</span>;
  const filtre = personnes.length > 1 && (
    <span className="eq-groupe" role="group" aria-label="Relances de qui">
      <button type="button" className={`eq-filtre${choisi ? '' : ' is-active'}`} aria-pressed={!choisi} onClick={() => setQui(TOUS)}>
        Toutes
      </button>
      {personnes.map((p) => (
        <button key={p} type="button" className={`eq-filtre${choisi === p ? ' is-active' : ''}`} aria-pressed={choisi === p} onClick={() => setQui(p)}>
          {p} <em>{aFaire.filter((r) => r.pour === p).length}</em>
        </button>
      ))}
    </span>
  );

  return (
    <Carte id="relances" icone="chat-round-line-outline" titre="Relances prêtes" compte={aFaire.length} outils={<>{anciennes}{filtre}</>} taille="pleine">
      {aFaire.length > 0 && (
        <ul className="eq-relances">
          {visibles.map((r) => (
            <Ligne key={r.id} relance={r} fiche={parId.get(r.client_id)} jour={jour} ouverte={ouverte === r.id} basculer={() => setOuverte((o) => (o === r.id ? null : r.id))} />
          ))}
        </ul>
      )}
      {!aFaire.length && <p className="eq-vide-ligne">{bilan ? 'Toutes les relances du jour sont traitées.' : "Aucune relance préparée aujourd'hui."}</p>}
      {bilan && (
        <p className="eq-carte-pied">
          {bilan}
          {ecartees.length > 0 && (
            <span className="eq-lien" {...actionnable(() => setVoirEcartees((v) => !v))}>
              {voirEcartees ? 'Masquer les écartées' : 'Voir les écartées'}
            </span>
          )}
        </p>
      )}
      {voirEcartees && ecartees.map((r) => (
        <div key={r.id} className="eq-tache">
          <div {...actionnable(() => aller(`clients/${r.client_id}`), 'link')}>
            <p>{parId.get(r.client_id)?.nom || 'Fiche introuvable'}</p>
            <small>{[commentRelance(r), r.pourquoi].filter(Boolean).join(' · ')}</small>
          </div>
          <Bouton icone="undo-left-round-outline" onClick={() => tenter(() => depot.ecarterRelance(r.id, false), 'Relance remise à faire')}>
            Remettre
          </Bouton>
        </div>
      ))}
    </Carte>
  );
}
