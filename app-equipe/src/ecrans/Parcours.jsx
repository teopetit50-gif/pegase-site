// Le parcours en 14 étapes dans la barre latérale (décision de Teo, 04/12/2026) : un écran par étape.
// En tête, ce qu'on fait à cette étape, ce qui en sort et qui s'en charge (Teo : « on n'arrive pas à comprendre
// la différence entre mise en relation, R1, compte rendu, réponses »). Puis deux listes :
//   « En cours »  les clients dont c'est l'étape du moment : ce qu'il reste à faire, qui, depuis quand ;
//   « Fait »      ceux qui l'ont passée, avec ce qui le prouve (la date du R1, le compte rendu, la R2…).
// L'écran R2 (réponses, démo et visio, une seule étape depuis le 04/12 au soir) montre ses clients en cours en fiches :
// où on en est (réponses, démo, date de la R2), et ce qu'on pourrait lui montrer, tiré du compte rendu et des réponses.
// Les règles sont dans src/lib/parcours.js. Ici on lit et on ouvre, rien ne s'écrit.
// Le même fichier tient l'écran Relances : la carte « Relances prêtes » d'Aujourd'hui, seule et sur toute la largeur.
import { useMemo } from 'react';
import { Entete } from '../coquille/Entete.jsx';
import { Avatar, Bouton, actionnable } from '../coquille/Communs.jsx';
import { useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { aujourdHui, ecartJours, jourCourt } from '../lib/dates.js';
import { relancesAffichees } from '../lib/relances.js';
import { BLOCS, etapeParCle, etapesDeTous, ficheDemo, listeEtape } from '../lib/parcours.js';
import { BlocRelances } from './Relances.jsx';

const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const le = (valeur) => jourCourt(valeur).toLowerCase();
/** Les fiches d'audit, comptes rendus… : le document d'une étape existe-t-il pour ce client ? Sinon la ligne ouvre la fiche. */
const TABLE_DE = { audit: 'audits', 'compte-rendu': 'comptesRendus', reponses: 'reponses', proposition: 'propositions', 'sur-site': 'fichesPoste' };
/** Combien d'idées de démo par fiche avant « et N autres ». */
const IDEES_VISIBLES = 8;

/** « depuis 3 j », « depuis aujourd'hui », « dans 2 j » pour un rendez-vous à venir. */
function depuis(valeur) {
  if (!valeur) return '';
  const j = -ecartJours(valeur);
  if (j === 0) return "aujourd'hui";
  return j > 0 ? `depuis ${j} j` : `dans ${-j} j`;
}

/** Le nombre de relances à faire aujourd'hui : le chiffre de la ligne « Relances » à gauche. */
export const compteRelances = (etat) => relancesAffichees(etat.relances, aujourdHui()).aFaire.length;

/** Ce que « Partager » copie sur ces écrans, en texte simple. */
export function texteParcours(route, etat) {
  const parId = new Map(etat.clients.map((c) => [c.id, c]));
  if (route.ecran === 'relances') {
    return relancesAffichees(etat.relances, aujourdHui()).aFaire.map((r) => [parId.get(r.client_id)?.nom || 'Fiche introuvable', r.pourquoi].filter(Boolean).join(' : ')).join('\n');
  }
  const e = etapeParCle(route.cle);
  if (!e) return '';
  const { enCours, faits } = listeEtape(etapesDeTous(etat), e.cle);
  const ligne = (x, quoi) => `- ${x.client.nom} : ${quoi}${x.client.suivi_par ? ` (${x.client.suivi_par})` : ''}`;
  return [
    e.libelle,
    e.quoi,
    '',
    'En cours :',
    ...(enCours.length ? enCours.map((x) => ligne(x, x.faire)) : ['- personne']),
    '',
    'Fait :',
    ...(faits.length ? faits.map((x) => ligne(x, x.trace.texte)) : ['- personne']),
  ].join('\n');
}

/** L'écran d'une étape : ce qu'elle est, ses clients en cours (le plus ancien en haut), puis ceux qui l'ont faite. */
export function EcranEtape({ route }) {
  const etat = useEtat();
  const e = etapeParCle(route.cle);
  const tous = useMemo(() => etapesDeTous(etat), [etat]);
  const { enCours, faits } = useMemo(() => listeEtape(tous, e.cle), [tous, e.cle]);
  const bloc = BLOCS.find(([cle]) => cle === e.bloc)[1];
  const enCoursTries = [...enCours].sort((a, b) => new Date(a.depuis || 0) - new Date(b.depuis || 0));
  // À la R2, chaque client en cours a sa fiche démo : les réponses, la démo, la date de la R2.
  const fiches = e.cle === 'r2' ? enCoursTries.map((x) => ({ ...x, demo: ficheDemo(x) })).filter((x) => x.demo) : [];
  const faitsTries = [...faits].sort((a, b) => new Date(b.trace.quand || 0) - new Date(a.trace.quand || 0));
  // Une ligne en cours ouvre le document de l'étape s'il existe ; une ligne faite, la preuve qu'elle montre.
  const versEnCours = (x) => {
    const table = e.onglet && TABLE_DE[e.onglet];
    return table && x.dossier[table].length ? `clients/${x.client.id}?onglet=${e.onglet}` : `clients/${x.client.id}`;
  };
  const versFait = (x) => (x.trace.vers ? `clients/${x.client.id}?onglet=${x.trace.vers}` : `clients/${x.client.id}`);
  const compte = [`${enCours.length} en cours`, faits.length ? pluriel(faits.length, 'fait', 'faits') : null].filter(Boolean).join(' · ');

  return (
    <>
      <Entete icone={e.icone} titre={e.libelle} ligne={`${bloc} · ${compte}`} />
      <div className="eq-defile eq-etape-page">
        <section className="eq-etape-explique" aria-label="Ce qu'est cette étape">
          <div>
            <span>À cette étape</span>
            <p>{e.quoi}</p>
          </div>
          <div>
            <span>Ce qui en sort</span>
            <p>{e.sort}</p>
          </div>
          {e.qui && (
            <div>
              <span>Qui</span>
              <p>{e.qui}</p>
            </div>
          )}
        </section>

        {e.cle === 'r2' ? (
          <section aria-label="En cours">
            <h3 className="eq-etape-titre">
              En cours <em>{fiches.length}</em>
              <small>Compte rendu relu, R2 pas encore faite : les réponses, la démo, la date de la R2, et ce qu&apos;on pourrait lui montrer.</small>
            </h3>
            {fiches.length ? (
              <div className="eq-demos">
                {fiches.map((x) => (
                  <FicheDemo key={x.client.id} x={x} />
                ))}
              </div>
            ) : (
              <p className="eq-vide-ligne">Personne à cette étape pour l&apos;instant.</p>
            )}
          </section>
        ) : (
          <section aria-label="En cours">
              <h3 className="eq-etape-titre">
                En cours <em>{enCours.length}</em>
                <small>Les clients dont c&apos;est l&apos;étape du moment.</small>
              </h3>
              {enCours.length ? (
                <table className="eq-table">
                  <colgroup>
                    <col style={{ width: '26%' }} />
                    <col />
                    <col style={{ width: '14%' }} />
                    <col style={{ width: '12%' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>À faire</th>
                      <th>Suivi par</th>
                      <th>Depuis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enCoursTries.map((x) => (
                      <tr key={x.client.id} className="eq-ligne" tabIndex={0} onClick={() => aller(versEnCours(x))} onKeyDown={(ev) => ev.key === 'Enter' && aller(versEnCours(x))}>
                        <td>
                          <span className="eq-nom">
                            <Avatar nom={x.client.nom} />
                            <strong>{x.client.nom}</strong>
                          </span>
                        </td>
                        <td title={x.faire}>
                          {x.faire}
                          {x.manuelle && <span className="eq-discret"> · étape choisie à la main</span>}
                        </td>
                        <td className="eq-discret">{x.client.suivi_par}</td>
                        <td className="eq-discret" title={x.depuis ? jourCourt(x.depuis) : undefined}>
                          {depuis(x.depuis)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="eq-vide-ligne">Personne à cette étape pour l&apos;instant.</p>
              )}
          </section>
        )}

        {e.cle !== 'mise-en-relation' && (
          <section aria-label="Fait">
            <h3 className="eq-etape-titre">
              Fait <em>{faits.length}</em>
              <small>Les clients qui ont passé cette étape, avec ce qui le montre dans l&apos;app.</small>
            </h3>
            {faits.length ? (
              <table className="eq-table">
                <colgroup>
                  <col style={{ width: '26%' }} />
                  <col />
                  <col style={{ width: '14%' }} />
                  <col style={{ width: '22%' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Ce qui est fait</th>
                    <th>Suivi par</th>
                    <th>Où il en est</th>
                  </tr>
                </thead>
                <tbody>
                  {faitsTries.map((x) => (
                    <tr key={x.client.id} className="eq-ligne" tabIndex={0} onClick={() => aller(versFait(x))} onKeyDown={(ev) => ev.key === 'Enter' && aller(versFait(x))}>
                      <td>
                        <span className="eq-nom">
                          <Avatar nom={x.client.nom} />
                          <strong>{x.client.nom}</strong>
                        </span>
                      </td>
                      <td>{x.trace.texte}</td>
                      <td className="eq-discret">{x.client.suivi_par}</td>
                      <td className="eq-discret">{etapeParCle(x.cle).libelle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="eq-vide-ligne">Rien dans l&apos;app ne montre encore cette étape faite.</p>
            )}
          </section>
        )}
      </div>
    </>
  );
}

/** Une fiche démo : où en est le client, de son R1 à sa R2, et les idées de démo tirées de son dossier. */
/** La fiche démo d'un client à la R2. Exportée pour la page d'une étape sur FILED (src/v2/pages/EtapeEquipe.tsx), qui la garde telle quelle. */
export function FicheDemo({ x }) {
  const d = x.demo;
  const ouvrir = (onglet) => aller(onglet ? `clients/${x.client.id}?onglet=${onglet}` : `clients/${x.client.id}`);
  const ou = d.reponses;
  const reperes = [
    { nom: 'R1', fait: true, texte: d.r1 ? `le ${le(d.r1)}` : 'fait' },
    { nom: 'Compte rendu', fait: d.cr === 'relu', texte: d.cr || "pas dans l'app" },
    { nom: 'Réponses', fait: !!ou?.retenues, texte: ou ? (ou.coches ? `${ou.coches} cochés sur ${ou.problemes}, ${ou.retenues} retenues` : `${pluriel(ou.problemes, 'problème', 'problèmes')}, rien de coché`) : 'pas encore proposées' },
    { nom: 'Démo', fait: !!d.demoUrl || (ou?.retenues > 0 && ou.construits === ou.retenues), texte: d.demoUrl ? 'prête' : ou?.retenues ? `${ou.construits} construites sur ${ou.retenues}` : 'pas commencée' },
    { nom: 'R2', fait: false, texte: d.r2 ? `le ${le(d.r2)}` : 'date à fixer' },
  ];
  const visibles = d.idees.slice(0, IDEES_VISIBLES);
  const reste = d.idees.length - visibles.length;

  return (
    <article className="sb-card eq-demo">
      <div className="eq-acc-tete">
        <h3 className="eq-nom eq-lien-titre" {...actionnable(() => ouvrir(null), 'link')}>
          <Avatar nom={x.client.nom} />
          <strong>{x.client.nom}</strong>
        </h3>
        <span className="eq-discret">{[x.faire, x.client.suivi_par && `suivi par ${x.client.suivi_par}`].filter(Boolean).join(' · ')}</span>
      </div>

      <ol className="eq-demo-reperes" aria-label="Où on en est">
        {reperes.map((r) => (
          <li key={r.nom} className={r.fait ? 'is-fait' : undefined}>
            <i aria-hidden="true">{r.fait ? '✓' : ''}</i>
            <strong>{r.nom}</strong>
            <span>{r.texte}</span>
          </li>
        ))}
      </ol>

      {d.manque && <p className="eq-demo-manque">{d.manque}</p>}

      {visibles.length > 0 && (
        <>
          <p className="eq-demo-sous-titre">{ou?.coches ? 'Ce qu’on lui montre (problèmes cochés)' : 'Ce qu’on pourrait lui montrer'}</p>
          <ul className="eq-demo-idees">
            {visibles.map((i) => (
              <li key={i.numero}>
                <b>{i.numero}</b>
                <div>
                  <strong>{i.probleme}</strong>
                  {i.cout && <span className="eq-discret"> · {i.cout}</span>}
                  {(i.titre || i.montre) && (
                    <p>
                      {i.titre && <em>{i.retenue ? 'Retenue : ' : 'Piste : '}{i.titre}. </em>}
                      {i.montre && <>En R2, on lui montre : {i.montre}</>}
                      {i.construit && <span className="eq-demo-construit"> · construite</span>}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {reste > 0 && <p className="eq-discret">Et {pluriel(reste, 'autre problème', 'autres problèmes')} dans Réponses.</p>}
        </>
      )}

      <div className="eq-demo-boutons">
        {x.dossier.reponses.length > 0 && (
          <Bouton icone="lightbulb-bold" onClick={() => ouvrir('reponses')}>
            Ouvrir les réponses
          </Bouton>
        )}
        {x.dossier.comptesRendus.length > 0 && (
          <Bouton icone="document-text-bold" onClick={() => ouvrir('compte-rendu')}>
            Ouvrir le compte rendu
          </Bouton>
        )}
        <Bouton icone="alt-arrow-right-outline" onClick={() => ouvrir(null)}>
          Ouvrir la fiche
        </Bouton>
      </div>
    </article>
  );
}

/** Les relances prêtes, sur un écran à elles : la même carte que dans Aujourd'hui. */
export function Relances() {
  const etat = useEtat();
  const n = compteRelances(etat);
  return (
    <>
      <Entete icone="bell-bing-bold" titre="Relances" ligne={n ? pluriel(n, 'relance à faire', 'relances à faire') : 'Aucune relance à faire'} />
      {/* Une seule colonne, sur toute la largeur : ici, pas de colonne de droite comme dans Aujourd'hui. */}
      <div className="sb-record-body eq-defile eq-acc" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <div className="sb-record-main">
          <BlocRelances />
        </div>
      </div>
    </>
  );
}
