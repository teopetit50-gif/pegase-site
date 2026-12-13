// Groupes : les groupes de sociétés suivis par l'équipe.
// La liste (#/groupes), puis une page par groupe (#/groupes/<id>) : son schéma (le groupe, ses directions,
// ses pôles, ses sociétés) et la liste de ses sociétés. Une case suivie porte le contact et le statut de sa fiche
// client et y mène. Les règles de lecture du schéma sont dans src/lib/groupes.js.
import { useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Entete } from '../coquille/Entete.jsx';
import { Avatar, Statut, actionnable } from '../coquille/Communs.jsx';
import { useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { aujourdHui, jourBref } from '../lib/dates.js';
import { STATUTS, TON_STATUT, normaliser } from '../lib/libelles.js';
import { GENRES, avancement, casesEnOrdre, cheminCase, compteSchema, fichesDuGroupe, lireSchema, prochaineAction, sansFonction } from '../lib/groupes.js';

const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const parNom = (a, b) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' });
const useParClient = (clients) => useMemo(() => new Map(clients.map((c) => [c.id, c])), [clients]);

/** Combien de fiches à chaque statut : la puce de statut de l'image, avec son compte. */
function Avancement({ fiches }) {
  const comptes = avancement(fiches);
  if (!comptes.length) return <span className="eq-discret">Aucune fiche</span>;
  return (
    <span className="eq-avancement">
      {comptes.map(([statut, n]) => (
        <span key={statut} className={`platform-status ${TON_STATUT[statut] ?? ''}`}>
          <i />
          {n} {STATUTS[statut] || statut}
        </span>
      ))}
    </span>
  );
}

function Echeance({ fiche, jour, avecNom }) {
  if (!fiche) return null;
  return (
    <>
      {fiche.prochaine_action_le && <span className={fiche.prochaine_action_le < jour ? 'eq-retard' : 'eq-discret'}>{jourBref(fiche.prochaine_action_le)} · </span>}
      {fiche.prochaine_action}
      {avecNom && <span className="eq-discret"> ({sansFonction(fiche.contact) || fiche.nom})</span>}
    </>
  );
}

// ——— la liste des groupes ———
export function Groupes() {
  const etat = useEtat();
  const parClient = useParClient(etat.clients);
  const jour = aujourdHui();
  const lignes = useMemo(
    () => [...etat.groupes].sort(parNom).map((groupe) => {
      const schema = lireSchema(groupe, etat.societes);
      const fiches = fichesDuGroupe(groupe, schema, parClient);
      return { groupe, schema, fiches, action: prochaineAction(fiches) };
    }),
    [etat.groupes, etat.societes, parClient],
  );

  return (
    <>
      <Entete icone="buildings-outline" titre="Groupes" ligne={lignes.length ? pluriel(lignes.length, 'groupe', 'groupes') : 'Aucun groupe'} />
      <div className="eq-defile">
        {lignes.length > 0 && (
          <table className="eq-table">
            <colgroup>
              <col style={{ width: '22%' }} />
              <col style={{ width: '17%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '19%' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>Groupe</th>
                <th>Territoire</th>
                <th>Schéma</th>
                <th>Fiches suivies</th>
                <th>Prochaine action</th>
              </tr>
            </thead>
            <tbody>
              {lignes.map(({ groupe, schema, fiches, action }) => (
                <tr key={groupe.id} className="eq-ligne" tabIndex={0} onClick={() => aller(`groupes/${groupe.id}`)} onKeyDown={(e) => e.key === 'Enter' && aller(`groupes/${groupe.id}`)}>
                  <td>
                    <span className="eq-nom">
                      <Avatar nom={groupe.nom} />
                      <strong>{groupe.nom}</strong>
                    </span>
                  </td>
                  <td className="eq-discret" title={groupe.territoire || undefined}>{groupe.territoire}</td>
                  <td className="eq-discret">{compteSchema(schema)}</td>
                  <td>
                    <Avancement fiches={fiches} />
                  </td>
                  <td title={action?.prochaine_action || undefined}>
                    <Echeance fiche={action} jour={jour} avecNom />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!lignes.length && <div className="eq-vide">Aucun groupe pour l&apos;instant. Demandez à Claude de créer un groupe et son schéma : il apparaîtra ici.</div>}
      </div>
    </>
  );
}

// ——— la page d'un groupe ———
export function Groupe({ route }) {
  const etat = useEtat();
  const parClient = useParClient(etat.clients);
  const groupe = etat.groupes.find((g) => g.id === route.id);
  const schema = useMemo(() => (groupe ? lireSchema(groupe, etat.societes) : null), [groupe, etat.societes]);

  if (!groupe) {
    return (
      <>
        <Entete icone="buildings-outline" titre="Groupe introuvable" ligne="Ce groupe n'existe pas, ou il a été mis à la corbeille." />
        <div className="eq-vide">
          <span className="eq-lien" {...actionnable(() => aller('groupes'), 'link')}>Revenir aux groupes</span>
        </div>
      </>
    );
  }

  const fiches = fichesDuGroupe(groupe, schema, parClient);
  return (
    <>
      <Entete
        avatar={groupe.nom}
        titre={groupe.nom}
        ligne={[groupe.territoire, compteSchema(schema)].filter(Boolean).join(' · ')}
        onglets={[['schema', 'Schéma'], ['societes', 'Sociétés']]}
        courant={route.onglet}
        surOnglet={(cle) => aller(cle === 'schema' ? `groupes/${groupe.id}` : `groupes/${groupe.id}?onglet=${cle}`)}
        libelleOnglets="Vues du groupe"
      />
      {route.onglet === 'societes'
        ? <Societes groupe={groupe} schema={schema} parClient={parClient} />
        : <Schema groupe={groupe} schema={schema} fiches={fiches} parClient={parClient} />}
    </>
  );
}

/** Une case du schéma. Suivie par une fiche, elle en montre le contact et le statut, et y mène. */
function Case({ c, fiche, racine }) {
  const contact = fiche ? sansFonction(fiche.contact) || fiche.nom : sansFonction(c.contact);
  const lien = fiche ? actionnable(() => aller(`clients/${fiche.id}`), 'link') : {};
  const classe = `eq-case-org${racine ? ' is-racine' : ` is-${c.genre}`}${fiche ? ' is-suivie' : ''}`;
  // Au survol : ce qu'on sait de plus sur la case, et d'où vient l'information.
  const bulle = [fiche && `Ouvrir la fiche ${fiche.nom}`, c.note, c.sources && `Source : ${c.sources}`].filter(Boolean).join('\n');
  return (
    <div className={classe} {...lien} title={bulle || undefined}>
      {!racine && (c.genre === 'pole' || c.genre === 'direction') && <em>{GENRES[c.genre]}</em>}
      <strong>{c.nom}</strong>
      {c.activite && <p title={c.activite}>{c.activite}</p>}
      {c.territoire && !racine && <small>{c.territoire}</small>}
      {fiche ? (
        <span className="eq-case-org-suivi" title={fiche.contact || undefined}>
          <span className="eq-case-org-qui">
            <Avatar nom={contact} />
            <span>{contact}</span>
          </span>
          <Statut statut={fiche.statut} />
        </span>
      ) : (
        contact && <small title={c.contact}>{contact}</small>
      )}
    </div>
  );
}

function Filles({ cases, schema, parClient }) {
  if (!cases.length) return null;
  return (
    <ul className="eq-org-sous">
      {cases.map((c) => (
        <li key={c.id}>
          <Case c={c} fiche={parClient.get(c.client_id)} />
          <Filles cases={schema.sous(c.id)} schema={schema} parClient={parClient} />
        </li>
      ))}
    </ul>
  );
}

// Exportés pour la page d'un groupe sur la fiche d'un chantier de Daliro (src/v2/daliro/FicheGroupe.tsx), qui les pose dans sa zone.
export function Schema({ groupe, schema, fiches, parClient }) {
  const colonnes = [
    ...schema.branches.map((tete) => ({ cle: tete.id, tete, filles: schema.sous(tete.id) })),
    ...(schema.isolees.length ? [{ cle: 'isolees', tete: null, filles: schema.isolees }] : []),
  ];
  const site = /^https?:\/\//i.test(groupe.site || '') ? groupe.site : null;
  const termes = [
    ['Territoire', groupe.territoire],
    ['Siège', groupe.siege],
    ['Dirigeant', groupe.dirigeant],
    ['Site', site ? <a href={site} target="_blank" rel="noreferrer noopener">{site.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')}</a> : groupe.site],
  ].filter(([, valeur]) => valeur);

  return (
    <div className="eq-defile">
      <div className="eq-outils eq-org-bandeau">
        <strong>{fiches.length ? pluriel(fiches.length, 'fiche suivie', 'fiches suivies') : 'Aucune fiche suivie'}</strong>
        {fiches.length > 0 && <Avancement fiches={fiches} />}
        <span className="eq-pousse eq-discret">Une case qui porte un nom et un statut mène à sa fiche.</span>
      </div>

      {schema.cases.length ? (
        <div className="eq-org-cadre">
          <div className="eq-org" style={{ '--eq-colonnes': Math.max(colonnes.length, 1) }}>
            <div className={`eq-org-tete${colonnes.length ? ' a-des-branches' : ''}`}>
              <span aria-hidden="true" />
              <Case racine c={{ nom: groupe.nom, activite: null, contact: groupe.dirigeant }} fiche={parClient.get(groupe.client_id)} />
              <ul className="eq-org-directions">
                {schema.directions.map((d) => (
                  <li key={d.id}>
                    <Case c={d} fiche={parClient.get(d.client_id)} />
                  </li>
                ))}
              </ul>
            </div>
            {colonnes.length > 0 && (
              <ul className="eq-org-branches">
                {colonnes.map((colonne) => (
                  <li key={colonne.cle}>
                    {colonne.tete ? (
                      <Case c={colonne.tete} fiche={parClient.get(colonne.tete.client_id)} />
                    ) : (
                      <div className="eq-case-org is-pole is-sans-pole">
                        <strong>Sans pôle connu</strong>
                      </div>
                    )}
                    <Filles cases={colonne.filles} schema={schema} parClient={parClient} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        <div className="eq-vide">Le schéma de ce groupe est vide. Demandez à Claude d&apos;y ranger ses pôles et ses sociétés.</div>
      )}

      {(groupe.presentation || termes.length > 0 || groupe.sources) && (
        <div className="sb-cards eq-org-pied">
          <section className="sb-card">
            <h3>
              <Icone nom="buildings-outline" taille={15} />
              Le groupe
            </h3>
            {groupe.presentation && <p className="eq-texte">{groupe.presentation}</p>}
            {termes.length > 0 && (
              <dl className="sb-terms">
                {termes.map(([nom, valeur]) => (
                  <div key={nom}>
                    <dt>{nom}</dt>
                    <dd>{valeur}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
          <section className="sb-card">
            <h3>
              <Icone nom="info-circle-outline" taille={15} />
              D&apos;où vient ce schéma
            </h3>
            <p className="eq-texte">{groupe.sources || 'Aucune source notée pour ce groupe.'}</p>
          </section>
        </div>
      )}
    </div>
  );
}

// ——— la liste des sociétés d'un groupe ———
const FILTRES = [['toutes', 'Toutes'], ['suivies', 'Suivies'], ['sans', 'Sans fiche']];

export function Societes({ groupe, schema, parClient }) {
  const [texte, setTexte] = useState('');
  const [filtre, setFiltre] = useState('toutes');
  const jour = aujourdHui();

  const toutes = useMemo(() => {
    // La fiche qui suit le groupe lui-même ouvre la liste.
    const tete = groupe.client_id && parClient.get(groupe.client_id) ? [{ id: 'groupe', nom: groupe.nom, genre: 'groupe', territoire: groupe.territoire, client_id: groupe.client_id }] : [];
    return [...tete, ...casesEnOrdre(schema)].map((c) => ({ c, fiche: parClient.get(c.client_id) || null, chemin: c.genre === 'groupe' ? '' : cheminCase(c, schema) }));
  }, [groupe, schema, parClient]);
  const comptes = { toutes: toutes.length, suivies: toutes.filter((l) => l.fiche).length, sans: toutes.filter((l) => !l.fiche).length };

  const lignes = useMemo(() => {
    const mots = normaliser(texte.trim()).split(/\s+/).filter(Boolean);
    return toutes
      .filter((l) => filtre === 'toutes' || (filtre === 'suivies') === Boolean(l.fiche))
      .filter((l) => {
        if (!mots.length) return true;
        const foin = normaliser([l.c.nom, l.c.activite, l.c.territoire, l.c.contact, l.chemin, l.fiche?.contact, l.fiche?.nom].filter(Boolean).join(' '));
        return mots.every((m) => foin.includes(m));
      });
  }, [toutes, filtre, texte]);

  return (
    <>
      <div className="eq-outils">
        <label className="eq-recherche">
          <Icone nom="magnifier-outline" taille={14} />
          <input type="text" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Filtrer par nom, activité, contact" aria-label="Filtrer les sociétés" spellCheck={false} />
        </label>
        <span className="eq-groupe" role="group" aria-label="Suivi des sociétés">
          {FILTRES.map(([cle, nom]) => (
            <button key={cle} type="button" className={`eq-filtre${filtre === cle ? ' is-active' : ''}`} aria-pressed={filtre === cle} onClick={() => setFiltre(cle)}>
              {nom}
              <em>{comptes[cle]}</em>
            </button>
          ))}
        </span>
      </div>
      <div className="eq-defile">
        <table className="eq-table">
          <colgroup>
            <col style={{ width: '19%' }} />
            <col style={{ width: '13%' }} />
            <col style={{ width: '19%' }} />
            <col style={{ width: '15%' }} />
            <col style={{ width: 112 }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>Société</th>
              <th>Rattachée à</th>
              <th>Activité</th>
              <th>Contact</th>
              <th>Statut</th>
              <th>Prochaine action</th>
            </tr>
          </thead>
          <tbody>
            {lignes.map(({ c, fiche, chemin }) => {
              const ouvrir = fiche ? () => aller(`clients/${fiche.id}`) : undefined;
              const contact = fiche ? sansFonction(fiche.contact) : sansFonction(c.contact);
              return (
                <tr key={c.id} className={fiche ? 'eq-ligne' : 'eq-ligne eq-inerte'} tabIndex={fiche ? 0 : undefined} onClick={ouvrir} onKeyDown={fiche ? (e) => e.key === 'Enter' && ouvrir() : undefined} title={fiche ? `Ouvrir la fiche ${fiche.nom}` : undefined}>
                  <td>
                    <span className="eq-nom">
                      <strong className={fiche ? undefined : 'eq-sans-fiche'}>{c.nom}</strong>
                      <small>{c.genre === 'groupe' ? 'Groupe' : GENRES[c.genre]}</small>
                    </span>
                  </td>
                  <td className="eq-discret" title={chemin || undefined}>{chemin}</td>
                  <td className="eq-discret" title={[c.activite, c.territoire].filter(Boolean).join(' · ') || undefined}>{[c.activite, c.territoire].filter(Boolean).join(' · ')}</td>
                  <td className={fiche ? undefined : 'eq-discret'} title={(fiche ? fiche.contact : c.contact) || undefined}>{contact}</td>
                  <td>{fiche && <Statut statut={fiche.statut} />}</td>
                  <td title={fiche?.prochaine_action || undefined}>{fiche && <Echeance fiche={fiche} jour={jour} />}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!lignes.length && <div className="eq-vide">{toutes.length ? 'Aucune société ne correspond à ces filtres.' : 'Aucune société dans ce groupe pour l\'instant.'}</div>}
      </div>
    </>
  );
}
