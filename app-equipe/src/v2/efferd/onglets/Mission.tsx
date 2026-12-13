/* eslint-disable @typescript-eslint/no-explicit-any -- la mission n'a pas de types, comme dans l'écran d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Les vues de la mission d'audit dans l'onglet « Sur site » (Ma journée,
   Dates et équipe, Avant, Programme, Boucles, Après), refaites le 13/12/2026
   sur les composants de la référence (efferd dashboard-12) : cartes, champs,
   bascules, tableau « At-risk deals », cases.
   Règles et gestes repris de src/ecrans/Mission.jsx (plan du 03/12/2026,
   src/lib/missions-audit.js) : les cases se cochent ici, par l'équipe.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Copy, Plus, RefreshCw, Users, ListChecks } from 'lucide-react';
import { copier, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { capitale, jourCourt } from '../../../lib/dates.js';
import { DIT_STATUT, enOrdre, nomPole, titrePoste } from '../../../lib/fiches-poste.js';
import {
  APRES, AVANT, LETTRES, REGLES, constatsFini, creneauxDe, dateDuJour, dateEtape, direHeure, etatMission, fichesHorsProgramme, finMission,
  jourDeMission, joursConseilles, lettreDe, lireMission, programmePropose, constructeurDe, ROLE_CONSTRUCTEUR,
} from '../../../lib/missions-audit.js';
import { JournalBouclesEfferd as JournalBoucles } from './Journal';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, TABLEAU, TABLEAU_RANGEE, cx } from '../ui';
import { Bascule, Bascules, ENTREE, I, ListeNative, Vide } from '../blocs';
import { CaseTexte, typo } from './kit';

export const VUES_MISSION = ['journee', 'mission', 'avant', 'programme', 'boucles', 'apres'];
const EQUIPE = ['Teo', 'Timothée', 'Yacer'];
const chemin = (clientId: string, vue?: string | null) => `#/clients/${clientId}?onglet=sur-site${vue ? `&poste=${vue}` : ''}`;
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const le = (valeur: any) => jourCourt(valeur).toLowerCase();
const fait = (coche: any) => (coche ? `Fait le ${le(coche.le)}${coche.par ? ` par ${coche.par}` : ''}` : '');
const DIT_STATUTS = DIT_STATUT as Record<string, string>;
const lireLocal = (cle: string) => {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
};
const ecrireLocal = (cle: string, valeur: string | null) => {
  try {
    if (valeur == null) localStorage.removeItem(cle);
    else localStorage.setItem(cle, valeur);
  } catch {
    /* le Mac refuse le stockage : rien de grave, le choix ne sera pas gardé */
  }
};

/** La vue d'ouverture de l'onglet : « Ma journée » les jours sur place, sinon la mission. */
export const vueParDefaut = (mission: any) => (mission && jourDeMission(mission) ? 'journee' : 'mission');

/** Le corps de l'onglet quand une vue de la mission est choisie. */
export function VueMissionEfferd({ client, fiches, mission, vue }: { client: any; fiches: any[]; mission: any; vue: string }) {
  if (!mission) return <Preparer client={client} fiches={fiches} />;
  if (vue === 'journee') return <Journee client={client} fiches={fiches} mission={mission} />;
  if (vue === 'avant') return <Avant client={client} fiches={fiches} mission={mission} />;
  if (vue === 'programme') return <Programme client={client} fiches={fiches} mission={mission} />;
  if (vue === 'boucles')
    return (
      <Carte className="min-w-0">
        <CarteEntete>
          <CarteTitre>Boucles</CarteTitre>
        </CarteEntete>
        <CarteContenu>
          <JournalBoucles client={client} />
        </CarteContenu>
      </Carte>
    );
  if (vue === 'apres') return <Apres client={client} fiches={fiches} mission={mission} />;
  return <DatesEtEquipe client={client} fiches={fiches} mission={mission} />;
}

/** Une carte de la mission : un titre, ce qu'on y fait, puis son contenu. */
function Bloc({ titre, aide, compte, action, children }: { titre: string; aide?: string | null; compte?: string | null; action?: ReactNode; children?: ReactNode }) {
  return (
    <Carte className="min-w-0">
      <CarteEntete className="flex-wrap gap-y-2">
        <CarteTitre>
          {typo(titre)}
          {compte ? <span className="text-muted-foreground tabular-nums">{compte}</span> : null}
        </CarteTitre>
        {action}
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-4">
        {aide ? <p className="text-muted-foreground text-xs">{typo(aide)}</p> : null}
        {children}
      </CarteContenu>
    </Carte>
  );
}

/** L'en-tête d'une vue : où en est la mission, le titre, la suite. */
function EnTete({ client, mission, fiches, titre, texte, action }: { client: any; mission: any; fiches: any[]; titre: string; texte?: string; action?: ReactNode }) {
  const e: any = etatMission(mission, fiches);
  return (
    <Carte className="min-w-0">
      <CarteEntete className="flex-wrap gap-y-2">
        <CarteTitre>Audit sur site · {e.libelle}</CarteTitre>
        {action}
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-1">
        <p className="font-medium text-lg">{typo(titre)}</p>
        <p className="text-muted-foreground text-sm">
          {typo(texte || (e.prochaine ? `Étape suivante : ${e.prochaine.titre}${e.prochaine.date ? `, ${le(e.prochaine.date)}` : ''}.`.replace(/\.\.$/, '.') : `Mission de ${client.nom}.`))}
        </p>
      </CarteContenu>
    </Carte>
  );
}

/** Pas encore de mission : ce qu'elle porte, et le bouton qui la crée. */
function Preparer({ client, fiches }: { client: any; fiches: any[] }) {
  const depot: any = useDepot();
  const conseilles = joursConseilles(fiches.length, 2);
  const creer = () => tenter(() => depot.creerMission({ client_id: client.id, jours: conseilles || 2 }), 'Mission créée');
  return (
    <Vide
      icone={<Users {...I} />}
      titre="Qui part, quand, comment"
      action={
        <Bouton taille="sm" onClick={creer}>
          <Plus {...I} data-icon="inline-start" />
          Préparer la mission de {client.nom}
        </Bouton>
      }
    >
      La mission tient les dates sur place, le référent côté client, les auditeurs, ce qu&apos;il faut faire avant (J-10 à J-1), le programme heure par heure et ce qui vient après (J+1 à J+10).{' '}
      {fiches.length ? `${pluriel(fiches.length, 'entretien prévu', 'entretiens prévus')} : à deux auditeurs, ${pluriel(conseilles, 'jour', 'jours')} sur place.` : 'Les fiches poste à voir se créent ensuite, ou avec Claude : « prépare les fiches poste ».'}
    </Vide>
  );
}

/** Un champ de la mission qui s'enregistre en quittant la case (textes) ou aussitôt (date, nombre). */
function Champ({ libelle, valeur, enregistrer, type = 'text', ...reste }: { libelle: string; valeur: any; enregistrer: (v: any) => void; type?: string; [k: string]: any }) {
  const [v, setV] = useState(valeur ?? '');
  // La valeur relue depuis la base remplace celle de la case (motif « état dérivé des props » de React).
  const [recue, setRecue] = useState(valeur);
  if (recue !== valeur) {
    setRecue(valeur);
    setV(valeur ?? '');
  }
  const partir = (x: string) => {
    const propre = type === 'number' ? (x === '' ? null : Number(x)) : x.trim() ? x : null;
    if ((propre ?? '') !== (valeur ?? '')) enregistrer(propre);
  };
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="font-medium text-sm">{libelle}</span>
      <input
        className={ENTREE}
        type={type}
        value={v}
        onChange={(e) => {
          setV(e.target.value);
          if (type === 'date' || type === 'number') partir(e.target.value);
        }}
        onBlur={(e) => type !== 'date' && type !== 'number' && partir(e.target.value)}
        {...reste}
      />
    </label>
  );
}

function DatesEtEquipe({ client, fiches, mission }: { client: any; fiches: any[]; mission: any }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const { membre, renforts }: any = useEtat();
  const m: any = lireMission(mission);
  const e: any = etatMission(m, fiches);
  const ecrire = (champs: any) => tenter(() => depot.modifierMission(m.id, champs));
  const auditeurs: any[] = m.auditeurs;
  const noms = [...new Set([...(membre?.nom ? [membre.nom] : []), ...EQUIPE, ...renforts.filter((r: any) => r.statut !== 'arrete').map((r: any) => r.nom)])];
  const changerAuditeur = (i: number, nom: string | null) => {
    const suite = auditeurs.map((a, j) => (j === i ? { ...a, nom: nom || '' } : a)).filter((a) => a.nom.trim());
    ecrire({ auditeurs: suite.map((a, j) => ({ ...a, lettre: LETTRES[j], renfort_id: renforts.find((r: any) => r.nom === a.nom)?.id || null })) });
  };
  const ajouterAuditeur = (nom: string) => {
    if (!nom.trim() || auditeurs.length >= LETTRES.length) return;
    ecrire({ auditeurs: [...auditeurs, { lettre: LETTRES[auditeurs.length], nom: nom.trim(), renfort_id: renforts.find((r: any) => r.nom === nom.trim())?.id || null }] });
  };
  const [nouveau, setNouveau] = useState('');
  const supprimer = () =>
    ui.confirmer({
      titre: 'Mettre la mission à la corbeille ?',
      texte: `Les dates, les cases cochées et le programme de ${client.nom} quittent l'écran. Les fiches poste restent. La ligne est gardée en corbeille dans la base.`,
      faire: () => depot.supprimerMission(m.id),
      fait: 'Mission mise à la corbeille',
    });
  const idListe = `eq-mis-noms-${m.id}`;
  const conseil = e.jours.conseilles
    ? `${pluriel(fiches.length, 'entretien', 'entretiens')} à ${pluriel(Math.max(1, auditeurs.length), 'auditeur', 'auditeurs')}, 5 par jour chacun : ${pluriel(e.jours.conseilles, 'jour conseillé', 'jours conseillés')}.`
    : 'Les jours conseillés se calculent dès que les fiches poste sont créées.';
  const c = constructeurDe(m) as any;

  return (
    <>
      <EnTete client={client} mission={m} fiches={fiches} titre={m.debut ? `Sur place ${m.jours > 1 ? `du ${le(m.debut)} au ${le(e.fin)}` : `le ${le(m.debut)}`}` : 'Dates à fixer'} />
      <Bloc titre="Quand et où" aide={conseil}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Champ libelle="Premier jour sur place" type="date" valeur={m.debut} enregistrer={(v) => ecrire({ debut: v })} />
          <Champ libelle="Jours sur place" type="number" min="1" max="10" valeur={m.jours} enregistrer={(v) => v && ecrire({ jours: Math.min(10, Math.max(1, Math.round(v))) })} />
          <Champ libelle="Lieu" valeur={m.lieu} placeholder="Siège, agence, adresse" enregistrer={(v) => ecrire({ lieu: v })} />
          <Champ libelle="Référent côté client" valeur={m.referent} placeholder="Prénom, fonction, téléphone" enregistrer={(v) => ecrire({ referent: v })} />
          {/* donné à la visio de lancement ; la synthèse le reprend quand elle n'a pas le sien */}
          <Champ
            libelle="Coût d'une heure chez le client (€)"
            type="number"
            min="1"
            max="999"
            step="1"
            valeur={m.cout_horaire}
            placeholder="Charges comprises"
            enregistrer={(v) => (v === null || (v > 0 && v < 1000)) && ecrire({ cout_horaire: v })}
          />
        </div>
      </Bloc>
      <Bloc
        titre="Qui part"
        aide={`Un auditeur tient 5 entretiens par jour au plus. La lettre sert au programme. ${c ? `${c.nom} construit le soir et montre le matin.` : 'Aucun constructeur nommé : désignez celui du binôme qui construit le soir et montre le matin.'}`}
        compte={auditeurs.length ? pluriel(auditeurs.length, 'auditeur', 'auditeurs') : null}
      >
        <datalist id={idListe}>
          {noms.map((n) => (
            <option key={n} value={n} />
          ))}
        </datalist>
        <ul className="rounded-lg border bg-card">
          {auditeurs.map((a, i) => (
            <li key={a.lettre} className={cx(TABLEAU_RANGEE, 'flex flex-col gap-3 p-3 sm:flex-row sm:items-center')}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border font-medium text-sm">{a.lettre}</span>
              <div className="min-w-0 flex-1">
                <Champ libelle={`Auditeur ${a.lettre}`} valeur={a.nom} list={idListe} enregistrer={(v) => changerAuditeur(i, v)} />
              </div>
              {a.renfort_id ? <Badge couleur="contour">Renfort</Badge> : null}
              {/* lot 2 : celui qui construit le soir et montre le matin ; un seul par mission */}
              <Bouton
                variante={a.role === ROLE_CONSTRUCTEUR ? 'secondary' : 'outline'}
                taille="sm"
                aria-pressed={a.role === ROLE_CONSTRUCTEUR}
                title="Celui du binôme qui construit le soir et montre le matin"
                onClick={() => ecrire({ auditeurs: auditeurs.map((x, j) => ({ ...x, role: j === i && x.role !== ROLE_CONSTRUCTEUR ? ROLE_CONSTRUCTEUR : null })) })}
              >
                Constructeur
              </Bouton>
            </li>
          ))}
          {auditeurs.length < LETTRES.length ? (
            <li className={cx(TABLEAU_RANGEE, 'flex flex-col gap-3 p-3 sm:flex-row sm:items-center')}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-dashed text-muted-foreground text-sm">{LETTRES[auditeurs.length]}</span>
              <label className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="font-medium text-sm">Ajouter un auditeur</span>
                <input
                  className={ENTREE}
                  list={idListe}
                  value={nouveau}
                  placeholder="Nom"
                  onChange={(ev) => setNouveau(ev.target.value)}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter') {
                      ajouterAuditeur(nouveau);
                      setNouveau('');
                    }
                  }}
                  onBlur={() => {
                    ajouterAuditeur(nouveau);
                    setNouveau('');
                  }}
                />
              </label>
            </li>
          ) : null}
        </ul>
      </Bloc>
      <Bloc titre="Notes" aide="Matériel, accès, ce qu'il faut savoir avant de partir.">
        <Champ libelle="Notes" valeur={m.notes} enregistrer={(v) => ecrire({ notes: v })} />
      </Bloc>
      <div>
        <Bouton variante="ghost" taille="sm" className="text-muted-foreground" onClick={supprimer}>
          Mettre la mission à la corbeille
        </Bouton>
      </div>
    </>
  );
}

/** Une liste d'étapes datées, à cocher. */
function Etapes({ mission, liste, extra }: { mission: any; liste: any[]; extra?: (x: any) => ReactNode }) {
  const depot: any = useDepot();
  const m: any = lireMission(mission);
  const basculer = (cle: string, coche: boolean) => tenter(() => depot.cocherEtapeMission(m.id, cle, coche));
  return (
    <ol className="rounded-lg border bg-card">
      {liste.map((x) => {
        const coche = m.etapes[x.cle];
        const date = dateEtape(m, x);
        const jusqua = x.jusqua && m.debut ? dateEtape(m, { decalage: x.jusqua }) : null;
        const marque = x.decalage < 0 ? `J${x.decalage}` : `J+${x.decalage}${x.jusqua ? ` à J+${x.jusqua}` : ''}`;
        return (
          <li key={x.cle} className={cx(TABLEAU_RANGEE, 'flex gap-3 p-3')}>
            <CaseTexte coche={Boolean(coche)} surChange={(v: boolean) => basculer(x.cle, v)} libelle={`${marque} : ${x.titre}`}>
              <span className="sr-only">{x.titre}</span>
            </CaseTexte>
            <div className={cx('flex min-w-0 flex-1 flex-col gap-1', coche ? 'text-muted-foreground' : null)}>
              <p className="flex flex-wrap items-center gap-2 text-xs">
                <Badge couleur="contour">{marque}</Badge>
                {date ? (
                  <span className="text-muted-foreground">
                    {capitale(le(date))}
                    {jusqua ? ` au ${le(jusqua)}` : ''}
                  </span>
                ) : null}
              </p>
              <span className="font-medium text-sm">{typo(x.titre)}</span>
              <span className="text-muted-foreground text-xs">{typo(x.quoi)}</span>
              {extra?.(x)}
              {coche ? <span className="text-muted-foreground text-xs">{fait(coche)}</span> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Un lien vers un autre écran de l'onglet, au dessin d'un bouton lien de la référence. */
const Lien = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="inline-flex w-fit items-center gap-1 font-medium text-xs underline-offset-4 hover:underline">
    {children}
    <ArrowRight {...I} className="size-3" />
  </a>
);

function Avant({ client, fiches, mission }: { client: any; fiches: any[]; mission: any }) {
  const e: any = etatMission(mission, fiches);
  const extra = (x: any) =>
    x.cle === 'j-3' ? <Lien href={chemin(client.id, enOrdre(fiches)[0]?.id)}>{fiches.length ? pluriel(fiches.length, 'fiche poste prête', 'fiches poste prêtes') : 'Aucune fiche poste pour l’instant'}</Lien> : null;
  return (
    <>
      <EnTete client={client} mission={mission} fiches={fiches} titre="Avant l’audit" texte="On n’arrive jamais sur place sans un planning confirmé par le référent du client." />
      <Bloc
        titre="De J-10 à J-1"
        aide={lireMission(mission).debut ? 'Comptées en jours ouvrés avant le premier jour sur place.' : 'Fixez le premier jour sur place dans « Dates et équipe » : les dates s’affichent ici.'}
        compte={`${e.avant.faites}/${e.avant.total}`}
      >
        <Etapes mission={mission} liste={AVANT as any[]} extra={extra} />
      </Bloc>
    </>
  );
}

function Apres({ client, fiches, mission }: { client: any; fiches: any[]; mission: any }) {
  const depot: any = useDepot();
  const m: any = lireMission(mission);
  const e: any = etatMission(m, fiches);
  const constats: any[] = constatsFini(m, fiches);
  const basculer = (cle: string, coche: boolean) => tenter(() => depot.cocherEtapeMission(m.id, `fini:${cle}`, coche));
  // Chaque étape d'après mène à son écran de la synthèse.
  const ECRAN: Record<string, [string, string]> = {
    'j+1': ['mise-en-commun', 'Problèmes et chiffrage'],
    'j+2': ['circuits', 'Circuits et chiffrage'],
    'j+3': ['reponses-audit', 'Réponses'],
    'j+5': ['plan', 'Plan de mise en place'],
    'j+7': ['document', 'Compte rendu et plan'],
  };
  const extra = (x: any) => (ECRAN[x.cle] ? <Lien href={chemin(client.id, ECRAN[x.cle][0])}>{ECRAN[x.cle][1]}</Lien> : null);
  return (
    <>
      <EnTete client={client} mission={m} fiches={fiches} titre="Après l’audit" texte="Dix jours après, le client a validé par écrit le plan de mise en place, et le travail commence." />
      <Bloc titre="De J+1 à J+10" aide="Comptées en jours ouvrés après le dernier jour sur place." compte={`${e.apres.faites}/${e.apres.total}`}>
        <Etapes mission={m} liste={APRES as any[]} extra={extra} />
      </Bloc>
      <Bloc titre="L’audit est fini quand…" aide="Les trois premières se lisent dans les fiches poste ; les autres se cochent." compte={`${e.fini.faites}/${e.fini.total}`}>
        <ul className="rounded-lg border bg-card">
          {constats.map((x) => (
            <li key={x.cle} className={cx(TABLEAU_RANGEE, 'flex gap-3 p-3')}>
              <CaseTexte coche={x.fait} desactive={x.auto} surChange={(v: boolean) => basculer(x.cle, v)} libelle={x.titre} titre={x.auto ? 'Se lit dans les fiches poste' : undefined}>
                <span className="sr-only">{x.titre}</span>
              </CaseTexte>
              <div className={cx('flex min-w-0 flex-1 flex-col gap-1', x.fait ? 'text-muted-foreground' : null)}>
                <span className="font-medium text-sm">{typo(x.titre)}</span>
                {x.detail ? <span className="text-muted-foreground text-xs">{typo(x.detail)}</span> : null}
                {x.coche ? <span className="text-muted-foreground text-xs">{fait(x.coche)}</span> : null}
              </div>
            </li>
          ))}
        </ul>
      </Bloc>
    </>
  );
}

/** Le programme des jours sur place : une table par jour, une colonne par auditeur, comme dans le plan. */
function Programme({ client, fiches, mission }: { client: any; fiches: any[]; mission: any }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const m: any = lireMission(mission);
  const ecrire = (programme: any[], message?: string) => tenter(() => depot.modifierMission(m.id, { programme }), message);
  const proposer = () => ecrire(programmePropose(m, fiches) as any[], 'Programme proposé');
  const refaire = () =>
    ui.confirmer({
      titre: 'Refaire le programme ?',
      texte: 'Le programme actuel est remplacé par un programme proposé d’après les fiches poste et les auditeurs.',
      libelle: 'Refaire',
      faire: () => depot.modifierMission(m.id, { programme: programmePropose(m, fiches) }),
      fait: 'Programme refait',
    });
  const hors: any[] = fichesHorsProgramme(m, fiches);
  const parId = new Map(fiches.map((f) => [f.id, f]));
  /** Met une fiche (ou personne) dans le créneau de cet auditeur à cette heure. */
  const placer = (jour: number, debut: string, fin: string, qui: string, ficheId: string) => {
    const sans = m.programme.filter((c: any) => !(c.jour === jour && c.debut === debut && c.qui === qui) && !(ficheId && c.fiches.includes(ficheId) && c.qui !== 'tous'));
    const f = parId.get(ficheId);
    ecrire(f ? [...sans, { jour, debut, fin, qui, quoi: `${nomPole(f)} · ${titrePoste(f)}`, fiches: [f.id] }] : sans);
  };
  const texte = () =>
    Array.from({ length: m.jours }, (_, i) => i + 1)
      .map((j) =>
        [
          `Jour ${j}${dateDuJour(m, j) ? ` · ${jourCourt(dateDuJour(m, j))}` : ''}`,
          ...m.programme
            .filter((c: any) => c.jour === j)
            .map((c: any) => `${direHeure(c.debut)} – ${direHeure(c.fin)} · ${c.qui === 'tous' ? 'Ensemble' : `${c.qui} ${m.auditeurs.find((a: any) => a.lettre === c.qui)?.nom || ''}`.trim()} · ${c.quoi}`),
        ].join('\n'),
      )
      .join('\n\n');

  if (!m.auditeurs.length) {
    return (
      <>
        <EnTete client={client} mission={m} fiches={fiches} titre="Programme sur place" />
        <Vide
          icone={<ListChecks {...I} />}
          titre="Personne n'est encore noté"
          action={
            <Bouton variante="outline" taille="sm" href={`/clients/${client.id}?onglet=sur-site&poste=mission`}>
              <Users {...I} data-icon="inline-start" />
              Dates et équipe
            </Bouton>
          }
        >
          Notez d&apos;abord qui part : le programme se fait auditeur par auditeur.
        </Vide>
      </>
    );
  }
  if (!m.programme.length) {
    return (
      <>
        <EnTete client={client} mission={m} fiches={fiches} titre="Programme sur place" />
        <Bloc
          titre="Proposer le programme"
          aide={`D’après le plan : ouverture à 8 h, entretiens d’une heure (45 min et 15 min de notes) à 9 h, 10 h, 11 h, 13 h 30 et 14 h 30, point avec le référent à 16 h 30, restitution à chaud le dernier jour. ${pluriel(fiches.length, 'fiche poste', 'fiches poste')}, ${pluriel(m.auditeurs.length, 'auditeur', 'auditeurs')}, ${pluriel(m.jours, 'jour', 'jours')}.`}
        >
          <Bouton taille="sm" className="self-start" onClick={proposer} disabled={!fiches.length}>
            <ListChecks {...I} data-icon="inline-start" />
            Proposer le programme
          </Bouton>
        </Bloc>
      </>
    );
  }

  return (
    <>
      <EnTete
        client={client}
        mission={m}
        fiches={fiches}
        titre={`${pluriel(m.jours, 'jour', 'jours')} sur place, ${pluriel(m.auditeurs.length, 'auditeur', 'auditeurs')}`}
        texte="Chaque entretien dure 45 minutes, puis 15 minutes pour finir ses notes. Changez une fiche dans la liste d'un créneau ; tout s'enregistre seul."
        action={
          <div className="flex shrink-0 gap-2">
            <Bouton variante="outline" taille="sm" onClick={() => copier(texte())}>
              <Copy {...I} data-icon="inline-start" />
              Copier
            </Bouton>
            <Bouton variante="outline" taille="sm" onClick={refaire}>
              <RefreshCw {...I} data-icon="inline-start" />
              Refaire
            </Bouton>
          </div>
        }
      />
      {Array.from({ length: m.jours }, (_, i) => i + 1).map((jour) => {
        const duJour = m.programme.filter((c: any) => c.jour === jour);
        const heures: any[] = [...new Map(duJour.map((c: any) => [`${c.debut}-${c.fin}`, c])).values()].sort((a: any, b: any) => a.debut.localeCompare(b.debut));
        return (
          <Bloc key={jour} titre={`Jour ${jour}`} compte={dateDuJour(m, jour) ? jourCourt(dateDuJour(m, jour)) : null}>
            <div className="overflow-x-auto rounded-lg border">
              <table className={TABLEAU}>
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="h-10 px-3 text-left font-medium text-muted-foreground text-xs">
                      Quand
                    </th>
                    {m.auditeurs.map((a: any) => (
                      <th key={a.lettre} scope="col" className="h-10 px-3 text-left font-medium text-muted-foreground text-xs">
                        {a.lettre} · {a.nom}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heures.map(({ debut, fin }) => {
                    const ensemble = duJour.find((c: any) => c.debut === debut && c.fin === fin && c.qui === 'tous');
                    return (
                      <tr key={`${debut}-${fin}`} className={cx(TABLEAU_RANGEE, ensemble ? 'bg-muted' : null)}>
                        <th scope="row" className="whitespace-nowrap px-3 py-2 text-left font-medium text-sm tabular-nums">
                          {direHeure(debut)} – {direHeure(fin)}
                        </th>
                        {ensemble ? (
                          <td colSpan={m.auditeurs.length} className="px-3 py-2 text-sm">
                            {typo(ensemble.quoi)}
                          </td>
                        ) : (
                          m.auditeurs.map((a: any) => {
                            const c = duJour.find((x: any) => x.debut === debut && x.qui === a.lettre);
                            const f = c?.fiches[0] ? parId.get(c.fiches[0]) : null;
                            return (
                              <td key={a.lettre} className="px-3 py-2">
                                <div className="flex flex-col gap-1">
                                  <ListeNative value={f?.id || ''} onChange={(ev) => placer(jour, debut, fin, a.lettre, ev.target.value)} aria-label={`${a.lettre}, jour ${jour}, ${direHeure(debut)}`}>
                                    <option value="">{c && !f ? c.quoi || 'Libre' : 'Libre'}</option>
                                    {enOrdre(fiches).map((x: any) => (
                                      <option key={x.id} value={x.id}>
                                        {nomPole(x)} · {titrePoste(x)}
                                      </option>
                                    ))}
                                  </ListeNative>
                                  {f ? <Lien href={chemin(client.id, f.id)}>{DIT_STATUTS[f.statut]}</Lien> : null}
                                </div>
                              </td>
                            );
                          })
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Bloc>
        );
      })}
      {hors.length > 0 ? (
        <Bloc titre="Hors programme" aide="Ces fiches ne sont dans aucun créneau : ajoutez un jour, un auditeur, ou placez-les à la main." compte={String(hors.length)}>
          <ul className="flex flex-col gap-1">
            {hors.map((f) => (
              <li key={f.id}>
                <Lien href={chemin(client.id, f.id)}>
                  {nomPole(f)} · {titrePoste(f)}
                </Lien>
              </li>
            ))}
          </ul>
        </Bloc>
      ) : null}
    </>
  );
}

/** Le mode terrain : mes entretiens du jour, dans l'ordre, avec la fiche à ouvrir. */
function Journee({ client, fiches, mission }: { client: any; fiches: any[]; mission: any }) {
  const { membre }: any = useEtat();
  const m: any = lireMission(mission);
  const cle = `omega-auditeur:${m.id}`;
  const [choix, setChoix] = useState(() => lireLocal(cle));
  const lettre = (choix && m.auditeurs.some((a: any) => a.lettre === choix) ? choix : null) || lettreDe(m, membre?.nom) || m.auditeurs[0]?.lettre || null;
  const aujourdhui = jourDeMission(m);
  const [jour, setJour] = useState(aujourdhui || 1);
  const [, battre] = useState(0);
  useEffect(() => {
    const t = setInterval(() => battre((n) => n + 1), 60000);
    return () => clearInterval(t);
  }, []);
  const choisir = (l: string) => {
    ecrireLocal(cle, l);
    setChoix(l);
  };
  const parId = new Map(fiches.map((f) => [f.id, f]));
  const creneaux: any[] = creneauxDe(m, lettre, jour);
  const maintenant = new Date();
  const minutesMaintenant = maintenant.getHours() * 60 + maintenant.getMinutes();
  const enMinutes = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
  const estAujourdhui = aujourdhui === jour;
  const enCours = estAujourdhui ? creneaux.find((c) => enMinutes(c.debut) <= minutesMaintenant && minutesMaintenant < enMinutes(c.fin)) : null;
  const ensuite = estAujourdhui ? creneaux.find((c) => enMinutes(c.debut) > minutesMaintenant) : null;
  const moi = m.auditeurs.find((a: any) => a.lettre === lettre);
  const entretiens = creneaux.filter((c) => c.fiches.length);
  const faits = entretiens.filter((c) => c.fiches.every((id: string) => parId.get(id)?.statut === 'faite')).length;

  return (
    <>
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>Audit sur site · Ma journée</CarteTitre>
          <div className="flex shrink-0 flex-wrap gap-2">
            {m.auditeurs.length > 1 ? (
              <Bascules libelle="Je suis">
                {m.auditeurs.map((a: any) => (
                  <Bascule key={a.lettre} actif={a.lettre === lettre} libelle={`${a.lettre} · ${a.nom}`} onClick={() => choisir(a.lettre)}>
                    {a.lettre} · {a.nom}
                  </Bascule>
                ))}
              </Bascules>
            ) : null}
            {m.jours > 1 ? (
              <Bascules libelle="Jour">
                {Array.from({ length: m.jours }, (_, i) => i + 1).map((j) => (
                  <Bascule key={j} actif={j === jour} libelle={`Jour ${j}`} onClick={() => setJour(j)}>
                    Jour {j}
                  </Bascule>
                ))}
              </Bascules>
            ) : null}
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-1">
          <p className="font-medium text-lg">
            {moi ? `${moi.lettre} · ${moi.nom}` : 'Ma journée'}
            {dateDuJour(m, jour) ? `, ${le(dateDuJour(m, jour))}` : `, jour ${jour}`}
          </p>
          <p className="text-muted-foreground text-sm">
            {entretiens.length
              ? `${pluriel(entretiens.length, 'entretien', 'entretiens')}, ${faits} fait${faits > 1 ? 's' : ''}. Les fiches sont rangées dans l’app le soir même, avant 21 h.`
              : 'Aucun entretien ce jour-là pour cet auditeur.'}
          </p>
        </CarteContenu>
      </Carte>

      {!m.programme.length ? (
        <Vide
          icone={<ListChecks {...I} />}
          titre="Pas encore de programme"
          action={
            <Bouton variante="outline" taille="sm" href={`/clients/${client.id}?onglet=sur-site&poste=programme`}>
              <ListChecks {...I} data-icon="inline-start" />
              Programme
            </Bouton>
          }
        >
          Le programme n&apos;est pas encore fait : Ma journée le suit.
        </Vide>
      ) : (
        <Carte className="min-w-0">
          <CarteEntete>
            <CarteTitre>Les créneaux</CarteTitre>
          </CarteEntete>
          <CarteContenu>
            <ol className="rounded-lg border bg-card">
              {creneaux.map((c, i) => {
                const liees = c.fiches.map((id: string) => parId.get(id)).filter(Boolean);
                return (
                  <li key={`${c.debut}-${c.qui}-${i}`} className={cx(TABLEAU_RANGEE, 'flex gap-3 p-3', c === enCours ? 'bg-muted' : null)}>
                    <p className="flex w-14 shrink-0 flex-col text-sm tabular-nums">
                      <span className="font-medium">{direHeure(c.debut)}</span>
                      <span className="text-muted-foreground text-xs">{direHeure(c.fin)}</span>
                    </p>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      {c === enCours ? <Badge couleur="emeraude">Maintenant</Badge> : null}
                      {c === ensuite ? <Badge couleur="contour">Ensuite</Badge> : null}
                      {liees.length ? (
                        liees.map((f: any) => (
                          <a key={f.id} href={chemin(client.id, f.id)} className="flex flex-col gap-0.5 rounded-md hover:bg-muted">
                            <span className="font-medium text-sm">
                              {nomPole(f)} · {titrePoste(f)}
                            </span>
                            <span className="text-muted-foreground text-xs">
                              {[f.personne, f.effectif ? pluriel(f.effectif, 'personne à ce poste', 'personnes à ce poste') : null].filter(Boolean).join(' · ') || 'Personne à confirmer avec le référent'}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-xs">
                              {DIT_STATUTS[f.statut]} · ouvrir la fiche <ArrowRight {...I} className="size-3" />
                            </span>
                          </a>
                        ))
                      ) : (
                        <span className="font-medium text-sm">{typo(c.quoi)}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </CarteContenu>
        </Carte>
      )}

      <Bloc titre="Sur place" aide="Les règles décidées avec l’équipe, à relire avant l’ouverture.">
        <ul className="flex flex-col gap-2 text-sm">
          {(REGLES as string[]).map((r) => (
            <li key={r} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
              <span>{typo(r)}</span>
            </li>
          ))}
        </ul>
      </Bloc>
    </>
  );
}

/** Une date en clair pour les autres écrans (frise des audits). */
export const datesMission = (mission: any) => {
  const m: any = lireMission(mission);
  if (!m.debut) return 'Dates à fixer';
  return m.jours > 1 ? `Du ${le(m.debut)} au ${le(finMission(m))}` : capitale(le(m.debut));
};
