// L'onglet « Compte rendu » d'une fiche client : ce qui s'est dit au rendez-vous, écrit après coup, à relire.
// Le texte suit les règles de la fiche d'audit (src/lib/audit.js), mais tout s'y lit : rien ne s'y remplit.
// Rien ne part tout seul : le mail de suivi s'ouvre dans la page Mail de l'app, et part quand une personne clique sur Envoyer.
// Rien n'est inventé : sans compte rendu, l'onglet dit comment en demander un.
// Salle de R1 (04/12/2026) : en tête, les sources du rendez-vous. La transcription Fathom (onglet Transcription) et
// les promesses notées pendant le rendez-vous dans la fiche d'audit, à confirmer ou corriger par écrit dans le mail.
// Étape Compte rendu (04/12/2026, src/lib/compte-rendu.js) :
//   - chaque repère [12:34] ouvre la transcription à sa réplique, coloré selon qu'on l'y retrouve ou non ;
//   - le contrôle avant « Relu » : il alerte ; une promesse oubliée, et après une R1 un problème sans « patron ou facile »
//     ni « par an » ou « Qui décide » sans les trois noms et le budget, empêchent de marquer « Relu » ;
//   - le plan d'action tiré de « La suite », dont une ligne devient la prochaine action de la fiche ;
//   - le mail parti est gardé tel quel, avec sa date, son auteur, son empreinte et la réponse du client.
import { useEffect, useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, BoutonIcone, actionnable, copier, dire, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { useGoogle } from '../google/lien.js';
import { lireFil } from '../google/mail.js';
import { aller } from '../lib/route.js';
import { echeance as libelleEcheance, heure, jourCourt } from '../lib/dates.js';
import { lireFiche, sansGras } from '../lib/audit.js';
import {
  ETAPES_CR, chiffresAConfirmer, comptesRendusAFaire, controleCompteRendu, defautsDuMail, ligneDePlan, mailDuCompteRendu, marquerChiffre, planDepuisSuite, preparer, reperesDeLigne,
  verifierRepere,
} from '../lib/compte-rendu.js';
import { lireNumero } from '../lib/reponses.js';
import { liste as listeSalle, CLE as CLE_SALLE } from '../lib/salle.js';
import { lireTranscription, resumeLisible } from '../lib/transcriptions.js';
import { ContexteReperes, Elements, Riche, etatAudit, typo } from './Audit.jsx';
import { transcriptionDuRdv } from './Transcription.jsx';
import { GroupeAudit, Pastille, Rubrique, apercu } from './GroupeAudit.jsx';
import { IconeDocument } from '../v2/lin/icones';
import { Check, Circle, CircleAlert, CircleCheck, CircleX, Clock, Copy, Mail, RotateCcw, Target, Trash2, Video } from 'lucide-react';

/** Le verdict d'un rendez-vous : son libellé et le ton de la pastille. */
export const VERDICTS = { chaud: ['Chaud', ''], tiede: ['Tiède', 'is-warning'], froid: ['Froid', 'is-muted'] };

const relu = (cr) => (cr.relu_le ? `Relu${cr.relu_par ? ` par ${cr.relu_par}` : ''} le ${jourCourt(cr.relu_le).toLowerCase()}` : 'À relire');

/** Où en est un compte rendu, en quelques mots : « Tiède · à relire ». */
export function etatCompteRendu(cr) {
  return [VERDICTS[cr.verdict]?.[0], relu(cr).replace(/^./, (l) => (VERDICTS[cr.verdict] ? l.toLowerCase() : l))].filter(Boolean).join(' · ');
}
/** La même ligne, avec le jour où il a été écrit. */
export function resumeCompteRendu(cr) {
  return [etatCompteRendu(cr), cr.cree_le && `écrit le ${jourCourt(cr.cree_le).toLowerCase()}`].filter(Boolean).join(' · ');
}

/** Le texte tel qu'on le colle ailleurs : sans les marques de mise en forme. */
const propre = (texte) =>
  sansGras(texte)
    .replace(/^##\s+(.+)$/gm, (_, titre) => titre.toUpperCase())
    .replace(/^###\s+/gm, '')
    .trim();

/** La ligne qui mène à un compte rendu, dans la vue d'ensemble du client. */
export function LigneCompteRendu({ compteRendu }) {
  return (
    <a className="sb-doc" {...actionnable(() => aller(`clients/${compteRendu.client_id}?onglet=compte-rendu&cr=${compteRendu.id}`), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="document-text-outline" taille={15} />
      </span>
      <div>
        <strong>{compteRendu.titre}</strong>
        <p>{resumeCompteRendu(compteRendu)}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

export function CompteRendu({ client, comptesRendus, audits, choisi }) {
  if (!comptesRendus.length) {
    return (
      <div className="eq-defile">
        <div className="eq-vide eq-vide-action">
          <p>
            Pas encore de compte rendu pour ce client. Après le rendez-vous, rangez d&apos;abord la transcription Fathom dans l&apos;onglet{' '}
            <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=transcription`), 'link')}>
              Transcription
            </span>
            , puis demandez le compte rendu à Claude : «&nbsp;fais le compte rendu de {client.nom}&nbsp;». Il arrive ici, avec le brouillon du mail de suivi, à relire.
          </p>
        </div>
      </div>
    );
  }
  const cr = comptesRendus.find((x) => x.id === choisi) || comptesRendus[0];
  // La fiche d'audit du compte rendu : celle qu'il nomme, sinon celle de son rendez-vous (la salle y est notée).
  const audit = audits.find((a) => a.id === cr.audit_id) || (cr.rdv_id ? audits.find((a) => a.rdv_id === cr.rdv_id) : null);
  return <Page key={cr.id} client={client} cr={cr} tous={comptesRendus} audit={audit} />;
}

function Page({ client, cr, tous, audit }) {
  const depot = useDepot();
  const ui = useInterface();
  const etat = useEtat();
  const cartes = useMemo(() => lireFiche(cr.contenu, { lecture: true }), [cr.contenu]);
  const rdvId = cr.rdv_id || audit?.rdv_id || null;
  const tr = transcriptionDuRdv(etat.transcriptions, rdvId);
  const preparees = useMemo(() => (tr ? preparer(lireTranscription(tr.texte)) : null), [tr]);
  const controle = useMemo(() => controleCompteRendu({ cr, audit, preparees }), [cr, audit, preparees]);
  // Ses chiffres, et ceux qu'il a confirmés (méthode, point 100) : la marque se coche dans le tableau des problèmes.
  const chiffres = useMemo(() => chiffresAConfirmer(cr), [cr]);
  const aFaire = comptesRendusAFaire(etat).find((x) => x.cr?.id === cr.id) || null;
  const ouvrirTranscription = (i) =>
    aller(tr ? `clients/${client.id}?onglet=transcription&tr=${tr.id}${i != null ? `&replique=${i}` : ''}` : `clients/${client.id}?onglet=transcription&tr=nouvelle${rdvId ? `&rdv=${rdvId}` : ''}`);
  // Les repères [12:34] du texte : vérifiés une fois par ligne, ouverts dans la transcription.
  const reperes = useMemo(() => {
    const deja = new Map();
    return {
      verifier: (texte) => {
        if (!deja.has(texte)) deja.set(texte, reperesDeLigne(texte).map((r) => verifierRepere(r, preparees || [])));
        return deja.get(texte);
      },
      ouvrir: (v) => ouvrirTranscription(v.i),
    };
    // ouvrirTranscription ne dépend que du client et de la transcription
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preparees, tr?.id, client.id]);
  // Une seule ligne ouverte à la fois, comme la fiche d'audit : la page tient sur un écran.
  const [ouvert, setOuvert] = useState(null);
  const basculer = (cle) => setOuvert((o) => (o === cle ? null : cle));
  const ouvrir = (cle) => {
    setOuvert(cle);
    requestAnimationFrame(() => document.getElementById(`audit-${cle}`)?.scrollIntoView({ block: 'nearest' }));
  };
  const mail = useMemo(() => mailDuCompteRendu(cr.contenu), [cr.contenu]);
  const verdict = VERDICTS[cr.verdict];
  const bloque = !cr.relu_le && controle.bloquant;
  const relire = () => {
    if (bloque) {
      const premier = controle.points.find((p) => p.etat === 'bloque');
      if (premier) ouvrir(`point-${premier.cle}`);
      return dire(
        premier?.cle === 'promesses'
          ? 'Une promesse du rendez-vous n’est reprise nulle part : ajoutez-la au plan ou confirmez qu’elle y est sous d’autres mots.'
          : `${premier?.titre} : ${premier?.detail} Faites corriger le compte rendu par Claude, puis marquez-le relu.`,
        { erreur: true },
      );
    }
    return tenter(() => depot.relireCompteRendu(cr.id, !cr.relu_le), cr.relu_le ? 'Compte rendu rouvert' : 'Compte rendu marqué relu');
  };
  const copierTout = () => copier([`${cr.titre} · ${client.nom}`, cr.quand, '', propre(cr.contenu)].filter((l) => l != null).join('\n'));
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer ce compte rendu ?',
      texte: `« ${cr.titre} » : il est retiré de la fiche du client et gardé en corbeille dans la base.`,
      faire: () => depot.supprimerCompteRendu(cr.id),
      fait: 'Compte rendu mis à la corbeille',
    });
  // Trois temps (05/12/2026) : vérifier, lire le texte, boucler (le plan d'action, puis le mail de suivi).
  // Chaque carte garde son numéro d'origine.
  const numerotees = cartes.map((c, i) => ({ c, n: i + 1 }));
  const texte = numerotees.filter(({ c }) => !c.mail);
  const mails = numerotees.filter(({ c }) => c.mail);
  const bloques = controle.points.filter((p) => p.etat === 'bloque').length;

  const plan = Array.isArray(cr.plan) ? cr.plan : [];
  const faites = plan.filter((l) => l.fait_le).length;
  const promesses = listeSalle(audit?.reponses?.[CLE_SALLE.promesses]);
  // La hauteur des lignes : la plus longue colonne remplit l'écran (un titre de rubrique compte pour 1,3 ligne).
  const gauche = 1 + controle.points.length;
  const droite = texte.length + (texte.length ? 1.3 : 0) + 1 + mails.length;
  const lignes = Math.max(gauche, droite, 6);

  return (
    // 06/12/2026 (Teo : « les pages que t'as screen ne sont pas des pages d'espace 2 ») : le dessin de la fiche d'audit,
    // lui-même la page Skills de Claude reprise d'espace 2 (src/v2/lin, GroupeAudit.jsx). En tête, le titre et la carte
    // du compte rendu ; puis trois rubriques de lignes déroulantes, une seule ouverte à la fois :
    //   à gauche, « Vérifier » : les sources du rendez-vous, puis une ligne par point du contrôle avant « Relu » ;
    //   à droite, « Le compte rendu » (une ligne par carte du texte) et « Boucler » (le plan d'action, le mail de suivi).
    <ContexteReperes.Provider value={reperes}>
      <div className="lin ld eq-audit-ld" style={{ '--eq-lignes': lignes }}>
        <div className="lin-projet">
          <article className="lin-projet-texte">
            <div className="eq-audit-tete">
              <div>
                <span className="lin-tuile" aria-hidden="true">
                  <IconeDocument />
                </span>
                <h2 className="lin-projet-h1">{cr.titre}</h2>
                {cr.quand && <p className="lin-projet-resume">{typo(cr.quand)}</p>}
              </div>
              <section className="lin-carte-droite eq-audit-carte" aria-label="Le compte rendu">
                <h3>
                  Compte rendu
                  <span className="eq-audit-carte-etat">
                    {verdict && <span title="Verdict du rendez-vous">{verdict[0]}</span>}
                    {verdict && ' · '}
                    <span role="status">{relu(cr)}</span>
                    {bloques > 0 && !cr.relu_le && <span>{` · ${bloques} bloque${bloques > 1 ? 'nt' : ''}`}</span>}
                  </span>
                </h3>
                <span className="ld-pastilles">
                  {aFaire && (
                    <span title={`À boucler avant ${jourCourt(aFaire.echeance).toLowerCase()} à ${heure(aFaire.echeance)} : écrit, relu, mail parti`} >
                      <Pastille icone={<Clock />} titre={`${ETAPES_CR[aFaire.etape]} · ${aFaire.texte}`} />
                    </span>
                  )}
                  <Pastille
                    icone={cr.relu_le ? <RotateCcw /> : <Check />}
                    titre={cr.relu_le ? 'Rouvrir' : 'Marquer relu'}
                    libelle={bloque ? 'Marquer relu : un point du contrôle bloque, il s’ouvre' : undefined}
                    onClick={relire}
                  />
                  {tous.length > 1 &&
                    tous.map((x) => (
                      <Pastille
                        key={x.id}
                        icone={<IconeDocument />}
                        titre={`${jourCourt(x.cree_le).toLowerCase()} · ${heure(x.cree_le)}`}
                        actif={x.id === cr.id}
                        onClick={() => aller(`clients/${client.id}?onglet=compte-rendu&cr=${x.id}`)}
                      />
                    ))}
                  <Pastille icone={<Copy />} titre="Copier" libelle="Copier le compte rendu" onClick={copierTout} />
                  <Pastille icone={<Trash2 />} titre="Supprimer" libelle="Supprimer ce compte rendu" onClick={supprimer} />
                </span>
              </section>
            </div>

            <div className="eq-audit-colonnes">
              <Rubrique titre="Vérifier" compte={gauche}>
                <GroupeAudit
                  cle="sources"
                  titre="Les sources"
                  icone={<Video />}
                  apercu={apercu([tr ? resumeLisible(tr.texte) : 'Pas encore de transcription rangée', promesses.length ? `${promesses.length} promesse${promesses.length > 1 ? 's' : ''} notée${promesses.length > 1 ? 's' : ''}` : ''])}
                  ouvert={ouvert === 'sources'}
                  basculer={basculer}
                >
                  <SourcesRdv client={client} rdvId={rdvId} audit={audit} />
                  {(cr.sources || audit) && (
                    <p className="eq-cr-note">
                      {cr.sources && typo(`Écrit d’après : ${cr.sources.replace(/\.\s*$/, '')}.`)}
                      {cr.sources && audit && ' '}
                      {audit && (
                        <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=audit&fiche=${audit.id}`), 'link')}>
                          Fiche d&apos;audit ({etatAudit(audit)})
                        </span>
                      )}
                    </p>
                  )}
                </GroupeAudit>
                {controle.points.map((p) => (
                  <GroupeAudit
                    key={p.cle}
                    cle={`point-${p.cle}`}
                    titre={typo(p.titre)}
                    icone={<IconeEtat etat={p.etat} />}
                    apercu={apercu([p.detail])}
                    badge={p.etat === 'bloque' ? 'bloque' : p.etat === 'alerte' ? 'à regarder' : null}
                    tonBadge="gris"
                    ouvert={ouvert === `point-${p.cle}`}
                    basculer={basculer}
                  >
                    <Controle cr={cr} controle={controle} tr={tr} ouvrirTranscription={ouvrirTranscription} seul={p.cle} />
                  </GroupeAudit>
                ))}
              </Rubrique>

              <div>
                {texte.length > 0 && (
                  <Rubrique titre="Le compte rendu" compte={texte.length}>
                    {texte.map(({ c }) => {
                      const bouts = c.elements.flatMap((e) => (e.type === 'memo' ? e.contenu || [] : [e])).map((e) => e.texte).filter(Boolean);
                      // Le tableau des problèmes porte la marque « confirmé par lui » ; les autres tableaux gardent leur dessin.
                      const aConfirmer = chiffres.total > 0 && /probl[eè]me/i.test(c.titre);
                      return (
                        <GroupeAudit
                          key={c.id}
                          cle={c.id}
                          titre={typo(c.titre)}
                          apercu={apercu(bouts.slice(0, 3))}
                          compte={aConfirmer ? `${chiffres.confirmes}/${chiffres.total} confirmé${chiffres.confirmes > 1 ? 's' : ''}` : undefined}
                          ouvert={ouvert === c.id}
                          basculer={basculer}
                        >
                          <Elements
                            carte={c}
                            elements={c.elements}
                            reponses={{}}
                            noter={() => {}}
                            tableau={aConfirmer ? (e, i) => (e.lignes[0]?.length && e.lignes.slice(1).some((l) => lireNumero(l[0])) ? <ChiffresConfirmes key={i} cr={cr} element={e} chiffres={chiffres} /> : null) : null}
                          />
                        </GroupeAudit>
                      );
                    })}
                  </Rubrique>
                )}
                <Rubrique titre="Boucler" compte={1 + mails.length}>
                  <GroupeAudit
                    cle="plan"
                    titre="Plan d’action"
                    icone={<Target />}
                    apercu={plan.length ? apercu(plan.map((l) => l.quoi)) : 'À tirer de « La suite »'}
                    compte={plan.length ? `${faites}/${plan.length}` : null}
                    ouvert={ouvert === 'plan'}
                    basculer={basculer}
                  >
                    <PlanAction cr={cr} client={client} nu />
                  </GroupeAudit>
                  {mails.map(({ c }) => (
                    <GroupeAudit
                      key={c.id}
                      cle={c.id}
                      titre={typo(c.titre)}
                      icone={<Mail />}
                      apercu={cr.mail_envoye_le ? `Parti le ${jourCourt(cr.mail_envoye_le).toLowerCase()}` : mail?.objet ? `Objet : ${mail.objet}` : ''}
                      compte={cr.mail_envoye_le ? 'Parti' : null}
                      ouvert={ouvert === c.id}
                      basculer={basculer}
                    >
                      <MailDeSuivi cr={cr} client={client} />
                    </GroupeAudit>
                  ))}
                </Rubrique>
              </div>
            </div>
          </article>
        </div>
      </div>
    </ContexteReperes.Provider>
  );
}

/** L'icône d'un point du contrôle : sa forme dit l'état (✓, !, ✗), en gris (Teo, 06/12 : pas de couleurs). */
/**
 * Le tableau des problèmes, avec une colonne de plus : « Confirmé par lui » (méthode, point 100). Le mail de suivi lui
 * renvoie ses chiffres ; quand il a répondu qu'ils sont justes, un associé coche la ligne, avec son nom et le jour.
 * Une ligne sans chiffre n'a rien à confirmer. Une marque déjà écrite dans le texte (« confirmé par mail le 9/12 ») se
 * lit telle quelle. La marque se coche et se retire même après « Relu » : seul le mail parti est figé.
 */
function ChiffresConfirmes({ cr, element, chiffres }) {
  const depot = useDepot();
  const etat = useEtat();
  const moi = etat.membre?.nom || 'Équipe';
  const [tete, ...lignes] = element.lignes;
  const r = cr.mail_reponse;
  const marquer = (numero, oui) =>
    tenter(
      () => depot.noterControle(cr.id, marquerChiffre(cr.controle, numero, oui, { par: moi, ditLe: r?.le || null })),
      oui ? `${numero} : chiffre confirmé par lui, noté avec votre nom` : `${numero} : marque retirée`,
    );
  return (
    <>
      <table className="eq-audit-table eq-cr-chiffres">
        <tbody>
          <tr>
            {tete.map((cellule, k) => (
              <th key={k}>
                <Riche texte={cellule} />
              </th>
            ))}
            <th>Confirmé par lui</th>
          </tr>
          {lignes.map((ligne, j) => {
            const numero = lireNumero(ligne[0]);
            const l = numero ? chiffres.lignes.find((x) => x.numero === numero) : null;
            const c = l?.confirme || null;
            return (
              <tr key={j}>
                {ligne.map((cellule, k) => (
                  <td key={k}>
                    <Riche texte={cellule} />
                  </td>
                ))}
                <td>
                  {!l || !l.chiffre ? (
                    <span className="eq-cr-chiffre-vide" title="Pas de chiffre sur cette ligne : rien à lui faire confirmer.">
                      —
                    </span>
                  ) : (
                    <label
                      className={`eq-audit-case eq-cr-chiffre${c ? ' is-coche' : ''}`}
                      title={c && !c.ecrit ? `Coché par ${c.par || 'l’équipe'} le ${jourCourt(c.le).toLowerCase()}${c.dit_le ? ` ; sa réponse au mail de suivi date du ${jourCourt(c.dit_le).toLowerCase()}` : ''}` : undefined}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(c)}
                        disabled={Boolean(c?.ecrit)}
                        aria-label={`${numero} : chiffre confirmé par lui`}
                        onChange={(e) => marquer(numero, e.target.checked)}
                      />
                      <span>
                        {!c
                          ? 'À confirmer'
                          : c.ecrit
                            ? 'Écrit dans le texte'
                            : `${c.par || 'Équipe'} · ${jourCourt(c.le).toLowerCase()}`}
                      </span>
                    </label>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="eq-cr-note">
        {typo(
          `Le mail de suivi lui renvoie ses chiffres avec « Ces chiffres sont-ils justes ? ». Cochez une ligne quand il l’a confirmée par écrit : la proposition peut alors écrire « d’après vos chiffres, confirmés le … », et ce chiffre ne se rediscute plus au moment du prix. ${
            r?.le ? `Il a répondu le ${jourCourt(r.le).toLowerCase()} : sa réponse est sous le mail parti.` : cr.mail_envoye_le ? 'Pas encore de réponse trouvée à ce mail.' : 'Le mail de suivi n’est pas encore parti.'
          }`,
        )}
      </p>
    </>
  );
}

const ICONES_ETAT = { ok: CircleCheck, alerte: CircleAlert, bloque: CircleX, neutre: Circle };
function IconeEtat({ etat }) {
  const I = ICONES_ETAT[etat] || Circle;
  return <I className={`eq-cr-etat is-${etat || 'neutre'}`} aria-hidden="true" />;
}

const TONS = { ok: 'is-ok', alerte: 'is-alerte', bloque: 'is-bloque', neutre: 'is-neutre' };
const ETATS_PREUVE = { ailleurs: 'à une autre minute', introuvable: 'introuvable', sans_repere: 'sans repère' };

/**
 * Le contrôle avant « Relu » : un point par ligne, vert, orange, rouge ou gris.
 * Une promesse oubliée bloque : on l'ajoute au plan, ou on confirme qu'elle y est sous d'autres mots (qui et quand sont gardés).
 * Après une R1, les problèmes sans « patron ou facile » ni « par an », et « Qui décide » incomplet, bloquent aussi : le texte
 * se corrige (Claude le range de nouveau), il n'y a pas de confirmation à la main.
 */
function Controle({ cr, controle, tr, ouvrirTranscription, seul = null }) {
  const depot = useDepot();
  const etat = useEtat();
  const moi = etat.membre?.nom || 'Équipe';
  const confirmer = (sorte, id, oui) => {
    const avant = cr.controle && typeof cr.controle === 'object' ? cr.controle : {};
    const groupe = { ...(avant[sorte] || {}) };
    if (oui) groupe[id] = { par: moi, le: new Date().toISOString() };
    else delete groupe[id];
    return tenter(() => depot.noterControle(cr.id, { ...avant, [sorte]: groupe }), oui ? 'Noté : confirmé à la main, avec votre nom' : 'Confirmation retirée');
  };
  const ajouterAuPlan = (p) => tenter(() => depot.modifierPlan(cr.id, [...(cr.plan || []), ligneDePlan({ cote: 'omega', qui: p.par || moi, quoi: p.texte })]), 'Promesse ajoutée au plan d’action');
  const bloques = controle.points.filter((p) => p.etat === 'bloque').length;
  const resume = bloques ? `${bloques} point${bloques > 1 ? 's bloquent' : ' bloque'} « Relu »` : controle.alertes ? `${controle.alertes} point${controle.alertes > 1 ? 's' : ''} à regarder` : 'Tout est en ordre';

  // Dans la page, chaque point est une ligne déroulante (seul = sa clé) : on n'en rend que le détail, sans cadre ni titre.
  const points = seul ? controle.points.filter((p) => p.cle === seul) : controle.points;
  const corps = (
      <ul className={`eq-cr-points${seul ? ' eq-cr-seul' : ''}`}>
        {points.map((p) => (
          <li key={p.cle} className={TONS[p.etat]}>
            {!seul && <i aria-hidden="true" />}
            <div>
              {!seul && <strong>{typo(p.titre)}</strong>}
              <p>{typo(p.detail)}</p>

              {p.cle === 'promesses' && p.elements.length > 0 && (
                <ul className="eq-cr-sous">
                  {p.elements.map((x) => (
                    <li key={x.id} className={x.reprise ? 'is-ok' : 'is-bloque'}>
                      <span>
                        {x.reprise ? '✓ ' : '✗ '}
                        {x.minute != null && <b>{x.minute} min · </b>}
                        {typo(x.texte)}
                        {x.confirmee && (
                          <small>
                            {' '}
                            · confirmée par {x.confirmee.par}{' '}
                            <span className="eq-lien" {...actionnable(() => confirmer('promesses', x.id, false))}>
                              annuler
                            </span>
                          </small>
                        )}
                      </span>
                      {!x.reprise && (
                        <span className="eq-cr-gestes">
                          <Bouton icone="add-circle-outline" onClick={() => ajouterAuPlan(x)}>
                            L’ajouter au plan
                          </Bouton>
                          <Bouton onClick={() => confirmer('promesses', x.id, true)}>Elle y est sous d’autres mots</Bouton>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {p.cle === 'inconnus' && p.elements.length > 0 && (
                <ul className="eq-cr-sous">
                  {p.elements.map((x) => (
                    <li key={x.id} className="is-alerte">
                      <span title={x.question}>{typo(x.texte)}</span>
                      <span className="eq-cr-gestes">
                        <Bouton onClick={() => confirmer('axes', x.id, true)}>C’est dit ailleurs dans le compte rendu</Bouton>
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {(p.cle === 'problemes' || p.cle === 'decideurs') && p.elements.length > 0 && (
                <ul className="eq-cr-sous">
                  {p.elements.map((x) => (
                    <li key={x.id} className={p.etat === 'bloque' ? 'is-bloque' : 'is-alerte'}>
                      <span>
                        {p.etat === 'bloque' ? '✗ ' : ''}
                        {typo(x.texte)}
                        {x.manque && <b>{` · il manque : ${x.manque.join(', ')}`}</b>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {p.cle === 'chiffres' && p.elements.length > 0 && (
                <ul className="eq-cr-sous">
                  {p.elements.map((x, k) => (
                    <li key={k} className="is-alerte">
                      <span>
                        <b>{x.sorte === 'sans_source' ? 'Sans source · ' : `Noté dans la salle${x.minute != null ? ` à ${x.minute} min` : ''}, absent · `}</b>
                        {typo(sansGras(x.texte))}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {p.cle === 'preuves' && !tr && (
                <p>
                  <span className="eq-lien" {...actionnable(() => ouvrirTranscription(null), 'link')}>
                    Ranger la transcription Fathom
                  </span>
                </p>
              )}
              {p.cle === 'preuves' && p.elements.length > 0 && (
                <ul className="eq-cr-sous">
                  {p.elements.slice(0, 12).map((x, k) => (
                    <li key={k} className="is-alerte">
                      <span>
                        {x.heure && (
                          <button type="button" className={`eq-repere is-${x.etat}`} onClick={() => ouvrirTranscription(x.i)} title="Ouvrir la transcription ici">
                            {x.heure}
                          </button>
                        )}{' '}
                        <b>
                          {ETATS_PREUVE[x.etat]}
                          {x.etat === 'ailleurs' && x.juste ? `, plutôt à ${x.juste}` : ''} ·{' '}
                        </b>
                        {x.citation ? typo(`« ${x.citation} »`) : typo(sansGras(x.avant || x.ligne || ''))}
                        <small> · {typo(x.carte || '')}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
  );
  if (seul) return corps;
  return (
    <section id="cr-controle" className={`eq-audit-carte eq-cr-controle${bloques ? ' is-bloque' : ''}`} aria-label="Contrôle avant relecture">
      <header>
        <b aria-hidden="true">
          <Icone nom="clipboard-check-outline" taille={14} />
        </b>
        <h3>Avant de marquer relu</h3>
        <em className={bloques ? 'is-bloque' : controle.alertes ? 'is-alerte' : 'is-ok'}>{resume}</em>
      </header>
      {corps}
    </section>
  );
}

/** Le texte d'une ligne du plan quand elle devient la prochaine action de la fiche. */
const texteAction = (l, client) => (l.cote === 'client' ? `Côté ${client.nom} : ${l.quoi}` : `${l.qui ? `${l.qui} : ` : ''}${l.quoi}`).slice(0, 300);

/** Le plan d'action : les lignes de « La suite », qui, quoi, pour quand, chez nous ou chez lui. */
function PlanAction({ cr, client, nu = false }) {
  const depot = useDepot();
  const etat = useEtat();
  const ui = useInterface();
  const moi = etat.membre?.nom || null;
  const plan = Array.isArray(cr.plan) ? cr.plan : [];
  const faites = plan.filter((l) => l.fait_le).length;
  const enregistrer = (suite, message) => tenter(() => depot.modifierPlan(cr.id, suite.map(ligneDePlan)), message);
  const changer = (id, champs, message) => enregistrer(plan.map((l) => (l.id === id ? { ...l, ...champs } : l)), message);
  const tirer = () => {
    const lignes = planDepuisSuite(cr.contenu, { reference: new Date(cr.cree_le || Date.now()), contacts: [client.contact].filter(Boolean) });
    if (!lignes.length) return dire('La carte « La suite » n’a pas de ligne à reprendre : ajoutez les actions à la main.', { erreur: true });
    return enregistrer(lignes, `${lignes.length} action${lignes.length > 1 ? 's tirées' : ' tirée'} de « La suite » : vérifiez les dates`);
  };
  const ajouter = () => enregistrer([...plan, ligneDePlan({ cote: 'omega', qui: moi || '', quoi: '' })]);
  const retirer = (l) =>
    ui.confirmer({
      titre: 'Retirer cette action du plan ?',
      texte: `« ${l.quoi || 'Action sans texte'} » sort du plan d’action de ce compte rendu.`,
      libelle: 'Retirer',
      faire: () => depot.modifierPlan(cr.id, plan.filter((x) => x.id !== l.id).map(ligneDePlan)),
      fait: 'Action retirée du plan',
    });
  const prochaine = (l) => {
    if (!l.quoi.trim()) return dire('Écrivez d’abord ce qu’il faut faire.', { erreur: true });
    return tenter(() => depot.ajouterSuivi(client.id, { type: 'action', contenu: texteAction(l, client), echeance: l.echeance }), 'Prochaine action de la fiche, notée dans le suivi');
  };

  // nu : dans la ligne déroulante « Plan d'action » de la page, sans cadre ni titre (la ligne les porte déjà).
  if (nu && plan.length) {
    return (
      <div className="eq-cr-plan">
        <ul className="eq-cr-plan-lignes">
          {plan.map((l) => (
            <LignePlan key={l.id} ligne={l} moi={moi} changer={changer} retirer={retirer} prochaine={prochaine} estProchaine={client.prochaine_action === texteAction(l, client)} />
          ))}
        </ul>
        <div className="eq-cr-gestes">
          <Bouton icone="add-circle-outline" onClick={ajouter}>
            Ajouter une action
          </Bouton>
        </div>
      </div>
    );
  }
  if (nu) {
    return (
      <div className="eq-cr-plan">
        <p className="eq-audit-texte">
          Les lignes de « La suite » deviennent des actions : qui, quoi, pour quand, chez nous ou chez lui. Une ligne de chez nous peut devenir la prochaine action de la fiche, et ce qu’il doit faire se demande dans le mail.
        </p>
        <div className="eq-cr-gestes">
          <Bouton plein icone="clipboard-list-bold" onClick={tirer}>
            Tirer le plan de « La suite »
          </Bouton>
          <Bouton icone="add-circle-outline" onClick={ajouter}>
            Ajouter une action
          </Bouton>
        </div>
      </div>
    );
  }
  return (
    <section id="cr-plan" className="eq-audit-carte eq-cr-plan" aria-label="Plan d'action">
      <header>
        <b aria-hidden="true">
          <Icone nom="target-outline" taille={14} />
        </b>
        <h3>Plan d’action</h3>
        {plan.length > 0 && (
          <em>
            {faites}/{plan.length} faite{plan.length > 1 ? 's' : ''}
          </em>
        )}
        {plan.length > 0 && (
          <Bouton icone="add-circle-outline" onClick={ajouter}>
            Ajouter une action
          </Bouton>
        )}
      </header>
      {!plan.length ? (
        <>
          <p className="eq-audit-texte">
            Les lignes de « La suite » deviennent des actions : qui, quoi, pour quand, chez nous ou chez lui. Une ligne de chez nous peut devenir la prochaine action de la fiche, et ce qu’il doit faire se demande dans le mail.
          </p>
          <div className="eq-cr-gestes">
            <Bouton plein icone="clipboard-list-bold" onClick={tirer}>
              Tirer le plan de « La suite »
            </Bouton>
            <Bouton icone="add-circle-outline" onClick={ajouter}>
              Ajouter une action
            </Bouton>
          </div>
        </>
      ) : (
        <ul className="eq-cr-plan-lignes">
          {plan.map((l) => (
            <LignePlan key={l.id} ligne={l} moi={moi} changer={changer} retirer={retirer} prochaine={prochaine} estProchaine={client.prochaine_action === texteAction(l, client)} />
          ))}
        </ul>
      )}
    </section>
  );
}

function LignePlan({ ligne: l, moi, changer, retirer, prochaine, estProchaine }) {
  const [qui, setQui] = useState(l.qui);
  const [quoi, setQuoi] = useState(l.quoi);
  // La ligne a changé ailleurs (une autre session, Claude) : les champs la suivent, pendant le rendu et sans effet.
  const [vue, setVue] = useState({ qui: l.qui, quoi: l.quoi });
  if (vue.qui !== l.qui || vue.quoi !== l.quoi) {
    setVue({ qui: l.qui, quoi: l.quoi });
    setQui(l.qui);
    setQuoi(l.quoi);
  }
  const fait = Boolean(l.fait_le);
  const garder = () => {
    if (qui.trim() !== l.qui || quoi.trim() !== l.quoi) changer(l.id, { qui: qui.trim(), quoi: quoi.trim() });
  };
  const entree = (e) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
  };
  const quand = l.echeance && !fait ? libelleEcheance(l.echeance) : null;
  return (
    <li className={`eq-cr-plan-ligne${fait ? ' is-fait' : ''}`}>
      <button
        type="button"
        className={`eq-case${fait ? ' is-coche' : ''}`}
        aria-pressed={fait}
        aria-label={fait ? 'Rouvrir cette action' : 'Marquer cette action faite'}
        title={fait ? 'Rouvrir' : 'Marquer faite'}
        onClick={() => changer(l.id, fait ? { fait_le: null, fait_par: null } : { fait_le: new Date().toISOString(), fait_par: moi }, fait ? 'Action rouverte' : 'Action faite')}
      >
        {fait && <Icone nom="check-outline" taille={12} />}
      </button>
      <span className="eq-groupe eq-cr-cote" role="group" aria-label="De quel côté">
        <button type="button" className={`eq-filtre${l.cote === 'omega' ? ' is-active' : ''}`} aria-pressed={l.cote === 'omega'} onClick={() => l.cote !== 'omega' && changer(l.id, { cote: 'omega' })}>
          Nous
        </button>
        <button type="button" className={`eq-filtre${l.cote === 'client' ? ' is-active' : ''}`} aria-pressed={l.cote === 'client'} onClick={() => l.cote !== 'client' && changer(l.id, { cote: 'client' })}>
          Lui
        </button>
      </span>
      <input className="eq-champ eq-cr-qui" value={qui} maxLength={80} placeholder="Qui" aria-label="Qui" onChange={(e) => setQui(e.target.value)} onBlur={garder} onKeyDown={entree} />
      <input className="eq-champ eq-cr-quoi" value={quoi} maxLength={500} placeholder="Ce qu’il faut faire" aria-label="Quoi" onChange={(e) => setQuoi(e.target.value)} onBlur={garder} onKeyDown={entree} />
      <input className="eq-champ eq-cr-date" type="date" value={l.echeance || ''} aria-label="Pour quand" onChange={(e) => changer(l.id, { echeance: e.target.value || null })} />
      <span className="eq-cr-plan-fin">
        {quand && <small className={quand.startsWith('En retard') ? 'is-retard' : ''}>{quand}</small>}
        {fait && (
          <small>
            fait{l.fait_par ? ` par ${l.fait_par}` : ''} le {jourCourt(l.fait_le).toLowerCase()}
          </small>
        )}
        {!fait && l.cote === 'omega' && (estProchaine ? <small className="is-prochaine">Prochaine action de la fiche</small> : <BoutonIcone icone="flag-outline" libelle="En faire la prochaine action de la fiche" onClick={() => prochaine(l)} />)}
        <BoutonIcone icone="close-circle-outline" libelle="Retirer cette action du plan" onClick={() => retirer(l)} />
      </span>
    </li>
  );
}

/** Le mail de suivi pas encore parti : à ouvrir dans la page Mail, à copier, ou à marquer envoyé s'il est parti d'ailleurs. */
function MailDeSuivi({ cr, client }) {
  const depot = useDepot();
  const ui = useInterface();
  const lien = useGoogle();
  const mail = useMemo(() => mailDuCompteRendu(cr.contenu), [cr.contenu]);
  const defauts = useMemo(() => defautsDuMail(mail), [mail]);
  if (cr.mail_envoye_le) return <MailParti cr={cr} />;
  if (!mail) return null;
  const peutEnvoyer = Boolean(lien.relie && lien.envoi);
  const marquer = () =>
    ui.confirmer({
      titre: 'Marquer ce mail comme envoyé ?',
      texte: 'Seulement s’il est déjà parti d’ailleurs (votre boîte, votre téléphone). Le texte affiché est gardé tel quel, avec la date et votre nom, et ne se modifiera plus.',
      libelle: 'Marquer envoyé',
      faire: () => depot.marquerMailEnvoye(cr.id, { objet: mail.objet, a: client.email || null, texte: mail.texte, via: 'ailleurs' }),
      fait: 'Mail de suivi marqué envoyé',
    });
  return (
    <>
      {mail.objet && (
        <p className="eq-cr-objet">
          <span>Objet</span>
          {typo(mail.objet)}
        </p>
      )}
      <pre className="eq-cr-mail">{typo(mail.texte)}</pre>
      {defauts.length > 0 && (
        <ul className="eq-cr-defauts">
          {defauts.map((d) => (
            <li key={d}>
              <Icone nom="info-circle-outline" taille={13} />
              {typo(d)}
            </li>
          ))}
        </ul>
      )}
      <div className="eq-cr-gestes">
        <Bouton
          plein
          icone="letter-outline"
          disabled={!peutEnvoyer}
          title={peutEnvoyer ? 'Le mail s’ouvre dans la page Mail, à relire ; il part quand vous cliquez sur Envoyer' : 'Reliez Google avec l’envoi de mails (Réglages) pour l’ouvrir dans la page Mail'}
          onClick={() => aller(`mail?cr=${cr.id}`)}
        >
          Ouvrir dans Mail
        </Bouton>
        <Bouton icone="copy-outline" onClick={() => copier(mail.objet ? `Objet : ${mail.objet}\n\n${mail.texte}` : mail.texte)}>
          Copier
        </Bouton>
        <Bouton icone="check-outline" onClick={marquer}>
          Marquer envoyé
        </Bouton>
      </div>
      <p className="eq-cr-note">
        Rien ne part tout seul : « Ouvrir dans Mail » prépare le message{client.email ? ` pour ${client.email}` : ''} dans la page Mail ; il part quand vous cliquez sur Envoyer, et le compte rendu garde alors le texte parti.
      </p>
    </>
  );
}

/** Ce qu'une réponse cite de notre message (« Le … a écrit : », lignes « > ») ne compte pas : seul ce qu'il a écrit reste. */
const sansCitation = (texte) =>
  String(texte || '')
    .split(/\n>|\n?Le [^\n]{5,160}a écrit ?:|\n?On [^\n]{5,160}wrote:|\n-{2,} ?Message d'origine/)[0]
    .trim()
    .slice(0, 1500);

/** Le mail parti : figé, avec sa date, son auteur, son empreinte, et la réponse du client quand elle arrive dans le fil. */
function MailParti({ cr }) {
  const depot = useDepot();
  const lien = useGoogle();
  const [cherche, setCherche] = useState(false);
  const lisible = Boolean(cr.mail_fil && lien.relie && lien.mail);
  /** Lit le fil du mail parti et garde sa réponse si elle y est : rend vrai quand elle est trouvée. Ne touche pas à l'écran. */
  const trouverReponse = async (force) => {
    const fil = await lireFil(cr.mail_fil, { force });
    const depuis = new Date(cr.mail_envoye_le).getTime() - 60000;
    const rep = fil.messages.find((m) => !m.envoye && m.date && new Date(m.date).getTime() > depuis);
    if (!rep) return false;
    await depot.noterReponseMail(cr.id, { le: rep.date, de: rep.de?.nom || rep.de?.email || '', email: rep.de?.email || '', extrait: sansCitation(rep.texte), message_id: rep.id });
    return true;
  };
  /** Le bouton « Chercher sa réponse » : il dit qu'il lit, puis ce qu'il a trouvé. */
  const chercherReponse = async () => {
    if (!lisible) return;
    setCherche(true);
    try {
      dire((await trouverReponse(true)) ? 'Sa réponse est gardée dans le compte rendu' : 'Pas encore de réponse dans cet échange.');
    } catch (e) {
      dire(e.message, { erreur: true });
    }
    setCherche(false);
  };
  useEffect(() => {
    // Une fois par compte rendu affiché, sans bruit : ni message ni attente à l'écran. Le bouton reste là pour relancer.
    if (lisible && !cr.mail_reponse) trouverReponse(false).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cr.id, lisible]);
  const r = cr.mail_reponse;
  return (
    <>
      <p className="eq-cr-parti">
        <Icone nom="check-circle-bold" taille={14} />
        Parti le {jourCourt(cr.mail_envoye_le).toLowerCase()} à {heure(cr.mail_envoye_le)}, par {cr.mail_envoye_par}
        {cr.mail_via === 'app' ? ', depuis la page Mail' : ', marqué envoyé à la main'}
        {cr.mail_a ? ` · à ${cr.mail_a}` : ''}.
      </p>
      {cr.mail_objet && (
        <p className="eq-cr-objet">
          <span>Objet</span>
          {typo(cr.mail_objet)}
        </p>
      )}
      <pre className="eq-cr-mail">{cr.mail_texte}</pre>
      {cr.mail_empreinte && (
        <p className="eq-cr-empreinte">
          Empreinte du texte parti <code>{cr.mail_empreinte.slice(0, 16)}…</code>
          <BoutonIcone icone="copy-outline" libelle="Copier l’empreinte complète" onClick={() => copier(cr.mail_empreinte)} />
          <span>Le texte parti ne se modifie plus.</span>
        </p>
      )}
      {r && (
        <div className="eq-cr-reponse">
          <strong>
            Sa réponse{r.de ? `, de ${r.de}` : ''}
            {r.le ? `, le ${jourCourt(r.le).toLowerCase()} à ${heure(r.le)}` : ''}
          </strong>
          <blockquote className="eq-audit-dit">{r.extrait || '(message sans texte)'}</blockquote>
        </div>
      )}
      <div className="eq-cr-gestes">
        {cr.mail_fil && (
          <Bouton icone="inbox-line-bold" onClick={() => aller(`mail/${cr.mail_fil}?boite=envoyes`)}>
            Voir l’échange
          </Bouton>
        )}
        {lisible && !r && (
          <Bouton icone="refresh-outline" disabled={cherche} onClick={() => chercherReponse()}>
            {cherche ? 'Lecture…' : 'Chercher sa réponse'}
          </Bouton>
        )}
      </div>
    </>
  );
}

/**
 * Les sources du rendez-vous, en tête du compte rendu : sa transcription (ou de quoi la ranger) et les promesses
 * notées pendant le rendez-vous. Rien n'est recopié dans le compte rendu : on montre d'où il vient, et ce qu'il doit reprendre.
 */
function SourcesRdv({ client, rdvId, audit }) {
  const etat = useEtat();
  const tr = transcriptionDuRdv(etat.transcriptions, rdvId);
  const promesses = listeSalle(audit?.reponses?.[CLE_SALLE.promesses]);
  if (!rdvId && !promesses.length) return null;
  return (
    <section className="eq-audit-carte is-lecture eq-cr-origines" aria-label="Sources du rendez-vous">
      <p className="eq-cr-origine">
        <Icone nom="videocamera-record-bold" taille={14} />
        {tr ? (
          <>
            <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=transcription&tr=${tr.id}`), 'link')}>
              Transcription du rendez-vous
            </span>
            <span className="eq-aide">{resumeLisible(tr.texte)}</span>
          </>
        ) : (
          <>
            <span>Pas encore de transcription rangée pour ce rendez-vous.</span>
            <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=transcription&tr=nouvelle${rdvId ? `&rdv=${rdvId}` : ''}`), 'link')}>
              Ranger celle de Fathom
            </span>
          </>
        )}
      </p>
      {promesses.length > 0 && (
        <div className="eq-cr-promesses">
          <strong>Promis pendant le rendez-vous, à confirmer ou corriger par écrit :</strong>
          <ul className="eq-audit-infos">
            {promesses.map((p) => (
              <li key={p.id}>
                {p.minute != null && <b>{p.minute} min · </b>}
                {typo(p.texte)}
                {p.par ? ` (${p.par})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// ——— le compte à rebours : page Aujourd'hui et fiche du client ———

/** Où mène une ligne « compte rendu à boucler » : ranger la transcription, écrire, relire ou envoyer. */
function cheminAFaire(x) {
  const id = x.rdv.client_id;
  if (x.cr) return `clients/${id}?onglet=compte-rendu&cr=${x.cr.id}`;
  return x.transcription ? `clients/${id}?onglet=compte-rendu` : `clients/${id}?onglet=transcription&tr=nouvelle&rdv=${x.rdv.id}`;
}
const gesteAFaire = (x) => (x.etape === 'a_ecrire' ? (x.transcription ? 'à demander à Claude' : 'ranger d’abord la transcription') : x.etape === 'a_relire' ? 'contrôle, puis « Relu »' : 'depuis la page Mail');

/**
 * Les comptes rendus à boucler (écrit, relu, mail parti), du plus pressé au moins pressé, sur la page Aujourd'hui.
 * Dû le jour même si le rendez-vous finit avant 15 h, sinon le lendemain ouvré à 10 h. Rien à boucler : la carte ne s'affiche pas.
 */
export function BlocComptesRendus() {
  const etat = useEtat();
  const liste = comptesRendusAFaire(etat);
  if (!liste.length) return null;
  const retards = liste.filter((x) => x.retard).length;
  return (
    <section id="comptes-rendus" className={`eq-carte is-pleine eq-cr-bloc${retards ? ' is-retard' : ''}`} aria-label="Comptes rendus à boucler">
      <header className="eq-carte-tete">
        <h3>
          <Icone nom="clock-circle-outline" taille={14} />
          Comptes rendus à boucler
          <em>{liste.length}</em>
        </h3>
        <span className="eq-carte-note">Dus le jour même si le rendez-vous finit avant 15 h, sinon le lendemain à 10 h</span>
      </header>
      <div className="eq-carte-corps">
        <ul className="eq-cr-afaire">
          {liste.map((x) => (
            <li key={x.rdv.id} className={x.retard ? 'is-retard' : ''}>
              <div className="eq-cr-afaire-corps" {...actionnable(() => aller(cheminAFaire(x)), 'link')}>
                <strong>{x.client?.nom || x.rdv.titre}</strong>
                <small>
                  {x.rdv.titre} · fini {jourCourt(x.fin).toLowerCase()} à {heure(x.fin)}
                </small>
              </div>
              <span className="eq-cr-etape">
                {ETAPES_CR[x.etape]}
                <small> · {gesteAFaire(x)}</small>
              </span>
              <span className="eq-cr-compte" title={`À boucler avant ${jourCourt(x.echeance).toLowerCase()} à ${heure(x.echeance)}`}>
                {x.texte}
              </span>
              {x.etape === 'a_ecrire' && x.transcription && x.client && (
                <BoutonIcone icone="copy-outline" libelle={`Copier la demande pour Claude : fais le compte rendu de ${x.client.nom}`} onClick={() => copier(`fais le compte rendu de ${x.client.nom}`)} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Le même rappel sur la fiche du client, en pastille dans son en-tête (05/12/2026 : plus de bandeau sous le schéma),
 * tant que son compte rendu n'est pas bouclé. Un clic mène où il faut agir, comme le « Ouvrir » d'avant.
 */
export function RappelCompteRendu({ client, route }) {
  const etat = useEtat();
  const liste = comptesRendusAFaire(etat).filter((x) => x.rdv.client_id === client.id);
  // Sur la page du compte rendu lui-même, sa barre le dit déjà.
  const visibles = route.onglet === 'compte-rendu' ? liste.filter((x) => !x.cr) : liste;
  if (!visibles.length) return null;
  return visibles.map((x) => {
    const quoi = x.etape === 'a_envoyer' ? 'Mail de suivi à envoyer' : `Compte rendu ${ETAPES_CR[x.etape].toLowerCase()}`;
    const geste = x.etape === 'a_ecrire' && !x.transcription ? 'Ranger la transcription' : 'Ouvrir';
    return (
      <span
        key={x.rdv.id}
        role="status"
        className={`eq-cr-pastille${x.retard ? ' is-retard' : ''}`}
        title={`Compte rendu de « ${x.rdv.titre} » : ${ETAPES_CR[x.etape].toLowerCase()}, ${x.texte} (${gesteAFaire(x)}).`}
        {...actionnable(() => aller(cheminAFaire(x)), 'link')}
      >
        <Icone nom="clock-circle-outline" taille={13} />
        <span>
          {quoi}
          {visibles.length > 1 && ` (${x.rdv.titre})`} · {x.texte}
        </span>
        <u>{geste}</u>
      </span>
    );
  });
}
