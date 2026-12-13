// La synthèse et le plan d'un audit sur site, dans l'onglet « Sur site » d'un client (étape 9 du parcours, J+1 à J+5).
// Cinq vues dans le sommaire de l'onglet, sous la mission : Problèmes et chiffrage (la mise en commun), Circuits,
// Réponses, Plan de mise en place, Compte rendu et plan (le document client, son contrôle, « Valider »).
// Claude écrit la synthèse (ranger_synthese_audit). L'équipe, ici et nulle part ailleurs : le coût d'une heure, ce qui
// est revenu de la liste à redemander, la réponse retenue par problème, « Valider », « Noter l'envoi ».
// Rien ne part chez le client d'ici. Mêmes cartes que la mission (src/ecrans/Mission.jsx) et que l'onglet Réponses.
import { useEffect, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, actionnable, copier, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { jourCourt } from '../lib/dates.js';
import { sansGras } from '../lib/audit.js';
import {
  DIT_EFFORT, DIT_TYPE, VUES_SYNTHESE, cartesDocument, chiffrage, codesDesFiches, controleSynthese, etatSynthese, eurosLisibles, gainLot, gainRapide,
  heuresLisibles, heuresMois, lireSynthese, retenueDe, texteClientDocument,
} from '../lib/synthese-audit.js';
import { Elements, typo } from './Audit.jsx';

const chemin = (clientId, vue) => `clients/${clientId}?onglet=sur-site${vue ? `&poste=${vue}` : ''}`;
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const le = (valeur) => jourCourt(valeur).toLowerCase();
const TONS = { ok: 'is-ok', alerte: 'is-alerte', info: 'is-neutre' };
const parPoleDe = (problemes) => {
  const groupes = [];
  for (const p of problemes) {
    const g = groupes.find((x) => x.pole === (p.pole || 'Sans pôle'));
    if (g) g.problemes.push(p);
    else groupes.push({ pole: p.pole || 'Sans pôle', problemes: [p] });
  }
  return groupes;
};

/** Le groupe « Synthèse et plan » du sommaire de l'onglet. */
export function SommaireSynthese({ client, synthese, fiches, r1, vue }) {
  const s = lireSynthese(synthese);
  const e = etatSynthese(s, { fiches, r1 });
  const compte = {
    'mise-en-commun': s ? heuresLisibles(e.chiffrage.total) : null,
    circuits: s?.circuits.length ? String(s.circuits.length) : null,
    'reponses-audit': s?.problemes.length ? `${e.reponses.retenus}/${e.reponses.total}` : null,
    plan: s?.lots.length ? pluriel(s.lots.length, 'lot', 'lots') : null,
    document: s?.envoyee_le ? 'envoyé' : s?.validee_le ? 'validé' : s?.document ? 'à valider' : null,
  };
  return (
    <div className="eq-site-pole eq-mis-sommaire">
      <p>Synthèse et plan</p>
      {VUES_SYNTHESE.map((v) => (
        <span key={v.cle} className={vue === v.cle ? 'is-actif' : undefined} aria-current={vue === v.cle ? 'page' : undefined} {...actionnable(() => aller(chemin(client.id, v.cle)), 'link')}>
          <Icone nom={v.icone} taille={13} />
          {v.titre}
          {compte[v.cle] && <em>{compte[v.cle]}</em>}
        </span>
      ))}
    </div>
  );
}

/** Le corps de l'onglet quand une vue de la synthèse est choisie. */
export function VueSynthese({ client, fiches, synthese, r1, vue }) {
  const s = lireSynthese(synthese);
  if (!s) return <Attendre client={client} fiches={fiches} r1={r1} />;
  const props = { client, fiches, s, r1 };
  if (vue === 'circuits') return <Circuits {...props} />;
  if (vue === 'reponses-audit') return <Reponses {...props} />;
  if (vue === 'plan') return <Plan {...props} />;
  if (vue === 'document') return <Document {...props} />;
  return <MiseEnCommun {...props} />;
}

function Carte({ icone, titre, aide, compte, className = '', children }) {
  return (
    <section className={`eq-audit-carte eq-site-etape eq-mis-carte ${className}`.trim()}>
      <header>
        <b aria-hidden="true">
          <Icone nom={icone} taille={13} />
        </b>
        <div>
          <h3>{typo(titre)}</h3>
          {aide && <p>{typo(aide)}</p>}
        </div>
        {compte && <em>{compte}</em>}
      </header>
      {children}
    </section>
  );
}

function EnTete({ s, fiches, r1, titre, texte, actions }) {
  const e = etatSynthese(s, { fiches, r1 });
  return (
    <header className="eq-site-entete eq-mis-entete">
      <div>
        <span>Synthèse et plan · {s?.envoyee_le ? `envoyé le ${le(s.envoyee_le)}` : s?.validee_le ? `validé le ${le(s.validee_le)}` : 'en cours'}</span>
        <h2>{typo(titre)}</h2>
        <p>{typo(texte || `Prochaine étape : ${e.prochaine}.`)}</p>
      </div>
      {actions && <div className="eq-site-entete-actions">{actions}</div>}
    </header>
  );
}

/** Pas encore de synthèse : ce qu'elle portera, et comment la demander. */
function Attendre({ client, fiches, r1 }) {
  const n = codesDesFiches(fiches).size;
  const faites = fiches.filter((f) => f.statut === 'faite').length;
  return (
    <>
      <header className="eq-site-entete">
        <div>
          <span>Synthèse et plan · J+1 à J+5</span>
          <h2>Ce que l’audit a trouvé, et ce qu’on fait</h2>
          <p>
            Dans les cinq jours qui suivent l’audit : les problèmes mis en commun et chiffrés, les circuits, une réponse retenue par problème, le plan de mise en place
            par lots, puis le compte rendu d’audit et le plan à valider.
          </p>
        </div>
      </header>
      <Carte icone="target-outline" titre="Demander la synthèse à Claude" aide={`« Fais la synthèse de l’audit de ${client.nom} » : Claude lit toutes les fiches poste et la range ici.`} compte={`${faites}/${fiches.length} fiches faites`}>
        <ul className="eq-mis-regles">
          <li>{n ? `${pluriel(n, 'problème relevé', 'problèmes relevés')} dans les fiches, pour l’instant.` : 'Aucun problème relevé dans les fiches pour l’instant.'}</li>
          {r1.length > 0 && <li>{`${pluriel(r1.length, 'problème', 'problèmes')} du R1 (P1 à P${r1.length}) à relier à ceux de l’audit.`}</li>}
          <li>Chaque chiffre renvoie à la fiche d’où il vient ; ce qui manque va dans « à redemander », jamais deviné.</li>
          <li>Rien ne part chez le client sans « Valider ».</li>
        </ul>
        <div className="eq-mis-actions">
          <Bouton icone="target-outline" onClick={() => aller(chemin(client.id, 'problemes'))}>
            Voir les problèmes relevés
          </Bouton>
        </div>
      </Carte>
    </>
  );
}

/** Le coût d'une heure chez le client : saisi par l'équipe, donné par le client au lancement. */
function CoutHoraire({ s }) {
  const depot = useDepot();
  const [v, setV] = useState(s.cout_horaire ?? '');
  useEffect(() => setV(s.cout_horaire ?? ''), [s.cout_horaire]);
  const partir = () => {
    const n = v === '' ? null : Number(String(v).replace(',', '.'));
    if (n !== null && !(n > 0 && n < 1000)) return setV(s.cout_horaire ?? '');
    if (n !== (s.cout_horaire ?? null)) tenter(() => depot.modifierSynthese(s.id, { cout_horaire: n }), n ? 'Coût d’une heure enregistré' : 'Coût d’une heure retiré');
  };
  return (
    <label className="eq-syn-cout">
      <span className="eq-etiquette">Coût d’une heure chez le client</span>
      <span>
        <input className="eq-champ" inputMode="decimal" value={v} placeholder="Demandé au lancement" onChange={(e) => setV(e.target.value)} onBlur={partir} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
        <em>€ / heure</em>
      </span>
    </label>
  );
}

function Chiffre({ p, cout }) {
  const h = heuresMois(p);
  if (h == null) return <span className="eq-syn-manque">à redemander</span>;
  return (
    <span className="eq-syn-chiffre">
      <b>{heuresLisibles(h)}/mois</b>
      <small>
        {p.minutes} min × {p.fois_mois} fois{cout ? ` · ${eurosLisibles(h * 12 * cout)}/an` : ''}
      </small>
    </span>
  );
}

function Codes({ p }) {
  return (
    <span className="eq-syn-codes">
      <b>{p.code}</b>
      {p.fusionnes.map((c) => (
        <i key={c} title="Fusionné dans ce problème">
          {c}
        </i>
      ))}
      {p.r1 && <em title="Problème du compte rendu du R1">{p.r1}</em>}
    </span>
  );
}

/** J+1 et J+2 : la mise en commun et le chiffrage. */
function MiseEnCommun({ client, fiches, s, r1 }) {
  const depot = useDepot();
  const e = etatSynthese(s, { fiches, r1 });
  const ch = chiffrage(s);
  const terrain = codesDesFiches(fiches);
  const recu = (id, coche) => tenter(() => depot.cocherRecuSynthese(s.id, id, coche));
  return (
    <>
      <EnTete s={s} fiches={fiches} r1={r1} titre="Problèmes et chiffrage" />
      <Carte
        icone="target-outline"
        titre="Ce qui coûte le plus"
        aide={ch.total ? `${heuresLisibles(ch.total)} perdues par mois${ch.euros ? `, environ ${eurosLisibles(ch.euros)} par an` : ''}. ${ch.tete.length > 1 && ch.part < 100 ? `Les ${ch.tete.length} premiers en font ${ch.part} %.` : ''}` : 'Aucun problème chiffré pour l’instant.'}
        compte={ch.sans.length ? `${ch.sans.length} sans chiffre` : null}
      >
        <CoutHoraire s={s} />
        {ch.tete.length > 0 && (
          <ol className="eq-syn-tete">
            {ch.tete.map((p) => (
              <li key={p.code}>
                <Codes p={p} />
                <span>{typo(p.titre)}</span>
                <b>{heuresLisibles(p.heures)}/mois</b>
                <i aria-hidden="true">
                  <u style={{ width: `${Math.round((p.heures / ch.tete[0].heures) * 100)}%` }} />
                </i>
              </li>
            ))}
          </ol>
        )}
      </Carte>

      {e.miseEnCommun.manquants.length > 0 && (
        <Carte icone="question-circle-outline" titre="Pas encore repris" aide="Notés dans une fiche, mais ni gardés ni fusionnés : demandez à Claude de les reprendre." compte={String(e.miseEnCommun.manquants.length)} className="is-alerte">
          <ul className="eq-mis-hors">
            {e.miseEnCommun.manquants.map((c) => (
              <li key={c} title={terrain.get(c)?.texte} {...actionnable(() => aller(chemin(client.id, terrain.get(c)?.fiche_id)), 'link')}>
                {c} · {terrain.get(c)?.poste}
              </li>
            ))}
          </ul>
        </Carte>
      )}

      {s.a_redemander.length > 0 && (
        <Carte icone="question-circle-outline" titre="À redemander" aide="Ce qui manque pour chiffrer ou comprendre, et à qui le demander. Cochez quand c’est revenu." compte={`${e.redemander.recus}/${e.redemander.total}`}>
          <ul className="eq-mis-etapes">
            {s.a_redemander.map((x) => {
              const coche = s.recus[x.id];
              return (
                <li key={x.id} className={coche ? 'is-fait' : undefined}>
                  <label className="eq-mis-case">
                    <input type="checkbox" checked={Boolean(coche)} onChange={(ev) => recu(x.id, ev.target.checked)} />
                    <span aria-hidden="true" />
                  </label>
                  <div>
                    <strong>{typo(x.quoi)}</strong>
                    <p>{[x.a_qui && `À demander à ${x.a_qui}`, x.code].filter(Boolean).join(' · ')}</p>
                    {coche && <small>Revenu le {le(coche.le)}{coche.par ? ` · ${coche.par}` : ''}</small>}
                  </div>
                </li>
              );
            })}
          </ul>
        </Carte>
      )}

      {parPoleDe(ch.lignes).map((g) => (
        <Carte key={g.pole} icone="clipboard-list-bold" titre={g.pole} compte={pluriel(g.problemes.length, 'problème', 'problèmes')}>
          <div className="eq-mis-defile">
            <table className="eq-mis-table eq-syn-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Problème</th>
                  <th>Temps perdu</th>
                </tr>
              </thead>
              <tbody>
                {g.problemes.map((p) => (
                  <tr key={p.code}>
                    <th>
                      <Codes p={p} />
                    </th>
                    <td>
                      {typo(p.titre)}
                      {p.source && <small className="eq-syn-source">{typo(p.source)}</small>}
                    </td>
                    <td>
                      <Chiffre p={p} cout={s.cout_horaire} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Carte>
      ))}
      {r1.length > 0 && (
        <p className="eq-syn-note">
          {e.r1.seuls.length ? `Problèmes du R1 reliés à aucun problème de l’audit : ${e.r1.seuls.join(', ')}.` : `Les ${r1.length} problèmes du R1 sont reliés à ceux de l’audit.`}
        </p>
      )}
    </>
  );
}

/** J+2 : les circuits, étape par étape, avec les ressaisies et les problèmes posés dessus. */
function Circuits({ client, fiches, s, r1 }) {
  return (
    <>
      <EnTete s={s} fiches={fiches} r1={r1} titre="Les circuits" texte="Chaque circuit dans l’ordre : qui fait quoi, avec quel outil, où l’on retape. Les problèmes sont posés sur l’étape où ils se produisent." />
      {!s.circuits.length && (
        <Carte icone="transfer-horizontal-outline" titre="Pas encore de circuit" aide={`Demandez à Claude : « dessine les circuits de ${client.nom} » (vente, achats, atelier, compta), d’après les fiches.`} />
      )}
      {s.circuits.map((c) => {
        const ressaisies = c.etapes.filter((x) => x.ressaisie).length;
        return (
          <Carte key={c.nom} icone="transfer-horizontal-outline" titre={c.nom} compte={[pluriel(c.etapes.length, 'étape', 'étapes'), ressaisies ? pluriel(ressaisies, 'ressaisie', 'ressaisies') : null].filter(Boolean).join(' · ')}>
            <ol className="eq-syn-circuit">
              {c.etapes.map((x, i) => (
                <li key={i} className={x.ressaisie ? 'is-ressaisie' : undefined}>
                  <strong>{typo(x.etape)}</strong>
                  {(x.qui || x.outil) && <p>{[x.qui, x.outil].filter(Boolean).join(' · ')}</p>}
                  {x.ressaisie && <small>On retape</small>}
                  {x.problemes.length > 0 && (
                    <span className="eq-syn-poses">
                      {x.problemes.map((code) => (
                        <b key={code} title={s.problemes.find((p) => p.code === code)?.titre}>
                          {code}
                        </b>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Carte>
        );
      })}
    </>
  );
}

/** J+3 : deux ou trois réponses par problème ; l'équipe en retient une. */
function Reponses({ client, fiches, s, r1 }) {
  const depot = useDepot();
  const e = etatSynthese(s, { fiches, r1 });
  const fige = Boolean(s.validee_le);
  const retenir = (code, lettre) => !fige && tenter(() => depot.choisirReponseSynthese(s.id, code, s.choix[code]?.reponse === lettre ? null : lettre));
  return (
    <>
      <EnTete
        s={s}
        fiches={fiches}
        r1={r1}
        titre="Les réponses"
        texte={fige ? 'Le document est validé : les réponses retenues sont figées. « Rouvrir » dans le compte rendu pour changer.' : 'Pour chaque problème, retenez la réponse qui entre dans le plan. Un second clic la retire.'}
      />
      {!e.reponses.proposes && <Carte icone="lightbulb-bold" titre="Pas encore de réponses" aide={`Demandez à Claude : « propose les réponses de l’audit de ${client.nom} ».`} />}
      {s.problemes
        .filter((p) => p.reponses.length)
        .map((p) => {
          const choisie = s.choix[p.code]?.reponse;
          return (
            <section key={p.code} className={`eq-audit-carte eq-rep-carte${choisie ? ' is-coche' : ''}`}>
              <header>
                <b>{p.code}</b>
                <h3>{typo(p.titre)}</h3>
                <em className="eq-syn-entete-chiffre">{heuresMois(p) != null ? `${heuresLisibles(heuresMois(p))}/mois` : 'sans chiffre'}</em>
              </header>
              <div className="eq-rep-table eq-syn-rep" role="radiogroup" aria-label={`Réponses possibles au problème ${p.code}`}>
                {p.reponses.map((r) => {
                  const prise = choisie === r.lettre;
                  return (
                    <label key={r.lettre} className={`eq-rep-ligne${prise ? ' is-retenue' : ''}${fige && !prise ? ' is-verrou' : ''}`}>
                      <input type="radio" name={`syn-${s.id}-${p.code}`} checked={prise} disabled={fige} onChange={() => retenir(p.code, r.lettre)} onClick={() => prise && retenir(p.code, r.lettre)} aria-label={`Réponse ${r.lettre} : ${r.titre}`} />
                      <b>{r.lettre}</b>
                      <div>
                        <strong>{typo(r.titre)}</strong>
                        {prise && gainRapide(s, p) && <em>gain rapide</em>}
                        {r.recoit && <p>{typo(r.recoit)}</p>}
                      </div>
                      {r.effort && <p data-libelle="Effort">{DIT_EFFORT[r.effort]}</p>}
                      {r.type && <p data-libelle="Interne, jamais au client">{DIT_TYPE[r.type]}</p>}
                    </label>
                  );
                })}
              </div>
              {s.choix[p.code] && <p className="eq-syn-note">Retenue le {le(s.choix[p.code].le)}{s.choix[p.code].par ? ` par ${s.choix[p.code].par}` : ''}.</p>}
            </section>
          );
        })}
    </>
  );
}

/** J+5 : le plan de mise en place, lot par lot, et les volumes pour le prix à la pièce. */
function Plan({ client, fiches, s, r1 }) {
  const e = etatSynthese(s, { fiches, r1 });
  const titreDe = (code) => s.problemes.find((p) => p.code === code)?.titre || code;
  return (
    <>
      <EnTete s={s} fiches={fiches} r1={r1} titre="Le plan de mise en place" texte="Des lots dans l’ordre : le premier rapporte vite pour peu d’effort, pour que le client voie un résultat dès le premier mois." />
      {!s.lots.length && <Carte icone="calendar-mark-outline" titre="Pas encore de plan" aide={`Une fois les réponses retenues, demandez à Claude : « fais le plan de mise en place de ${client.nom} ».`} />}
      {e.plan.horsLot.length > 0 && (
        <Carte icone="question-circle-outline" titre="Retenus, mais dans aucun lot" aide="Chaque réponse retenue entre dans un lot, ou le plan dit pourquoi elle attend." compte={String(e.plan.horsLot.length)} className="is-alerte">
          <ul className="eq-mis-hors">
            {e.plan.horsLot.map((c) => (
              <li key={c}>
                {c} · {titreDe(c)}
              </li>
            ))}
          </ul>
        </Carte>
      )}
      {s.lots.map((l) => {
        const g = gainLot(s, l);
        const rapides = l.problemes.filter((code) => {
          const p = s.problemes.find((x) => x.code === code);
          return p && gainRapide(s, p);
        }).length;
        return (
          <Carte
            key={l.numero}
            icone="calendar-mark-outline"
            titre={`Lot ${l.numero} · ${l.nom}`}
            aide={[l.debut && (l.fin ? `Du ${le(l.debut)} au ${le(l.fin)}` : `À partir du ${le(l.debut)}`), g.heures != null && `${heuresLisibles(g.heures)} gagnées par mois${g.euros ? `, environ ${eurosLisibles(g.euros)} par an` : ''}`].filter(Boolean).join(' · ') || null}
            compte={rapides ? pluriel(rapides, 'gain rapide', 'gains rapides') : null}
          >
            <dl className="eq-syn-lot">
              <div>
                <dt>Côté client</dt>
                <dd>{l.qui_client || <span className="eq-syn-manque">à nommer</span>}</dd>
              </div>
              <div>
                <dt>Chez nous</dt>
                <dd>{l.qui_omega || '—'}</dd>
              </div>
              {l.livre && (
                <div>
                  <dt>Ce que le client reçoit</dt>
                  <dd>{typo(l.livre)}</dd>
                </div>
              )}
              {l.charge_jours != null && (
                <div>
                  <dt>Charge (interne)</dt>
                  <dd>{pluriel(l.charge_jours, 'jour-personne', 'jours-personne')}</dd>
                </div>
              )}
            </dl>
            <ul className="eq-syn-lot-problemes">
              {l.problemes.map((code) => {
                const r = retenueDe(s, code);
                return (
                  <li key={code}>
                    <b>{code}</b>
                    <span>{typo(titreDe(code))}</span>
                    {r ? <small>{typo(`${r.lettre} · ${r.titre}`)}</small> : <small className="eq-syn-manque">réponse pas encore retenue</small>}
                  </li>
                );
              })}
            </ul>
          </Carte>
        );
      })}
      {s.volumes.length > 0 && (
        <Carte icone="clipboard-list-bold" titre="Pour le prix à la pièce (interne)" aide="Les volumes relevés pendant l’audit. Le prix, c’est Teo qui le fixe, au cas par cas : il ne s’écrit pas ici.">
          <div className="eq-mis-defile">
            <table className="eq-mis-table">
              <tbody>
                {s.volumes.map((v, i) => (
                  <tr key={i}>
                    <th>{typo(v.quoi)}</th>
                    <td>
                      <b>{new Intl.NumberFormat('fr-FR').format(v.par_mois)}</b> par mois
                      <small className="eq-syn-source">{typo(v.source)}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Carte>
      )}
    </>
  );
}

/** Le document client : le contrôle, les cartes, « Valider » et « Noter l'envoi ». */
function Document({ client, fiches, s, r1 }) {
  const depot = useDepot();
  const ui = useInterface();
  const controle = controleSynthese(s, { fiches, r1 });
  const cartes = cartesDocument(s.document);
  const valider = (oui) => tenter(() => depot.validerSynthese(s.id, oui), oui ? 'Compte rendu d’audit validé' : 'Rouvert : Claude peut de nouveau le corriger');
  const envoi = (oui) =>
    oui
      ? ui.confirmer({
          titre: 'Noter l’envoi ?',
          libelle: 'Noter l’envoi',
          texte: `Vous avez envoyé vous-même le compte rendu d’audit et le plan à ${client.nom}. L’app le note ; rien ne part d’ici.`,
          faire: () => depot.noterEnvoiSynthese(s.id, true),
          fait: 'Envoi noté',
        })
      : tenter(() => depot.noterEnvoiSynthese(s.id, false), 'Envoi retiré');
  const actions = s.document ? (
    <>
      <Bouton icone="copy-outline" onClick={() => copier(sansGras(texteClientDocument(s.document)))}>
        Copier pour le client
      </Bouton>
      {s.envoyee_le ? (
        <Bouton onClick={() => envoi(false)}>Retirer l’envoi</Bouton>
      ) : s.validee_le ? (
        <>
          <Bouton onClick={() => valider(false)}>Rouvrir</Bouton>
          <Bouton plein icone="check-outline" onClick={() => envoi(true)}>
            Noter l’envoi
          </Bouton>
        </>
      ) : (
        <Bouton plein icone="check-outline" onClick={() => valider(true)}>
          Valider
        </Bouton>
      )}
    </>
  ) : null;
  return (
    <>
      <EnTete
        s={s}
        fiches={fiches}
        r1={r1}
        titre="Compte rendu d’audit et plan"
        texte={s.envoyee_le ? `Envoyé le ${le(s.envoyee_le)}${s.envoyee_par ? ` par ${s.envoyee_par}` : ''}. Étape suivante : le présenter au client et lui faire valider le plan par écrit.` : s.validee_le ? `Validé le ${le(s.validee_le)}${s.validee_par ? ` par ${s.validee_par}` : ''} : copiez-le, envoyez-le vous-même, puis notez l’envoi.` : 'Relisez, regardez le contrôle, puis validez. Rien ne part d’ici.'}
        actions={actions}
      />
      {!s.validee_le && (
        <section className="eq-audit-carte eq-cr-controle" aria-label="Contrôle avant de valider">
          <header>
            <b aria-hidden="true">
              <Icone nom="clipboard-check-outline" taille={14} />
            </b>
            <h3>Avant de valider</h3>
            <em className={controle.alertes ? 'is-alerte' : 'is-ok'}>{controle.alertes ? `${pluriel(controle.alertes, 'point', 'points')} à regarder` : 'Tout est en ordre'}</em>
          </header>
          <ul className="eq-cr-points">
            {controle.points.map((x) => (
              <li key={x.cle} className={TONS[x.etat]}>
                <i aria-hidden="true" />
                <div>
                  <strong>{typo(x.titre)}</strong>
                  <p>{typo(x.detail)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!cartes.length && <Carte icone="document-text-outline" titre="Pas encore écrit" aide={`Quand le plan est prêt, demandez à Claude : « écris le compte rendu d’audit de ${client.nom} ».`} />}
      {cartes.map((c, i) => (
        <section key={c.id} className={`eq-audit-carte${c.interne ? ' eq-prop-interne' : ''}`}>
          <header>
            <b>{i + 1}</b>
            <h3>{typo(c.titre)}</h3>
            {c.interne && <em>Interne : ne part pas chez le client</em>}
          </header>
          <Elements carte={c} elements={c.elements} reponses={{}} noter={() => {}} />
        </section>
      ))}
      {s.sources && <p className="eq-syn-note">Sources : {typo(s.sources)}</p>}
    </>
  );
}
