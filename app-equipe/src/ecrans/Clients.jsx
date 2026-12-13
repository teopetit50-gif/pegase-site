// Clients : la liste de toutes les fiches, filtrée par statut (onglets), par personne et par texte.
import { useEffect, useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Entete } from '../coquille/Entete.jsx';
import { Avatar, Bouton, Statut, useInterface } from '../coquille/Communs.jsx';
import { useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { aujourdHui, jourBref } from '../lib/dates.js';
import { COULEURS, ORDRE_STATUTS, STATUTS, etape, normaliser } from '../lib/libelles.js';

// Les filtres restent en place quand on ouvre une fiche puis qu'on revient.
const memoire = { texte: '', suiviPar: 'tous', tri: { cle: 'nom', sens: 1 } };

const TRIS = {
  nom: (a, b) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' }),
  statut: (a, b) => ORDRE_STATUTS.indexOf(a.statut) - ORDRE_STATUTS.indexOf(b.statut),
  action: (a, b) => (a.prochaine_action_le || '9999').localeCompare(b.prochaine_action_le || '9999'),
  suivi: (a, b) => (a.suivi_par || '').localeCompare(b.suivi_par || '', 'fr'),
};

export function Clients({ route }) {
  const etat = useEtat();
  const ui = useInterface();
  const [texte, setTexte] = useState(memoire.texte);
  const [suiviPar, setSuiviPar] = useState(memoire.suiviPar);
  const [tri, setTri] = useState(memoire.tri);
  useEffect(() => {
    Object.assign(memoire, { texte, suiviPar, tri });
  }, [texte, suiviPar, tri]);
  const jour = aujourdHui();

  const comptes = useMemo(() => {
    const parStatut = {};
    const parPersonne = {};
    for (const c of etat.clients) {
      parStatut[c.statut] = (parStatut[c.statut] || 0) + 1;
      if (c.suivi_par) parPersonne[c.suivi_par] = (parPersonne[c.suivi_par] || 0) + 1;
    }
    return { parStatut, parPersonne };
  }, [etat.clients]);

  const lignes = useMemo(() => {
    const mots = normaliser(texte.trim()).split(/\s+/).filter(Boolean);
    return etat.clients
      .filter((c) => route.statut === 'tous' || c.statut === route.statut)
      .filter((c) => suiviPar === 'tous' || c.suivi_par === suiviPar)
      .filter((c) => {
        if (!mots.length) return true;
        const foin = normaliser([c.nom, c.contact, c.secteur, c.territoire, c.email, c.telephone, c.source].filter(Boolean).join(' '));
        return mots.every((m) => foin.includes(m));
      })
      .sort((a, b) => tri.sens * TRIS[tri.cle](a, b) || TRIS.nom(a, b));
  }, [etat.clients, route.statut, suiviPar, texte, tri]);

  const onglets = [['tous', 'Tous'], ...ORDRE_STATUTS.filter((s) => comptes.parStatut[s]).map((s) => [s, STATUTS[s]])];
  const trier = (cle) => setTri((t) => (t.cle === cle ? { cle, sens: -t.sens } : { cle, sens: 1 }));
  const enTete = (cle, nom) => (
    <th
      aria-sort={tri.cle === cle ? (tri.sens > 0 ? 'ascending' : 'descending') : 'none'}
      tabIndex={0}
      onClick={() => trier(cle)}
      onKeyDown={(e) => e.key === 'Enter' && trier(cle)}
    >
      {nom}
      {tri.cle === cle && <Icone nom="alt-arrow-down-outline" taille={12} className={tri.sens > 0 ? 'eq-monte' : ''} />}
    </th>
  );

  return (
    <>
      <Entete
        icone="users-group-rounded-bold"
        titre="Clients"
        ligne={lignes.length === etat.clients.length ? `${etat.clients.length} fiches` : `${lignes.length} fiches sur ${etat.clients.length}`}
        onglets={onglets}
        courant={route.statut}
        surOnglet={(cle) => aller(cle === 'tous' ? 'clients' : `clients?statut=${cle}`)}
        libelleOnglets="Filtrer par statut"
      />
      <div className="eq-outils">
        <label className="eq-recherche">
          <Icone nom="magnifier-outline" taille={14} />
          <input type="text" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Filtrer par nom, contact, secteur" aria-label="Filtrer les fiches" spellCheck={false} />
        </label>
        <span className="eq-groupe" role="group" aria-label="Suivi par">
          {['tous', ...Object.keys(comptes.parPersonne).sort()].map((personne) => (
            <button key={personne} type="button" className={`eq-filtre${suiviPar === personne ? ' is-active' : ''}`} aria-pressed={suiviPar === personne} onClick={() => setSuiviPar(personne)}>
              {personne === 'tous' ? 'Toute l\'équipe' : personne}
              {personne !== 'tous' && <em>{comptes.parPersonne[personne]}</em>}
            </button>
          ))}
        </span>
        <Bouton plein icone="add-circle-outline" className="eq-pousse" onClick={() => ui.nouveauClient()}>
          Nouveau client
        </Bouton>
      </div>
      <div className="eq-defile">
        <table className="eq-table">
          <colgroup>
            <col style={{ width: '26%' }} />
            <col style={{ width: '13%' }} />
            <col style={{ width: '10%' }} />
            <col style={{ width: 112 }} />
            <col style={{ width: '11%' }} />
            <col />
            <col style={{ width: 92 }} />
          </colgroup>
          <thead>
            <tr>
              {enTete('nom', 'Nom')}
              <th>Secteur</th>
              <th>Territoire</th>
              {enTete('statut', 'Statut')}
              <th>Étape</th>
              {enTete('action', 'Prochaine action')}
              {enTete('suivi', 'Suivi par')}
            </tr>
          </thead>
          <tbody>
            {lignes.map((c) => (
              <tr key={c.id} className="eq-ligne" tabIndex={0} onClick={() => aller(`clients/${c.id}`)} onKeyDown={(e) => e.key === 'Enter' && aller(`clients/${c.id}`)}>
                <td>
                  <span className="eq-nom">
                    <Avatar nom={c.nom} />
                    <strong>{c.nom}</strong>
                    <small>{c.contact}</small>
                    {c.couleur && <i className="eq-point" style={{ background: COULEURS[c.couleur] }} title={`Repère ${c.couleur}`} />}
                  </span>
                </td>
                <td className="eq-discret">{c.secteur}</td>
                <td className="eq-discret">{c.territoire}</td>
                <td>
                  <Statut statut={c.statut} />
                </td>
                <td className="eq-discret">{etape(c.etape)}</td>
                <td title={c.prochaine_action || undefined}>
                  {c.prochaine_action_le && <span className={c.prochaine_action_le < jour ? 'eq-retard' : 'eq-discret'}>{jourBref(c.prochaine_action_le)} · </span>}
                  {c.prochaine_action}
                </td>
                <td className="eq-discret">{c.suivi_par}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!lignes.length && <div className="eq-vide">Aucune fiche ne correspond à ces filtres.</div>}
      </div>
    </>
  );
}
