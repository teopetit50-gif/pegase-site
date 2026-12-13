/* eslint-disable @typescript-eslint/no-explicit-any -- la fiche, la salle et leurs réponses n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Fiche d'audit » de la fiche client (#/clients/<id>?onglet=audit),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Une carte d'en-tête (le rendez-vous, l'état de l'enregistrement, Démarrer /
   Terminer / Reprendre, le chrono, les versions, « Noter à la main », Copier,
   Supprimer), une rangée de chiffres clés, puis deux rubriques à lignes
   dépliables, une seule ouverte à la fois : « Pendant le rendez-vous » (la
   salle du R1 ou de la R2) et « La fiche » (les questions, ce que Fathom a
   entendu, les notes). Le lancement et la restitution n'ont pas de salle.

   Tout vient de l'onglet d'avant (src/ecrans/Audit.jsx, Salle.jsx, R2.jsx),
   règles et gestes compris : l'enregistrement 0,7 s après la frappe, la fiche
   vierge créée à la première note, le choix « Noter à la main » gardé sur ce
   Mac, l'appel court créé en terminant, les scènes figées au démarrage.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { BookOpen, Check, ChevronDown, Clock, Copy, Euro, ExternalLink, FileText, Flag, Hash, MessagesSquare, PenLine, Play, Plus, Presentation, RotateCcw, Scale, Sparkles, Target, Trash2, TrendingUp, UserRound, Users, X } from 'lucide-react';
import { copier, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller } from '../../../lib/route.js';
import { jourCourt } from '../../../lib/dates.js';
import { aDesNotesALaMain, avancement, estAbordee, estFicheLancement, estFicheR1, estFicheRestitution, lireFiche, nomVersion, texteDecoupage, texteReponses } from '../../../lib/audit.js';
import { texteSalleRestitution } from '../../../lib/restitution.js';
import { ficheVierge } from '../../../lib/fiches-vierges.js';
import { lireSynthese, syntheseDuClient } from '../../../lib/synthese-audit.js';
import { ALERTE_MIN, AXES, CLE, CONTRAT, GROUPES_AXES, PREUVE, REPONSES_PRETES, chrono, etatSalle, lireTri, nouvelleEntree, preuveSalle, tacheAppelCourt, texteSalle, titreAppelCourt } from '../../../lib/salle.js';
import { preuveDemandee } from '../../../lib/compte-rendu.js';
import {
  AVIS,
  CLE_R2,
  CONTRAT_R2,
  DECISION,
  ENVIE,
  MINUTES_SCENE,
  PREUVE_R2,
  PRIX_R2,
  QUESTION_GAIN,
  QUESTION_SCENE,
  QUESTION_SITUATION,
  REPONSES_PRETES_R2,
  SCENES_MAX,
  attendusR2,
  avecAvis,
  dateValide,
  etatSalleR2,
  gainAnnuel,
  libelleAvis,
  prixDitAvant,
  quiSeraLa,
  sceneDe,
  scenesDeLaSalle,
  tempsScene,
  texteSalleR2,
} from '../../../lib/r2.js';
import { jeuDuClient } from '../../../ecrans/R2.jsx';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, TABLEAU, TABLEAU_RANGEE, classesBouton, cx } from '../ui';
import { Alerte, ChiffreCle, ENTREE, I } from '../blocs';
import { Deroulant } from '../menus';
import { Points, ic } from '../pages/Fiche';
import { CaseTexte, Elements, Entendu, LigneDepliable, Pastille, Rubrique, Zone, apercu, typo } from './kit';

const ATTENTE = 700; // ms sans frappe avant d'enregistrer
const NOUVEL_ESSAI = 5000;
/* un champ court (la date) : l'entrée de la référence sans sa pleine largeur */
const ENTREE_COURTE = ENTREE.replace('w-full ', '');

/** L'heure qui avance chaque seconde tant que le rendez-vous tourne. */
function useMaintenant(actif: boolean) {
  const [maintenant, setMaintenant] = useState(() => Date.now());
  useEffect(() => {
    if (!actif) return undefined;
    // L'heure se remet à jour dès le démarrage, puis chaque seconde : toujours depuis une minuterie, jamais dans l'effet.
    const battre = () => setMaintenant(Date.now());
    const depart = setTimeout(battre, 0);
    const minuterie = setInterval(battre, 1000);
    return () => {
      clearTimeout(depart);
      clearInterval(minuterie);
    };
  }, [actif]);
  return maintenant;
}

/* ——— les petits morceaux de la salle, au dessin de la référence ——— */

const Dit = ({ children }: { children: ReactNode }) => <blockquote className="border-l-2 ps-3 text-muted-foreground text-sm italic">{children}</blockquote>;
const Aide = ({ children }: { children: ReactNode }) => <p className="text-pretty text-muted-foreground text-xs">{children}</p>;
const SousTitre = ({ titre, compte }: { titre: ReactNode; compte?: number | null }) => (
  <h4 className="flex items-center gap-2 font-medium text-sm">
    {titre}
    {compte ? <Badge couleur="neutre">{compte}</Badge> : null}
  </h4>
);
const Liste = ({ libelle, children }: { libelle?: string; children: ReactNode }) => (
  <ul aria-label={libelle} className={cx(TABLEAU, 'rounded-lg border')}>
    {children}
  </ul>
);

/** Un point de la salle : son numéro (✓ quand il est noté), son titre, la question à poser, puis de quoi noter. */
function Point({ num, fait, pour, titre, note, question, children }: { num: ReactNode; fait: boolean; pour?: string; titre: ReactNode; note?: ReactNode; question?: string; children?: ReactNode }) {
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex gap-3 px-3 py-3')}>
      <span aria-hidden="true" className={cx('flex size-5 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums', fait ? 'bg-foreground text-background' : 'text-muted-foreground')}>
        {fait ? '✓' : num}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <label htmlFor={pour} className={cx('text-sm', fait ? 'text-muted-foreground' : 'font-medium')}>
          {titre}
          {note ? <span className="font-normal text-muted-foreground text-xs"> · {note}</span> : null}
        </label>
        {question ? <p className="text-muted-foreground text-xs">{typo(question)}</p> : null}
        {children}
      </div>
    </li>
  );
}

/** Un oui en un clic (« Il confirme », « Dit ») : un bouton de la référence qui reste enfoncé. */
const Bascule = ({ actif, onClick, children }: { actif: boolean; onClick: () => void; children: ReactNode }) => (
  <Bouton variante={actif ? 'secondary' : 'outline'} taille="sm" className="self-start" aria-pressed={actif} onClick={onClick}>
    {actif ? <Check {...I} data-icon="inline-start" /> : null}
    {children}
  </Bouton>
);

/** Une liste de chiffres, de promesses ou de corrections : un champ, Entrée pour noter, chaque ligne avec sa minute. */
function ListeDatee({ titre, aide, bouton, entrees, ajouter, retirer }: { titre: string; aide: string; bouton: string; entrees: any[]; ajouter: (t: string) => boolean; retirer: (id: string) => void }) {
  const [texte, setTexte] = useState('');
  const valider = () => {
    if (ajouter(texte)) setTexte('');
  };
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <SousTitre titre={titre} compte={entrees.length || null} />
      <Aide>{typo(aide)}</Aide>
      <div className="flex min-w-0 gap-2">
        <input
          className={cx(ENTREE, 'min-w-0')}
          value={texte}
          maxLength={600}
          placeholder="Écrivez, puis Entrée"
          aria-label={titre}
          onChange={(ev) => setTexte(ev.target.value)}
          onKeyDown={(ev: KeyboardEvent<HTMLInputElement>) => {
            if (ev.key === 'Enter' && !ev.nativeEvent.isComposing) {
              ev.preventDefault();
              valider();
            }
          }}
        />
        <Bouton variante="outline" taille="sm" className="shrink-0" onClick={valider} disabled={!texte.trim()}>
          <Plus {...I} data-icon="inline-start" />
          {bouton}
        </Bouton>
      </div>
      {entrees.length > 0 ? (
        <Liste libelle={titre}>
          {entrees.map((x) => (
            <li key={x.id} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 px-3 py-2 text-sm')}>
              <span className="w-12 shrink-0 text-muted-foreground text-xs tabular-nums">{x.minute != null ? `${x.minute} min` : '·'}</span>
              <span className="min-w-0 flex-1">
                {typo(x.texte)}
                {x.par ? <span className="text-muted-foreground text-xs"> · {x.par}</span> : null}
              </span>
              <Bouton variante="ghost" taille="icon-xs" aria-label={`Retirer : ${x.texte}`} title="Retirer" onClick={() => retirer(x.id)}>
                <X {...I} />
              </Bouton>
            </li>
          ))}
        </Liste>
      ) : null}
    </div>
  );
}

/** Une réponse validée à une question qui revient : le titre, la phrase à dire (à copier), ce qu'il faut éviter. */
function ReponsePrete({ r }: { r: any }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border p-3">
      <div className="flex items-start justify-between gap-2">
        <span className="font-medium text-sm">{typo(r.titre)}</span>
        <Bouton variante="ghost" taille="icon-xs" aria-label={`Copier la réponse : ${r.titre}`} title="Copier la réponse" onClick={() => copier(r.dire)}>
          <Copy {...I} />
        </Bouton>
      </div>
      <Dit>{typo(r.dire)}</Dit>
      <Aide>À éviter : {typo(r.eviter)}</Aide>
    </div>
  );
}

/** Les réponses validées aux questions qui reviennent : la même liste en R1 et en R2. */
export function ReponsesPretes() {
  return (
    <div className="flex flex-col gap-3">
      {REPONSES_PRETES.map((r: any) => (
        <ReponsePrete key={r.titre} r={r} />
      ))}
    </div>
  );
}

/* ——— la fiche ——— */

/* Une fiche vierge devenue une vraie fiche à la première note garde la clé de la page vierge : l'écran ne se remonte pas,
   et ce qu'on est en train d'écrire reste où il est (id de la fiche créée → clé de la page vierge). */
const NEES_VIERGES = new Map<string, string>();

export function AuditEfferd({ client, audits, choisie, lancement = false, restitution = false, r2 = false }: { client: any; audits: any[]; choisie?: string | null; lancement?: boolean; restitution?: boolean; r2?: boolean }) {
  // Sans fiche, la page de la fiche vierge de l'étape, prête à remplir : rien n'est écrit en base avant la première note.
  if (!audits.length) {
    const etape = restitution ? 'restitution' : lancement ? 'lancement' : r2 ? 'r2' : 'r1';
    return <FicheAudit key={`vierge-${client.id}-${etape}`} client={client} audit={ficheVierge(client, etape)} audits={[]} />;
  }
  const audit = audits.find((a) => a.id === choisie) || audits[0];
  // La clé remet l'écran à neuf quand on passe d'une fiche à l'autre : chaque fiche a ses réponses.
  return <FicheAudit key={NEES_VIERGES.get(audit.id) || audit.id} client={client} audit={audit} audits={audits} />;
}
export default AuditEfferd;

function FicheAudit({ client, audit, audits }: { client: any; audit: any; audits: any[] }) {
  const depot: any = useDepot();
  const etatApp: any = useEtat();
  const ui: any = useInterface();
  const cartes = useMemo(() => lireFiche(audit.contenu), [audit.contenu]);
  const [reponses, setReponses] = useState<any>(() => audit.reponses || {});
  const [etat, setEtat] = useState('repos'); // repos | attente | ecrit | erreur

  // ——— enregistrement : 0,7 s après la dernière frappe, une écriture à la fois, la dernière saisie gagne ———
  const derniere = useRef<any>(reponses);
  const aEcrire = useRef(false);
  const minuterie = useRef<any>(null);
  const file = useRef<Promise<any>>(Promise.resolve());
  const ecrire = useRef<any>(null);
  const creee = useRef<string | null>(null); // l'id de la fiche créée à la première note d'une fiche vierge
  const cleVierge = `vierge-${client.id}-${audit.version === 'R2' ? 'r2' : estFicheLancement(audit) ? 'lancement' : estFicheRestitution(audit) ? 'restitution' : 'r1'}`;
  // La fonction d'écriture est remise à jour après chaque rendu ; minuteries et départs de page l'appellent par la référence.
  useLayoutEffect(() => {
    ecrire.current = () => {
      clearTimeout(minuterie.current);
      minuterie.current = null;
      if (!aEcrire.current) return file.current;
      aEcrire.current = false;
      const instantane = derniere.current;
      file.current = file.current.then(async () => {
        try {
          // Une fiche vierge (pas encore en base) se crée à sa première note, avec cette note ; ensuite on note dans celle-là.
          if (!audit.id && !creee.current) {
            const id = crypto.randomUUID();
            NEES_VIERGES.set(id, cleVierge);
            const a = await depot.creerAudit({ id, client_id: audit.client_id, version: audit.version, titre: audit.titre, contenu: audit.contenu, reponses: instantane });
            if (!a?.id) throw new Error('fiche non créée');
            creee.current = a.id;
            if (a.id !== id) NEES_VIERGES.set(a.id, cleVierge);
          }
          await depot.noterAudit(audit.id || creee.current, instantane);
          if (!aEcrire.current) setEtat('ecrit');
        } catch {
          // Rien n'est perdu : la saisie reste à l'écran, et l'écriture repart seule.
          aEcrire.current = true;
          setEtat('erreur');
          clearTimeout(minuterie.current);
          minuterie.current = setTimeout(() => ecrire.current(), NOUVEL_ESSAI);
        }
      });
      return file.current;
    };
  });
  const noter = (cle: string, valeur: any) => {
    const suite = { ...derniere.current };
    if (valeur === '' || valeur === false || valeur == null) delete suite[cle];
    else suite[cle] = valeur;
    derniere.current = suite;
    setReponses(suite);
    aEcrire.current = true;
    setEtat('attente');
    clearTimeout(minuterie.current);
    minuterie.current = setTimeout(() => ecrire.current(), ATTENTE);
  };
  // Les notes relues depuis la base remplacent celles de l'écran, sauf si une saisie d'ici attend encore de partir.
  useEffect(() => {
    const recues = audit.reponses || {};
    if (aEcrire.current || JSON.stringify(recues) === JSON.stringify(derniere.current)) return;
    derniere.current = recues;
    setReponses(recues);
  }, [audit.reponses]);
  // On quitte l'onglet, la fiche ou l'app : ce qui n'est pas encore parti part tout de suite.
  useEffect(() => {
    const partir = () => ecrire.current();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, []);

  const ou = avancement(cartes, reponses);
  const parCarte = new Map(ou.parCarte.map((c: any) => [c.id, c]));
  // Le gros point ouvert : un seul à la fois, pour que la fiche tienne sur un écran.
  const [ouvert, setOuvert] = useState<string | null>(null);
  const basculer = (cle: string) => setOuvert((o) => (o === cle ? null : cle));
  const estR2 = audit.version === 'R2';
  // La visio de lancement et la préparation de la restitution n'ont pas de salle ici : ce sont des trames à remplir.
  const lancement = estFicheLancement(audit);
  const restitution = estFicheRestitution(audit);
  const sansSalle = lancement || restitution;
  const nomFiche = lancement ? 'Visio de lancement' : restitution ? 'Restitution' : 'Fiche d’audit';
  // Une fiche R1 ou R2 montre ses questions seules (Fathom enregistre, puis range sous chaque question ce qu'il a répondu).
  // « Noter à la main » rouvre les champs ; le choix est gardé sur ce Mac.
  const decoupage = audit.decoupage?.questions ? audit.decoupage : null;
  const cleMain = `omega.audit.main.${audit.id || cleVierge}`;
  const [aLaMain, setALaMain] = useState(() => {
    try {
      const garde = localStorage.getItem(cleMain);
      if (garde != null) return garde === '1';
    } catch {
      /* stockage fermé : on part du réglage par défaut */
    }
    return sansSalle || aDesNotesALaMain(cartes, audit.reponses || {});
  });
  const basculerMain = () => {
    const suite = !aLaMain;
    setALaMain(suite);
    try {
      localStorage.setItem(cleMain, suite ? '1' : '0');
    } catch {
      /* rien : le choix vaut pour cette fois */
    }
  };
  const idsQuestions = (c: any) =>
    c.elements
      .flatMap((e: any) => (e.type === 'memo' ? e.contenu || [] : [e]))
      .filter((e: any) => e.type === 'question')
      .map((e: any) => e.id);
  const abordees = (ids: string[]) => ids.filter((id) => estAbordee(decoupage?.questions[id]) || (reponses[id] || '').trim()).length;
  const toutesAbordees = decoupage ? abordees(cartes.flatMap(idsQuestions)) : 0;
  const copierNotes = () =>
    copier(
      [
        texteReponses(cartes, reponses, [`${nomFiche} · ${client.nom} · ${nomVersion(audit.version)}`, audit.quand]),
        decoupage ? `CE QUE FATHOM A ENTENDU, QUESTION PAR QUESTION\n${texteDecoupage(cartes, decoupage)}` : null,
        restitution
          ? texteSalleRestitution(lireSynthese(syntheseDuClient(etatApp.syntheses, client.id)), reponses)
          : lancement
            ? null
            : estR2
              ? texteSalleR2(reponses, jeuDuClient(etatApp.reponses, client.id), audit.contenu)
              : texteSalle(reponses),
      ]
        .filter(Boolean)
        .join('\n\n'),
    );
  const supprimer = () =>
    ui.confirmer({
      titre: lancement ? 'Supprimer la fiche de la visio de lancement ?' : restitution ? 'Supprimer la fiche de la restitution ?' : "Supprimer cette fiche d'audit ?",
      texte: `« ${audit.titre} » : elle est retirée de la fiche du client, avec ce qui y est noté, et gardée en corbeille dans la base.`,
      faire: () => depot.supprimerAudit(audit.id),
      fait: "Fiche d'audit mise à la corbeille",
    });

  // La salle : son état pour les chiffres clés (le chrono avance tant que le rendez-vous tourne).
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne && !sansSalle);
  const salle: any = sansSalle ? null : estR2 ? etatSalleR2(reponses, maintenant) : etatSalle(reponses, maintenant);

  // La fiche en une rubrique de lignes dépliables : à droite de la salle, ou seule pour le lancement et la restitution.
  const rubriqueFiche =
    cartes.length > 0 ? (
      <Rubrique titre={sansSalle ? nomFiche : 'La fiche'} compte={cartes.length} indice="Une ligne par partie de la fiche. Le compte à droite : les questions qui ont une réponse, ou qu'on a abordées d'après Fathom.">
        {cartes.map((c: any) => {
          const n: any = parCarte.get(c.id);
          const textes = c.elements
            .flatMap((e: any) => (e.type === 'memo' ? e.contenu || [] : [e]))
            .map((e: any) => e.texte)
            .filter(Boolean);
          return (
            <LigneDepliable
              key={c.id}
              cle={c.id}
              titre={typo(c.titre)}
              apercu={apercu(textes.slice(0, 3))}
              compte={n.questions > 0 ? `${decoupage ? abordees(idsQuestions(c)) : n.repondues}/${n.questions}` : null}
              ouvert={ouvert === c.id}
              basculer={basculer}
            >
              <Elements carte={c} elements={c.elements} reponses={reponses} noter={noter} saisie={aLaMain} decoupage={decoupage?.questions} />
              {!c.lecture && (aLaMain || (reponses[`${c.id}.notes`] || '').trim()) ? (
                <Zone valeur={reponses[`${c.id}.notes`] || ''} surChange={(v: string) => noter(`${c.id}.notes`, v)} placeholder="Notes…" aria-label={`Notes : ${c.titre}`} />
              ) : null}
            </LigneDepliable>
          );
        })}
        {decoupage?.hors_trame?.length > 0 ? (
          <LigneDepliable
            cle="hors-trame"
            titre="Hors trame"
            apercu={apercu(decoupage.hors_trame.map((h: any) => h.titre))}
            compte={decoupage.hors_trame.length}
            ouvert={ouvert === 'hors-trame'}
            basculer={basculer}
          >
            <Liste libelle="Hors trame">
              {decoupage.hors_trame.map((h: any, j: number) => (
                <Point key={j} num="·" fait titre={typo(h.titre)}>
                  <Entendu d={{ statut: 'repondue', resume: h.resume, extraits: h.extraits }} statut={false} />
                </Point>
              ))}
            </Liste>
          </LigneDepliable>
        ) : null}
      </Rubrique>
    ) : null;
  const DIT: Record<string, string> = {
    repos: audit.reponses_maj_le
      ? `Noté le ${jourCourt(audit.reponses_maj_le).toLowerCase()}`
      : decoupage
        ? `Fathom découpé le ${jourCourt(audit.decoupe_le || decoupage.fait_le).toLowerCase()}`
        : !audit.id
          ? 'Fiche vierge : elle s’enregistre à la première note'
          : aLaMain
            ? 'Rien de noté'
            : 'Fathom enregistre',
    attente: 'Enregistrement…',
    ecrit: 'Enregistré',
    erreur: 'Non enregistré, nouvel essai…',
  };
  const questions = decoupage ? `${toutesAbordees}/${ou.questions}` : `${ou.repondues}/${ou.questions}`;

  return (
    <section aria-label={nomFiche} className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            {sansSalle ? nomFiche : estR2 ? 'La R2' : 'La R1'}
            <Indice
              libelle={`À propos : ${nomFiche}`}
              texte="Les questions de la fiche sous les yeux pendant le rendez-vous. Fathom enregistre, puis range sous chaque question ce qu'il a répondu ; « Noter à la main » rouvre les champs quand le client refuse l'enregistrement. Tout s'enregistre seul, 0,7 seconde après la frappe."
            />
          </CarteTitre>
          <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
            {sansSalle ? null : estR2 ? <ChronoSalleR2 reponses={reponses} /> : <ChronoSalle reponses={reponses} />}
            {sansSalle ? null : estR2 ? <BoutonSalleR2 client={client} reponses={reponses} noter={noter} /> : <BoutonSalle client={client} reponses={reponses} noter={noter} />}
            {audits.length > 1 ? (
              <Deroulant
                libelle="Changer de fiche"
                titre="Changer de fiche"
                variante="outline"
                taille="sm"
                declencheur={
                  <>
                    <FileText {...I} data-icon="inline-start" />
                    {`${nomVersion(audit.version)} · ${jourCourt(audit.cree_le).toLowerCase()}`}
                    <ChevronDown {...I} data-icon="inline-end" />
                  </>
                }
                sections={[
                  {
                    id: 'fiches',
                    titre: 'Fiches du client',
                    choix: 'unique',
                    coches: [audit.id],
                    elements: audits.map((a) => ({ id: a.id, texte: `${nomVersion(a.version)} · ${jourCourt(a.cree_le).toLowerCase()}`, faire: () => aller(`clients/${client.id}?onglet=audit&fiche=${a.id}`) })),
                  },
                ]}
              />
            ) : null}
            <Pastille
              icone={<PenLine {...I} />}
              titre={aLaMain ? 'Questions seules' : 'Noter à la main'}
              libelle={aLaMain ? 'Revenir aux questions seules : Fathom enregistre' : 'Noter à la main : le client refuse l’enregistrement'}
              actif={aLaMain}
              onClick={basculerMain}
            />
            <Points
              libelle="Actions de la fiche"
              elements={[
                { id: 'copier', texte: 'Copier les notes', icone: ic(Copy), faire: copierNotes },
                ...(audit.id ? (['sep', { id: 'supprimer', texte: 'Supprimer cette fiche d’audit…', icone: ic(Trash2), faire: supprimer }] as any[]) : []),
              ]}
            />
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-medium">{audit.titre}</p>
            {audit.quand ? <p className="text-muted-foreground text-xs">{typo(audit.quand)}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge couleur="contour" titre={decoupage ? 'Questions abordées, d’après la transcription Fathom et les notes' : 'Questions de la fiche qui ont une réponse'}>
              {decoupage ? `${toutesAbordees}/${ou.questions} abordées` : aLaMain || ou.repondues ? `${ou.repondues}/${ou.questions} réponses` : `${ou.questions} questions`}
            </Badge>
            <span role="status">
              <Badge couleur={etat === 'erreur' ? 'rouge' : etat === 'ecrit' ? 'emeraude' : 'neutre'}>{DIT[etat]}</Badge>
            </span>
          </div>
        </CarteContenu>
      </Carte>

      <div className={cx('grid grid-cols-1 gap-4 sm:grid-cols-2', salle && 'lg:grid-cols-4')}>
        <ChiffreCle
          titre="Questions"
          indice="Les questions de la fiche : celles qui ont une réponse, ou qu'on a abordées d'après Fathom."
          valeur={questions}
          sous={decoupage ? 'abordées, d’après Fathom et les notes' : aLaMain || ou.repondues ? 'avec une réponse' : 'à poser, Fathom enregistre'}
        />
        {salle ? (
          <>
            <ChiffreCle
              titre={estR2 ? 'Points de la R2' : 'Les douze points'}
              indice={estR2 ? 'Sa situation, ses chiffres sur un an, les scènes, l’envie, la décision : ce qu’il faut avoir en sortant.' : 'Ce qu’il faut savoir en sortant : ses priorités, la douleur chiffrée, les trois noms, le budget…'}
              valeur={`${salle.faits.length}/${estR2 ? salle.points.length : AXES.length}`}
              sous={salle.termine ? 'rendez-vous terminé' : salle.demarre ? 'rendez-vous en cours' : 'pas encore démarré'}
            />
            <ChiffreCle titre="Durée" indice={`Le chrono du rendez-vous ; à ${ALERTE_MIN} minutes, ce qui manque se signale.`} valeur={salle.demarre ? chrono(salle.secondes) : '—'} sous={salle.termine ? 'terminé' : salle.demarre ? 'en cours' : 'Démarrer en haut de la fiche'} />
            <ChiffreCle
              titre="Chiffres et promesses"
              indice="Les chiffres qu'il cite et ce que nous promettons, datés à la minute : le compte rendu les reprend."
              valeur={String(salle.chiffres.length + salle.promesses.length)}
              sous={`${salle.chiffres.length} chiffre${salle.chiffres.length > 1 ? 's' : ''}, ${salle.promesses.length} promesse${salle.promesses.length > 1 ? 's' : ''}`}
            />
          </>
        ) : (
          <ChiffreCle titre="Parties" indice="Une ligne par partie de la fiche, à remplir pendant la réunion." valeur={String(cartes.length)} sous="une ligne dépliable chacune" />
        )}
      </div>

      {sansSalle ? (
        rubriqueFiche
      ) : estR2 ? (
        <SalleR2 client={client} audit={audit} reponses={reponses} noter={noter} ouvert={ouvert} basculer={basculer}>
          {rubriqueFiche}
        </SalleR2>
      ) : (
        <Salle client={client} audit={audit} reponses={reponses} noter={noter} ouvert={ouvert} basculer={basculer}>
          {rubriqueFiche}
        </Salle>
      )}
    </section>
  );
}

/* ——— la salle du R1 ——— */

/** Le chrono et les points faits, dans l'en-tête de la fiche. */
function ChronoSalle({ reponses }: { reponses: any }) {
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalle(reponses, maintenant);
  if (!e.demarre) return null;
  return <Pastille icone={<Clock {...I} />} titre={`${chrono(e.secondes)}${e.termine ? ' · terminé' : ''} · ${e.faits.length}/${AXES.length} points`} />;
}

/** Ce que la salle sait faire : l'état, démarrer, terminer (avec la tâche d'appel court), noter dans les listes. */
function useSalle(client: any, reponses: any, noter: (cle: string, v: any) => void) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalle(reponses, maintenant);
  const moi = etat.membre?.nom || null;
  const demarrer = () => {
    noter(CLE.fin, null);
    noter(CLE.debut, new Date().toISOString());
  };
  // Terminer : ce qui reste vide se signale ; le budget, les trois noms ou la date manquants partent à l'appel court.
  const terminer = async () => {
    const fin = new Date();
    noter(CLE.fin, fin.toISOString());
    const tache = tacheAppelCourt({ client, reponses, taches: etat.taches || [], qui: moi, fin });
    if (tache) await tenter(() => depot.ajouterTache(tache), `Tâche « ${tache.titre} » créée pour le ${jourCourt(tache.echeance).toLowerCase()}`);
  };
  const appel = (etat.taches || []).find((t: any) => t.titre === titreAppelCourt(client) && !t.fait_le && !t.supprime_le);
  const ajouter = (cle: string, texte: string) => {
    const t = texte.trim();
    if (!t) return false;
    const avant = Array.isArray(reponses[cle]) ? reponses[cle] : [];
    noter(cle, [...avant, nouvelleEntree(reponses, t, moi)]);
    return true;
  };
  const retirer = (cle: string, id: string) => {
    const suite = (Array.isArray(reponses[cle]) ? reponses[cle] : []).filter((x: any) => x.id !== id);
    noter(cle, suite.length ? suite : null);
  };
  return { e, demarrer, terminer, reprendre: () => noter(CLE.fin, null), appel, ajouter, retirer };
}

/** Démarrer, Terminer, Reprendre : dans l'en-tête de la fiche, à côté du chrono. */
function BoutonSalle({ client, reponses, noter }: { client: any; reponses: any; noter: (cle: string, v: any) => void }) {
  const s = useSalle(client, reponses, noter);
  if (!s.e.demarre)
    return (
      <Bouton taille="sm" onClick={s.demarrer}>
        <Play {...I} data-icon="inline-start" />
        Démarrer le rendez-vous
      </Bouton>
    );
  if (!s.e.termine)
    return (
      <Bouton taille="sm" onClick={s.terminer}>
        <Flag {...I} data-icon="inline-start" />
        Terminer
      </Bouton>
    );
  return (
    <Bouton variante="outline" taille="sm" onClick={s.reprendre}>
      <RotateCcw {...I} data-icon="inline-start" />
      Reprendre
    </Bouton>
  );
}

const ICONES_GROUPES: Record<string, ReactNode> = { patron: <Target {...I} />, noms: <Users {...I} />, decision: <Scale {...I} /> };
const rempli = (v: any) => typeof v === 'string' && v.trim() !== '';

/** La salle du rendez-vous en lignes dépliables : l'ouverture, les douze points en trois paquets, les chiffres et les promesses, les réponses prêtes. */
function Salle({ client, audit = null, reponses, noter, ouvert, basculer, children }: { client: any; audit?: any; reponses: any; noter: (cle: string, v: any) => void; ouvert: string | null; basculer: (cle: string) => void; children?: ReactNode }) {
  const s = useSalle(client, reponses, noter);
  const etat: any = useEtat();
  const { e } = s;
  // À côté des douze points : le tri du problème (point 101) et la preuve qu'il demande (point 103).
  const tri = lireTri(reponses);
  const preuve = preuveSalle(reponses);
  // Ce que le compte rendu de ce rendez-vous en a écrit, une fois rangé (carte « Qui décide »).
  const cr = audit ? (etat.comptesRendus || []).find((x: any) => !x.supprime_le && (x.audit_id === audit.id || (audit.rdv_id && x.rdv_id === audit.rdv_id))) : null;
  const preuveEcrite = cr ? preuveDemandee(cr.contenu) : null;
  const signaler = e.alerte || e.termine;
  const dits = [reponses[CLE.contrat], reponses[CLE.enregistrement]].filter(Boolean).length;
  const n = (cle: string) => AXES.findIndex((a: any) => a.cle === cle) + 1;

  return (
    <>
      {e.alerte ? (
        <Alerte titre={`${ALERTE_MIN} minutes passées : il manque ${e.manquants.map((a: any) => a.court.toLowerCase()).join(', ')}.`}>Posez ces questions avant de conclure.</Alerte>
      ) : null}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <Rubrique titre="Pendant le rendez-vous" compte={3 + GROUPES_AXES.length} indice="La salle : ce que l'équipe note elle-même pendant l'échange. Une ligne ouverte à la fois.">
          <LigneDepliable
            cle="ouverture"
            titre="Ouverture"
            icone={<MessagesSquare {...I} />}
            apercu={apercu(rempli(reponses[CLE.participants]) ? reponses[CLE.participants].split('\n') : ['Le contrat de départ, l’accord pour l’enregistrement, qui est là'])}
            compte={`${dits}/2`}
            ouvert={ouvert === 'ouverture'}
            basculer={basculer}
          >
            {CONTRAT.map((phrase: string) => (
              <Dit key={phrase}>{typo(phrase)}</Dit>
            ))}
            <div className="flex flex-col gap-2">
              <CaseTexte coche={Boolean(reponses[CLE.contrat])} surChange={(v) => noter(CLE.contrat, v)} libelle="Contrat de départ dit">
                Contrat de départ dit
              </CaseTexte>
              <CaseTexte coche={Boolean(reponses[CLE.enregistrement])} surChange={(v) => noter(CLE.enregistrement, v)} libelle="Le client accepte l’enregistrement">
                Le client accepte l’enregistrement{' '}
                <span className="text-muted-foreground text-xs">· s’il refuse, Fathom ne tourne pas : « Noter à la main », en haut, ouvre les champs de la fiche</span>
              </CaseTexte>
            </div>
            <SousTitre titre="Qui est là" />
            <Zone valeur={reponses[CLE.participants] || ''} surChange={(v: string) => noter(CLE.participants, v)} placeholder="Une personne par ligne : prénom, nom, rôle" aria-label="Participants" />
          </LigneDepliable>

          {GROUPES_AXES.map((g: any) => {
            const axes = AXES.filter((a: any) => g.axes.includes(a.cle));
            const faits = axes.filter((a: any) => e.faits.includes(a)).length;
            const manque = signaler ? axes.length - faits : 0;
            return (
              <LigneDepliable
                key={g.cle}
                cle={g.cle}
                titre={g.titre}
                icone={ICONES_GROUPES[g.cle]}
                apercu={apercu([
                  ...(faits ? axes.filter((a: any) => e.faits.includes(a)).map((a: any) => `${a.court} : ${reponses[CLE.axe(a.cle)]}`) : axes.map((a: any) => a.titre)),
                  ...(g.cle === 'patron' ? tri.filter((t: any) => t.fait).map((t: any) => `${t.court} : ${t.choisi?.texte.toLowerCase() || t.note}`) : []),
                  ...(g.cle === 'decision' && preuve ? [`Preuve : ${preuve}`] : []),
                ])}
                compte={`${faits}/${axes.length}`}
                badge={manque ? `${manque} vide${manque > 1 ? 's' : ''}${g.cle === 'noms' && s.appel?.echeance ? ` · appel court le ${jourCourt(s.appel.echeance).toLowerCase()}` : ''}` : null}
                ouvert={ouvert === g.cle}
                basculer={basculer}
              >
                <Liste libelle={g.titre}>
                  {axes.map((a: any) => (
                    <Point key={a.cle} num={n(a.cle)} fait={e.faits.includes(a)} pour={`salle-${a.cle}`} titre={a.titre} note={a.regle ? `charte, règle ${a.regle}` : null} question={a.question}>
                      <Zone id={`salle-${a.cle}`} valeur={reponses[CLE.axe(a.cle)] || ''} surChange={(v: string) => noter(CLE.axe(a.cle), v)} placeholder="Ce qu’il en dit, avec ses mots et ses chiffres" />
                    </Point>
                  ))}
                  {g.cle === 'patron'
                    ? tri.map((t: any) => (
                        <Point key={t.cle} num="·" fait={t.fait} pour={`salle-tri-${t.cle}`} titre={t.titre} note="tri du problème" question={t.question}>
                          <div role="group" aria-label={t.titre} className="flex flex-wrap items-center gap-2">
                            {t.choix.map((c: any) => {
                              const actif = t.choisi?.cle === c.cle;
                              return (
                                <Bouton key={c.cle} variante={actif ? 'secondary' : 'outline'} taille="xs" aria-pressed={actif} onClick={() => noter(CLE.tri(t.cle), actif ? null : c.cle)}>
                                  {c.texte}
                                </Bouton>
                              );
                            })}
                            {t.suiteChoisie ? <span className="text-muted-foreground text-xs">{typo(t.suiteChoisie)}</span> : null}
                          </div>
                          <Zone id={`salle-tri-${t.cle}`} valeur={reponses[CLE.triNote(t.cle)] || ''} surChange={(v: string) => noter(CLE.triNote(t.cle), v)} placeholder="Ses mots : depuis quand, qui le suit, avec quel chiffre" />
                        </Point>
                      ))
                    : null}
                  {g.cle === 'decision' ? (
                    <Point num="·" fait={Boolean(preuve)} pour="salle-preuve" titre={PREUVE.titre} note="pour écrire la proposition" question={PREUVE.question}>
                      <Zone id="salle-preuve" valeur={reponses[CLE.preuve] || ''} surChange={(v: string) => noter(CLE.preuve, v)} placeholder="Avec ses mots : parler à un client, voir ses données, un test…" />
                      <Aide>{typo(PREUVE.aide)}</Aide>
                      {preuveEcrite ? <Aide>{typo(`D’après le compte rendu (« Qui décide ») : ${preuveEcrite.valeur}`)}</Aide> : null}
                    </Point>
                  ) : null}
                </Liste>
              </LigneDepliable>
            );
          })}

          <LigneDepliable
            cle="chiffres"
            titre="Chiffres et promesses"
            icone={<Hash {...I} />}
            apercu={apercu(e.chiffres.length + e.promesses.length ? [...e.chiffres, ...e.promesses].map((x: any) => x.texte) : ['Un volume, un coût, un délai ; ce que nous avons promis'])}
            compte={e.chiffres.length + e.promesses.length || null}
            ouvert={ouvert === 'chiffres'}
            basculer={basculer}
          >
            <ListeDatee titre="Chiffres cités" aide="Un volume, un coût, un délai, un effectif : tel qu’il le dit." bouton="Noter le chiffre" entrees={e.chiffres} ajouter={(t) => s.ajouter(CLE.chiffres, t)} retirer={(id) => s.retirer(CLE.chiffres, id)} />
            <ListeDatee
              titre="Ce que nous avons promis"
              aide="Un envoi, un délai, une démo : chaque promesse se confirme ou se corrige par écrit dans le mail de suivi."
              bouton="Noter la promesse"
              entrees={e.promesses}
              ajouter={(t) => s.ajouter(CLE.promesses, t)}
              retirer={(id) => s.retirer(CLE.promesses, id)}
            />
          </LigneDepliable>

          <LigneDepliable cle="pretes" titre="Réponses prêtes" icone={<BookOpen {...I} />} apercu={apercu(REPONSES_PRETES.map((r: any) => r.titre))} compte={REPONSES_PRETES.length} ouvert={ouvert === 'pretes'} basculer={basculer}>
            <ReponsesPretes />
          </LigneDepliable>
        </Rubrique>
        {children}
      </div>
    </>
  );
}

/* ——— la salle de la R2 ——— */

function ChronoSalleR2({ reponses }: { reponses: any }) {
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalleR2(reponses, maintenant);
  if (!e.demarre) return null;
  return <Pastille icone={<Clock {...I} />} titre={`${chrono(e.secondes)}${e.termine ? ' · terminé' : ''} · ${e.faits.length}/${e.points.length} points`} />;
}

/** Ce que la salle de la R2 sait faire : l'état, les scènes, démarrer (les scènes prévues se figent), noter dans les listes. */
function useSalleR2(client: any, reponses: any, noter: (cle: string, v: any) => void) {
  const etat: any = useEtat();
  const moi = etat.membre?.nom || null;
  const jeu = useMemo(() => jeuDuClient(etat.reponses, client.id), [etat.reponses, client.id]);
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalleR2(reponses, maintenant);
  const lesScenes = scenesDeLaSalle(reponses, jeu);
  const demarrer = () => {
    noter(CLE.fin, null);
    // Les scènes prévues se figent : on garde la trace de ce qu'on avait prévu de lui montrer.
    if (!lesScenes.figees && lesScenes.scenes.length)
      noter(
        CLE_R2.scenes,
        lesScenes.scenes.map((x: any) => x.numero),
      );
    noter(CLE.debut, new Date().toISOString());
  };
  const ajouter = (cle: string, texte: string) => {
    const t = texte.trim();
    if (!t) return false;
    const avant = Array.isArray(reponses[cle]) ? reponses[cle] : [];
    noter(cle, [...avant, nouvelleEntree(reponses, t, moi)]);
    return true;
  };
  const retirer = (cle: string, id: string) => {
    const suite = (Array.isArray(reponses[cle]) ? reponses[cle] : []).filter((x: any) => x.id !== id);
    noter(cle, suite.length ? suite : null);
  };
  return { e, moi, jeu, maintenant, ...lesScenes, demarrer, terminer: () => noter(CLE.fin, new Date().toISOString()), reprendre: () => noter(CLE.fin, null), ajouter, retirer };
}

function BoutonSalleR2({ client, reponses, noter }: { client: any; reponses: any; noter: (cle: string, v: any) => void }) {
  const s = useSalleR2(client, reponses, noter);
  if (!s.e.demarre)
    return (
      <Bouton taille="sm" onClick={s.demarrer}>
        <Play {...I} data-icon="inline-start" />
        Démarrer la R2
      </Bouton>
    );
  if (!s.e.termine)
    return (
      <Bouton taille="sm" onClick={s.terminer}>
        <Flag {...I} data-icon="inline-start" />
        Terminer
      </Bouton>
    );
  return (
    <Bouton variante="outline" taille="sm" onClick={s.reprendre}>
      <RotateCcw {...I} data-icon="inline-start" />
      Reprendre
    </Bouton>
  );
}

/** Ce que le client a déjà dit de la preuve qu'il lui faut (méthode, point 103) : salle du R1, compte rendu du R1, puis de la R2. */
function preuvesDites(etat: any, client: any, audit: any) {
  const duClient = (liste: any[]) => (liste || []).filter((x) => !x.supprime_le && x.client_id === client.id);
  const recent = (a: any, b: any) => String(b.quand || b.cree_le || '').localeCompare(String(a.quand || a.cree_le || ''));
  const sortie: { source: string; texte: string }[] = [];
  const r1 = duClient(etat.audits)
    .filter(estFicheR1)
    .sort(recent)
    .map((a) => preuveSalle(a.reponses || {}))
    .find(Boolean);
  if (r1) sortie.push({ source: 'Noté dans la salle du R1', texte: r1 });
  const ecrites = duClient(etat.comptesRendus)
    .sort(recent)
    .map((cr) => ({ cr, p: preuveDemandee(cr.contenu) }))
    .filter((x: any) => x.p && !x.p.nonAborde);
  const crR1: any = ecrites.find((x: any) => x.p.source === 'r1');
  if (crR1 && crR1.p.valeur !== r1) sortie.push({ source: 'D’après le compte rendu du R1', texte: crR1.p.valeur });
  const crR2: any = ecrites.find((x: any) => x.p.source === 'r2' && (!audit || !x.cr.audit_id || x.cr.audit_id === audit.id));
  if (crR2) sortie.push({ source: 'D’après le compte rendu de la R2', texte: crR2.p.valeur });
  return sortie;
}

/** Une ligne de problème (sa situation, ses chiffres sur un an) : son numéro, le problème, le coût. */
const LigneProbleme = ({ numero, probleme, cout }: { numero: string; probleme?: string; cout?: string | null }) => (
  <li className={cx(TABLEAU_RANGEE, 'flex items-baseline gap-3 px-3 py-2 text-sm')}>
    <span className="font-medium tabular-nums">{numero}</span>
    <span className="min-w-0 flex-1">{typo(probleme || '')}</span>
    {cout ? <span className="text-muted-foreground text-xs">{typo(cout)}</span> : null}
  </li>
);

/** La salle de la R2 en lignes dépliables : l'ouverture, sa situation, les scènes, l'envie, le prix, la décision, les chiffres, les réponses prêtes. */
function SalleR2({ client, audit = null, reponses, noter, ouvert, basculer, children }: { client: any; audit?: any; reponses: any; noter: (cle: string, v: any) => void; ouvert: string | null; basculer: (cle: string) => void; children?: ReactNode }) {
  const s: any = useSalleR2(client, reponses, noter);
  const etat: any = useEtat();
  const { e, moi, jeu, scenes, enPlus, maintenant } = s;
  // Point 105 : en face de chaque personne, le résultat qu'elle vient voir.
  const prevus = useMemo(() => quiSeraLa(audit?.contenu || ''), [audit?.contenu]);
  const attendus = attendusR2(reponses, audit?.contenu || '');
  // Point 103 : ce qu'il a déjà dit de la preuve qu'il lui faut, au R1 puis dans les comptes rendus.
  const dejaDit = useMemo(() => preuvesDites(etat, client, audit), [etat.audits, etat.comptesRendus, client.id, audit?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const preuve = typeof reponses[CLE_R2.decision(PREUVE_R2.cle)] === 'string' ? reponses[CLE_R2.decision(PREUVE_R2.cle)] : '';
  const fait = Object.fromEntries(e.points.map((x: any) => [x.cle, x.fait]));
  // Le prix : aucun ne se dit en rendez-vous (méthode, point 27). On note sa réaction s'il en parle.
  const reactionPrix = typeof reponses[CLE_R2.prixReaction] === 'string' ? reponses[CLE_R2.prixReaction].trim() : '';
  const prixDit = prixDitAvant(reponses);
  const situation = reponses[CLE_R2.situation] || null;
  const basculerSituation = () => noter(CLE_R2.situation, situation ? null : { minute: e.demarre ? Math.floor(e.secondes / 60) : null, par: moi, le: new Date().toISOString() });
  const signaler = (cle: string) => (e.alerte || e.termine) && !fait[cle];
  // lot 6 : ses chiffres « par an », pour les problèmes qu'on lui montre
  const gain = gainAnnuel([...scenes, ...enPlus]);
  const basculerGain = () => noter(CLE_R2.gain, reponses[CLE_R2.gain] ? null : { minute: e.demarre ? Math.floor(e.secondes / 60) : null, par: moi, le: new Date().toISOString() });
  const avisDonnes = scenes.filter((sc: any) => sceneDe(reponses, sc.numero).avis).length;
  const decisions = DECISION.filter((d: any) => {
    const v = reponses[CLE_R2.decision(d.cle)];
    return d.date ? dateValide(v) : typeof v === 'string' && v.trim() !== '';
  }).length;
  const groupe = (cle: string) => ({ cle, ouvert: ouvert === cle, basculer });
  const notees = DECISION.map((d: any) => {
    const v = reponses[CLE_R2.decision(d.cle)];
    if (typeof v !== 'string' || !v.trim()) return '';
    return `${d.court} : ${d.date && dateValide(v) ? jourCourt(v).toLowerCase() : v}`;
  });
  const apercuDecision = apercu(notees.some(Boolean) || preuve.trim() ? [...notees, preuve.trim() ? `${PREUVE_R2.court} : ${preuve.trim()}` : ''] : DECISION.map((d: any) => d.titre));
  const reactionGain = typeof reponses[CLE_R2.gainReaction] === 'string' && reponses[CLE_R2.gainReaction].trim() ? `Sa réaction : ${reponses[CLE_R2.gainReaction].trim()}` : '';

  return (
    <>
      {e.alerte ? <Alerte titre={`Quarante minutes passées : il manque ${e.manquants.map((x: any) => x.court.toLowerCase()).join(', ')}.`}>Gardez cinq minutes pour la décision.</Alerte> : null}
      {e.sansSuite ? <Alerte titre="Terminé sans date de réponse.">Fixez-la avec lui, par appel ou par mail, puis notez-la dans « La décision ».</Alerte> : null}

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <Rubrique titre="Pendant la R2" compte={9} indice="La salle de la R2 : ce que l'équipe note pendant l'échange. Une ligne ouverte à la fois.">
          <LigneDepliable
            {...groupe('ouverture')}
            titre="Ouverture"
            icone={<MessagesSquare {...I} />}
            apercu={apercu(typeof reponses[CLE.participants] === 'string' && reponses[CLE.participants].trim() ? reponses[CLE.participants].split('\n') : ['Ce qu’on dit en ouvrant, l’accord pour l’enregistrement, qui est là'])}
            compte={reponses[CLE.enregistrement] ? '1/1' : '0/1'}
          >
            {CONTRAT_R2.map((phrase: string) => (
              <Dit key={phrase}>{typo(phrase)}</Dit>
            ))}
            <CaseTexte coche={Boolean(reponses[CLE.enregistrement])} surChange={(v) => noter(CLE.enregistrement, v)} libelle="Le client accepte l’enregistrement">
              Le client accepte l’enregistrement <span className="text-muted-foreground text-xs">· s’il refuse, Fathom ne tourne pas : on note tout ici</span>
            </CaseTexte>
            <SousTitre titre="Qui est là" />
            <Zone valeur={reponses[CLE.participants] || ''} surChange={(v: string) => noter(CLE.participants, v)} placeholder="Une personne par ligne : prénom, nom, rôle" aria-label="Participants" />
            <SousTitre titre="Ce que chacun vient voir" />
            <Aide>{typo('La scène 1 est celle de celui qui décide : son résultat d’abord. Après elle, il peut rester ou nous laisser avec son équipe.')}</Aide>
            {attendus.length > 0 ? (
              <Liste libelle="Ce que chacun vient voir">
                {attendus.map((x: any) => (
                  <li key={x.cle} className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 px-3 py-3 sm:flex-row')}>
                    <div className="flex w-44 shrink-0 flex-col">
                      <span className="font-medium text-sm">{x.nom}</span>
                      {x.role ? <span className="text-muted-foreground text-xs">{x.role}</span> : null}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      {x.prevu ? (
                        <p className="text-sm">
                          {typo(x.prevu)} <span className="text-muted-foreground text-xs">· d’après la fiche</span>
                        </p>
                      ) : null}
                      <Zone
                        valeur={reponses[CLE_R2.attendu(x.cle)] || ''}
                        surChange={(v: string) => noter(CLE_R2.attendu(x.cle), v)}
                        placeholder={x.prevu ? 'S’il le dit autrement en salle' : 'Le résultat qu’il vient voir'}
                        aria-label={`Le résultat que ${x.nom} vient voir`}
                      />
                    </div>
                  </li>
                ))}
              </Liste>
            ) : (
              <Aide>Notez qui est là, une personne par ligne : chacune apparaît ici, avec le résultat qu’elle vient voir.</Aide>
            )}
            {prevus.remarques.map((r: string) => (
              <Aide key={r}>{typo(`D’après la fiche (« Qui sera là ») : ${r}`)}</Aide>
            ))}
          </LigneDepliable>

          <LigneDepliable
            {...groupe('situation')}
            titre="Sa situation"
            icone={<UserRound {...I} />}
            apercu={apercu([...scenes, ...enPlus].map((x: any) => `${x.numero} ${x.probleme || ''}`))}
            compte={fait.situation ? 'confirmée' : '2 min'}
            badge={signaler('situation') ? 'à confirmer' : null}
          >
            <Dit>{typo(QUESTION_SITUATION)}</Dit>
            {scenes.length + enPlus.length > 0 ? (
              <Liste libelle="Ses problèmes">
                {[...scenes, ...enPlus].map((x: any) => (
                  <LigneProbleme key={x.numero} numero={x.numero} probleme={x.probleme} cout={x.cout} />
                ))}
              </Liste>
            ) : (
              <Aide>Ses problèmes viennent de l’onglet Réponses : rien n’y est encore coché.</Aide>
            )}
            <Bascule actif={Boolean(situation)} onClick={basculerSituation}>
              {situation ? `Confirmée${situation.minute != null ? ` à ${situation.minute} min` : ''}` : 'Il confirme : c’est toujours ça'}
            </Bascule>
            <ListeDatee titre="Ce qu’il corrige" aide="S’il corrige, les scènes se règlent sur sa correction." bouton="Noter" entrees={e.corrections} ajouter={(t) => s.ajouter(CLE_R2.corrections, t)} retirer={(id) => s.retirer(CLE_R2.corrections, id)} />
          </LigneDepliable>

          <LigneDepliable
            {...groupe('gain')}
            titre="Ses chiffres sur un an"
            icone={<TrendingUp {...I} />}
            apercu={reactionGain || gain.phrase || 'Ses chiffres « par an » du compte rendu, avant les scènes'}
            compte={fait.gain ? 'dit' : '2 min'}
            badge={signaler('gain') ? 'pas dit' : null}
          >
            <Dit>{typo(gain.phrase ? `${gain.phrase} ${QUESTION_GAIN}` : `Ce que ça vous coûte sur un an, d’après vos chiffres. ${QUESTION_GAIN}`)}</Dit>
            <Aide>Puis se taire : les scènes de la démo ne viennent qu’après sa réponse.</Aide>
            {gain.lignes.length > 0 ? (
              <Liste libelle="Ses chiffres sur un an">
                {gain.lignes.map((x: any) => (
                  <LigneProbleme key={x.numero} numero={x.numero} probleme={x.probleme} cout={x.par_an || 'par an : à chiffrer'} />
                ))}
              </Liste>
            ) : (
              <Aide>Ses chiffres viennent de la colonne « Par an » du compte rendu du R1, pour les problèmes cochés dans l’onglet Réponses.</Aide>
            )}
            {gain.sans.length > 0 && gain.lignes.length > 0 ? <Aide>Pas de chiffre par an pour {gain.sans.join(', ')} : demandez-le-lui (temps × fréquence), sans l’inventer.</Aide> : null}
            <Bascule actif={Boolean(reponses[CLE_R2.gain])} onClick={basculerGain}>
              {reponses[CLE_R2.gain] ? `Dit${reponses[CLE_R2.gain].minute != null ? ` à ${reponses[CLE_R2.gain].minute} min` : ''}` : `Dit, puis « ${QUESTION_GAIN} »`}
            </Bascule>
            <Zone valeur={reponses[CLE_R2.gainReaction] || ''} surChange={(v: string) => noter(CLE_R2.gainReaction, v)} placeholder="Sa réaction, avec ses mots" aria-label="Sa réaction à ses chiffres sur un an" />
          </LigneDepliable>

          <LigneDepliable
            {...groupe('scenes')}
            titre="Les scènes"
            icone={<Presentation {...I} />}
            apercu={apercu(scenes.map((x: any) => `${x.numero} ${libelleAvis(sceneDe(reponses, x.numero).avis) || 'sans avis'}`)) || `${SCENES_MAX} au plus, ${MINUTES_SCENE} minutes chacune`}
            compte={scenes.length ? `${avisDonnes}/${scenes.length} avis` : null}
            badge={signaler('scenes') ? 'avis manquant' : null}
          >
            {jeu?.demo_url && /^https:\/\//.test(jeu.demo_url) ? (
              <a className={classesBouton('outline', 'sm', 'self-start')} href={jeu.demo_url} target="_blank" rel="noreferrer noopener">
                <ExternalLink {...I} data-icon="inline-start" />
                Ouvrir sa démo
              </a>
            ) : null}
            <Aide>{MINUTES_SCENE} minutes par scène.</Aide>
            {scenes.map((x: any, i: number) => (
              <Scene key={x.numero} n={i + 1} scene={x} reponses={reponses} noter={noter} moi={moi} maintenant={maintenant} />
            ))}
            {!scenes.length ? <Aide>Aucune scène : cochez dans l’onglet Réponses les problèmes qu’on lui montre, trois au plus.</Aide> : null}
            {enPlus.length > 0 ? <Aide>Cochés, pas montrés : {enPlus.map((x: any) => x.numero).join(', ')}. Ils vont dans la proposition.</Aide> : null}
          </LigneDepliable>

          <LigneDepliable
            {...groupe('envie')}
            titre="Le test de l’envie"
            icone={<Sparkles {...I} />}
            apercu={e.envie.length ? apercu(e.envie.map((x: any) => x.libelle)) : 'Six signes à cocher pendant la démonstration'}
            compte={`${e.envie.length}/${ENVIE.length}`}
            badge={e.sansEnvie ? 'aucun signe' : null}
          >
            <Aide>À cocher pendant la démonstration, au moment où ça se passe.</Aide>
            <div className="flex flex-col gap-2">
              {ENVIE.map((x: any) => {
                const cle = CLE_R2.envie(x.cle);
                const vu = reponses[cle] || null;
                return (
                  <CaseTexte
                    key={x.cle}
                    coche={Boolean(vu)}
                    libelle={x.libelle}
                    surChange={(v) => noter(cle, v ? { minute: e.demarre ? Math.floor(e.secondes / 60) : null, par: moi, le: new Date().toISOString() } : null)}
                  >
                    {typo(x.libelle)}
                    {vu?.minute != null ? <span className="text-muted-foreground text-xs"> · {vu.minute} min</span> : null}
                  </CaseTexte>
                );
              })}
            </div>
          </LigneDepliable>

          <LigneDepliable {...groupe('prix')} titre="Le prix" icone={<Euro {...I} />} apercu={reactionPrix ? `Sa réaction : ${reactionPrix}` : PRIX_R2.regle} compte={prixDit ? 'dit' : reactionPrix ? 'noté' : null}>
            <Aide>{typo(`${PRIX_R2.regle} S’il le demande :`)}</Aide>
            <Dit>{typo(PRIX_R2.dire)}</Dit>
            {prixDit ? <Aide>Dans cette R2, le prix par utilisateur avait été noté comme dit : l’information reste au dossier.</Aide> : null}
            <Zone valeur={reponses[CLE_R2.prixReaction] || ''} surChange={(v: string) => noter(CLE_R2.prixReaction, v)} placeholder="S’il parle du prix : sa réaction, avec ses mots" aria-label="Sa réaction s’il parle du prix" />
          </LigneDepliable>

          <LigneDepliable {...groupe('decision')} titre="La décision" icone={<Flag {...I} />} apercu={apercuDecision} compte={`${decisions}/${DECISION.length}`} badge={signaler('qui') || signaler('date') ? 'à obtenir' : null}>
            <Liste libelle="La décision">
              {DECISION.map((d: any, i: number) => {
                const cle = CLE_R2.decision(d.cle);
                const v = reponses[cle] || '';
                const ok = d.date ? dateValide(v) : typeof v === 'string' && v.trim() !== '';
                return (
                  <Point key={d.cle} num={i + 1} fait={ok} pour={`r2-${d.cle}`} titre={d.titre} question={d.question}>
                    {d.date ? (
                      <input id={`r2-${d.cle}`} type="date" className={cx(ENTREE_COURTE, 'w-44')} value={dateValide(v) ? v : ''} onChange={(ev) => noter(cle, ev.target.value || null)} />
                    ) : (
                      <Zone id={`r2-${d.cle}`} valeur={v} surChange={(x: string) => noter(cle, x)} placeholder="Ce qu’il en dit, avec ses mots" />
                    )}
                  </Point>
                );
              })}
              <Point num="·" fait={Boolean(preuve.trim())} pour="r2-preuve" titre={PREUVE_R2.titre} question={PREUVE_R2.question}>
                <Zone id="r2-preuve" valeur={preuve} surChange={(x: string) => noter(CLE_R2.decision(PREUVE_R2.cle), x)} placeholder="Rien de plus, parler à un client, un test : avec ses mots" />
                <Aide>{typo(PREUVE_R2.aide)}</Aide>
                {dejaDit.map((d) => (
                  <Aide key={d.source}>{typo(`${d.source} : ${d.texte}`)}</Aide>
                ))}
              </Point>
            </Liste>
          </LigneDepliable>

          <LigneDepliable
            {...groupe('chiffres')}
            titre="Chiffres et promesses"
            icone={<Hash {...I} />}
            apercu={apercu(e.chiffres.length + e.promesses.length ? [...e.chiffres, ...e.promesses].map((x: any) => x.texte) : ['Un volume, un coût, un délai ; ce que nous avons promis'])}
            compte={e.chiffres.length + e.promesses.length || null}
          >
            <ListeDatee titre="Chiffres cités" aide="Un volume, un coût, un délai : tel qu’il le dit." bouton="Noter le chiffre" entrees={e.chiffres} ajouter={(t) => s.ajouter(CLE.chiffres, t)} retirer={(id) => s.retirer(CLE.chiffres, id)} />
            <ListeDatee
              titre="Ce que nous avons promis"
              aide="Chaque promesse se confirme ou se corrige par écrit dans le mail de suivi."
              bouton="Noter la promesse"
              entrees={e.promesses}
              ajouter={(t) => s.ajouter(CLE.promesses, t)}
              retirer={(id) => s.retirer(CLE.promesses, id)}
            />
          </LigneDepliable>

          <LigneDepliable {...groupe('pretes')} titre="Réponses prêtes" icone={<BookOpen {...I} />} apercu={apercu([...REPONSES_PRETES, ...REPONSES_PRETES_R2].map((r: any) => r.titre))} compte={REPONSES_PRETES.length + REPONSES_PRETES_R2.length}>
            <ReponsesPretes />
            {REPONSES_PRETES_R2.map((r: any) => (
              <ReponsePrete key={r.titre} r={r} />
            ))}
          </LigneDepliable>
        </Rubrique>
        {children}
      </div>
    </>
  );
}

/** Une scène : son problème, ce qu'on montre, la question à poser, son chrono et son avis en un clic. */
function Scene({ n, scene, reponses, noter, moi, maintenant }: { n: number; scene: any; reponses: any; noter: (cle: string, v: any) => void; moi: string | null; maintenant: number }) {
  const cle = CLE_R2.scene(scene.numero);
  const s: any = sceneDe(reponses, scene.numero);
  const secondes = tempsScene(s, maintenant);
  const longue = secondes != null && !s.avis && secondes > MINUTES_SCENE * 60;
  const poser = (avis: string) => noter(cle, avecAvis(reponses, scene.numero, avis, moi));
  const commencer = () => noter(cle, { ...s, debut: new Date().toISOString() });
  const noterNote = (texte: string) => {
    const suite = { ...s, note: texte };
    if (!texte) delete suite.note;
    noter(cle, Object.keys(suite).length ? suite : null);
  };
  return (
    <article className="flex flex-col gap-3 rounded-lg border p-3" aria-label={`Scène ${n} : ${scene.numero}`}>
      <header className="flex flex-wrap items-center gap-2">
        <Badge couleur={s.avis ? 'emeraude' : 'contour'}>Scène {n}</Badge>
        <span className="min-w-0 flex-1 font-medium text-sm">
          {scene.numero}
          {scene.probleme ? ` · ${typo(scene.probleme)}` : ''}
        </span>
        {scene.cout ? <span className="text-muted-foreground text-xs">{typo(scene.cout)}</span> : null}
        <span className={cx('text-xs tabular-nums', longue ? 'text-red-500' : 'text-muted-foreground')}>
          {secondes != null ? (
            chrono(secondes)
          ) : (
            <Bouton variante="link" taille="xs" className="h-auto px-0" onClick={commencer}>
              Commencer
            </Bouton>
          )}
        </span>
      </header>
      {scene.reponse ? (
        <p className="text-sm">
          <span className="font-medium">On montre · </span>
          {typo(scene.reponse.titre || '')}
          {scene.reponse.montre ? <span className="block text-muted-foreground text-xs">{typo(scene.reponse.montre)}</span> : null}
        </p>
      ) : (
        <Aide>Réponse pas encore retenue dans l’onglet Réponses.</Aide>
      )}
      {scene.reponse && !scene.construit ? <p className="text-amber-500 text-xs">Pas encore cochée « construite » dans sa démo.</p> : null}
      <Dit>{typo(QUESTION_SCENE)}</Dit>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={`Son avis sur ${scene.numero}`}>
        {AVIS.map((a: any) => (
          <Bouton key={a.cle} variante={s.avis === a.cle ? 'default' : 'outline'} taille="xs" aria-pressed={s.avis === a.cle} onClick={() => poser(a.cle)}>
            {a.libelle}
          </Bouton>
        ))}
        {s.minute != null ? (
          <span className="text-muted-foreground text-xs">
            {s.minute} min{s.par ? ` · ${s.par}` : ''}
          </span>
        ) : null}
      </div>
      <Zone valeur={s.note || ''} surChange={noterNote} placeholder="Ce qu’il en dit, avec ses mots" aria-label={`Ce qu’il dit de ${scene.numero}`} />
    </article>
  );
}
