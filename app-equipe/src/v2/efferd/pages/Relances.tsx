/* eslint-disable @typescript-eslint/no-explicit-any -- les relances viennent de l'état de l'app (src/donnees/depot.js) et de src/lib : des données sans types, comme dans la page d'avant. */
/* Les relances, refaites sur les composants de la référence (efferd dashboard-12, shadcn « nova »), 13/12/2026.

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ». La page reprend la
   composition de la référence : trois chiffres clés, les onglets « line », puis une carte qui porte le tableau des
   relances au gabarit « At-risk deals » ; le détail d'une relance s'ouvre dans la Sheet de droite, la confirmation dans
   la Dialog. Le fonctionnement est celui de src/v2/daliro/RelancesEquipe.tsx, recopié sans rien retirer : les relances
   que Claude prépare chaque matin (src/lib/relances.js), les vues « À faire » et « Tous », le filtre par client et par
   semaine, le regroupement par semaine ou par client, la sélection (« Noter faites », « Copier »), le clavier (↑ ↓,
   Échap) et les gestes de l'écran Relances : ouvrir le message prêt dans WhatsApp ou dans Mail, appeler, ouvrir la
   fiche, « Fait », « Écarter », « Remettre à faire ». Rien ne part d'ici : le message s'ouvre, la personne l'envoie. */
import { useCallback, useEffect, useRef, useState, type MouseEvent as SourisReact, type ReactNode } from 'react';
import { BellRing, CalendarRange, Copy, EllipsisVertical, ExternalLink, ListFilter, Mail, MessageCircle, Phone, SlidersHorizontal, Users } from 'lucide-react';
import Link, { naviguer, versAncre } from '../../lien';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller, useRoute } from '../../../lib/route.js';
import { aujourdHui, cleJour, ecartJours, jourCourt, versDate } from '../../../lib/dates.js';
import { MOTIFS, commentRelance, relancesAffichees } from '../../../lib/relances.js';
import { copier, dire, tenter } from '../../../coquille/Communs.jsx';
import { useGoogle } from '../../../google/lien.js';
import { numeroWhatsApp, ouvrirConversation, useWhatsApp } from '../../../whatsapp/lien.js';
import { Deroulant, type SectionMenu } from '../menus';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Case, Indice, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, classesBouton, cx, useLg, type TeinteBadge } from '../ui';
import { Alerte, BarreSelection, ChiffreCle, Feuille, Fenetre, I, OngletsLigne, Page, Proprietes, Puce, Section, Tableau, TitreGroupe, Vide } from '../blocs';

const CHEMIN = '/relances';

type Vue = 'a_faire' | 'tous';
type Groupement = 'semaine' | 'client';
type Relance = any;
type Tache = {
  cle: string;
  relance: Relance;
  fiche: any | null;
  statut: 'a_valider' | 'faite' | 'ecartee';
  aFaire: boolean;
  client: { id: string; nom: string };
  ref: string;
  titre: string;
  /* AAAA-MM-JJ, pour le tri */
  quand: string;
  enRetard: boolean;
  retard: number;
  qui: string | null;
  dateLigne: string;
};

const isoLocal = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const jourMois = (iso: string) => `${Number(iso.slice(8, 10))} ${MOIS_COURTS[Number(iso.slice(5, 7)) - 1]}`;
const decaler = (iso: string, n: number) => isoLocal(Date.parse(`${iso}T12:00:00`) + n * 86_400_000);
const lundiDe = (iso: string) => decaler(iso, -((new Date(`${iso}T12:00:00`).getDay() + 6) % 7));
function numeroSemaine(iso: string): number {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const premier = new Date(d.getFullYear(), 0, 4, 12);
  return 1 + Math.round(((d.getTime() - premier.getTime()) / 86_400_000 - 3 + ((premier.getDay() + 6) % 7)) / 7);
}

/* la priorité : le retard d'abord, puis le palier de la relance (J+14, J+7, J+3), comme l'écran Relances (TON_PALIER) ;
   sa teinte est celle des badges d'état de la référence */
type Priorite = { rang: number; libelle: string; teinte: TeinteBadge };
function prioriteDe(x: Tache): Priorite {
  if (x.enRetard) return { rang: 0, libelle: 'Urgente', teinte: 'rouge' };
  if (x.relance.palier === 'J+14') return { rang: 1, libelle: 'Haute', teinte: 'ambre' };
  if (x.relance.palier === 'J+7') return { rang: 2, libelle: 'Moyenne', teinte: 'neutre' };
  if (x.relance.palier === 'J+3') return { rang: 3, libelle: 'Basse', teinte: 'contour' };
  return { rang: 4, libelle: 'Sans priorité', teinte: 'contour' };
}
/* l'état : à faire, faite, écartée */
const etatDe = (x: Tache): { libelle: string; teinte: TeinteBadge } =>
  x.statut === 'faite' ? { libelle: 'Faite', teinte: 'emeraude' } : x.statut === 'ecartee' ? { libelle: 'Écartée', teinte: 'contour' } : { libelle: 'À faire', teinte: 'neutre' };
/* la nature : le motif de la relance */
const natureDe = (x: Tache): string => (MOTIFS as Record<string, string>)[x.relance.motif] ?? x.relance.motif;
/* l'icône du canal */
function IconeCanal({ canal }: { canal: string }) {
  if (canal === 'mail') return <Mail {...I} width={14} height={14} className="shrink-0" />;
  if (canal === 'telephone') return <Phone {...I} width={14} height={14} className="shrink-0" />;
  return <MessageCircle {...I} width={14} height={14} className="shrink-0" />;
}

/* une relance de l'app → une ligne du tableau */
function tacheDe(r: Relance, fiche: any | null, jour: string): Tache {
  const nom = fiche?.nom || 'Fiche introuvable';
  /* comme l'écran Relances : les jours de retard de l'action relancée */
  const retard = r.motif === 'action_en_retard' && r.action_le ? -ecartJours(r.action_le, versDate(jour)) : 0;
  const statut = r.statut === 'faite' ? 'faite' : r.statut === 'ecartee' ? 'ecartee' : 'a_valider';
  const quand = statut === 'faite' && r.faite_le ? cleJour(new Date(r.faite_le)) : statut === 'ecartee' && r.ecartee_le ? cleJour(new Date(r.ecartee_le)) : r.motif === 'action_en_retard' && r.action_le ? r.action_le : r.jour;
  const dateLigne =
    statut === 'faite'
      ? `Faite ${jourCourt(new Date(r.faite_le)).toLowerCase()}${r.faite_par ? ` par ${r.faite_par}` : ''}`
      : statut === 'ecartee'
        ? `Écartée ${jourCourt(new Date(r.ecartee_le)).toLowerCase()}${r.ecartee_par ? ` par ${r.ecartee_par}` : ''}`
        : retard > 0
          ? `Action prévue ${jourCourt(r.action_le).toLowerCase()} · ${retard} j de retard`
          : `Préparée ${jourCourt(r.jour).toLowerCase()}`;
  return {
    cle: r.id,
    relance: r,
    fiche,
    statut,
    aFaire: statut === 'a_valider',
    client: { id: r.client_id, nom },
    ref: r.palier || '',
    titre: nom,
    quand,
    enRetard: statut === 'a_valider' && retard > 0,
    retard,
    qui: r.pour || null,
    dateLigne,
  };
}

/* l'adresse de la page, l'ancre de l'app (#/relances?…) */
function useParams() {
  useRoute();
  return new URLSearchParams(location.hash.split('?')[1] || '');
}
/* la même ancre sans nouvelle entrée d'historique (src/lib/route.js écoute hashchange) */
function remplacer(href: string) {
  history.replaceState(history.state, '', versAncre(href));
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

/* ——— le détail d'une relance, dans la Sheet : ce qu'il faut faire, le message prêt, les repères, puis les gestes de
   l'écran Relances (le geste principal, « Fait », « Ouvrir la fiche », « Écarter » ou « Remettre à faire ») ——— */
function FeuilleRelance({
  tache: x,
  position,
  precedente,
  suivante,
  occupe,
  faire,
  fermer,
}: {
  tache: Tache;
  position: string | null;
  precedente: (() => void) | null;
  suivante: (() => void) | null;
  occupe: boolean;
  faire: (ecrire: () => Promise<unknown>, reussite: string, suivante: boolean) => void;
  fermer: () => void;
}) {
  const depot: any = useDepot();
  const google: any = useGoogle();
  const wa: any = useWhatsApp();
  const r = x.relance;
  const fiche = x.fiche;
  const et = etatDe(x);
  const copie = async (pourquoi: string) => {
    await copier(r.texte || '');
    dire(`${pourquoi} Le texte est copié : collez-le où vous voulez l'envoyer.`);
  };
  /* le geste principal, celui de l'écran Relances (GestePrincipal) : ouvrir le message prêt, appeler, ou ouvrir la fiche */
  const principal = (() => {
    if (r.geste === 'message' && r.canal === 'whatsapp') {
      const numero = numeroWhatsApp(fiche?.telephone);
      const ouvrir = async () => {
        if (!wa.disponible || !numero) return copie(!numero ? "La fiche n'a plus de numéro lisible." : "WhatsApp s'ouvre dans l'app Mac.");
        try {
          await ouvrirConversation(numero, r.texte || '');
          aller('whatsapp');
        } catch (e: any) {
          dire(e.message, { erreur: true });
        }
      };
      return (
        <Bouton key="principal" taille="sm" disabled={occupe} onClick={() => void ouvrir()}>
          <MessageCircle {...I} data-icon="inline-start" />
          Ouvrir dans WhatsApp
        </Bouton>
      );
    }
    if (r.geste === 'message' && r.canal === 'mail') {
      const ecrire = () => {
        if (!fiche?.email) return void copie("La fiche n'a plus d'adresse e-mail.");
        if (!google.relie || !google.mail || !google.envoi) return void copie("L'envoi de mails depuis l'app n'est pas autorisé (page Mail).");
        aller(`mail?boite=recus&relance=${r.id}`);
      };
      return (
        <Bouton key="principal" taille="sm" disabled={occupe} onClick={ecrire}>
          <Mail {...I} data-icon="inline-start" />
          Écrire le mail
        </Bouton>
      );
    }
    if (r.geste === 'appel' && fiche?.telephone) {
      return (
        <a key="principal" data-slot="button" className={classesBouton('default', 'sm')} href={`tel:${fiche.telephone.replace(/[^\d+]/g, '')}`}>
          <Phone {...I} data-icon="inline-start" />
          Appeler · {fiche.telephone}
        </a>
      );
    }
    return null;
  })();
  const ouvrirFiche = (
    <Bouton key="fiche" variante={principal ? 'outline' : 'default'} taille="sm" onClick={() => aller(`clients/${r.client_id}`)}>
      Ouvrir la fiche
    </Bouton>
  );
  const gestes: ReactNode[] =
    x.statut === 'a_valider'
      ? [
          principal,
          !principal ? ouvrirFiche : null,
          <Bouton key="fait" variante="outline" taille="sm" disabled={occupe} onClick={() => faire(() => depot.faireRelance(r.id), 'Relance faite : notée dans le suivi de la fiche', true)}>
            Fait
          </Bouton>,
          principal ? ouvrirFiche : null,
          <Bouton key="ecarter" variante="outline" taille="sm" disabled={occupe} onClick={() => faire(() => depot.ecarterRelance(r.id), 'Relance écartée', true)}>
            Écarter
          </Bouton>,
        ]
      : x.statut === 'ecartee'
        ? [
            <Bouton key="remettre" taille="sm" disabled={occupe} onClick={() => faire(() => depot.ecarterRelance(r.id, false), 'Relance remise à faire', false)}>
              Remettre à faire
            </Bouton>,
            ouvrirFiche,
          ]
        : [ouvrirFiche];
  const prio = prioriteDe(x);
  return (
    <Feuille
      libelle={`Relance : ${x.titre}`}
      marque={
        <span className="flex items-center gap-1">
          <Badge couleur={et.teinte}>{et.libelle}</Badge>
          <Badge couleur={prio.teinte}>{prio.libelle}</Badge>
        </span>
      }
      titre={x.titre}
      description={`Relance · ${natureDe(x)}${r.palier ? ` · ${r.palier}` : ''}`}
      position={position}
      precedente={precedente}
      suivante={suivante}
      fermer={fermer}
      pied={
        <>
          {gestes}
        </>
      }
    >
      <Section titre="Échéance">
        <p className={cx('font-medium', x.enRetard && 'text-red-500')}>{x.dateLigne}</p>
      </Section>
      {x.statut === 'faite' ? (
        <div className="py-4">
          <Alerte titre="Relance faite">Elle est notée dans le suivi de la fiche.</Alerte>
        </div>
      ) : null}
      <Section titre="Pourquoi relancer">
        <p style={{ whiteSpace: 'pre-wrap' }}>{r.pourquoi}</p>
      </Section>
      {r.texte ? (
        <Section titre={r.canal === 'mail' ? 'Le mail prêt' : 'Le message prêt'}>
          <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3">
            {r.objet ? <p className="font-medium">{r.objet}</p> : null}
            <p style={{ whiteSpace: 'pre-wrap' }}>{r.texte}</p>
          </div>
        </Section>
      ) : null}
      <Section titre="Repères">
        <Proprietes
          lignes={[
            ['Client', x.client.nom],
            ...(x.qui ? ([['Pour', x.qui]] as [ReactNode, ReactNode][]) : []),
            ['Geste', commentRelance(r)],
            ...(r.action ? ([['Action relancée', r.action_le ? `${r.action} · ${jourCourt(r.action_le)}` : r.action]] as [ReactNode, ReactNode][]) : []),
            ...(r.suite ? ([['Ensuite', r.suite_le ? `${r.suite} · ${jourCourt(r.suite_le)}` : r.suite]] as [ReactNode, ReactNode][]) : []),
            ['Priorité', prio.libelle],
          ]}
        />
      </Section>
    </Feuille>
  );
}

const VUES: { cle: Vue; libelle: string }[] = [
  { cle: 'a_faire', libelle: 'À faire' },
  { cle: 'tous', libelle: 'Tous' },
];

type Groupe = { cle: string; libelle: string; dates?: string; taches: Tache[] };

/* la grille du tableau : case, client, relance, priorité, quand, état, menu */
const GRILLE = { gridTemplateColumns: '1rem minmax(10rem,1fr) minmax(0,1.5fr) 6.5rem 8.5rem 5.5rem 2rem' };

export function RelancesEfferd() {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const lg = useLg();
  /* la sélection (cases à cocher) et la barre d'actions groupées */
  const [choisies, setChoisies] = useState<Set<string>>(() => new Set());
  const [confirmerFaits, setConfirmerFaits] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreurFenetre, setErreurFenetre] = useState<string | null>(null);
  const [gesteEnCours, setGesteEnCours] = useState(false);
  const params = useParams();
  const jour = aujourdHui();
  const listeRef = useRef<HTMLDivElement>(null);
  const [replies, setReplies] = useState<Set<string>>(() => new Set());

  const vue: Vue = params.get('vue') === 'tous' ? 'tous' : 'a_faire';
  const groupement: Groupement = params.get('tri') === 'client' ? 'client' : 'semaine';
  const filtreClient = params.get('client');
  const cleParam = params.get('tache');
  const semaineFiltre = params.get('semaine');

  /* les relances de l'app : celles à faire du dernier jour préparé, et ce qui a été fait ou écarté aujourd'hui */
  const parId = new Map<string, any>((etat.clients || []).map((c: any) => [c.id, c]));
  const { jour: prepareLe, aFaire, faites, ecartees } = relancesAffichees(etat.relances || [], jour);
  const toutes: Tache[] = [...aFaire, ...faites, ...ecartees].map((r: Relance) => tacheDe(r, parId.get(r.client_id) || null, jour));
  const visibles = toutes
    .filter((x) => (vue === 'tous' ? true : x.aFaire))
    .filter((x) => !filtreClient || x.client.id === filtreClient)
    .filter((x) => !semaineFiltre || lundiDe(x.quand) === semaineFiltre)
    .sort((a, b) => Number(b.aFaire) - Number(a.aFaire) || prioriteDe(a).rang - prioriteDe(b).rang || a.quand.localeCompare(b.quand) || a.titre.localeCompare(b.titre, 'fr'));

  /* les groupes : en retard, puis les semaines, ou un groupe par client */
  const groupes: Groupe[] = (() => {
    if (groupement === 'client') {
      const parClient = new Map<string, Tache[]>();
      for (const x of visibles) parClient.set(x.client.id, [...(parClient.get(x.client.id) ?? []), x]);
      return [...parClient.values()].sort((a, b) => a[0].client.nom.localeCompare(b[0].client.nom, 'fr')).map((ts) => ({ cle: ts[0].client.id, libelle: ts[0].client.nom, taches: ts }));
    }
    const lundi = lundiDe(jour);
    const dimanche = decaler(lundi, 6);
    const dimancheSuivant = decaler(lundi, 13);
    const g: Groupe[] = [
      { cle: 'retard', libelle: 'En retard', taches: visibles.filter((x) => x.enRetard) },
      { cle: 'semaine', libelle: 'Cette semaine', dates: `${jourMois(lundi)} → ${jourMois(dimanche)}`, taches: visibles.filter((x) => !x.enRetard && x.quand <= dimanche) },
      { cle: 'suivante', libelle: 'Semaine prochaine', dates: `${jourMois(decaler(lundi, 7))} → ${jourMois(dimancheSuivant)}`, taches: visibles.filter((x) => !x.enRetard && x.quand > dimanche && x.quand <= dimancheSuivant) },
      { cle: 'plus_tard', libelle: 'Plus tard', taches: visibles.filter((x) => !x.enRetard && x.quand > dimancheSuivant) },
    ];
    return g.filter((x) => x.taches.length);
  })();
  const ordre = groupes.flatMap((g) => (replies.has(g.cle) ? [] : g.taches));

  const ouverte = cleParam ? (toutes.find((x) => x.cle === cleParam) ?? null) : null;
  const rangOuverte = ouverte ? ordre.findIndex((o) => o.cle === ouverte.cle) : -1;

  const adresse = useCallback(
    (modifier: (p: URLSearchParams) => void) => {
      const p = new URLSearchParams(params.toString());
      modifier(p);
      const qs = p.toString();
      return qs ? `${CHEMIN}?${qs}` : CHEMIN;
    },
    [params],
  );
  const lienTache = useCallback(
    (cle: string | null) =>
      adresse((p) => {
        if (cle) p.set('tache', cle);
        else p.delete('tache');
      }),
    [adresse],
  );
  const lienVue = (v: Vue) => adresse((p) => (v === 'a_faire' ? p.delete('vue') : p.set('vue', v)));
  const lienGroupement = (g: Groupement) => adresse((p) => (g === 'semaine' ? p.delete('tri') : p.set('tri', g)));
  const lienClient = (c: string | null) => adresse((p) => (c ? p.set('client', c) : p.delete('client')));
  const lienSemaine = (l: string | null) => adresse((p) => (l ? p.set('semaine', l) : p.delete('semaine')));

  /* ——— la sélection : cases à cocher, puis la barre d'actions groupées ——— */
  const selection = ordre.filter((x) => choisies.has(x.cle));
  const basculerChoix = (cle: string) =>
    setChoisies((c) => {
      const n = new Set(c);
      if (n.has(cle)) n.delete(cle);
      else n.add(cle);
      return n;
    });
  const faitsPossibles = selection.filter((x) => x.aFaire);
  /* Noter faites : « Fait » de l'écran Relances, relance par relance (le suivi de chaque fiche, depot.faireRelance) */
  const noterFaits = async () => {
    if (envoi) return;
    setEnvoi(true);
    setErreurFenetre(null);
    let n = 0;
    try {
      for (const x of faitsPossibles) {
        await depot.faireRelance(x.cle);
        n += 1;
      }
      setConfirmerFaits(false);
      setChoisies(new Set());
      dire(n > 1 ? `${n} relances faites : notées dans le suivi des fiches` : 'Relance faite : notée dans le suivi de la fiche');
    } catch (e: any) {
      setErreurFenetre(`${n ? `${n} notée${n > 1 ? 's' : ''}, puis : ` : ''}${e?.message ?? String(e)}`);
    } finally {
      setEnvoi(false);
    }
  };
  const copierSelection = async () => {
    await copier(selection.map((x) => [x.titre, commentRelance(x.relance), x.relance.pourquoi, x.relance.texte].filter(Boolean).join(' — ')).join('\n'));
    dire(selection.length > 1 ? `${selection.length} relances copiées` : 'Relance copiée');
  };
  /* un geste de la feuille : enregistré par l'app (tenter), puis la relance suivante s'ouvre */
  const faire = async (ecrire: () => Promise<unknown>, reussite: string, suivante: boolean) => {
    if (!ouverte || gesteEnCours) return;
    const apres = suivante ? (ordre[rangOuverte + 1] ?? null) : ouverte;
    setGesteEnCours(true);
    const ok = await tenter(ecrire, reussite);
    setGesteEnCours(false);
    if (ok && suivante) remplacer(lienTache(apres?.cle ?? null));
  };

  /* le clavier : ↑ ↓ passent d'une relance à l'autre (la feuille suit), Échap vide la sélection puis ferme la feuille.
     Écouté en capture, avant la feuille, pour qu'Échap ne fasse qu'une chose à la fois. */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey) return;
      const c = e.target as HTMLElement | null;
      if (c && (c.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(c.tagName))) return;
      if (document.querySelector('[role=menu], [role=dialog], [aria-modal=true]')) return;
      if (e.metaKey || e.ctrlKey) return;
      if (e.key === 'Escape' && choisies.size) {
        e.preventDefault();
        setChoisies(new Set());
      } else if (e.key === 'Escape' && cleParam) {
        e.preventDefault();
        remplacer(lienTache(null));
      } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && ordre.length) {
        e.preventDefault();
        const i = ouverte ? ordre.findIndex((x) => x.cle === ouverte.cle) : -1;
        const j = e.key === 'ArrowDown' ? (i < 0 ? 0 : Math.min(ordre.length - 1, i + 1)) : i < 0 ? ordre.length - 1 : Math.max(0, i - 1);
        remplacer(lienTache(ordre[j].cle));
      }
    };
    document.addEventListener('keydown', touche, true);
    return () => document.removeEventListener('keydown', touche, true);
  }, [cleParam, ouverte, ordre, lienTache, choisies.size]);
  useEffect(() => {
    listeRef.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [ouverte?.cle]);

  const clientsAvecTaches = [...new Map(toutes.map((x) => [x.client.id, x.client])).values()].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  const bilan = [faites.length && `${faites.length} faite${faites.length > 1 ? 's' : ''}`, ecartees.length && `${ecartees.length} écartée${ecartees.length > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
  const enRetard = toutes.filter((x) => x.enRetard);
  const pireRetard = enRetard.reduce((m, x) => Math.max(m, x.retard), 0);
  const nomFiltre = filtreClient ? (clientsAvecTaches.find((c) => c.id === filtreClient)?.nom ?? 'Client') : null;

  const intro = (
    <>
      Les relances que Claude prépare chaque matin. Rien ne part tout seul : le message s&apos;ouvre dans WhatsApp ou dans Mail, vous l&apos;envoyez vous-même, puis vous notez « Fait ». Cliquez une relance : son détail s&apos;ouvre à droite, et le geste se fait dedans.
    </>
  );

  /* le menu « ⋮ » d'une ligne */
  const sectionsLigne = (x: Tache): SectionMenu[] => [
    {
      id: 'ouvrir',
      elements: [
        { id: 'ouvrir', texte: 'Ouvrir la relance', faire: () => remplacer(lienTache(x.cle)) },
        { id: 'fiche', texte: 'Ouvrir la fiche', icone: <ExternalLink {...I} />, faire: () => aller(`clients/${x.client.id}`) },
      ],
    },
    {
      id: 'filtres',
      elements: [
        { id: 'client', texte: filtreClient === x.client.id ? 'Tous les clients' : `Seulement ${x.client.nom}`, icone: <Users {...I} />, faire: () => naviguer(lienClient(filtreClient === x.client.id ? null : x.client.id)) },
        {
          id: 'semaine',
          texte: semaineFiltre === lundiDe(x.quand) ? 'Retirer le filtre de semaine' : `Seulement la semaine du ${jourMois(lundiDe(x.quand))}`,
          icone: <CalendarRange {...I} />,
          faire: () => naviguer(lienSemaine(semaineFiltre === lundiDe(x.quand) ? null : lundiDe(x.quand))),
        },
      ],
    },
  ];

  const ligne = (x: Tache) => {
    const pr = prioriteDe(x);
    const et = etatDe(x);
    const courant = ouverte?.cle === x.cle;
    const choisie = choisies.has(x.cle);
    const surClic = (e: SourisReact) => {
      if ((e.target as HTMLElement).closest('a,button,input,select,[role=menu]')) return;
      remplacer(lienTache(x.cle));
    };
    const caseLigne = <Case coche={choisie} basculer={() => basculerChoix(x.cle)} libelle={`Choisir : ${x.titre}`} />;
    const nom = (
      <Link href={lienTache(x.cle)} className="min-w-0 truncate font-medium hover:underline" aria-current={courant ? 'true' : undefined}>
        {x.titre}
      </Link>
    );
    const semaine = lundiDe(x.quand);
    const lienS = (
      <Link
        href={lienSemaine(semaineFiltre === semaine ? null : semaine)}
        className="text-muted-foreground text-xs tabular-nums hover:text-foreground hover:underline"
        title={semaineFiltre === semaine ? 'Retirer le filtre de semaine' : `Ne montrer que la semaine du ${jourMois(semaine)}`}
        aria-pressed={semaineFiltre === semaine}
      >
        {`S${numeroSemaine(x.quand)}`}
      </Link>
    );
    const relance = (
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="min-w-0 truncate">
          {natureDe(x)}
          {x.ref ? <span className="text-muted-foreground">{` · ${x.ref}`}</span> : null}
        </span>
        <span className="flex min-w-0 items-center gap-1 text-muted-foreground text-xs">
          <IconeCanal canal={x.relance.canal} />
          <span className="truncate">{commentRelance(x.relance)}</span>
        </span>
      </div>
    );
    const quand = (
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="flex items-center gap-2">
          <span className="tabular-nums">{jourMois(x.quand)}</span>
          {lienS}
        </span>
        {x.enRetard ? <span className="text-red-500 text-xs tabular-nums">{`${x.retard} j de retard`}</span> : null}
      </div>
    );
    const menu = (
      <Deroulant libelle={`Actions : ${x.titre}`} titre={`Actions : ${x.titre}`} variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sectionsLigne(x)} />
    );
    return (
      <div key={x.cle} role="row" aria-selected={choisie} className={cx(TABLEAU_RANGEE, 'cursor-pointer', courant ? 'bg-muted/50' : 'hover:bg-muted/50')} onClick={surClic}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE}>
            <span role="cell" className="flex items-center">
              {caseLigne}
            </span>
            <div role="rowheader" className="flex min-w-0 flex-col gap-0.5">
              {nom}
              {x.qui || x.fiche?.contact ? <span className="min-w-0 truncate text-muted-foreground text-xs">{x.qui ? `pour ${x.qui}` : x.fiche.contact}</span> : null}
            </div>
            <div role="cell" className="min-w-0">
              {relance}
            </div>
            <span role="cell">
              <Badge couleur={pr.teinte}>{pr.libelle}</Badge>
            </span>
            <div role="cell" className="min-w-0">
              {quand}
            </div>
            <span role="cell">
              <Badge couleur={et.teinte}>{et.libelle}</Badge>
            </span>
            <span role="cell" className="flex justify-end">
              {menu}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                {caseLigne}
                <div className="flex min-w-0 flex-col gap-0.5">
                  {nom}
                  {x.qui ? <span className="truncate text-muted-foreground text-xs">{`pour ${x.qui}`}</span> : null}
                </div>
              </div>
              <span className="flex items-center gap-1">
                <Badge couleur={et.teinte}>{et.libelle}</Badge>
                {menu}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Relance</span>
              <div className="min-w-0 text-right">{relance}</div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Priorité</span>
              <Badge couleur={pr.teinte}>{pr.libelle}</Badge>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Quand</span>
              <div className="text-right">{quand}</div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Page titre="Relances">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle
          titre="À faire"
          indice="Les relances préparées par Claude qu'il reste à faire : le message s'ouvre dans WhatsApp ou dans Mail, vous l'envoyez, puis vous notez « Fait »."
          valeur={aFaire.length}
          sous={aFaire.length && prepareLe ? (prepareLe !== jour ? `préparées le ${jourCourt(prepareLe).toLowerCase()}` : 'préparées ce matin') : 'rien de préparé'}
        />
        <ChiffreCle titre="En retard" indice="Les relances dont l'action relancée a passé sa date." valeur={enRetard.length} sous={enRetard.length ? `jusqu'à ${pireRetard} j de retard` : 'aucune action en retard'} />
        <ChiffreCle titre="Traitées aujourd'hui" indice="Les relances notées faites ou écartées aujourd'hui." valeur={faites.length + ecartees.length} sous={bilan || 'rien de traité encore'} />
      </div>

      <OngletsLigne libelle="Vues" actif={vue} onglets={VUES.map((v) => ({ cle: v.cle, libelle: v.libelle, href: lienVue(v.cle), compte: v.cle === 'a_faire' ? aFaire.length : toutes.length }))} />

      <Carte className="min-w-0 shrink-0">
        <CarteEntete className="flex-wrap gap-2">
          <CarteTitre>
            Relances préparées
            <Indice libelle="À propos : Relances" texte={intro} />
          </CarteTitre>
          <div className="flex flex-wrap items-center gap-2">
            {nomFiltre ? <Puce libelle={nomFiltre} retirer={() => naviguer(lienClient(null))} /> : null}
            {semaineFiltre ? <Puce libelle={`Semaine du ${jourMois(semaineFiltre)}`} retirer={() => naviguer(lienSemaine(null))} /> : null}
            <Deroulant
              libelle="Filtrer"
              declencheur={
                <>
                  <ListFilter {...I} data-icon="inline-start" />
                  Filtrer
                </>
              }
              placement="bottom end"
              sections={[
                {
                  id: 'client',
                  titre: 'Client',
                  choix: 'unique',
                  coches: [filtreClient ?? 'tous'],
                  elements: [{ id: 'tous', texte: 'Tous les clients', faire: () => naviguer(lienClient(null)) }, ...clientsAvecTaches.map((c) => ({ id: c.id, texte: c.nom, faire: () => naviguer(lienClient(c.id)) }))],
                },
              ]}
            />
            <Deroulant
              libelle="Options d'affichage"
              declencheur={
                <>
                  <SlidersHorizontal {...I} data-icon="inline-start" />
                  Affichage
                </>
              }
              placement="bottom end"
              sections={[
                {
                  id: 'grouper',
                  titre: 'Grouper',
                  choix: 'unique',
                  coches: [groupement],
                  elements: [
                    { id: 'semaine', texte: 'Grouper par semaine', faire: () => naviguer(lienGroupement('semaine')) },
                    { id: 'client', texte: 'Grouper par client', faire: () => naviguer(lienGroupement('client')) },
                  ],
                },
              ]}
            />
          </div>
        </CarteEntete>
        <CarteContenu>
          {groupes.length ? (
            <div ref={listeRef} className="flex flex-col gap-4">
              {groupes.map((g) => {
                const replie = replies.has(g.cle);
                return (
                  <section key={g.cle} className="flex flex-col gap-2" aria-label={`${g.libelle}, ${g.taches.length}`}>
                    <TitreGroupe
                      libelle={g.libelle}
                      compte={g.taches.length}
                      replie={replie}
                      basculer={() =>
                        setReplies((r) => {
                          const n = new Set(r);
                          if (n.has(g.cle)) n.delete(g.cle);
                          else n.add(g.cle);
                          return n;
                        })
                      }
                      apres={g.dates ? <span className="tabular-nums">{g.dates}</span> : null}
                    />
                    {replie ? null : (
                      <Tableau
                        libelle={g.libelle}
                        grille={GRILLE}
                        colonnes={[<span key="s" className="sr-only">Sélection</span>, 'Client', 'Relance', 'Priorité', 'Quand', 'État', <span key="a" className="sr-only">Actions</span>]}
                      >
                        {g.taches.map(ligne)}
                      </Tableau>
                    )}
                  </section>
                );
              })}
            </div>
          ) : (
            <Vide icone={<BellRing {...I} />} titre="Rien à faire">
              {vue === 'a_faire' && bilan ? 'Toutes les relances du jour sont traitées.' : "Aucune relance préparée aujourd'hui. Claude les prépare chaque matin ; elles s'affichent ici."}
            </Vide>
          )}
        </CarteContenu>
      </Carte>

      {selection.length ? (
        <BarreSelection texte={`${selection.length} choisie${selection.length > 1 ? 's' : ''}`} vider={() => setChoisies(new Set())}>
          <Bouton variante="ghost" taille="sm" onClick={() => setChoisies(new Set(ordre.map((x) => x.cle)))}>
            Tout choisir
          </Bouton>
          {faitsPossibles.length ? (
            <Bouton
              variante="ghost"
              taille="sm"
              onClick={() => {
                setErreurFenetre(null);
                setConfirmerFaits(true);
              }}
            >
              Noter faite{faitsPossibles.length > 1 ? 's' : ''} ({faitsPossibles.length})
            </Bouton>
          ) : null}
          <Bouton variante="ghost" taille="sm" onClick={() => void copierSelection()}>
            <Copy {...I} data-icon="inline-start" />
            Copier
          </Bouton>
        </BarreSelection>
      ) : null}

      {ouverte ? (
        <FeuilleRelance
          key={ouverte.cle}
          tache={ouverte}
          position={rangOuverte < 0 ? null : `${rangOuverte + 1} sur ${ordre.length}`}
          precedente={rangOuverte > 0 ? () => remplacer(lienTache(ordre[rangOuverte - 1].cle)) : null}
          suivante={rangOuverte >= 0 && rangOuverte < ordre.length - 1 ? () => remplacer(lienTache(ordre[rangOuverte + 1].cle)) : null}
          occupe={gesteEnCours}
          faire={(ecrire, reussite, suivante) => void faire(ecrire, reussite, suivante)}
          fermer={() => remplacer(lienTache(null))}
        />
      ) : null}

      {/* Noter faites : la confirmation, relance par relance */}
      <Fenetre
        ouverte={confirmerFaits}
        fermer={() => setConfirmerFaits(false)}
        fermable={!envoi}
        titre={`Noter ${faitsPossibles.length} relance${faitsPossibles.length > 1 ? 's' : ''} faite${faitsPossibles.length > 1 ? 's' : ''} ?`}
        description="Chaque relance entre dans le suivi de sa fiche, comme avec « Fait ». Rien n'est envoyé d'ici : notez-les faites une fois les messages partis."
        pied={
          <>
            <Bouton variante="outline" disabled={envoi} onClick={() => setConfirmerFaits(false)}>
              Annuler
            </Bouton>
            <Bouton disabled={envoi} onClick={() => void noterFaits()}>
              {envoi ? 'Enregistrement…' : 'Noter faites'}
            </Bouton>
          </>
        }
      >
        <ul className="flex flex-col gap-1">
          {faitsPossibles.map((x) => (
            <li key={x.cle} className="min-w-0 truncate">
              {x.titre} — <span className="text-muted-foreground">{commentRelance(x.relance)}</span>
            </li>
          ))}
        </ul>
        {erreurFenetre ? (
          <Alerte rouge titre="Refusé par la base.">
            {erreurFenetre}
          </Alerte>
        ) : null}
      </Fenetre>
    </Page>
  );
}
