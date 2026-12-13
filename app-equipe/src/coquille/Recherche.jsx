// La recherche (⌘K) : un client, un rendez-vous, ou une destination.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icone } from './Icone.jsx';
import { useInterface } from './Communs.jsx';
import { useEtat, parDebut } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { STATUTS, TYPES_RDV, normaliser } from '../lib/libelles.js';
import { heure, jourCourt } from '../lib/dates.js';

const DESTINATIONS = [
  { nom: "Aujourd'hui", icone: 'home-smile-bold', vers: '' },
  { nom: 'Clients', icone: 'users-group-rounded-bold', vers: 'clients' },
  { nom: 'Agenda', icone: 'calendar-date-bold', vers: 'agenda' },
];

export function Recherche({ fermer }) {
  const etat = useEtat();
  const ui = useInterface();
  const [texte, setTexte] = useState('');
  const [actif, setActif] = useState(0);
  const liste = useRef(null);

  const groupes = useMemo(() => {
    const q = normaliser(texte.trim());
    if (!q) {
      return [
        { titre: 'Aller à', lignes: DESTINATIONS.map((d) => ({ cle: 'd' + d.vers, icone: d.icone, nom: d.nom, faire: () => aller(d.vers) })) },
        {
          titre: 'Créer',
          lignes: [
            { cle: 'nc', icone: 'add-circle-outline', nom: 'Nouveau client', faire: () => ui.nouveauClient() },
            { cle: 'nr', icone: 'calendar-mark-outline', nom: 'Nouveau rendez-vous', faire: () => ui.nouveauRdv() },
          ],
        },
      ];
    }
    const mots = q.split(/\s+/);
    const contient = (...champs) => {
      const foin = normaliser(champs.filter(Boolean).join(' '));
      return mots.every((m) => foin.includes(m));
    };
    const parId = new Map(etat.clients.map((c) => [c.id, c]));
    const clients = etat.clients
      .filter((c) => contient(c.nom, c.contact, c.secteur, c.territoire, c.email, c.telephone))
      .sort((a, b) => normaliser(b.nom).startsWith(q) - normaliser(a.nom).startsWith(q) || a.nom.localeCompare(b.nom, 'fr'))
      .slice(0, 8)
      .map((c) => ({
        cle: c.id,
        icone: 'user-rounded-outline',
        nom: c.nom,
        detail: [c.contact, STATUTS[c.statut]].filter(Boolean).join(' · '),
        faire: () => aller(`clients/${c.id}`),
      }));
    const rdv = etat.rdv
      .filter((r) => contient(r.titre, parId.get(r.client_id)?.nom, r.lieu))
      .sort((a, b) => parDebut(b, a))
      .slice(0, 6)
      .map((r) => ({
        cle: r.id,
        icone: TYPES_RDV[r.type]?.icone || 'calendar-mark-outline',
        nom: r.titre,
        detail: `${jourCourt(r.debut)}, ${heure(r.debut)}`,
        faire: () => ui.ouvrirRdv(r),
      }));
    return [
      { titre: 'Clients', lignes: clients },
      { titre: 'Rendez-vous', lignes: rdv },
    ].filter((g) => g.lignes.length);
  }, [texte, etat.clients, etat.rdv, ui]);

  const lignes = groupes.flatMap((g) => g.lignes);
  const choisir = (ligne) => {
    fermer();
    ligne.faire();
  };
  useEffect(() => {
    liste.current?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
  }, [actif]);

  const touche = (e) => {
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActif((i) => Math.min(i + 1, lignes.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActif((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && lignes[actif]) {
      e.preventDefault();
      choisir(lignes[actif]);
    }
  };

  let rang = -1;
  return (
    <div className="eq-voile" onMouseDown={(e) => e.target === e.currentTarget && fermer()}>
      <div className="eq-dialogue eq-palette" role="dialog" aria-modal="true" aria-label="Rechercher" onKeyDown={touche}>
        <div className="eq-palette-saisie">
          <Icone nom="magnifier-outline" taille={16} />
          <input
            autoFocus
            type="text"
            value={texte}
            onChange={(e) => {
              setTexte(e.target.value);
              setActif(0); // une nouvelle saisie repart du premier résultat
            }}
            placeholder="Rechercher un client, un contact, un rendez-vous"
            aria-label="Rechercher"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>Échap</kbd>
        </div>
        <div className="eq-palette-liste" ref={liste}>
          {groupes.map((groupe) => (
            <div key={groupe.titre}>
              <p>{groupe.titre}</p>
              <ul>
                {groupe.lignes.map((ligne) => {
                  rang += 1;
                  const i = rang;
                  return (
                    <li key={ligne.cle} className={i === actif ? 'is-active' : undefined} onMouseEnter={() => setActif(i)} onClick={() => choisir(ligne)}>
                      <Icone nom={ligne.icone} taille={16} />
                      <span>{ligne.nom}</span>
                      {ligne.detail && <em>{ligne.detail}</em>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {!lignes.length && <div className="eq-vide">Aucun client ni rendez-vous ne correspond.</div>}
        </div>
      </div>
    </div>
  );
}
