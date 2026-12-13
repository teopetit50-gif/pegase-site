/* eslint-disable @typescript-eslint/no-explicit-any -- la proposition, son contrôle et sa page n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Proposition » de la fiche client (#/clients/<id>?onglet=proposition),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Une carte d'en-tête (la proposition, son état, Valider / Noter l'envoi /
   Rouvrir / Retirer l'envoi, les versions, Copier, Supprimer), quatre chiffres
   clés, puis des rubriques à lignes dépliables : « Avant de valider » (À
   trancher, puis chaque point du contrôle), « Chez le client » (la page en
   ligne et sa lecture) et « La proposition » (le chiffrage, une ligne par
   carte du texte, le mail d'envoi, les sources). Règles et gestes repris de
   src/ecrans/Proposition.jsx : trois points bloquent « Valider », seul le
   valideur valide, tranche et publie ; rien n'est envoyé d'ici.
   ══════════════════════════════════════════════════════════════════════ */
import { useMemo, useState, type ReactNode } from 'react';
import { Calculator, Check, ChevronDown, Circle, CircleAlert, CircleCheck, CircleHelp, CircleX, Copy, ExternalLink, FileText, Link2, Lock, Mail, RefreshCw, RotateCcw, Send, Trash2, Undo2 } from 'lucide-react';
import { copier, dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller } from '../../../lib/route.js';
import { heure, jourCourt } from '../../../lib/dates.js';
import { sansGras } from '../../../lib/audit.js';
import { dossiers, faitsDuDossier } from '../../../lib/parcours.js';
import {
  VALIDEUR,
  controleProposition,
  empreinteTexte,
  etatProposition,
  lireProposition,
  optionsChiffrage,
  phaseProposition,
  pointsARegler,
  pointsATrancher,
  resteATrancher,
  resumeChiffrage,
  texteClient,
  trancherPoint,
} from '../../../lib/proposition.js';
import { etatPage, lienApercu, moment, phraseLecture, resumeLectures } from '../../../lib/page-suivie.js';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, classesBouton, cx } from '../ui';
import { ChiffreCle, ENTREE, I, Vide } from '../blocs';
import { Deroulant } from '../menus';
import { Points, ic } from '../pages/Fiche';
import { Elements, LigneDepliable, Pastille, Rubrique, apercu, typo } from './kit';

const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const objet = (v: any) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const le = (valeur: any) => jourCourt(valeur).toLowerCase();

/** Le texte tel qu'on le colle ailleurs : sans les marques de mise en forme. */
const propre = (texte: string) =>
  sansGras(texte)
    .replace(/^##\s+(.+)$/gm, (_: string, titre: string) => titre.toUpperCase())
    .replace(/^###\s+/gm, '')
    .trim();

/* ——— les petits morceaux, au dessin de la référence ——— */
const Section = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cx('flex min-w-0 flex-col gap-2 rounded-lg border p-3 text-sm', className)}>{children}</div>;
const Meta = ({ children }: { children: ReactNode }) => <p className="text-pretty text-muted-foreground text-xs">{children}</p>;
const Champs = ({ lignes }: { lignes: [string, string][] }) => (
  <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
    {lignes.map(([libelle, valeur]) => (
      <div key={libelle} className="flex flex-col gap-0.5">
        <dt className="text-muted-foreground text-xs">{libelle}</dt>
        <dd>{typo(valeur)}</dd>
      </div>
    ))}
  </dl>
);
const Lien = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <Bouton variante="link" taille="xs" className="h-auto px-0" onClick={onClick}>
    {children}
  </Bouton>
);

export function PropositionEfferd({ client, propositions, comptesRendus, choisie }: { client: any; propositions: any[]; comptesRendus: any[]; choisie?: string | null }) {
  if (!propositions.length) {
    return (
      <Vide icone={<FileText {...I} />} titre="Pas encore de proposition">
        Une fois le compte rendu de la R2 rangé, demandez-la à Claude : «&nbsp;fais la proposition de {client.nom}&nbsp;». Elle arrive ici, à valider, avec le prix, ce que le client y gagne, les points à trancher et le brouillon du mail d&apos;envoi.
      </Vide>
    );
  }
  const p = propositions.find((x) => x.id === choisie) || propositions[0];
  return <Page key={p.id} client={client} p={p} toutes={propositions} compteRendu={comptesRendus.find((x) => x.id === p.compte_rendu_id)} />;
}
export default PropositionEfferd;

const ICONES_ETAT: Record<string, typeof Circle> = { ok: CircleCheck, alerte: CircleAlert, bloque: CircleX, neutre: Circle };
function IconeEtat({ etat }: { etat: string }) {
  const C = ICONES_ETAT[etat] || Circle;
  return <C {...I} />;
}

function Page({ client, p, toutes, compteRendu }: { client: any; p: any; toutes: any[]; compteRendu: any }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const etat: any = useEtat();
  const membre = etat.membre;
  const cartes: any[] = useMemo(() => lireProposition(p.contenu), [p.contenu]);
  const notes = pointsARegler(cartes);
  const points: any[] = useMemo(() => pointsATrancher(p), [p]);
  const reste = resteATrancher(points);
  // La R2 du client : sa fiche (la salle et ses avis), ses réponses, son compte rendu. Le contrôle s'y appuie.
  const r2 = useMemo(() => {
    const f: any = faitsDuDossier(client, dossiers(etat).get(client.id));
    return { audit: f.auditR2, jeu: f.jeu, cr: f.crR2 };
  }, [client, etat]);
  const controle: any = useMemo(() => controleProposition(p, r2), [p, r2]);
  const chiffres = resumeChiffrage(p.chiffrage) as [string, string][];
  const options: any[] = optionsChiffrage(p.chiffrage);
  const phase = phaseProposition(p);
  const ouverte = phase === 'a-valider';
  const peutValider = membre?.nom === VALIDEUR;
  // La page suivie sur omegaai.fr : faite par Claude, publiée par Teo, sa lecture mesurée sans cookie.
  const lectures = useMemo(() => (etat.lectures || []).filter((l: any) => l.proposition_id === p.id), [etat.lectures, p.id]);
  const page: any = etatPage(p);
  const lecture: any = useMemo(() => resumeLectures(lectures, p.page_en_ligne), [lectures, p.page_en_ligne]);
  const montrerPage = page.faite || Boolean(p.page_en_ligne) || !ouverte;
  // Une seule ligne ouverte à la fois : la page tient sur un écran.
  const [ouvert, setOuvert] = useState<string | null>(null);
  const basculer = (cle: string) => setOuvert((o) => (o === cle ? null : cle));
  const ouvrir = (cle: string) => {
    setOuvert(cle);
    requestAnimationFrame(() => document.getElementById(`audit-${cle}`)?.scrollIntoView({ block: 'nearest' }));
  };
  // « Valider » : impossible tant qu'un point bloque ; le premier s'ouvre et dit pourquoi.
  const valider = () => {
    if (ouverte && !peutValider) return dire(`C'est ${VALIDEUR} qui valide ce qui part chez un client.`, { erreur: true });
    if (ouverte && controle.bloquant) {
      const premier = controle.points.find((x: any) => x.etat === 'bloque');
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
  const avecChiffrage = options.length > 0 || chiffres.length > 0;
  const avecSources = Boolean(p.sources || compteRendu);
  const enOrdre = controle.points.filter((x: any) => x.etat === 'ok' || x.etat === 'neutre').length;
  const recommandee = options.find((o) => o.recommandee);

  return (
    <section aria-label="Proposition" className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            Proposition
            <Indice
              libelle="À propos : Proposition"
              texte={`Ce que le client reçoit, le prix, ce qu'il y gagne, la suite. Trois points du contrôle bloquent « Valider ». ${VALIDEUR} valide ; rien n'est envoyé d'ici : une personne envoie elle-même, puis le note.`}
            />
          </CarteTitre>
          <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
            {ouverte ? (
              <Bouton taille="sm" aria-label={controle.bloquant ? 'Valider : un point bloque, il s’ouvre' : undefined} onClick={valider}>
                <Check {...I} data-icon="inline-start" />
                {peutValider ? 'Valider' : `À valider par ${VALIDEUR}`}
              </Bouton>
            ) : null}
            {phase === 'validee' ? (
              <Bouton taille="sm" onClick={noterEnvoi}>
                <Send {...I} data-icon="inline-start" />
                Noter l’envoi
              </Bouton>
            ) : null}
            {phase === 'validee' ? (
              <Bouton variante="outline" taille="sm" onClick={valider}>
                <RotateCcw {...I} data-icon="inline-start" />
                Rouvrir
              </Bouton>
            ) : null}
            {phase === 'envoyee' ? (
              <Bouton variante="outline" taille="sm" onClick={noterEnvoi}>
                <Undo2 {...I} data-icon="inline-start" />
                Retirer l’envoi
              </Bouton>
            ) : null}
            {toutes.length > 1 ? (
              <Deroulant
                libelle="Changer de proposition"
                titre="Changer de proposition"
                variante="outline"
                taille="sm"
                declencheur={
                  <>
                    <FileText {...I} data-icon="inline-start" />
                    {`${jourCourt(p.cree_le).toLowerCase()} · ${heure(p.cree_le)}`}
                    <ChevronDown {...I} data-icon="inline-end" />
                  </>
                }
                sections={[
                  {
                    id: 'props',
                    titre: 'Propositions',
                    choix: 'unique',
                    coches: [p.id],
                    elements: toutes.map((x) => ({ id: x.id, texte: `${jourCourt(x.cree_le).toLowerCase()} · ${heure(x.cree_le)}`, faire: () => aller(`clients/${client.id}?onglet=proposition&prop=${x.id}`) })),
                  },
                ]}
              />
            ) : null}
            <Points
              libelle="Actions de la proposition"
              elements={[
                { id: 'copier', texte: 'Copier la proposition', icone: ic(Copy), faire: copierTout },
                'sep',
                { id: 'supprimer', texte: 'Supprimer cette proposition…', icone: ic(Trash2), faire: supprimer },
              ]}
            />
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-medium">{p.titre}</p>
            {p.pour ? <p className="text-muted-foreground text-xs">{typo(p.pour)}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="status">
            <Badge couleur={phase === 'envoyee' ? 'emeraude' : phase === 'validee' ? 'emeraude' : 'ambre'}>{etatProposition(p)}</Badge>
            {bloques ? <Badge couleur="rouge">{`${bloques} bloque${bloques > 1 ? 'nt' : ''}`}</Badge> : null}
            {ouverte && reste ? <Badge couleur="contour">{`${reste} à trancher`}</Badge> : null}
          </div>
        </CarteContenu>
      </Carte>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ChiffreCle
          titre="Contrôle avant « Valider »"
          indice="Le cinquième du gain, ce qui disparaît du budget et la relecture d'un associé bloquent « Valider »."
          valeur={ouverte ? `${enOrdre}/${controle.points.length}` : '—'}
          sous={ouverte ? (bloques ? `${bloques} point${bloques > 1 ? 's bloquent' : ' bloque'}` : 'rien ne bloque') : 'proposition validée'}
        />
        <ChiffreCle titre="À trancher" indice="Les choix préparés par Claude ; un clic réécrit le texte." valeur={points.length ? `${points.length - reste}/${points.length}` : '—'} sous={points.length ? (reste ? `${reste} à trancher` : 'tout est tranché') : 'aucun point'} />
        <ChiffreCle
          titre="Le chiffrage"
          indice="Deux ou trois options côte à côte, ou le chiffrage seul."
          valeur={options.length ? String(options.length) : chiffres.length ? String(chiffres.length) : '—'}
          sous={options.length ? (recommandee ? `options · recommandée : ${recommandee.nom}` : 'options') : chiffres.length ? 'lignes chiffrées' : 'pas de chiffrage'}
        />
        <ChiffreCle
          titre="La page en ligne"
          indice="Faite par Claude, publiée par le valideur, sa lecture mesurée sans cookie."
          valeur={page.enLigne ? (lecture ? String(lecture.ouvertures) : '0') : '—'}
          sous={page.enLigne ? 'ouvertures' : page.retiree ? 'retirée' : page.faite ? 'faite, pas en ligne' : 'pas encore de page'}
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          {points.length > 0 || ouverte ? (
            <Rubrique titre="Avant de valider" compte={(points.length ? 1 : 0) + (ouverte ? controle.points.length : 0)} indice="Les points à trancher, puis chaque point du contrôle.">
              {points.length > 0 ? (
                <LigneDepliable
                  cle="trancher"
                  titre="À trancher"
                  icone={<CircleHelp {...I} />}
                  apercu={apercu(points.map((x) => x.titre))}
                  badge={ouverte && reste ? 'à trancher' : null}
                  teinte="neutre"
                  compte={reste ? `${points.length - reste}/${points.length}` : 'fait'}
                  ouvert={ouvert === 'trancher'}
                  basculer={basculer}
                >
                  <ATrancher client={client} p={p} points={points} actif={ouverte && peutValider} ouverte={ouverte} />
                </LigneDepliable>
              ) : null}
              {ouverte
                ? controle.points.map((x: any) => (
                    <LigneDepliable
                      key={x.cle}
                      cle={`point-${x.cle}`}
                      titre={typo(x.titre)}
                      icone={<IconeEtat etat={x.etat} />}
                      apercu={apercu([x.detail])}
                      badge={x.etat === 'bloque' ? 'bloque' : x.etat === 'alerte' ? 'à regarder' : null}
                      teinte={x.etat === 'bloque' ? 'rouge' : 'ambre'}
                      ouvert={ouvert === `point-${x.cle}`}
                      basculer={basculer}
                    >
                      <Controle client={client} p={p} point={x} />
                    </LigneDepliable>
                  ))
                : null}
            </Rubrique>
          ) : null}
          {montrerPage ? (
            <Rubrique titre="Chez le client" compte={1}>
              <LigneDepliable
                cle="page"
                titre="La page en ligne"
                icone={<Link2 {...I} />}
                apercu={page.enLigne ? (lecture ? `Ouverte ${lecture.ouvertures} fois` : 'Pas encore ouverte') : page.faite ? 'Faite, pas en ligne' : 'Pas encore de page'}
                compte={page.enLigne ? 'En ligne' : page.retiree ? 'Retirée' : null}
                ouvert={ouvert === 'page'}
                basculer={basculer}
              >
                <PageEnLigne client={client} p={p} page={page} lecture={lecture} validee={!ouverte} peutPublier={peutValider} />
              </LigneDepliable>
            </Rubrique>
          ) : null}
        </div>

        <Rubrique titre="La proposition" compte={(avecChiffrage ? 1 : 0) + cartes.length + (avecSources ? 1 : 0)} indice="Le chiffrage, puis une ligne par carte du texte, le mail d'envoi compris.">
          {avecChiffrage ? (
            <LigneDepliable
              cle="chiffrage"
              titre="Le chiffrage"
              icone={<Calculator {...I} />}
              apercu={options.length ? apercu(options.map((o) => `${o.nom}${o.recommandee ? ' (recommandée)' : ''}`)) : apercu(chiffres.map(([l, v]) => `${l} : ${v}`))}
              compte={options.length ? `${options.length} options` : null}
              ouvert={ouvert === 'chiffrage'}
              basculer={basculer}
            >
              <div className="flex flex-col gap-2">
                {options.map((o) => (
                  <Section key={o.id} className={o.recommandee ? 'border-primary' : undefined}>
                    <span className="flex items-center gap-2">
                      <span className="min-w-0 flex-1 font-medium">{typo(o.nom)}</span>
                      {o.recommandee ? <Badge couleur="emeraude">recommandée</Badge> : null}
                    </span>
                    {o.recoit ? <Meta>{typo(o.recoit)}</Meta> : null}
                    <Champs lignes={o.lignes} />
                  </Section>
                ))}
                {!options.length && chiffres.length > 0 ? (
                  <Section>
                    <Champs lignes={chiffres} />
                  </Section>
                ) : null}
              </div>
              {p.page_url && !page.faite && !p.page_en_ligne ? (
                <a className={classesBouton('outline', 'sm', 'self-start')} href={p.page_url} target="_blank" rel="noreferrer noopener">
                  <ExternalLink {...I} data-icon="inline-start" />
                  Ouvrir la page mise en forme pour le client
                </a>
              ) : null}
            </LigneDepliable>
          ) : null}
          {cartes.map((c) => {
            const bouts = c.elements
              .flatMap((e: any) => (e.type === 'memo' ? e.contenu || [] : [e]))
              .map((e: any) => e.texte)
              .filter(Boolean);
            return (
              <LigneDepliable
                key={c.id}
                cle={c.id}
                titre={typo(c.titre)}
                icone={c.mail ? <Mail {...I} /> : c.interne ? <Lock {...I} /> : undefined}
                apercu={c.mail ? apercu([sansGras(c.brut).split('\n').find((l: string) => l.trim())]) : apercu(bouts.slice(0, 3))}
                badge={c.interne ? 'interne' : null}
                teinte="neutre"
                compte={c.interne && notes > 0 ? `${notes} à régler` : null}
                ouvert={ouvert === c.id}
                basculer={basculer}
              >
                {c.interne ? <Meta>Interne : ne part pas chez le client.</Meta> : null}
                {c.mail ? (
                  <>
                    <div className="whitespace-pre-line rounded-md border bg-card p-3 text-sm shadow-xs">{typo(sansGras(c.brut))}</div>
                    <Meta>Brouillon : rien n&apos;est envoyé d&apos;ici. Une fois la proposition validée, copiez-le et envoyez-le depuis votre boîte, puis notez l&apos;envoi.</Meta>
                    <Pastille icone={<Copy {...I} />} titre="Copier le mail" onClick={() => copier(sansGras(c.brut))} />
                  </>
                ) : (
                  <Elements carte={c} elements={c.elements} reponses={{}} noter={() => {}} />
                )}
              </LigneDepliable>
            );
          })}
          {avecSources ? (
            <LigneDepliable cle="sources" titre="Les sources" icone={<FileText {...I} />} apercu={apercu([p.sources, compteRendu?.titre])} ouvert={ouvert === 'sources'} basculer={basculer}>
              <p className="text-muted-foreground text-sm">
                {p.sources ? typo(`Écrite d’après : ${p.sources.replace(/\.\s*$/, '')}.`) : null}{' '}
                {compteRendu ? (
                  <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/clients/${client.id}?onglet=compte-rendu&cr=${compteRendu.id}`}>
                    {compteRendu.titre}
                  </Bouton>
                ) : null}
              </p>
            </LigneDepliable>
          ) : null}
        </Rubrique>
      </div>
    </section>
  );
}

/**
 * La page suivie, sur omegaai.fr. Claude la fait et la range ; le valideur la publie quand il le décide, une fois la
 * proposition validée et la page faite sur le texte actuel ; tout le monde peut la retirer. La lecture se dit sans pression.
 */
function PageEnLigne({ client, p, page, lecture, validee, peutPublier }: { client: any; p: any; page: any; lecture: any; validee: boolean; peutPublier: boolean }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const [voir, setVoir] = useState(false);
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
    return <p className="text-muted-foreground text-sm">Pas encore de page pour {client.nom}. Après la visio de présentation, demandez-la à Claude : « /proposition page {client.nom} ». Elle arrive ici, et vous la publiez quand vous le décidez.</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Badge couleur={page.enLigne ? 'emeraude' : 'neutre'}>{page.enLigne ? 'En ligne' : page.retiree ? 'Retirée' : 'Pas en ligne'}</Badge>
      </div>
      <div className="flex flex-col gap-1 text-sm">
        {page.enLigne ? (
          <p>
            En ligne depuis le {moment(p.page_publiee_le)}
            {p.page_publiee_par ? `, par ${p.page_publiee_par}` : ''}. <span className="break-words text-muted-foreground">{page.lien}</span>
          </p>
        ) : null}
        {page.retiree ? <p>Retirée le {moment(p.page_retiree_le)} : le lien mène à « Cette page n’est plus en ligne ».</p> : null}
        {page.faite && !p.page_en_ligne ? <p>Faite par Claude le {moment(p.page_faite_le)}. Elle n’est pas en ligne.</p> : null}
        {page.nouvelle && page.enLigne ? <p>Une page plus récente, faite le {moment(p.page_faite_le)}, n’est pas encore en ligne.</p> : null}
        {page.faite && !page.aJour ? <p>Le texte a changé depuis cette page : demandez à Claude de la refaire avant de la publier.</p> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {aPublier ? (
          <Bouton taille="sm" onClick={publier} disabled={Boolean(empeche)} title={empeche || undefined}>
            <Check {...I} data-icon="inline-start" />
            {libelle}
          </Bouton>
        ) : null}
        {page.enLigne ? (
          <>
            <Bouton variante="outline" taille="sm" onClick={() => copier(page.lien)}>
              <Copy {...I} data-icon="inline-start" />
              Copier le lien
            </Bouton>
            <a className={classesBouton('outline', 'sm')} href={lienApercu(p.page_jeton) || undefined} target="_blank" rel="noreferrer noopener" title="L’ouverture de l’équipe n’est pas comptée.">
              <ExternalLink {...I} data-icon="inline-start" />
              Ouvrir
            </a>
            <Bouton variante="outline" taille="sm" onClick={retirer}>
              <Undo2 {...I} data-icon="inline-start" />
              Retirer
            </Bouton>
          </>
        ) : null}
        {page.faite ? (
          <Bouton variante="outline" taille="sm" onClick={() => setVoir((x) => !x)}>
            <FileText {...I} data-icon="inline-start" />
            {voir ? 'Fermer l’aperçu' : 'Voir la page faite'}
          </Bouton>
        ) : null}
      </div>
      {aPublier && empeche ? <Meta>{empeche}</Meta> : null}
      {voir && page.faite ? (
        <>
          <Meta>Aperçu dans l’app : toutes les parties à la suite, sans la police ni la navigation de la page en ligne.</Meta>
          <iframe className="h-80 w-full rounded-md border bg-white" title="Aperçu de la page" sandbox="" srcDoc={String(p.page_html).replace(/<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>/gi, '')} />
        </>
      ) : null}
      {p.page_en_ligne || lecture ? (
        <Section>
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium">Lecture</span>
            <Bouton variante="outline" taille="xs" onClick={relire} disabled={relecture}>
              <RefreshCw {...I} data-icon="inline-start" />
              {relecture ? 'Relecture…' : 'Actualiser'}
            </Bouton>
          </div>
          <p>{phraseLecture(lecture)}</p>
          {lecture && lecture.parties.length > 0 ? (
            <ul className="flex flex-col gap-1">
              {lecture.parties.map((x: any) => (
                <li key={x.titre} className="flex flex-wrap justify-between gap-2">
                  <span>{typo(x.titre)}</span>
                  <span className="text-muted-foreground text-xs">{x.fois > 1 ? `à l’écran lors de ${x.fois} ouvertures` : 'à l’écran lors d’une ouverture'}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {lecture && lecture.partiesEnTout > 0 ? (
            <Meta>{`${lecture.parties.length} partie${lecture.parties.length > 1 ? 's' : ''} lue${lecture.parties.length > 1 ? 's' : ''} sur ${lecture.partiesEnTout}${lecture.appareils.length ? ` · ${lecture.appareils.join(', ')}` : ''}.`}</Meta>
          ) : null}
          <Meta>Des repères pour choisir le bon moment, jamais un argument : on n’écrit pas au client qu’on sait qu’il a lu. Mesure sans cookie ni adresse IP, que le lecteur peut refuser ; une même personne sur deux appareils compte deux fois.</Meta>
        </Section>
      ) : null}
    </div>
  );
}

/** « À trancher », sous sa ligne : une section par point, ses deux ou trois choix préparés par Claude ; un clic réécrit le texte. */
function ATrancher({ client, p, points, actif, ouverte }: { client: any; p: any; points: any[]; actif: boolean; ouverte: boolean }) {
  const depot: any = useDepot();
  const moi = (useEtat() as any).membre?.nom || null;
  const choisir = (x: any, c: any) => {
    const r: any = trancherPoint(p, x.id, c.lettre, moi);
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
    <div className="flex flex-col gap-2">
      {ouverte && !actif ? <Meta>C&apos;est {VALIDEUR} qui tranche : les choix sont préparés par Claude.</Meta> : null}
      {aReporter > 0 ? (
        <Meta>
          {pluriel(aReporter, 'choix ne réécrit', 'choix ne réécrivent')} pas le texte : demandez à Claude «&nbsp;{demande}&nbsp;». <Lien onClick={() => copier(demande)}>Copier la demande</Lien>
        </Meta>
      ) : null}
      {points.map((x) => {
        const t = x.tranche;
        const fige = t?.etat === 'repris';
        const choisi = t?.choix ? x.choix.find((c: any) => c.lettre === t.choix) : null;
        return (
          <Section key={x.id}>
            <span className="flex items-center gap-2">
              <span className="min-w-0 flex-1 font-medium">{typo(x.titre)}</span>
              {t ? <Badge couleur="emeraude">tranché</Badge> : null}
            </span>
            {x.question ? <p>{typo(x.question)}</p> : null}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label={x.titre}>
              {x.choix.map((c: any) => {
                const est = t?.choix === c.lettre;
                return (
                  <button
                    key={c.lettre}
                    type="button"
                    className={cx('flex items-start gap-2.5 rounded-md border p-2.5 text-left text-sm disabled:opacity-50', est ? 'border-primary bg-muted' : 'bg-card', !actif || fige ? null : 'cursor-pointer')}
                    aria-pressed={est}
                    disabled={!actif || fige}
                    onClick={() => choisir(x, c)}
                    title={fige ? 'Repris dans le texte par Claude.' : est ? 'Recliquez pour retirer ce choix : le texte revient.' : c.modifs.length ? `Le texte se réécrit (${pluriel(c.modifs.length, 'passage', 'passages')}).` : 'Ce choix se note ; Claude le reportera dans le texte.'}
                  >
                    <span className={cx('flex size-5 shrink-0 items-center justify-center rounded-full border text-xs', est ? 'bg-foreground text-background' : 'text-muted-foreground')}>{est ? <Check {...I} className="size-3" /> : c.lettre}</span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-medium">{typo(c.titre)}</span>
                      {c.detail ? <span className="text-muted-foreground text-xs">{typo(c.detail)}</span> : null}
                    </span>
                  </button>
                );
              })}
            </div>
            {t ? (
              <Meta>
                {`${typo(choisi?.titre || t.choix)}${[t.par, t.le ? le(t.le) : ''].some(Boolean) ? ` · ${[t.par, t.le ? le(t.le) : ''].filter(Boolean).join(', ')}` : ''}`.replace(/\.?$/, '. ')}
                {t.etat === 'reecrit' ? `Texte réécrit (${pluriel(choisi.modifs.length, 'passage', 'passages')}).` : null}
                {t.etat === 'a_reporter' ? 'À reporter par Claude.' : null}
                {t.etat === 'repris' ? `Repris dans le texte par Claude le ${le(t.fige_le)}`.replace(/\.?$/, '.') : null}
              </Meta>
            ) : null}
          </Section>
        );
      })}
    </div>
  );
}

const listeOu = (noms: string[]) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} ou ${noms[noms.length - 1]}` : noms[0] || '');

/** Un point du contrôle avant « Valider ». Ce qu'une personne confirme à la main garde son nom et sa date. */
function Controle({ client, p, point: x }: { client: any; p: any; point: any }) {
  const depot: any = useDepot();
  const [raison, setRaison] = useState('');
  const moi = (useEtat() as any).membre?.nom || 'Équipe';
  const confirme = objet(p.controle);
  const confirmer = (sorte: string, id: string | null, oui: boolean, plus: any = {}) => {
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
  const annuler = (sorte: string, id: string | null) => <Lien onClick={() => confirmer(sorte, id, false)}>annuler</Lien>;
  const GESTE: Record<string, string> = { scenes: 'Elle y est sous d’autres mots', non: 'Teo l’a demandé' };
  // Le point « prix » n'a plus de geste (08/12/2026) : aucun prix ne se dit en rendez-vous, rien à confirmer.
  const GESTE_SEUL: Record<string, string> = { demarrer: 'La réponse y est' };
  const confirmes = GESTE[x.cle] ? Object.entries(objet(confirme[x.cle])) : [];
  const relueAJour = x.cle === 'relue' && x.etat === 'ok';

  return (
    <div className="flex flex-col gap-2 text-sm">
      <p className="text-pretty">{typo(x.detail)}</p>
      {x.elements?.map((e: any) => (
        <div key={e.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2">
          <span className="min-w-0">{typo(e.texte)}</span>
          {GESTE[x.cle] ? <Pastille icone={<Check {...I} />} titre={GESTE[x.cle]} onClick={() => confirmer(x.cle, e.id, true)} /> : null}
        </div>
      ))}
      {confirmes.map(([id, m]: [string, any]) => (
        <Meta key={id}>
          {id} confirmé par {m.par || 'l’équipe'} · {annuler(x.cle, id)}
        </Meta>
      ))}
      {GESTE_SEUL[x.cle] && x.etat === 'alerte' ? <Pastille icone={<Check {...I} />} titre={GESTE_SEUL[x.cle]} onClick={() => confirmer(x.cle, null, true)} /> : null}
      {GESTE_SEUL[x.cle] && confirme[x.cle] ? (
        <Meta>
          Confirmé à la main par {confirme[x.cle].par || 'l’équipe'} · {annuler(x.cle, null)}
        </Meta>
      ) : null}
      {x.cle === 'cinquieme' && x.depasse && !confirme.cinquieme ? (
        moi === VALIDEUR ? (
          <Pastille icone={<Check {...I} />} titre="Lever la règle pour cette proposition" onClick={() => confirmer('cinquieme', null, true)} />
        ) : (
          <Meta>Seul {VALIDEUR} peut lever la règle du cinquième.</Meta>
        )
      ) : null}
      {x.cle === 'cinquieme' && confirme.cinquieme ? (
        <Meta>
          Règle levée par {confirme.cinquieme.par} · {annuler('cinquieme', null)}
        </Meta>
      ) : null}
      {x.cle === 'budget' && x.etat !== 'ok' ? <Meta>Le texte se corrige : demandez à Claude « ajoute ce qui disparaît de son budget dans la proposition de {client?.nom || 'ce client'} ».</Meta> : null}
      {x.cle === 'perimetre' && x.etat !== 'ok' ? <Meta>Le texte se corrige : demandez à Claude « écris le premier périmètre et l’extension prévue en résultats dans la proposition de {client?.nom || 'ce client'} ».</Meta> : null}
      {x.cle === 'offres' && x.etat === 'alerte' ? (
        <>
          <label className="flex flex-col gap-1.5">
            <span className="text-muted-foreground text-xs">La raison d’une seule offre, en une ligne</span>
            <input
              type="text"
              className={ENTREE}
              value={raison}
              maxLength={240}
              placeholder="Un seul périmètre tient : petit client au pack standard"
              onChange={(e) => setRaison(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && raison.trim()) confirmer('offre', null, true, { raison: raison.trim() });
              }}
            />
          </label>
          <Pastille icone={<Check {...I} />} titre="Noter la raison" onClick={() => (raison.trim() ? confirmer('offre', null, true, { raison: raison.trim() }) : dire('Écrivez la raison en une ligne avant de la noter.', { erreur: true }))} />
          <Meta>Ou le texte se corrige : demandez à Claude « propose deux ou trois options dans la proposition de {client?.nom || 'ce client'} ».</Meta>
        </>
      ) : null}
      {x.cle === 'offres' && confirme.offre ? (
        <Meta>
          Raison notée par {confirme.offre.par || 'l’équipe'} · {annuler('offre', null)}
        </Meta>
      ) : null}
      {x.cle === 'relue' && !relueAJour ? (
        x.attendus?.includes(moi) ? (
          <Pastille icone={<Check {...I} />} titre="Je l’ai relue" onClick={() => confirmer('relue', null, true, { empreinte: empreinteTexte(p.contenu) })} />
        ) : (
          <Meta>C’est à {listeOu(x.attendus || [])} de la relire : « Je l’ai relue » s’affiche sur sa session.</Meta>
        )
      ) : null}
      {x.cle === 'relue' && confirme.relue ? (
        <Meta>
          Relue par {confirme.relue.par} · {annuler('relue', null)}
        </Meta>
      ) : null}
    </div>
  );
}
