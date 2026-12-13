/* eslint-disable @typescript-eslint/no-explicit-any -- les fiches poste, la mission et la synthèse n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Sur site » de la fiche client (#/clients/<id>?onglet=sur-site),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Une carte d'en-tête (l'audit, l'état d'enregistrement, Nouvelle fiche poste,
   Supprimer), trois chiffres clés, puis deux colonnes : à gauche la carte
   « L'audit » (la mission, la synthèse et le plan, les postes par pôle avec
   leur état, Problèmes relevés, Pièces) ; à droite la vue choisie : une vue
   de la mission (Mission.tsx), une vue de la synthèse (SyntheseAudit.tsx),
   les problèmes relevés ou la fiche d'entretien d'un poste.
   Règles et gestes repris de src/ecrans/SurSite.jsx : enregistrement 0,7 s
   après la dernière frappe, copie gardée sur ce Mac tant que la base n'a pas
   reçu la dernière version, la première note passe la fiche « En cours ».
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import {
  ArrowUpRight, Calendar, CalendarCheck, CircleCheck, CircleDot, Circle, Clock, Copy, FileText, Flag, Lightbulb, ListChecks, Play, Plus, RefreshCw, Repeat, Target, Trash2, Users, X,
} from 'lucide-react';
import { copier, dire as direMessage, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller } from '../../../lib/route.js';
import { aujourdHui, jourCourt } from '../../../lib/dates.js';
import {
  COLONNES_TACHE, DIT_STATUT, STATUTS_POSTE, ZONES_APRES, ZONES_AVANT, avancement, codeSuivant, enOrdre, lireContenu, nomPole, parPole, problemesEcrits, resume, texteFiche, texteSynthese,
  titrePoste, tousLesProblemes, DIT_JUGEMENT, JUGEMENTS, direRangement, marquerRangee,
} from '../../../lib/fiches-poste.js';
import { missionDuClient, lireMission, etatMission, constructeurDe, DEROULE, NOTES_APRES } from '../../../lib/missions-audit.js';
import { CLES_SYNTHESE, VUES_SYNTHESE, syntheseDuClient, lireSynthese, etatSynthese, heuresLisibles } from '../../../lib/synthese-audit.js';
import { dossiers, faitsDuDossier } from '../../../lib/parcours.js';
import { problemesDuCompteRendu } from '../../../lib/reponses.js';
import { VUES_MISSION, VueMissionEfferd as VueMission, vueParDefaut } from './Mission';
import { VueSynthese } from '../../../ecrans/SyntheseAudit.jsx';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, TABLEAU_RANGEE, classesBouton, cx } from '../ui';
import { Bascule, Bascules, ChiffreCle, ENTREE, I, Vide } from '../blocs';
import { Zone, typo } from './kit';

const ATTENTE = 700; // ms sans frappe avant d'enregistrer
const NOUVEL_ESSAI = 5000;
const SYNTHESE = 'problemes';
const EXEMPLES: Record<string, string> = { tache: 'Saisir les bons de livraison', frequence: 'Chaque jour', duree: '1 h', volume: '40 bons', outil: 'X3, Excel, papier' };
const chemin = (clientId: string, poste?: string | null) => `clients/${clientId}?onglet=sur-site${poste ? `&poste=${poste}` : ''}`;
const court = (texte: string, n = 30) => (texte.length > n ? `${texte.slice(0, n - 1).trimEnd()}…` : texte);
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const DIT_STATUTS = DIT_STATUT as Record<string, string>;
const ICONES_STATUT: Record<string, typeof Circle> = { a_voir: Circle, en_cours: CircleDot, faite: CircleCheck };
const ICONES_MISSION: Record<string, typeof Circle> = { journee: Clock, mission: Users, avant: Calendar, programme: ListChecks, boucles: Repeat, apres: Flag };
const ICONES_SYNTHESE: Record<string, typeof Circle> = { 'mise-en-commun': Target, circuits: RefreshCw, 'reponses-audit': Lightbulb, plan: CalendarCheck, document: FileText };

/** Une entrée de la carte « L'audit » : un lien du routeur, au dessin d'un bouton ghost de la référence. */
function Entree({ href, actif, icone, libelle, compte, titre }: { href: string; actif: boolean; icone?: ReactNode; libelle: string; compte?: ReactNode; titre?: string }) {
  return (
    <a href={`#/${href}`} aria-current={actif ? 'page' : undefined} aria-label={titre} className={classesBouton(actif ? 'secondary' : 'ghost', 'sm', 'w-full justify-start')}>
      {icone}
      <span className="min-w-0 flex-1 truncate text-left">{libelle}</span>
      {compte ? <span className="text-muted-foreground text-xs tabular-nums">{compte}</span> : null}
    </a>
  );
}
const Groupe = ({ titre, children }: { titre: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1 pt-2">
    <p className="px-2.5 text-muted-foreground text-xs">{titre}</p>
    {children}
  </div>
);

export function SurSiteEfferd({ client, fiches, choisi }: { client: any; fiches: any[]; choisi?: string | null }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const etatApp: any = useEtat();
  const mission = missionDuClient(etatApp.missions, client.id);
  // La synthèse et le plan (J+1 à J+5), et les problèmes du R1 qu'elle relie à ceux de l'audit.
  const syntheseAudit = syntheseDuClient(etatApp.syntheses, client.id);
  const crR1: any = (faitsDuDossier(client, dossiers(etatApp).get(client.id)) as any).cr;
  const r1 = crR1 ? problemesDuCompteRendu(crR1.contenu) : [];
  // L'état d'enregistrement de la fiche ouverte ; celui d'une fiche qu'on vient de quitter ne s'affiche plus.
  const [enregistrement, setEnregistrement] = useState<{ id: string | null; valeur: string }>({ id: null, valeur: 'repos' });
  const creer = async (pole?: string | null) => {
    const fiche: any = await tenter(() => depot.creerFichePoste({ client_id: client.id, pole: pole || null }));
    if (fiche?.id) aller(chemin(client.id, fiche.id));
  };

  if (!fiches.length && !mission) {
    return (
      <Vide
        icone={<Users {...I} />}
        titre="Aucun entretien prévu"
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Bouton variante="outline" taille="sm" onClick={() => tenter(() => depot.creerMission({ client_id: client.id, jours: 2 }), 'Mission créée')}>
              <Users {...I} data-icon="inline-start" />
              Préparer la mission
            </Bouton>
            <Bouton taille="sm" onClick={() => creer(null)}>
              <Plus {...I} data-icon="inline-start" />
              Nouvelle fiche poste
            </Bouton>
          </div>
        }
      >
        L&apos;audit sur site de {client.nom} se fait après la signature : une fiche par personne rencontrée. Créez les fiches avant de descendre, ou demandez à Claude : «&nbsp;prépare les fiches poste de {client.nom}&nbsp;».
      </Vide>
    );
  }

  const groupes: any[] = parPole(fiches);
  const synthese = choisi === SYNTHESE;
  // Sans fiche choisie, l'onglet s'ouvre sur la mission (Ma journée les jours sur place) ; une fiche inconnue mène à la première.
  const vue = (VUES_MISSION as string[]).includes(choisi as string) ? (choisi as string) : !choisi || !fiches.length ? vueParDefaut(mission) : null;
  const vueSyn = (CLES_SYNTHESE as string[]).includes(choisi as string) ? (choisi as string) : null;
  const fiche: any = synthese || vue || vueSyn ? null : enOrdre(fiches).find((f: any) => f.id === choisi) || enOrdre(fiches)[0];
  const ou: any = avancement(fiches);
  const etat = fiche && enregistrement.id === fiche.id ? enregistrement.valeur : 'repos';
  const DIT: Record<string, string> = {
    repos: fiche?.contenu_maj_le ? `Noté le ${jourCourt(fiche.contenu_maj_le).toLowerCase()}${fiche.contenu_par ? ` par ${fiche.contenu_par}` : ''}` : 'Rien de noté',
    attente: 'Enregistrement…',
    ecrit: 'Enregistré',
    erreur: 'Non enregistré : gardé sur ce Mac, nouvel essai…',
  };
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer cette fiche poste ?',
      texte: `« ${titrePoste(fiche)} » (${nomPole(fiche)}) : elle est retirée de l'audit, avec ce qui y est noté, et gardée en corbeille dans la base.`,
      faire: () => depot.supprimerFichePoste(fiche.id),
      fait: 'Fiche poste mise à la corbeille',
    });

  // La carte « L'audit » : les comptes de la mission et de la synthèse, comme leurs sommaires d'avant.
  const m: any = mission ? lireMission(mission) : null;
  const em: any = m ? etatMission(m, etatApp.fichesPoste.filter((f: any) => f.client_id === client.id && !f.supprime_le)) : null;
  const entreesMission: [string, string, string | null][] = [
    ['journee', 'Ma journée', m?.programme.length ? null : '—'],
    ['mission', 'Dates et équipe', em ? em.libelle : 'À préparer'],
    ['avant', 'Avant · J-10 à J-1', em ? `${em.avant.faites}/${em.avant.total}` : null],
    ['programme', 'Programme', m?.programme.length ? `${m.jours} j` : null],
    ['boucles', 'Boucles', m && !constructeurDe(m) ? 'sans constructeur' : null],
    ['apres', 'Après · J+1 à J+10', em ? `${em.apres.faites + em.fini.faites}/${em.apres.total + em.fini.total}` : null],
  ];
  const s: any = lireSynthese(syntheseAudit);
  const es: any = (etatSynthese as any)(s, { fiches, r1 });
  const compteSyn: Record<string, string | null> = {
    'mise-en-commun': s ? heuresLisibles(es.chiffrage.total) : null,
    circuits: s?.circuits.length ? String(s.circuits.length) : null,
    'reponses-audit': s?.problemes.length ? `${es.reponses.retenus}/${es.reponses.total}` : null,
    plan: s?.lots.length ? pluriel(s.lots.length, 'lot', 'lots') : null,
    document: s?.envoyee_le ? 'envoyé' : s?.validee_le ? 'validé' : s?.document ? 'à valider' : null,
  };
  const nPieces = etatApp.pieces.filter((p: any) => p.client_id === client.id).length;

  return (
    <section aria-label="Audit sur site" className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            Audit sur site
            <Indice
              libelle="À propos : Audit sur site"
              texte="Après la signature, une fiche par poste rencontré. Sur place, chaque entretien remplit la fiche de son poste ; tout s'enregistre seul. « Problèmes relevés » rassemble ceux de toutes les fiches : la matière de la synthèse."
            />
          </CarteTitre>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
            <Bouton variante="outline" taille="sm" onClick={() => creer(fiche?.pole)}>
              <Plus {...I} data-icon="inline-start" />
              Nouvelle fiche poste
            </Bouton>
            {fiche ? (
              <Bouton variante="ghost" taille="icon-sm" aria-label="Supprimer cette fiche poste" title="Supprimer cette fiche poste" onClick={supprimer}>
                <Trash2 {...I} />
              </Bouton>
            ) : null}
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-medium">Audit sur site · {client.nom}</p>
            <p className="text-muted-foreground text-xs">{typo(resume(fiches))}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge couleur="contour" titre="Entretiens faits">{`${ou.faites}/${ou.postes} faits`}</Badge>
            {fiche && (etat !== 'repos' || fiche.contenu_maj_le) ? (
              <span role="status">
                <Badge couleur={etat === 'erreur' ? 'rouge' : etat === 'ecrit' ? 'emeraude' : 'neutre'}>{DIT[etat]}</Badge>
              </span>
            ) : null}
          </div>
        </CarteContenu>
      </Carte>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChiffreCle titre="Entretiens" indice="Les fiches poste faites, sur toutes celles de l'audit." valeur={`${ou.faites}/${ou.postes}`} sous="faits" />
        <ChiffreCle titre="Problèmes relevés" indice="Les problèmes notés dans toutes les fiches poste." valeur={String(ou.problemes)} sous="dans les fiches" />
        <ChiffreCle titre="La mission" indice="Où en est la mission sur site." valeur={em ? em.libelle : '—'} sous={em?.prochaine ? `ensuite : ${em.prochaine.titre}` : m ? 'mission préparée' : 'à préparer'} />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Carte className="min-w-0">
          <CarteEntete>
            <CarteTitre>L&apos;audit</CarteTitre>
          </CarteEntete>
          <CarteContenu>
            <nav aria-label="Postes de l'audit" className="flex flex-col gap-1">
              <Groupe titre="La mission">
                {entreesMission.map(([cle, libelle, compte]) => {
                  const C = ICONES_MISSION[cle];
                  return <Entree key={cle} href={chemin(client.id, cle)} actif={vue === cle} icone={<C {...I} data-icon="inline-start" />} libelle={libelle} compte={compte} />;
                })}
              </Groupe>
              <Groupe titre="Synthèse et plan">
                {(VUES_SYNTHESE as any[]).map((x) => {
                  const C = ICONES_SYNTHESE[x.cle] || FileText;
                  return <Entree key={x.cle} href={chemin(client.id, x.cle)} actif={vueSyn === x.cle} icone={<C {...I} data-icon="inline-start" />} libelle={x.titre} compte={compteSyn[x.cle]} />;
                })}
              </Groupe>
              {groupes.map((g, i) => (
                <Groupe key={`${i}-${g.pole}`} titre={g.pole}>
                  {g.fiches.map((f: any) => {
                    const n = problemesEcrits(f.contenu).length;
                    const C = ICONES_STATUT[f.statut] || Circle;
                    return (
                      <Entree
                        key={f.id}
                        href={chemin(client.id, f.id)}
                        actif={fiche?.id === f.id}
                        icone={<C {...I} data-icon="inline-start" />}
                        libelle={court(titrePoste(f))}
                        compte={n > 0 ? String(n) : null}
                        titre={[titrePoste(f), DIT_STATUTS[f.statut]?.toLowerCase(), n ? pluriel(n, 'problème', 'problèmes') : null].filter(Boolean).join(', ')}
                      />
                    );
                  })}
                </Groupe>
              ))}
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2.5 pt-2 text-muted-foreground text-xs" aria-hidden="true">
                <span className="flex items-center gap-1">
                  <Circle {...I} className="size-3" /> prévu
                </span>
                <span className="flex items-center gap-1">
                  <CircleDot {...I} className="size-3" /> en cours
                </span>
                <span className="flex items-center gap-1">
                  <CircleCheck {...I} className="size-3" /> fait
                </span>
              </p>
              <div className="flex flex-col gap-1 pt-2">
                <Entree href={chemin(client.id, SYNTHESE)} actif={synthese} icone={<Target {...I} data-icon="inline-start" />} libelle="Problèmes relevés" compte={ou.problemes > 0 ? String(ou.problemes) : null} />
                <Entree href={`clients/${client.id}?onglet=pieces`} actif={false} icone={<ArrowUpRight {...I} data-icon="inline-start" />} libelle="Pièces" compte={nPieces > 0 ? String(nPieces) : null} />
              </div>
            </nav>
          </CarteContenu>
        </Carte>

        {/* La clé remet le défilement en haut quand on passe d'une fiche à l'autre. */}
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2" key={vue || vueSyn || (synthese ? SYNTHESE : fiche.id)}>
          {vue ? (
            <VueMission client={client} fiches={fiches} mission={mission} vue={vue} />
          ) : vueSyn ? (
            <VueSynthese client={client} fiches={fiches} synthese={syntheseAudit} r1={r1} vue={vueSyn} />
          ) : synthese ? (
            <Synthese client={client} fiches={fiches} />
          ) : (
            // La clé remet l'écran à neuf quand on passe d'une fiche à l'autre : chacune a son enregistrement.
            <EditeurPoste key={fiche.id} client={client} fiche={fiche} fiches={fiches} dire={(valeur) => setEnregistrement({ id: fiche.id, valeur })} />
          )}
        </div>
      </div>
    </section>
  );
}
export default SurSiteEfferd;

/** L'enregistrement d'une fiche : 0,7 s après la dernière frappe, une écriture à la fois, la dernière version gagne ; copie gardée sur ce Mac. */
function creerEnregistreur(ecrireEnBase: (v: any) => Promise<any>, dire: (e: string) => void, depart: any, cleLocale: string) {
  let derniere = depart;
  const garder = (v: any) => {
    try {
      if (cleLocale) localStorage.setItem(cleLocale, JSON.stringify({ a: Date.now(), v }));
    } catch {
      /* stockage refusé : la saisie reste en mémoire et repart seule, comme avant */
    }
  };
  const oublier = () => {
    try {
      if (cleLocale) localStorage.removeItem(cleLocale);
    } catch {
      /* rien à faire */
    }
  };
  let aEcrire = false;
  const abonnes = new Set<() => void>();
  const prevenir = () => abonnes.forEach((f) => f());
  let minuterie: any = null;
  let file: Promise<any> = Promise.resolve();
  const partir = (): Promise<any> => {
    clearTimeout(minuterie);
    minuterie = null;
    if (!aEcrire) return file;
    aEcrire = false;
    const instantane = derniere;
    file = file.then(async () => {
      try {
        await ecrireEnBase(instantane);
        if (!aEcrire) {
          dire('ecrit');
          oublier();
        }
      } catch {
        aEcrire = true;
        dire('erreur');
        clearTimeout(minuterie);
        minuterie = setTimeout(partir, NOUVEL_ESSAI);
      }
    });
    return file;
  };
  return {
    lire: () => derniere,
    abonner(f: () => void) {
      abonnes.add(f);
      return () => {
        abonnes.delete(f);
      };
    },
    partir,
    noter(suite: any) {
      derniere = suite;
      aEcrire = true;
      garder(suite);
      dire('attente');
      clearTimeout(minuterie);
      minuterie = setTimeout(partir, ATTENTE);
      prevenir();
    },
    /** La fiche relue depuis la base remplace celle de l'écran, sauf si une frappe d'ici attend encore de partir. */
    recevoir(recue: any) {
      if (aEcrire || JSON.stringify(recue) === JSON.stringify(derniere)) return;
      derniere = recue;
      prevenir();
    },
  };
}

/** La copie gardée sur ce Mac, si elle est plus récente que la dernière note en base et différente d'elle ; sinon elle s'efface. */
function repriseLocale(cle: string, fiche: any) {
  try {
    const garde = JSON.parse(localStorage.getItem(cle) || 'null');
    if (!garde?.v) return null;
    const enBase = fiche.contenu_maj_le ? Date.parse(fiche.contenu_maj_le) : 0;
    if (garde.a > enBase && JSON.stringify(garde.v) !== JSON.stringify(depuisBase(fiche))) return garde.v;
    localStorage.removeItem(cle);
  } catch {
    /* copie illisible : on garde la base */
  }
  return null;
}

/** Ce que l'écran édite d'une fiche : des textes pour les champs, jamais rien. */
const depuisBase = (f: any) => ({
  pole: f.pole ?? '',
  poste: f.poste ?? '',
  effectif: f.effectif ?? null,
  personne: f.personne ?? '',
  auditeur: f.auditeur ?? '',
  vu_le: f.vu_le ?? '',
  statut: f.statut || 'a_voir',
  contenu: lireContenu(f.contenu),
});
// Les textes partent tels qu'on les tape (une espace finale comprise) : la base rend la même chose, et la frappe n'est pas coupée.
const ouNul = (texte: string) => (texte.trim() ? texte : null);
const versBase = (v: any) => ({
  pole: ouNul(v.pole),
  poste: ouNul(v.poste),
  effectif: v.effectif,
  personne: ouNul(v.personne),
  auditeur: ouNul(v.auditeur),
  vu_le: v.vu_le || null,
  statut: v.statut,
  contenu: v.contenu,
});

/** Une partie de la fiche : son numéro, son titre, ce qu'on y note. */
function Etape({ n, titre, aide, compte, children }: { n: number; titre: string; aide?: string; compte?: string | null; children: ReactNode }) {
  return (
    <Carte className="min-w-0">
      <CarteEntete>
        <CarteTitre>
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums" aria-hidden="true">
            {n}
          </span>
          {typo(titre)}
          {compte ? <span className="text-muted-foreground">{compte}</span> : null}
        </CarteTitre>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-4">
        {aide ? <p className="text-muted-foreground text-xs">{typo(aide)}</p> : null}
        {children}
      </CarteContenu>
    </Carte>
  );
}

/** Le déroulé de l'entretien et son minuteur, gardé sur ce Mac. */
function DerouleEntretien({ fiche }: { fiche: any }) {
  const cle = `omega-entretien:${fiche.id}`;
  const lire = () => {
    try {
      return Number(localStorage.getItem(cle)) || null;
    } catch {
      return null;
    }
  };
  const ecrire = (valeur: string | null) => {
    try {
      if (valeur == null) localStorage.removeItem(cle);
      else localStorage.setItem(cle, valeur);
    } catch {
      /* le Mac refuse le stockage : rien de grave, le choix ne sera pas gardé */
    }
  };
  const [depart, setDepart] = useState<number | null>(lire);
  const [ouvert, setOuvert] = useState(Boolean(depart));
  const [maintenant, setMaintenant] = useState(() => Date.now());
  useEffect(() => {
    if (!depart) return undefined;
    const t = setInterval(() => setMaintenant(Date.now()), 1000);
    return () => clearInterval(t);
  }, [depart]);
  const demarrer = () => {
    const d = Date.now();
    ecrire(String(d));
    setDepart(d);
    setMaintenant(d);
    setOuvert(true);
  };
  const arreter = () => {
    ecrire(null);
    setDepart(null);
  };
  const ecoule = depart ? Math.max(0, Math.floor((maintenant - depart) / 1000)) : 0;
  const total = (DEROULE as any[]).reduce((s, x) => s + x.minutes, 0);
  const phases = (DEROULE as any[]).reduce((liste: any[], x) => {
    const de = liste.length ? liste[liste.length - 1].a : 0;
    return [...liste, { ...x, de, a: de + x.minutes * 60 }];
  }, []);
  const courante = depart ? phases.find((p) => ecoule >= p.de && ecoule < p.a) : null;
  const notes = depart && ecoule >= total * 60 && ecoule < (total + NOTES_APRES) * 60;
  const deux = (n: number) => String(n).padStart(2, '0');
  const horloge = `${deux(Math.floor(ecoule / 60))}:${deux(ecoule % 60)}`;
  const reste = courante ? Math.ceil((courante.a - ecoule) / 60) : notes ? Math.ceil(((total + NOTES_APRES) * 60 - ecoule) / 60) : 0;

  return (
    <Carte className="min-w-0">
      <CarteEntete className="flex-wrap gap-y-2">
        <CarteTitre>
          <Clock {...I} className="size-4" />
          Déroulé de l’entretien · {total} min
          {depart ? (
            <span className="text-muted-foreground tabular-nums">
              {horloge}
              {courante ? ` · ${courante.titre}, encore ${reste} min` : notes ? ` · Notes, encore ${reste} min` : ' · Fini'}
            </span>
          ) : null}
        </CarteTitre>
        <div className="flex shrink-0 gap-2">
          <Bouton variante="ghost" taille="sm" aria-expanded={ouvert} onClick={() => setOuvert((x) => !x)}>
            {ouvert ? 'Replier' : 'Voir le déroulé'}
          </Bouton>
          {depart ? (
            <Bouton variante="outline" taille="sm" onClick={arreter}>
              <X {...I} data-icon="inline-start" />
              Arrêter le minuteur
            </Bouton>
          ) : (
            <Bouton taille="sm" onClick={demarrer}>
              <Play {...I} data-icon="inline-start" />
              Démarrer l’entretien
            </Bouton>
          )}
        </div>
      </CarteEntete>
      {ouvert ? (
        <CarteContenu>
          <ol className="rounded-lg border bg-card">
            {[...phases, { titre: 'Finir ses notes', quoi: 'Seul, juste après : compléter la fiche avant l’entretien suivant.', minutes: NOTES_APRES, notes: true }].map((p: any) => {
              const enCours = p.notes ? notes : courante === p;
              const passee = !p.notes && depart && ecoule >= p.a;
              return (
                <li key={p.titre} className={cx(TABLEAU_RANGEE, 'flex gap-3 px-3 py-3 text-sm', enCours ? 'bg-muted' : null, passee ? 'text-muted-foreground' : null)}>
                  <span className="w-14 shrink-0 text-muted-foreground text-xs tabular-nums">{p.minutes} min</span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-medium">{typo(p.titre)}</span>
                    <span className="text-muted-foreground text-xs">{typo(p.quoi)}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

function EditeurPoste({ client, fiche, fiches, dire }: { client: any; fiche: any; fiches: any[]; dire: (e: string) => void }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const membre = (useEtat() as any).membre;
  const cleLocale = `omega-fiche-poste:${fiche.id}`;
  const [enregistreur] = useState(() => creerEnregistreur((v) => depot.noterFichePoste(fiche.id, versBase(v)), dire, depuisBase(fiche), cleLocale));
  const v = useSyncExternalStore(enregistreur.abonner, enregistreur.lire);

  // Une saisie gardée sur ce Mac et jamais arrivée en base (réseau coupé, app fermée) repart, sauf si la fiche a été notée depuis.
  useEffect(() => {
    const reprise = repriseLocale(cleLocale, fiche);
    if (!reprise) return;
    enregistreur.noter(reprise);
    direMessage('Notes reprises de ce Mac : elles n’étaient pas encore enregistrées.');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule fois, à l'ouverture de la fiche
  }, []);
  // Un autre membre a noté, puis « Actualiser », ou Claude a complété la fiche : sa version arrive par la base.
  useEffect(() => {
    enregistreur.recevoir(depuisBase(fiche));
  }, [fiche, enregistreur]);
  // On quitte la fiche, l'onglet ou l'app : ce qui n'est pas encore parti part tout de suite.
  useEffect(() => {
    const partir = () => enregistreur.partir();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, [enregistreur]);

  const changer = (champs: any) => enregistreur.noter({ ...enregistreur.lire(), ...champs });
  /** La première note écrite fait passer la fiche « En cours » et la signe. Ajouter ou retirer une ligne vide n'est pas une note. */
  const changerContenu = (modifier: (c: any) => any, note = true) => {
    const courant = enregistreur.lire();
    const contenu = modifier({ ...courant.contenu });
    if (!note || courant.statut !== 'a_voir') return changer({ contenu });
    changer({ contenu, statut: 'en_cours', auditeur: courant.auditeur.trim() ? courant.auditeur : membre?.nom || '', vu_le: courant.vu_le || aujourdHui() });
  };
  const changerTexte = (cle: string, texte: string) => changerContenu((c) => ({ ...c, [cle]: texte }));
  const changerLigne = (liste: string, i: number, cle: string, texte: any) => changerContenu((c) => ({ ...c, [liste]: c[liste].map((x: any, j: number) => (j === i ? { ...x, [cle]: texte } : x)) }));
  const retirerLigne = (liste: string, i: number) => changerContenu((c) => ({ ...c, [liste]: c[liste].filter((_: any, j: number) => j !== i) }), false);
  const ajouterTache = () => changerContenu((c) => ({ ...c, taches: [...c.taches, Object.fromEntries((COLONNES_TACHE as [string, string][]).map(([cle]) => [cle, '']))] }), false);
  const ajouterProbleme = () =>
    changerContenu((c) => {
      // Le code se calcule sur toutes les fiches du client, celle-ci telle qu'elle est à l'écran.
      const toutes = fiches.map((f) => (f.id === fiche.id ? { ...f, pole: v.pole, contenu: c } : f));
      return { ...c, problemes: [...c.problemes, { code: codeSuivant(toutes, v.pole), texte: '', temps: '' }] };
    }, false);
  const retirerProbleme = (i: number) => {
    const p = v.contenu.problemes[i];
    if (!p.texte.trim()) return retirerLigne('problemes', i);
    ui.confirmer({
      titre: `Retirer ${p.code || 'ce problème'} ?`,
      texte: `« ${court(p.texte.trim(), 120)} » est retiré de cette fiche poste.`,
      libelle: 'Retirer',
      faire: () => retirerLigne('problemes', i),
      fait: 'Problème retiré',
    });
  };

  const c = v.contenu;
  const poles = [...new Set(fiches.map((f) => (f.pole || '').trim()).filter(Boolean))];
  const idListe = `eq-site-poles-${client.id}`;
  const champ = (cle: string, libelle: string, autres: any = {}) => (
    <label className="flex flex-col gap-1.5">
      <span className="font-medium text-sm">{libelle}</span>
      <input className={ENTREE} value={v[cle]} onChange={(e) => changer({ [cle]: e.target.value })} {...autres} />
    </label>
  );
  const zone = ([cle, titre, aide]: string[]) => (
    <label key={cle} className="flex flex-col gap-1.5">
      <span className="font-medium text-sm">{typo(titre)}</span>
      <span className="text-muted-foreground text-xs">{typo(aide)}</span>
      <Zone valeur={c[cle]} surChange={(texte) => changerTexte(cle, texte)} />
    </label>
  );
  const nbTaches = c.taches.filter((t: any) => t.tache.trim()).length;
  const nbProblemes = c.problemes.filter((p: any) => p.texte.trim()).length;

  return (
    <>
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>{nomPole({ pole: v.pole })}</CarteTitre>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Bascules libelle="Où en est l'entretien">
              {(STATUTS_POSTE as [string, string][]).map(([cle, libelle]) => (
                <Bascule key={cle} actif={v.statut === cle} libelle={libelle} onClick={() => changer(cle === 'faite' ? { statut: cle, contenu: marquerRangee(v.contenu, membre?.nom) } : { statut: cle })}>
                  {libelle}
                </Bascule>
              ))}
            </Bascules>
            <Bouton variante="outline" taille="sm" onClick={() => copier(texteFiche({ ...fiche, ...versBase(v) }, client))}>
              <Copy {...I} data-icon="inline-start" />
              Copier la fiche
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-1">
          <p className="font-medium text-lg">{typo(titrePoste({ poste: v.poste }))}</p>
          <p className="text-muted-foreground text-sm">Un entretien d&apos;environ 45 minutes avec une personne à ce poste. Remplissez les cinq parties dans l&apos;ordre : tout s&apos;enregistre seul.</p>
          <p className="text-muted-foreground text-xs">{direRangement({ ...fiche, ...versBase(v) })}</p>
        </CarteContenu>
      </Carte>

      <DerouleEntretien fiche={fiche} />

      <Etape n={1} titre="Qui on rencontre" aide="Le poste, la personne interrogée, qui mène l’entretien.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {champ('pole', 'Pôle', { list: idListe, placeholder: 'Atelier, Comptabilité…' })}
          {champ('poste', 'Poste', { placeholder: 'Chef d’atelier' })}
          {champ('personne', 'Personne rencontrée', { placeholder: 'Prénom, nom' })}
          <label className="flex flex-col gap-1.5">
            <span className="font-medium text-sm">Personnes à ce poste</span>
            <input
              className={ENTREE}
              type="number"
              min="1"
              inputMode="numeric"
              placeholder="Combien ?"
              value={v.effectif ?? ''}
              onChange={(e) => {
                const n = Number.parseInt(e.target.value, 10);
                changer({ effectif: Number.isFinite(n) && n > 0 ? n : null });
              }}
            />
          </label>
          {champ('auditeur', 'Auditeur', { placeholder: membre?.nom || 'Qui mène l’entretien' })}
          {champ('vu_le', 'Date de l’entretien', { type: 'date' })}
        </div>
        <datalist id={idListe}>
          {poles.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
      </Etape>

      <Etape n={2} titre="Ce qu’il fait" aide="Une ligne par tâche : à quelle fréquence, combien de temps, en quel volume, avec quel outil." compte={nbTaches ? pluriel(nbTaches, 'tâche', 'tâches') : null}>
        {c.taches.length > 0 ? (
          <ul role="table" aria-label="Tâches du poste" className="rounded-lg border bg-card">
            {c.taches.map((t: any, i: number) => (
              <li key={i} role="row" className={cx(TABLEAU_RANGEE, 'flex flex-col gap-3 p-3')}>
                <div className="flex items-center gap-2">
                  <span className="flex-1 text-muted-foreground text-xs">Tâche {i + 1}</span>
                  <Bascules libelle={`Demande du jugement d’une personne, tâche ${i + 1}`}>
                    {(JUGEMENTS as [string, string][]).map(([cle, libelle]) => (
                      <Bascule key={cle} actif={t.jugement === cle} libelle={libelle} titre={(DIT_JUGEMENT as any)[cle]} onClick={() => changerLigne('taches', i, 'jugement', t.jugement === cle ? '' : cle)}>
                        {libelle}
                      </Bascule>
                    ))}
                  </Bascules>
                  <Bouton variante="ghost" taille="icon-sm" aria-label={`Retirer la tâche ${i + 1}`} onClick={() => retirerLigne('taches', i)}>
                    <X {...I} />
                  </Bouton>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {(COLONNES_TACHE as [string, string][]).map(([cle, libelle]) => (
                    <input key={cle} role="cell" className={ENTREE} value={t[cle]} placeholder={i === 0 ? EXEMPLES[cle] : libelle} aria-label={`${libelle}, tâche ${i + 1}`} onChange={(e) => changerLigne('taches', i, cle, e.target.value)} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
        <Bouton variante="outline" taille="sm" className="self-start" onClick={ajouterTache}>
          <Plus {...I} data-icon="inline-start" />
          Ajouter une tâche
        </Bouton>
        <p className="text-muted-foreground text-xs">Jugement : la tâche demande-t-elle le jugement d’une personne ? Oui : la validation humaine se posera là. Non : le logiciel peut la faire.</p>
      </Etape>

      <Etape n={3} titre="Ce qui coince" aide="Ce qu’il voit tous les jours, avec ses mots.">
        {(ZONES_AVANT as string[][]).map(zone)}
      </Etape>

      <Etape n={4} titre="Ses problèmes" aide="Un problème par ligne, avec le temps qu’il fait perdre chaque mois. Le code (ATE-1, COM-2…) suit le pôle et ne change plus." compte={nbProblemes ? pluriel(nbProblemes, 'problème', 'problèmes') : null}>
        {c.problemes.length > 0 ? (
          <ul className="rounded-lg border bg-card">
            {c.problemes.map((p: any, i: number) => (
              <li key={p.code || i} className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 p-3 sm:flex-row sm:items-start')}>
                <span className="w-16 shrink-0 pt-2 font-mono text-xs">{p.code || '—'}</span>
                <Zone className="flex-1" valeur={p.texte} surChange={(texte) => changerLigne('problemes', i, 'texte', texte)} placeholder="Ce qui ne va pas, avec ses mots" aria-label={`Problème ${p.code}`} />
                <input className={cx(ENTREE, 'sm:w-36')} value={p.temps} placeholder="Temps perdu par mois" aria-label={`Temps perdu par mois, ${p.code}`} onChange={(e) => changerLigne('problemes', i, 'temps', e.target.value)} />
                <Bouton variante="ghost" taille="icon-sm" aria-label={`Retirer ${p.code || 'ce problème'}`} onClick={() => retirerProbleme(i)}>
                  <X {...I} />
                </Bouton>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="flex flex-wrap items-center gap-3">
          <Bouton variante="outline" taille="sm" onClick={ajouterProbleme} disabled={!v.pole.trim()}>
            <Plus {...I} data-icon="inline-start" />
            Ajouter un problème
          </Bouton>
          {!v.pole.trim() ? <span className="text-muted-foreground text-xs">Remplissez d&apos;abord le pôle, en 1 : il donne le code du problème.</span> : null}
        </div>
        <div className="flex flex-col gap-1 pt-2">
          <span className="font-medium text-sm">Hors du périmètre signé</span>
          <span className="text-muted-foreground text-xs">Ce qu’on a vu qui sort de ce que le client a signé, avec le temps que ça lui fait perdre chaque mois : les prochains modules.</span>
        </div>
        {c.hors_perimetre.length > 0 ? (
          <ul className="rounded-lg border bg-card">
            {c.hors_perimetre.map((h: any, i: number) => (
              <li key={h.id || i} className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 p-3 sm:flex-row sm:items-start')}>
                <span className="w-16 shrink-0 pt-2 font-mono text-xs">{`H${i + 1}`}</span>
                <Zone className="flex-1" valeur={h.texte} surChange={(texte) => changerLigne('hors_perimetre', i, 'texte', texte)} placeholder="Ce qui sort du périmètre, avec ses mots" aria-label={`Hors du périmètre ${i + 1}`} />
                <input className={cx(ENTREE, 'sm:w-36')} inputMode="decimal" value={h.heures_mois ?? ''} placeholder="Heures / mois" aria-label={`Heures perdues par mois, hors du périmètre ${i + 1}`} onChange={(e) => changerLigne('hors_perimetre', i, 'heures_mois', e.target.value)} />
                <Bouton variante="ghost" taille="icon-sm" aria-label={`Retirer le hors périmètre ${i + 1}`} onClick={() => retirerLigne('hors_perimetre', i)}>
                  <X {...I} />
                </Bouton>
              </li>
            ))}
          </ul>
        ) : null}
        <Bouton
          variante="outline"
          taille="sm"
          className="self-start"
          onClick={() => changerContenu((x) => ({ ...x, hors_perimetre: [...x.hors_perimetre, { id: crypto.randomUUID(), texte: '', heures_mois: null }] }), false)}
        >
          <Plus {...I} data-icon="inline-start" />
          Ajouter un hors périmètre
        </Bouton>
      </Etape>

      <Etape n={5} titre="Pour la suite" aide="Ce qui ne doit pas sortir, ses idées, ce qu’il faut lui redemander.">
        {(ZONES_APRES as string[][]).map(zone)}
      </Etape>

      <p className="text-muted-foreground text-xs">
        {typo(
          [
            [fiche.source === 'claude' ? 'Préparée par Claude' : fiche.auteur ? `Créée par ${fiche.auteur}` : 'Créée', fiche.cree_le && `le ${jourCourt(fiche.cree_le).toLowerCase()}`].filter(Boolean).join(' '),
            fiche.sources && `d’après : ${fiche.sources.replace(/\.\s*$/, '')}`,
          ]
            .filter(Boolean)
            .join(', ')
            .replace(/\.?$/, '.'),
        )}
      </p>
    </>
  );
}

/** Tous les problèmes relevés, pôle par pôle : ce que l'audit a trouvé, et ce qui reste à voir. */
function Synthese({ client, fiches }: { client: any; fiches: any[] }) {
  return (
    <>
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>Problèmes relevés</CarteTitre>
          <Bouton variante="outline" taille="sm" onClick={() => copier(texteSynthese(fiches, client))}>
            <Copy {...I} data-icon="inline-start" />
            Copier la synthèse
          </Bouton>
        </CarteEntete>
        <CarteContenu>
          <p className="text-muted-foreground text-sm">Tous les problèmes notés dans les fiches, pôle par pôle : la matière du compte rendu d&apos;audit. Cliquez sur un poste pour ouvrir sa fiche.</p>
        </CarteContenu>
      </Carte>
      {(parPole(fiches) as any[]).map((g, i) => {
        const problemes: any[] = tousLesProblemes(g.fiches);
        const faites = g.fiches.filter((f: any) => f.statut === 'faite').length;
        return (
          <Carte key={`${i}-${g.pole}`} className="min-w-0">
            <CarteEntete>
              <CarteTitre>
                {g.pole}
                <span className="text-muted-foreground">
                  {pluriel(g.fiches.length, 'entretien', 'entretiens')} · {faites ? pluriel(faites, 'fait', 'faits') : 'aucun fait'}
                </span>
              </CarteTitre>
            </CarteEntete>
            <CarteContenu className="flex flex-col gap-4">
              <ul className="flex flex-col gap-1">
                {g.fiches.map((f: any) => {
                  const C = ICONES_STATUT[f.statut] || Circle;
                  return (
                    <li key={f.id} className="flex flex-wrap items-center gap-2 text-sm">
                      <C {...I} className="size-4 text-muted-foreground" />
                      <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/${chemin(client.id, f.id)}`}>
                        {titrePoste(f)}
                      </Bouton>
                      <span className="text-muted-foreground text-xs">{[f.effectif && `${f.effectif} pers.`, f.personne, DIT_STATUTS[f.statut]].filter(Boolean).join(' · ')}</span>
                    </li>
                  );
                })}
              </ul>
              {problemes.length > 0 ? (
                <ul className="rounded-lg border bg-card">
                  {problemes.map((p, j) => (
                    <li key={j} className={cx(TABLEAU_RANGEE, 'flex flex-col gap-1 px-3 py-3 text-sm sm:flex-row sm:items-start sm:gap-3')}>
                      <span className="w-16 shrink-0 font-mono text-xs">{p.code}</span>
                      <span className="min-w-0 flex-1 text-pretty">{typo(p.texte.trim())}</span>
                      <span className="shrink-0 text-muted-foreground text-xs">{[p.temps.trim(), p.poste].filter(Boolean).join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground text-sm">Aucun problème relevé dans ce pôle pour l&apos;instant.</p>
              )}
            </CarteContenu>
          </Carte>
        );
      })}
    </>
  );
}
