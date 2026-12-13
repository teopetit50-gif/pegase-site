// L'onglet « Proposition » d'une fiche client : ce que le client reçoit, le prix, ce qu'il y gagne, la suite.
// Le texte suit les règles du compte rendu (src/lib/audit.js, tout en lecture) ; src/lib/proposition.js dit ce qui lui est propre.
// Terminée le 05/12/2026 : « À trancher » en un clic (le texte se réécrit comme Claude l'a préparé), le contrôle avant
// « Valider », deux ou trois options côte à côte. Aucun délai ne s'affiche : Teo décide quand elle part.
// Charte terrain du 06/12/2026 (point 4) : la page au dessin d'espace 2 (lignes déroulantes, sections dessous) ; trois
// points du contrôle bloquent « Valider » : le cinquième du gain, ce qui disparaît du budget, la relecture d'un associé.
// Rien n'est envoyé d'ici : Teo valide, une personne envoie elle-même, puis le note ici.
// Rien n'est inventé : sans proposition, l'onglet dit comment en demander une.
import { useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, actionnable, copier, dire, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { heure, jourCourt } from '../lib/dates.js';
import { sansGras } from '../lib/audit.js';
import { dossiers, faitsDuDossier } from '../lib/parcours.js';
import {
  VALIDEUR, controleProposition, empreinteTexte, etatProposition, lireProposition, optionsChiffrage, phaseProposition, pointsARegler, pointsATrancher,
  resteATrancher, resumeChiffrage, texteClient, trancherPoint,
} from '../lib/proposition.js';
import { GroupeAudit, Pastille, Rubrique, apercu } from './GroupeAudit.jsx';
import { IconeDocument } from '../v2/lin/icones';
import { Calculator, Check, Circle, CircleAlert, CircleCheck, CircleHelp, CircleX, Copy, FileText, Link2, Lock, Mail, RotateCcw, Send, Trash2, Undo2 } from 'lucide-react';
import { Elements, typo } from './Audit.jsx';
import { etatPage, lienApercu, moment, phraseLecture, resumeLectures } from '../lib/page-suivie.js';

const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const le = (valeur) => jourCourt(valeur).toLowerCase();

/** Le texte tel qu'on le colle ailleurs : sans les marques de mise en forme. */
const propre = (texte) =>
  sansGras(texte)
    .replace(/^##\s+(.+)$/gm, (_, titre) => titre.toUpperCase())
    .replace(/^###\s+/gm, '')
    .trim();

/** La ligne qui mène à une proposition, dans la vue d'ensemble du client. */
export function LigneProposition({ proposition }) {
  return (
    <a className="sb-doc" {...actionnable(() => aller(`clients/${proposition.client_id}?onglet=proposition&prop=${proposition.id}`), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="file-check-outline" taille={15} />
      </span>
      <div>
        <strong>{proposition.titre}</strong>
        <p>{etatProposition(proposition)}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

export function Proposition({ client, propositions, comptesRendus, choisie }) {
  if (!propositions.length) {
    return (
      <div className="eq-defile">
        <div className="eq-vide eq-vide-action">
          <p>
            Pas encore de proposition pour ce client. Une fois le compte rendu de la R2 rangé, demandez-la à Claude : «&nbsp;fais la proposition de {client.nom}&nbsp;».
            Elle arrive ici, à valider, avec le prix, ce que le client y gagne, les points à trancher et le brouillon du mail d&apos;envoi.
          </p>
        </div>
      </div>
    );
  }
  const p = propositions.find((x) => x.id === choisie) || propositions[0];
  return <Page key={p.id} client={client} p={p} toutes={propositions} compteRendu={comptesRendus.find((x) => x.id === p.compte_rendu_id)} />;
}

function Page({ client, p, toutes, compteRendu }) {
  const depot = useDepot();
  const ui = useInterface();
  const etat = useEtat();
  const membre = etat.membre;
  const cartes = useMemo(() => lireProposition(p.contenu), [p.contenu]);
  const notes = pointsARegler(cartes);
  const points = useMemo(() => pointsATrancher(p), [p]);
  const reste = resteATrancher(points);
  // La R2 du client : sa fiche (la salle et ses avis), ses réponses, son compte rendu. Le contrôle s'y appuie.
  const r2 = useMemo(() => {
    const f = faitsDuDossier(client, dossiers(etat).get(client.id));
    return { audit: f.auditR2, jeu: f.jeu, cr: f.crR2 };
  }, [client, etat]);
  const controle = useMemo(() => controleProposition(p, r2), [p, r2]);
  const chiffres = resumeChiffrage(p.chiffrage);
  const options = optionsChiffrage(p.chiffrage);
  const phase = phaseProposition(p);
  const ouverte = phase === 'a-valider';
  const peutValider = membre?.nom === VALIDEUR;
  // La page suivie sur omegaai.fr (brique 4) : faite par Claude, publiée par Teo, sa lecture mesurée sans cookie.
  const lectures = useMemo(() => (etat.lectures || []).filter((l) => l.proposition_id === p.id), [etat.lectures, p.id]);
  const page = etatPage(p);
  const lecture = useMemo(() => resumeLectures(lectures, p.page_en_ligne), [lectures, p.page_en_ligne]);
  const montrerPage = page.faite || Boolean(p.page_en_ligne) || !ouverte;
  // Une seule ligne ouverte à la fois, comme la fiche d'audit et le compte rendu : la page tient sur un écran.
  const [ouvert, setOuvert] = useState(null);
  const basculer = (cle) => setOuvert((o) => (o === cle ? null : cle));
  const ouvrir = (cle) => {
    setOuvert(cle);
    requestAnimationFrame(() => document.getElementById(`audit-${cle}`)?.scrollIntoView({ block: 'nearest' }));
  };
  // « Valider » (charte terrain du 06/12/2026) : impossible tant qu'un point bloque ; le premier s'ouvre et dit pourquoi.
  const valider = () => {
    if (ouverte && !peutValider) return dire(`C'est ${VALIDEUR} qui valide ce qui part chez un client.`, { erreur: true });
    if (ouverte && controle.bloquant) {
      const premier = controle.points.find((x) => x.etat === 'bloque');
      ouvrir(`point-${premier.cle}`);
      return dire(`${premier.titre} : ${premier.detail}`, { erreur: true });
    }
    return tenter(() => depot.validerProposition(p.id, ouverte), ouverte ? 'Proposition validée' : 'Proposition rouverte');
  };
  const noterEnvoi = () => tenter(() => depot.noterEnvoiProposition(p.id, phase !== 'envoyee'), phase === 'envoyee' ? 'Envoi retiré' : 'Proposition notée comme envoyée');
  const copierTout = () => copier([`${p.titre} · ${client.nom}`, p.pour, '', propre(texteClient(p.contenu))].filter((l) => l != null).join('\n'));
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer cette proposition ?',
      texte: `« ${p.titre} » : elle est retirée de la fiche du client et gardée en corbeille dans la base.`,
      faire: () => depot.supprimerProposition(p.id),
      fait: 'Proposition mise à la corbeille',
    });
  const bloques = ouverte ? controle.bloques : 0;
  const etatCourt = [etatProposition(p), bloques && `${bloques} bloque${bloques > 1 ? 'nt' : ''}`, ouverte && reste && `${reste} à trancher`].filter(Boolean).join(' · ');
  const avecChiffrage = options.length > 0 || chiffres.length > 0;
  const avecSources = Boolean(p.sources || compteRendu);
  // La hauteur des lignes : la plus longue colonne remplit l'écran (un titre de rubrique compte pour 1,3 ligne).
  const gauche = (points.length ? 1 : 0) + (ouverte ? controle.points.length : 0) + (montrerPage ? 2.3 : 0);
  const droite = (avecChiffrage ? 1 : 0) + cartes.length + (avecSources ? 1 : 0);
  const lignes = Math.max(gauche, droite, 6);

  return (
    // 06/12/2026 (charte terrain, point 4) : le dessin du compte rendu, lui-même la fiche d'audit reprise d'espace 2
    // (src/v2/lin, GroupeAudit.jsx). En tête, le titre et la carte de la proposition ; puis des lignes déroulantes, une
    // seule ouverte, et sous chacune des sections encadrées (Teo : « plutôt des sections comme ça ») :
    //   à gauche, « Avant de valider » (À trancher, puis un point du contrôle par ligne) et « Chez le client » (la page) ;
    //   à droite, « La proposition » : le chiffrage, puis une ligne par carte du texte, le mail d'envoi compris.
    <div className="lin ld eq-audit-ld" style={{ '--eq-lignes': lignes }}>
      <div className="lin-projet">
        <article className="lin-projet-texte">
          <div className="eq-audit-tete">
            <div>
              <span className="lin-tuile" aria-hidden="true">
                <IconeDocument />
              </span>
              <h2 className="lin-projet-h1">{p.titre}</h2>
              {p.pour && <p className="lin-projet-resume">{typo(p.pour)}</p>}
            </div>
            <section className="lin-carte-droite eq-audit-carte" aria-label="La proposition">
              <h3>
                Proposition
                <span className="eq-audit-carte-etat" role="status">
                  {etatCourt}
                </span>
              </h3>
              <span className="ld-pastilles">
                {ouverte && (
                  <Pastille
                    icone={<Check />}
                    titre={peutValider ? 'Valider' : `À valider par ${VALIDEUR}`}
                    libelle={controle.bloquant ? 'Valider : un point bloque, il s’ouvre' : undefined}
                    onClick={valider}
                  />
                )}
                {phase === 'validee' && <Pastille icone={<Send />} titre="Noter l’envoi" onClick={noterEnvoi} />}
                {phase === 'validee' && <Pastille icone={<RotateCcw />} titre="Rouvrir" onClick={valider} />}
                {phase === 'envoyee' && <Pastille icone={<Undo2 />} titre="Retirer l’envoi" onClick={noterEnvoi} />}
                {toutes.length > 1 &&
                  toutes.map((x) => (
                    <Pastille
                      key={x.id}
                      icone={<IconeDocument />}
                      titre={`${jourCourt(x.cree_le).toLowerCase()} · ${heure(x.cree_le)}`}
                      actif={x.id === p.id}
                      onClick={() => aller(`clients/${client.id}?onglet=proposition&prop=${x.id}`)}
                    />
                  ))}
                <Pastille icone={<Copy />} titre="Copier" libelle="Copier la proposition" onClick={copierTout} />
                <Pastille icone={<Trash2 />} titre="Supprimer" libelle="Supprimer cette proposition" onClick={supprimer} />
              </span>
            </section>
          </div>

          <div className="eq-audit-colonnes">
            <div>
              {(points.length > 0 || ouverte) && (
                <Rubrique titre="Avant de valider" compte={(points.length ? 1 : 0) + (ouverte ? controle.points.length : 0)}>
                  {points.length > 0 && (
                    <GroupeAudit
                      cle="trancher"
                      titre="À trancher"
                      icone={<CircleHelp />}
                      apercu={apercu(points.map((x) => x.titre))}
                      badge={ouverte && reste ? 'à trancher' : null}
                      tonBadge="gris"
                      compte={reste ? `${points.length - reste}/${points.length}` : 'fait'}
                      ouvert={ouvert === 'trancher'}
                      basculer={basculer}
                    >
                      <ATrancher client={client} p={p} points={points} actif={ouverte && peutValider} ouverte={ouverte} />
                    </GroupeAudit>
                  )}
                  {ouverte &&
                    controle.points.map((x) => (
                      <GroupeAudit
                        key={x.cle}
                        cle={`point-${x.cle}`}
                        titre={typo(x.titre)}
                        icone={<IconeEtat etat={x.etat} />}
                        apercu={apercu([x.detail])}
                        badge={x.etat === 'bloque' ? 'bloque' : x.etat === 'alerte' ? 'à regarder' : null}
                        tonBadge="gris"
                        ouvert={ouvert === `point-${x.cle}`}
                        basculer={basculer}
                      >
                        <Controle client={client} p={p} point={x} />
                      </GroupeAudit>
                    ))}
                </Rubrique>
              )}
              {montrerPage && (
                <Rubrique titre="Chez le client" compte={1}>
                  <GroupeAudit
                    cle="page"
                    titre="La page en ligne"
                    icone={<Link2 />}
                    apercu={page.enLigne ? (lecture ? `Ouverte ${lecture.ouvertures} fois` : 'Pas encore ouverte') : page.faite ? 'Faite, pas en ligne' : 'Pas encore de page'}
                    compte={page.enLigne ? 'En ligne' : page.retiree ? 'Retirée' : null}
                    ouvert={ouvert === 'page'}
                    basculer={basculer}
                  >
                    <PageEnLigne client={client} p={p} page={page} lecture={lecture} validee={!ouverte} peutPublier={peutValider} />
                  </GroupeAudit>
                </Rubrique>
              )}
            </div>

            <Rubrique titre="La proposition" compte={droite}>
              {avecChiffrage && (
                <GroupeAudit
                  cle="chiffrage"
                  titre="Le chiffrage"
                  icone={<Calculator />}
                  apercu={options.length ? apercu(options.map((o) => `${o.nom}${o.recommandee ? ' (recommandée)' : ''}`)) : apercu(chiffres.map(([l, v]) => `${l} : ${v}`))}
                  compte={options.length ? `${options.length} options` : null}
                  ouvert={ouvert === 'chiffrage'}
                  basculer={basculer}
                >
                  <div className="eq-sections">
                    {options.map((o) => (
                      <div key={o.id} className="eq-section">
                        <span className="eq-section-tete">
                          <span className="eq-section-titre">{typo(o.nom)}</span>
                          {o.recommandee && <span className="lin-carte-pastille">recommandée</span>}
                        </span>
                        {o.recoit && <span className="eq-section-meta">{typo(o.recoit)}</span>}
                        {o.lignes.map(([libelle, valeur]) => (
                          <span key={libelle} className="eq-section-champ">
                            <span>{libelle}</span>
                            <span>{typo(valeur)}</span>
                          </span>
                        ))}
                      </div>
                    ))}
                    {!options.length && chiffres.length > 0 && (
                      <div className="eq-section">
                        {chiffres.map(([libelle, valeur]) => (
                          <span key={libelle} className="eq-section-champ">
                            <span>{libelle}</span>
                            <span>{typo(valeur)}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {p.page_url && !page.faite && !p.page_en_ligne && (
                    <a className="eq-lien" href={p.page_url} target="_blank" rel="noreferrer noopener">
                      Ouvrir la page mise en forme pour le client
                    </a>
                  )}
                </GroupeAudit>
              )}
              {cartes.map((c) => {
                const bouts = c.elements.flatMap((e) => (e.type === 'memo' ? e.contenu || [] : [e])).map((e) => e.texte).filter(Boolean);
                return (
                  <GroupeAudit
                    key={c.id}
                    cle={c.id}
                    titre={typo(c.titre)}
                    icone={c.mail ? <Mail /> : c.interne ? <Lock /> : undefined}
                    apercu={c.mail ? apercu([sansGras(c.brut).split('\n').find((l) => l.trim())]) : apercu(bouts.slice(0, 3))}
                    badge={c.interne ? 'interne' : null}
                    tonBadge="gris"
                    compte={c.interne && notes > 0 ? `${notes} à régler` : null}
                    ouvert={ouvert === c.id}
                    basculer={basculer}
                  >
                    <div className="eq-section">
                      {c.interne && <span className="eq-section-meta">Interne : ne part pas chez le client.</span>}
                      {c.mail ? (
                        <>
                          <pre className="eq-cr-mail">{typo(sansGras(c.brut))}</pre>
                          <span className="eq-section-meta">Brouillon : rien n&apos;est envoyé d&apos;ici. Une fois la proposition validée, copiez-le et envoyez-le depuis votre boîte, puis notez l&apos;envoi.</span>
                          <span className="ld-pastilles">
                            <Pastille icone={<Copy />} titre="Copier le mail" onClick={() => copier(sansGras(c.brut))} />
                          </span>
                        </>
                      ) : (
                        <Elements carte={c} elements={c.elements} reponses={{}} noter={() => {}} />
                      )}
                    </div>
                  </GroupeAudit>
                );
              })}
              {avecSources && (
                <GroupeAudit cle="sources" titre="Les sources" icone={<FileText />} apercu={apercu([p.sources, compteRendu?.titre])} ouvert={ouvert === 'sources'} basculer={basculer}>
                  <div className="eq-section">
                    {p.sources && <span className="eq-section-texte">{typo(`Écrite d’après : ${p.sources.replace(/\.\s*$/, '')}.`)}</span>}
                    {compteRendu && (
                      <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=compte-rendu&cr=${compteRendu.id}`), 'link')}>
                        {compteRendu.titre}
                      </span>
                    )}
                  </div>
                </GroupeAudit>
              )}
            </Rubrique>
          </div>
        </article>
      </div>
    </div>
  );
}

/** L'icône d'un point du contrôle : sa forme dit l'état (✓, !, ✗), en gris (Teo, 06/12 : pas de couleurs). */
const ICONES_ETAT = { ok: CircleCheck, alerte: CircleAlert, bloque: CircleX, neutre: Circle };
function IconeEtat({ etat }) {
  const I = ICONES_ETAT[etat] || Circle;
  return <I className={`eq-cr-etat is-${etat || 'neutre'}`} aria-hidden="true" />;
}

/**
 * La page suivie, sur omegaai.fr (brique 4, 05/12/2026). Claude la fait et la range ; Teo la publie quand il le décide,
 * une fois la proposition validée et la page faite sur le texte actuel ; tout le monde peut la retirer.
 * La lecture se dit sans pression : ce sont des repères pour l'équipe, jamais un argument à servir au client.
 */
function PageEnLigne({ client, p, page, lecture, validee, peutPublier }) {
  const depot = useDepot();
  const ui = useInterface();
  const [apercu, setApercu] = useState(false);
  const [relecture, setRelecture] = useState(false);
  const aPublier = page.faite && (!page.enLigne || page.nouvelle);
  const empeche = !validee
    ? 'La proposition se valide d’abord.'
    : !page.aJour
      ? 'Le texte a changé depuis la page (un choix tranché ou un texte rangé) : demandez à Claude de la refaire.'
      : !peutPublier
        ? `C'est ${VALIDEUR} qui met la page en ligne.`
        : null;
  const libelle = page.enLigne ? 'Mettre à jour la page en ligne' : page.retiree ? 'Remettre en ligne' : 'Publier la page';
  const publier = () =>
    ui.confirmer({
      titre: page.enLigne ? 'Remplacer la page en ligne ?' : 'Mettre la page en ligne ?',
      texte: page.enLigne
        ? 'La nouvelle page remplace celle qui est en ligne, au même lien. Rien n’est envoyé.'
        : `Toute personne qui a le lien pourra la lire${page.retiree ? ' (le même lien qu’avant)' : ''}. Rien n’est envoyé : vous envoyez le lien vous-même, quand vous le décidez.`,
      libelle: page.enLigne ? 'Mettre à jour' : 'Publier',
      faire: () => depot.publierPage(p.id),
      fait: page.enLigne ? 'Page en ligne mise à jour' : 'Page en ligne',
    });
  const retirer = () =>
    ui.confirmer({
      titre: 'Retirer la page ?',
      texte: 'Le lien mènera à « Cette page n’est plus en ligne ». Rien n’est effacé : elle se remet en ligne au même lien.',
      libelle: 'Retirer',
      faire: () => depot.retirerPage(p.id),
      fait: 'Page retirée',
    });
  const relire = async () => {
    setRelecture(true);
    await tenter(() => depot.relireLectures());
    setRelecture(false);
  };

  if (!page.faite && !p.page_en_ligne) {
    return (
      <div className="eq-section eq-prop-page">
        <p className="eq-section-texte">
          Pas encore de page pour {client.nom}. Après la visio de présentation, demandez-la à Claude : « /proposition page {client.nom} ». Elle arrive ici, et vous la publiez quand vous le décidez.
        </p>
      </div>
    );
  }
  return (
    <div className="eq-section eq-prop-page">
      <span className="eq-section-tete">
        <span className="eq-section-titre">{page.enLigne ? 'En ligne' : page.retiree ? 'Retirée' : 'Pas en ligne'}</span>
      </span>
      <div className="eq-prop-page-etat">
        {page.enLigne && (
          <p>
            En ligne depuis le {moment(p.page_publiee_le)}
            {p.page_publiee_par ? `, par ${p.page_publiee_par}` : ''}. <span className="eq-prop-page-lien">{page.lien}</span>
          </p>
        )}
        {page.retiree && <p>Retirée le {moment(p.page_retiree_le)} : le lien mène à « Cette page n’est plus en ligne ».</p>}
        {page.faite && !p.page_en_ligne && <p>Faite par Claude le {moment(p.page_faite_le)}. Elle n’est pas en ligne.</p>}
        {page.nouvelle && page.enLigne && <p>Une page plus récente, faite le {moment(p.page_faite_le)}, n’est pas encore en ligne.</p>}
        {page.faite && !page.aJour && <p>Le texte a changé depuis cette page : demandez à Claude de la refaire avant de la publier.</p>}
      </div>
      <div className="eq-prop-page-gestes">
        {aPublier && (
          <Bouton icone="check-outline" plein onClick={publier} disabled={Boolean(empeche)} title={empeche || undefined}>
            {libelle}
          </Bouton>
        )}
        {page.enLigne && (
          <>
            <Bouton icone="copy-outline" onClick={() => copier(page.lien)}>
              Copier le lien
            </Bouton>
            <a className="eq-bouton" href={lienApercu(p.page_jeton)} target="_blank" rel="noreferrer noopener" title="L’ouverture de l’équipe n’est pas comptée.">
              <Icone nom="square-share-line-outline" taille={14} />
              Ouvrir
            </a>
            <Bouton icone="undo-left-round-outline" onClick={retirer}>
              Retirer
            </Bouton>
          </>
        )}
        {page.faite && (
          <Bouton icone="document-text-outline" onClick={() => setApercu((x) => !x)}>
            {apercu ? 'Fermer l’aperçu' : 'Voir la page faite'}
          </Bouton>
        )}
      </div>
      {aPublier && empeche && <p className="eq-cr-note">{empeche}</p>}
      {apercu && page.faite && (
        <>
          <p className="eq-cr-note">Aperçu dans l’app : toutes les parties à la suite, sans la police ni la navigation de la page en ligne.</p>
          <iframe className="eq-prop-page-apercu" title="Aperçu de la page" sandbox="" srcDoc={String(p.page_html).replace(/<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>/gi, '')} />
        </>
      )}
      {(p.page_en_ligne || lecture) && (
        <div className="eq-prop-lecture">
          <header>
            <strong>Lecture</strong>
            <Bouton icone="refresh-outline" onClick={relire} disabled={relecture}>
              {relecture ? 'Relecture…' : 'Actualiser'}
            </Bouton>
          </header>
          <p>{phraseLecture(lecture)}</p>
          {lecture && lecture.parties.length > 0 && (
            <ul>
              {lecture.parties.map((x) => (
                <li key={x.titre}>
                  {typo(x.titre)}
                  <em>{x.fois > 1 ? `à l’écran lors de ${x.fois} ouvertures` : 'à l’écran lors d’une ouverture'}</em>
                </li>
              ))}
            </ul>
          )}
          {lecture && lecture.partiesEnTout > 0 && <p className="eq-cr-note">{`${lecture.parties.length} partie${lecture.parties.length > 1 ? 's' : ''} lue${lecture.parties.length > 1 ? 's' : ''} sur ${lecture.partiesEnTout}${lecture.appareils.length ? ` · ${lecture.appareils.join(', ')}` : ''}.`}</p>}
          <p className="eq-cr-note">Des repères pour choisir le bon moment, jamais un argument : on n’écrit pas au client qu’on sait qu’il a lu. Mesure sans cookie ni adresse IP, que le lecteur peut refuser ; une même personne sur deux appareils compte deux fois.</p>
        </div>
      )}
    </div>
  );
}

/** « À trancher », sous sa ligne : une section par point, ses deux ou trois choix préparés par Claude ; un clic réécrit le texte. */
function ATrancher({ client, p, points, actif, ouverte }) {
  const depot = useDepot();
  const moi = useEtat().membre?.nom || null;
  const choisir = (x, c) => {
    const r = trancherPoint(p, x.id, c.lettre, moi);
    if (r.refus) return dire(r.refus, { erreur: true });
    const retire = !r.tranches[x.id];
    return tenter(
      () => depot.modifierProposition(p.id, { contenu: r.contenu, tranches: Object.keys(r.tranches).length ? r.tranches : null }),
      retire ? 'Choix retiré : le texte est revenu à celui de Claude' : c.modifs.length ? `Tranché : ${c.titre}. Le texte est réécrit.` : `Tranché : ${c.titre}. Claude le reportera dans le texte.`,
    );
  };
  const aReporter = points.filter((x) => x.tranche?.etat === 'a_reporter').length;
  const demande = `reporte les choix dans la proposition de ${client.nom}`;

  return (
    <>
      {ouverte && !actif && <p className="eq-cr-note">C&apos;est {VALIDEUR} qui tranche : les choix sont préparés par Claude.</p>}
      {aReporter > 0 && (
        <p className="eq-cr-note">
          {pluriel(aReporter, 'choix ne réécrit', 'choix ne réécrivent')} pas le texte : demandez à Claude «&nbsp;{demande}&nbsp;».{' '}
          <span className="eq-lien" {...actionnable(() => copier(demande))}>
            Copier la demande
          </span>
        </p>
      )}
      {points.map((x) => {
        const t = x.tranche;
        const fige = t?.etat === 'repris';
        const choisi = t?.choix ? x.choix.find((c) => c.lettre === t.choix) : null;
        return (
          <div key={x.id} className="eq-section">
            <span className="eq-section-tete">
              <span className="eq-section-titre">{typo(x.titre)}</span>
              {t && <span className="lin-carte-pastille">tranché</span>}
            </span>
            {x.question && <span className="eq-section-texte">{typo(x.question)}</span>}
            <div className="eq-choix" role="group" aria-label={x.titre}>
              {x.choix.map((c) => {
                const est = t?.choix === c.lettre;
                return (
                  <button
                    key={c.lettre}
                    type="button"
                    className={`eq-choix-un${est ? ' is-choisi' : ''}`}
                    aria-pressed={est}
                    disabled={!actif || fige}
                    onClick={() => choisir(x, c)}
                    title={fige ? 'Repris dans le texte par Claude.' : est ? 'Recliquez pour retirer ce choix : le texte revient.' : c.modifs.length ? `Le texte se réécrit (${pluriel(c.modifs.length, 'passage', 'passages')}).` : 'Ce choix se note ; Claude le reportera dans le texte.'}
                  >
                    <b>{est ? <Check /> : c.lettre}</b>
                    <span>
                      <strong>{typo(c.titre)}</strong>
                      {c.detail && <small>{typo(c.detail)}</small>}
                    </span>
                  </button>
                );
              })}
            </div>
            {t && (
              <span className="eq-section-meta">
                {/* la date courte finit déjà par un point (« 5 déc. ») : pas de second point */}
                {`${typo(choisi?.titre || t.choix)}${[t.par, t.le ? le(t.le) : ''].some(Boolean) ? ` · ${[t.par, t.le ? le(t.le) : ''].filter(Boolean).join(', ')}` : ''}`.replace(/\.?$/, '. ')}
                {t.etat === 'reecrit' && `Texte réécrit (${pluriel(choisi.modifs.length, 'passage', 'passages')}).`}
                {t.etat === 'a_reporter' && 'À reporter par Claude.'}
                {t.etat === 'repris' && `Repris dans le texte par Claude le ${le(t.fige_le)}`.replace(/\.?$/, '.')}
              </span>
            )}
          </div>
        );
      })}
    </>
  );
}

const listeOu = (noms) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} ou ${noms[noms.length - 1]}` : noms[0] || '');

/**
 * Un point du contrôle avant « Valider », dans une section sous sa ligne. Ce qu'une personne confirme à la main garde
 * son nom et sa date. Les trois points de la charte terrain (06/12/2026) : le cinquième ne se lève que par Teo ;
 * « Ce qui disparaît de son budget » se corrige dans le texte ; « Relue » se pose par l'associé attendu, avec
 * l'empreinte du texte relu (s'il change ensuite, la relecture redevient à faire). Le point « offres » (méthode,
 * point 106) : une seule offre demande sa raison, écrite ici en une ligne ou dans le texte par Claude.
 */
function Controle({ client, p, point: x }) {
  const depot = useDepot();
  const [raison, setRaison] = useState('');
  const moi = useEtat().membre?.nom || 'Équipe';
  const confirme = objet(p.controle);
  const confirmer = (sorte, id, oui, plus = {}) => {
    const avant = objet(p.controle);
    const suivant = { ...avant };
    const marque = { par: moi, le: new Date().toISOString(), ...plus };
    if (id) {
      const groupe = { ...objet(avant[sorte]) };
      if (oui) groupe[id] = marque;
      else delete groupe[id];
      suivant[sorte] = groupe;
    } else if (oui) suivant[sorte] = marque;
    else delete suivant[sorte];
    return tenter(() => depot.modifierProposition(p.id, { controle: suivant }), oui ? 'Noté, avec votre nom et la date' : 'Retiré');
  };
  const annuler = (sorte, id) => (
    <span className="eq-lien" {...actionnable(() => confirmer(sorte, id, false))}>
      annuler
    </span>
  );
  const GESTE = { scenes: 'Elle y est sous d’autres mots', non: 'Teo l’a demandé' };
  // Le point « prix » n'a plus de geste (08/12/2026) : aucun prix ne se dit en rendez-vous, rien à confirmer.
  const GESTE_SEUL = { demarrer: 'La réponse y est' };
  const confirmes = GESTE[x.cle] ? Object.entries(objet(confirme[x.cle])) : [];
  const relueAJour = x.cle === 'relue' && x.etat === 'ok';

  return (
    <div className="eq-section">
      <span className="eq-section-texte">{typo(x.detail)}</span>
      {x.elements?.map((e) => (
        <span key={e.id} className="eq-section-ligne">
          <span>{typo(e.texte)}</span>
          {GESTE[x.cle] && <Pastille icone={<Check />} titre={GESTE[x.cle]} onClick={() => confirmer(x.cle, e.id, true)} />}
        </span>
      ))}
      {confirmes.map(([id, m]) => (
        <span key={id} className="eq-section-meta">
          {id} confirmé par {m.par || 'l’équipe'} · {annuler(x.cle, id)}
        </span>
      ))}
      {GESTE_SEUL[x.cle] && x.etat === 'alerte' && (
        <span className="ld-pastilles">
          <Pastille icone={<Check />} titre={GESTE_SEUL[x.cle]} onClick={() => confirmer(x.cle, null, true)} />
        </span>
      )}
      {GESTE_SEUL[x.cle] && confirme[x.cle] && (
        <span className="eq-section-meta">
          Confirmé à la main par {confirme[x.cle].par || 'l’équipe'} · {annuler(x.cle, null)}
        </span>
      )}
      {x.cle === 'cinquieme' && x.depasse && !confirme.cinquieme && (
        moi === VALIDEUR ? (
          <span className="ld-pastilles">
            <Pastille icone={<Check />} titre="Lever la règle pour cette proposition" onClick={() => confirmer('cinquieme', null, true)} />
          </span>
        ) : (
          <span className="eq-section-meta">Seul {VALIDEUR} peut lever la règle du cinquième.</span>
        )
      )}
      {x.cle === 'cinquieme' && confirme.cinquieme && (
        <span className="eq-section-meta">
          Règle levée par {confirme.cinquieme.par} · {annuler('cinquieme', null)}
        </span>
      )}
      {x.cle === 'budget' && x.etat !== 'ok' && (
        <span className="eq-section-meta">Le texte se corrige : demandez à Claude « ajoute ce qui disparaît de son budget dans la proposition de {client?.nom || 'ce client'} ».</span>
      )}
      {/* lot 6 (point 19) : le premier périmètre et l'extension prévue, en résultats */}
      {x.cle === 'perimetre' && x.etat !== 'ok' && (
        <span className="eq-section-meta">Le texte se corrige : demandez à Claude « écris le premier périmètre et l’extension prévue en résultats dans la proposition de {client?.nom || 'ce client'} ».</span>
      )}
      {x.cle === 'offres' && x.etat === 'alerte' && (
        <>
          <label className="eq-section-champ">
            <span>La raison d’une seule offre, en une ligne</span>
            <input
              type="text"
              className="eq-champ"
              value={raison}
              maxLength={240}
              placeholder="Un seul périmètre tient : petit client au pack standard"
              onChange={(e) => setRaison(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && raison.trim()) confirmer('offre', null, true, { raison: raison.trim() });
              }}
            />
          </label>
          <span className="ld-pastilles">
            <Pastille icone={<Check />} titre="Noter la raison" onClick={() => (raison.trim() ? confirmer('offre', null, true, { raison: raison.trim() }) : dire('Écrivez la raison en une ligne avant de la noter.', { erreur: true }))} />
          </span>
          <span className="eq-section-meta">Ou le texte se corrige : demandez à Claude « propose deux ou trois options dans la proposition de {client?.nom || 'ce client'} ».</span>
        </>
      )}
      {x.cle === 'offres' && confirme.offre && (
        <span className="eq-section-meta">
          Raison notée par {confirme.offre.par || 'l’équipe'} · {annuler('offre', null)}
        </span>
      )}
      {x.cle === 'relue' && !relueAJour && (
        x.attendus?.includes(moi) ? (
          <span className="ld-pastilles">
            <Pastille icone={<Check />} titre="Je l’ai relue" onClick={() => confirmer('relue', null, true, { empreinte: empreinteTexte(p.contenu) })} />
          </span>
        ) : (
          <span className="eq-section-meta">C’est à {listeOu(x.attendus || [])} de la relire : « Je l’ai relue » s’affiche sur sa session.</span>
        )
      )}
      {x.cle === 'relue' && confirme.relue && (
        <span className="eq-section-meta">
          Relue par {confirme.relue.par} · {annuler('relue', null)}
        </span>
      )}
    </div>
  );
}
