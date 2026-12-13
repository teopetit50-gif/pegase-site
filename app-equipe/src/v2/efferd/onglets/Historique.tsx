/* eslint-disable @typescript-eslint/no-explicit-any -- l'historique du suivi : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'historique du suivi d'un client (#/clients/<id>?onglet=suivi&vue=historique),
   refait le 13/12/2026 sur les composants de la référence (efferd
   dashboard-12) : trois chiffres clés (les entrées, les six semaines, la
   prochaine action), puis le tableau « At-risk deals » des entrées avec
   sa barre (recherche, types en bascules avec leurs comptes, « À traiter »,
   les puces des filtres posés), et la Sheet de l'entrée ouverte.

   Tout vient de la boîte d'avant (src/v2/pages/BoiteSuivi.tsx), données
   et gestes compris : les lignes (la prochaine action de la fiche, chaque
   entrée du suivi de la plus récente à la plus ancienne, les notes du
   tableau des associés), l'épingle, ↑/↓ d'une entrée à l'autre et Échap,
   « Marquer comme faite », « Copier le texte », « Supprimer l'entrée… »
   (avec sa confirmation), le fil d'activité, les derniers échanges sous la
   prochaine action, les menus Type, Date et « Le suivi du client… », et la
   fenêtre « Ajouter au suivi ». L'entrée ouverte vit dans l'état de la page,
   pas dans l'adresse. Rien n'est inventé : un champ sans donnée reste vide.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useMemo, useRef, useState, type MouseEvent as SourisReact, type ReactNode } from 'react';
import { ArrowRightLeft, Bell, Bot, Calendar, Check, ClipboardCheck, Copy, EllipsisVertical, FileText, ListFilter, NotebookPen, NotebookText, Phone, Plus, Star, Trash2, User, X } from 'lucide-react';
import { useEpingles } from '../../lin/Lin';
import { useDepot } from '../../../donnees/depot.js';
import { copier, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { ajouterJours, aujourdHui, champHeure, debutSemaine, ecart, ecartJours, heure, instant, versDate } from '../../../lib/dates.js';
import { ORDRE_STATUTS, STATUTS, TYPES_SUIVI } from '../../../lib/libelles.js';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, Recherche, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, useLg } from '../ui';
import { Bascule, Bascules, ChiffreCle, Champ, ENTREE, Feuille, Fenetre, I, ListeNative, Proprietes, Puce, Section, Tableau, Vide, ZONE } from '../blocs';
import { Deroulant, type ElementMenu, type SectionMenu } from '../menus';
import { Points, ic } from '../pages/Fiche';
import { Liste, Rangee, Repere, TexteRangee } from './communs';

type TypeSuivi = 'note' | 'appel' | 'action' | 'statut';
/* le type d'une ligne : ceux du suivi, plus les notes de la fiche */
type Sorte = TypeSuivi | 'notes';
type Ligne = {
  id: string;
  /* « action » : la prochaine action de la fiche ; « entree » : une entrée du suivi ; « notes » : les notes de la fiche */
  genre: 'action' | 'entree' | 'notes';
  sorte: Sorte;
  ref: string;
  nom: string;
  l2: string;
  /* l'instant (ou le jour) montré à droite */
  date: string | null;
  aTraiter: boolean;
  entree?: any;
};

const SORTES: Sorte[] = ['note', 'appel', 'action', 'statut', 'notes'];
const PLURIELS: Record<Sorte, string> = { note: 'Notes', appel: 'Appels', action: 'Actions', statut: 'Statuts', notes: 'Notes du tableau' };
const NOMS: Record<Sorte, string> = { note: 'Note', appel: 'Appel', action: 'Prochaine action', statut: 'Statut', notes: 'Notes du tableau des associés' };
const INVITES: Record<TypeSuivi, string> = {
  note: 'Ce qui a été dit, vu ou décidé',
  appel: "Le résumé de l'appel",
  action: 'Ce qui reste à faire pour ce client',
  statut: 'La raison du changement (facultatif)',
};
const SEMAINES = 6;
const GRILLE = { gridTemplateColumns: '1.25rem minmax(0,1.4fr) minmax(0,2.6fr) minmax(0,0.9fr) minmax(0,0.8fr) 2rem' };

const sansAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const premiereLigne = (t: string | null | undefined) =>
  (t || '')
    .split('\n')
    .map((s) => s.trim())
    .find(Boolean) || '';
/* « 18 nov. », l'année seulement quand elle n'est pas la nôtre */
const dateCourte = (v: string | null | undefined) => {
  if (!v) return '—';
  const d = versDate(v);
  const t = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  return d.getFullYear() === new Date().getFullYear() ? t : `${t} ${d.getFullYear()}`;
};
const quand = (v: string) => `${dateCourte(v)}, ${heure(v)}`;
/* « en retard de 3 j », « dans 5 j », « aujourd'hui » */
const delai = (jour: string | null | undefined) => {
  if (!jour) return 'sans échéance';
  const n = ecartJours(jour);
  if (n < 0) return `en retard de ${-n} j`;
  if (n === 0) return "aujourd'hui";
  return `dans ${n} j`;
};
const libelleStatut = (s: any) => `${(STATUTS as any)[s.ancien_statut] || '—'} → ${(STATUTS as any)[s.nouveau_statut] || s.nouveau_statut || '—'}`;

function IconeSorte({ sorte, className }: { sorte: Sorte; className?: string }) {
  const p = { 'aria-hidden': true as const, className };
  if (sorte === 'appel') return <Phone {...p} />;
  if (sorte === 'action') return <ClipboardCheck {...p} />;
  if (sorte === 'statut') return <ArrowRightLeft {...p} />;
  if (sorte === 'notes') return <NotebookText {...p} />;
  return <NotebookPen {...p} />;
}

export function HistoriqueEfferd({ client, suivi }: { client: any; suivi: any[] }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const lg = useLg();
  const [id, setId] = useState<string | null>(null);
  const [filtre, setFiltre] = useState<Sorte | null>(null);
  const [traiter, setTraiter] = useState(false);
  const [recherche, setRecherche] = useState('');
  /* la fenêtre « Ajouter au suivi », ouverte sur un type */
  const [fenetre, setFenetre] = useState<TypeSuivi | null>(null);
  const [epingles, basculerEpingle] = useEpingles(`suivi:${client.id}`);

  const actionLe: string | null = client.prochaine_action_le || null;
  const enRetard = !!actionLe && actionLe < aujourdHui();

  /* les lignes : la prochaine action, le suivi du plus récent au plus ancien, les notes de la fiche */
  const lignes = useMemo(() => {
    const l: Ligne[] = [];
    if (client.prochaine_action) {
      l.push({
        id: 'action',
        genre: 'action',
        sorte: 'action',
        ref: 'Prochaine action',
        nom: client.prochaine_action,
        l2: actionLe ? `échéance ${dateCourte(actionLe)}, ${delai(actionLe)}` : 'sans échéance',
        date: actionLe,
        aTraiter: !!actionLe && ecartJours(actionLe) <= 7,
      });
    }
    for (const s of suivi) {
      const sorte = ((TYPES_SUIVI as any)[s.type] ? s.type : 'note') as TypeSuivi;
      const texte = premiereLigne(s.contenu);
      l.push({
        id: s.id,
        genre: 'entree',
        sorte,
        ref: sorte === 'action' ? (s.fait_le ? 'Action faite' : 'Action') : (TYPES_SUIVI as any)[sorte].nom,
        nom: s.auteur || (s.source === 'claude' ? 'via Claude' : ''),
        l2: [sorte === 'statut' ? libelleStatut(s) : '', texte].filter(Boolean).join(' · ') || 'sans texte',
        date: s.date_le,
        aTraiter: false,
        entree: s,
      });
    }
    if (client.notes) {
      l.push({ id: 'notes', genre: 'notes', sorte: 'notes', ref: 'Notes', nom: 'tableau des associés', l2: premiereLigne(client.notes), date: null, aTraiter: false });
    }
    return l;
  }, [client.prochaine_action, client.notes, actionLe, suivi]);

  const q = sansAccents(recherche.trim());
  const visibles = useMemo(() => {
    const correspond = (l: Ligne) => !q || [l.ref, l.nom, l.entree?.contenu, l.genre === 'notes' ? client.notes : null].some((x) => x && sansAccents(String(x)).includes(q));
    const f = lignes.filter((l) => (!filtre || l.sorte === filtre) && (!traiter || l.aTraiter) && correspond(l));
    return [...f.filter((l) => epingles.has(l.id)), ...f.filter((l) => !epingles.has(l.id))];
  }, [lignes, filtre, traiter, q, epingles, client.notes]);
  const choisie = id ? (lignes.find((l) => l.id === id) ?? null) : null;
  const rang = choisie ? visibles.findIndex((l) => l.id === choisie.id) : -1;
  const compte = (s: Sorte) => lignes.filter((l) => l.sorte === s).length;
  const nbATraiter = lignes.filter((l) => l.aTraiter).length;

  /* ↑/↓ changent d'entrée (la feuille suit), Échap referme (la feuille) ; hors d'un champ, d'un menu ou d'une fenêtre */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (fenetre || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const c = e.target as HTMLElement | null;
      if (c && (c.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(c.tagName))) return;
      if (document.querySelector('[role=menu], [role=dialog], [aria-modal=true]')) return;
      if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !visibles.length) return;
      e.preventDefault();
      const i = visibles.findIndex((l) => l.id === id);
      const j = i < 0 ? 0 : e.key === 'ArrowDown' ? Math.min(i + 1, visibles.length - 1) : Math.max(i - 1, 0);
      setId(visibles[j].id);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [visibles, id, fenetre]);
  /* la ligne ouverte reste en vue ; à la fermeture de la feuille, le focus revient sur elle */
  const derniere = useRef<string | null>(null);
  useEffect(() => {
    if (id) {
      derniere.current = id;
      document.querySelector<HTMLElement>(`[data-ligne="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest' });
      return;
    }
    const avant = derniere.current;
    derniere.current = null;
    if (avant) window.setTimeout(() => document.querySelector<HTMLElement>(`[data-ligne="${CSS.escape(avant)}"]`)?.focus(), 0);
  }, [id]);

  const faireAction = async () => {
    const fait = await tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");
    if (fait) setId(null);
  };
  const supprimer = (s: any) =>
    ui.confirmer({
      titre: 'Supprimer cette entrée ?',
      texte: `${(TYPES_SUIVI as any)[s.type]?.nom ?? 'Entrée'} du ${dateCourte(s.date_le)} : elle est retirée de l'historique et gardée en corbeille dans la base.`,
      faire: async () => {
        await depot.supprimerSuivi(s.id);
        setId((avant) => (avant === s.id ? null : avant));
      },
      fait: 'Entrée mise à la corbeille',
    });
  const effacer = () => {
    setFiltre(null);
    setTraiter(false);
    setRecherche('');
  };
  const basculerFiltre = (s: Sorte) => setFiltre((f) => (f === s ? null : s));
  /* les types, dans le menu Filtrer de la carte et dans le menu Type de la feuille */
  const sectionTypes: SectionMenu = {
    id: 'type',
    titre: 'Type',
    choix: 'unique',
    coches: filtre ? [filtre] : [],
    elements: SORTES.filter((s) => compte(s) || filtre === s).map((s) => ({
      id: s,
      texte: (
        <span className="flex w-full items-center gap-2">
          <span className="min-w-0 flex-1 truncate">{`Entrées : ${PLURIELS[s].toLowerCase()}`}</span>
          <span className="text-muted-foreground text-xs tabular-nums">{compte(s)}</span>
        </span>
      ),
      mots: `Entrées : ${PLURIELS[s].toLowerCase()}`,
      icone: <IconeSorte sorte={s} />,
      faire: () => basculerFiltre(s),
    })),
  };
  const elementsListe: (ElementMenu | 'sep')[] = [
    { id: 'ajouter', texte: 'Ajouter au suivi…', icone: ic(Plus), faire: () => setFenetre('note') },
    ...(client.prochaine_action ? [{ id: 'action', texte: `Ouvrir la prochaine action (${delai(actionLe)})`, icone: ic(ClipboardCheck), faire: () => setId('action') }] : []),
    ...(filtre || traiter || recherche ? [{ id: 'effacer', texte: 'Effacer les filtres', icone: ic(ListFilter), faire: effacer }] : []),
  ];

  /* ——— les chiffres de l'en-tête (l'Inbox vide d'avant) ——— */
  const lundi = debutSemaine(new Date());
  const depuis = ajouterJours(lundi, -(SEMAINES - 1) * 7);
  const surSixSemaines = suivi.filter((s) => new Date(s.date_le) >= depuis).length;
  const cetteSemaine = suivi.filter((s) => new Date(s.date_le) >= lundi).length;
  const dernier = suivi[0];

  const ligne = (l: Ligne) => {
    const courant = l.id === id;
    const epinglee = epingles.has(l.id);
    const surClic = (e: SourisReact) => {
      if ((e.target as HTMLElement).closest('a,button,input,select,[role=menu]')) return;
      setId(l.id);
    };
    const etatLigne =
      l.genre === 'action' ? (
        <Badge couleur={enRetard ? 'rouge' : l.aTraiter ? 'ambre' : 'contour'}>{enRetard ? 'En retard' : l.aTraiter ? 'À traiter' : 'À faire'}</Badge>
      ) : l.entree?.type === 'action' ? (
        <Badge couleur={l.entree.fait_le ? 'emeraude' : 'ambre'}>{l.entree.fait_le ? 'Faite' : 'À faire'}</Badge>
      ) : l.date ? (
        <span className="text-muted-foreground text-xs tabular-nums">{heure(l.date)}</span>
      ) : null;
    const nom = (
      <button type="button" data-ligne={l.id} aria-current={courant ? 'true' : undefined} className="flex min-w-0 items-center gap-1.5 text-left font-medium outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50" onClick={() => setId(l.id)}>
        {epinglee ? <Star {...I} className="size-3.5 shrink-0 fill-current text-amber-500" /> : null}
        <span className="truncate">{l.ref}</span>
        {l.nom && l.genre !== 'action' ? <span className="truncate font-normal text-muted-foreground">{l.nom}</span> : null}
      </button>
    );
    const texte = (
      <span className="min-w-0 truncate text-muted-foreground" title={l.genre === 'action' ? l.nom : l.entree?.contenu || l.l2}>
        {l.genre === 'action' ? `${l.nom} · ${l.l2}` : l.l2}
      </span>
    );
    const menu = (
      <Points
        libelle={`Actions : ${l.ref}`}
        elements={[
          { id: 'ouvrir', texte: "Ouvrir l'entrée", icone: ic(FileText), faire: () => setId(l.id) },
          { id: 'epingle', texte: epinglee ? 'Désépingler' : 'Épingler en haut de la liste', icone: ic(Star), faire: () => basculerEpingle(l.id) },
          { id: 'copier', texte: 'Copier le texte', icone: ic(Copy), faire: () => void copier(l.genre === 'action' ? client.prochaine_action : l.genre === 'notes' ? client.notes : l.entree?.contenu || l.ref) },
          ...(l.genre === 'action' ? [{ id: 'faite', texte: 'Marquer comme faite', icone: ic(Check), faire: () => void faireAction() }] : []),
          ...(l.genre === 'entree' ? ['sep' as const, { id: 'supprimer', texte: "Supprimer l'entrée…", icone: ic(Trash2), faire: () => supprimer(l.entree) }] : []),
        ]}
      />
    );
    return (
      <div key={l.id} role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer', courant ? 'bg-muted/50' : 'hover:bg-muted/50')} onClick={surClic}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE}>
            <span role="cell" className="flex text-muted-foreground">
              <IconeSorte sorte={l.sorte} className="size-4" />
            </span>
            <div role="rowheader" className="min-w-0">
              {nom}
            </div>
            <span role="cell" className="min-w-0 truncate">
              {texte}
            </span>
            <span role="cell" className="min-w-0">
              {etatLigne}
            </span>
            <span role="cell" className="min-w-0 truncate text-muted-foreground text-xs tabular-nums">
              {dateCourte(l.date)}
            </span>
            <span role="cell" className="flex justify-end">
              {menu}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <IconeSorte sorte={l.sorte} className="size-4 shrink-0 text-muted-foreground" />
                {nom}
              </div>
              {menu}
            </div>
            {texte}
            <div className="flex items-center justify-between gap-3">
              {etatLigne ?? <span />}
              <span className="text-muted-foreground text-xs tabular-nums">{dateCourte(l.date)}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section aria-label="Historique du suivi" className="flex min-w-0 flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle
          titre="Entrées de suivi"
          indice="Le suivi du client : notes, appels, prochaines actions et changements de statut."
          valeur={suivi.length}
          sous={cetteSemaine ? `dont ${cetteSemaine} cette semaine` : 'aucune cette semaine'}
          action={<Points serre libelle="Le suivi" elements={[{ id: 'ajouter', texte: 'Ajouter au suivi…', icone: ic(Plus), faire: () => setFenetre('note') }]} />}
        />
        <ChiffreCle
          titre={`Sur ${SEMAINES} semaines`}
          indice={`Les entrées notées depuis le lundi d'il y a ${SEMAINES - 1} semaines.`}
          valeur={surSixSemaines}
          sous={dernier ? `dernier échange : ${((TYPES_SUIVI as any)[dernier.type]?.nom || 'note').toLowerCase()}, ${ecart(dernier.date_le).toLowerCase()}` : 'aucun échange noté'}
        />
        <ChiffreCle
          titre="Prochaine action"
          indice="La prochaine action de la fiche, avec son échéance."
          valeur={client.prochaine_action ? (actionLe ? dateCourte(actionLe) : 'Sans date') : '—'}
          sous={client.prochaine_action ? `${delai(actionLe)} · ${premiereLigne(client.prochaine_action)}` : 'Aucune prochaine action notée'}
          action={
            <Points
              serre
              libelle="La prochaine action"
              elements={[
                ...(client.prochaine_action ? [{ id: 'ouvrir', texte: 'Ouvrir la prochaine action', icone: ic(ClipboardCheck), faire: () => setId('action') }] : []),
                { id: 'noter', texte: client.prochaine_action ? 'Remplacer la prochaine action…' : 'Noter la prochaine action…', icone: ic(Plus), faire: () => setFenetre('action') },
              ]}
            />
          }
        />
      </div>

      <Carte className="min-w-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Historique du suivi
              <Indice libelle="À propos : Historique du suivi" texte="La prochaine action de la fiche, puis chaque entrée du suivi, de la plus récente à la plus ancienne, et les notes du tableau des associés. ↑ ↓ pour parcourir les entrées, Échap pour refermer." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">
              {nbATraiter ? `${pluriel(nbATraiter, 'action')} à traiter · ` : ''}
              {lignes.length ? pluriel(lignes.length, 'ligne') : 'Aucune entrée'}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Points libelle="Actions de la liste" elements={elementsListe} />
            <Bouton taille="sm" onClick={() => setFenetre('note')}>
              <Plus {...I} data-icon="inline-start" />
              Ajouter au suivi
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Recherche valeur={recherche} changer={setRecherche} libelle="Rechercher une entrée" indication="Rechercher dans le suivi…" className="max-w-xs" />
            <Deroulant
              libelle="Filtrer"
              titre="Filtrer"
              declencheur={
                <>
                  <ListFilter {...I} data-icon="inline-start" />
                  Filtrer
                </>
              }
              sections={[sectionTypes]}
            />
            <Bouton variante={traiter ? 'secondary' : 'outline'} aria-pressed={traiter} title="Seulement ce qui est à traiter" onClick={() => setTraiter((v) => !v)}>
              <Bell {...I} data-icon="inline-start" />
              À traiter
              {nbATraiter ? <span className="text-muted-foreground tabular-nums">{nbATraiter}</span> : null}
            </Bouton>
            {recherche ? <Puce libelle={`« ${recherche} »`} retirer={() => setRecherche('')} /> : null}
            {traiter ? <Puce libelle="À traiter" retirer={() => setTraiter(false)} /> : null}
            {filtre ? <Puce libelle={PLURIELS[filtre]} retirer={() => setFiltre(null)} /> : null}
            {filtre || traiter || recherche ? (
              <Bouton variante="ghost" className="text-muted-foreground" onClick={effacer}>
                Effacer
                <X {...I} data-icon="inline-end" />
              </Bouton>
            ) : null}
          </div>
          {lignes.length ? (
            <div className="px-2 pb-3">
              <Bascules libelle="Filtrer par type">
                {SORTES.filter((s) => compte(s)).map((s) => (
                  <Bascule key={s} actif={filtre === s} libelle={PLURIELS[s]} onClick={() => basculerFiltre(s)}>
                    <IconeSorte sorte={s} />
                    {PLURIELS[s]}
                    <span className="text-muted-foreground tabular-nums">{compte(s)}</span>
                  </Bascule>
                ))}
              </Bascules>
            </div>
          ) : null}
          {!lignes.length ? (
            <Vide
              icone={<NotebookPen {...I} />}
              titre="Aucune entrée de suivi"
              className="mx-2 mb-2"
              action={
                <Bouton taille="sm" onClick={() => setFenetre('note')}>
                  <Plus {...I} data-icon="inline-start" />
                  Ajouter au suivi
                </Bouton>
              }
            >
              Elles arrivent ici quand on note un échange, un appel, une prochaine action ou un changement de statut.
            </Vide>
          ) : !visibles.length ? (
            <Vide
              icone={<ListFilter {...I} />}
              titre={traiter && !filtre && !q ? 'Rien à traiter' : 'Aucune entrée ne correspond'}
              className="mx-2 mb-2"
              action={
                <Bouton variante="outline" taille="sm" onClick={effacer}>
                  Effacer les filtres
                </Bouton>
              }
            >
              {traiter && !filtre && !q ? 'Pas de prochaine action en retard ni due cette semaine.' : 'Changez la recherche ou retirez un filtre.'}
            </Vide>
          ) : (
            <Tableau libelle="Entrées du suivi" grille={GRILLE} colonnes={['', 'Entrée', 'Texte', 'État', 'Date', '']}>
              {visibles.map(ligne)}
            </Tableau>
          )}
          {client.prochaine_action && enRetard ? (
            <p className="px-2 pt-3 text-red-500 text-xs">
              Prochaine action {delai(actionLe)} : {client.prochaine_action}
            </p>
          ) : null}
        </CarteContenu>
      </Carte>

      {choisie ? (
        <FeuilleEntree
          key={choisie.id}
          l={choisie}
          client={client}
          suivi={suivi}
          lignes={lignes}
          position={rang >= 0 ? `${rang + 1} sur ${visibles.length}` : null}
          precedente={rang > 0 ? () => setId(visibles[rang - 1].id) : null}
          suivante={rang >= 0 && rang < visibles.length - 1 ? () => setId(visibles[rang + 1].id) : null}
          fermer={() => setId(null)}
          ouvrir={setId}
          epinglee={epingles.has(choisie.id)}
          epingler={() => basculerEpingle(choisie.id)}
          traiter={traiter}
          basculerTraiter={() => setTraiter((v) => !v)}
          sectionTypes={sectionTypes}
          faireAction={faireAction}
          supprimer={supprimer}
          ajouter={(t) => setFenetre(t)}
        />
      ) : null}

      {fenetre ? (
        <FenetreSuivi
          client={client}
          typeInitial={fenetre}
          fermer={() => setFenetre(null)}
          ajoute={(entree: any, type: TypeSuivi) => {
            setFenetre(null);
            setId(type === 'action' ? 'action' : (entree?.id ?? null));
          }}
        />
      ) : null}
    </section>
  );
}
export default HistoriqueEfferd;

/* ═════════ l'entrée ouverte : la Sheet de la référence ═════════ */
function FeuilleEntree({
  l,
  client,
  suivi,
  lignes,
  position,
  precedente,
  suivante,
  fermer,
  ouvrir,
  epinglee,
  epingler,
  traiter,
  basculerTraiter,
  sectionTypes,
  faireAction,
  supprimer,
  ajouter,
}: {
  l: Ligne;
  client: any;
  suivi: any[];
  lignes: Ligne[];
  position: string | null;
  precedente: (() => void) | null;
  suivante: (() => void) | null;
  fermer: () => void;
  ouvrir: (id: string) => void;
  epinglee: boolean;
  epingler: () => void;
  traiter: boolean;
  basculerTraiter: () => void;
  sectionTypes: SectionMenu;
  faireAction: () => Promise<void>;
  supprimer: (s: any) => void;
  ajouter: (t: TypeSuivi) => void;
}) {
  const activite = useRef<HTMLElement>(null);
  const s = l.entree;
  const actionLe: string | null = client.prochaine_action_le || null;
  const enRetard = !!actionLe && actionLe < aujourdHui();
  const ouverte = l.genre === 'action' || (s?.type === 'action' && !s.fait_le && client.prochaine_action === s.contenu);
  const titre =
    l.genre === 'action'
      ? client.prochaine_action
      : l.genre === 'notes'
        ? 'Notes du tableau des associés'
        : s.type === 'statut'
          ? `Statut : ${libelleStatut(s)}`
          : `${(TYPES_SUIVI as any)[l.sorte]?.nom ?? 'Note'} du ${dateCourte(s.date_le)}`;
  const texte: string = l.genre === 'action' ? '' : l.genre === 'notes' ? client.notes : s.contenu || '';
  const description =
    l.genre === 'action'
      ? `À faire pour ce client, ${actionLe ? `échéance le ${dateCourte(actionLe)} (${delai(actionLe)})` : 'sans échéance'}.`
      : texte || (s?.type === 'statut' ? 'Sans raison notée.' : 'Sans texte.');
  const aCopier = l.genre === 'action' ? client.prochaine_action : texte || titre;
  /* sous la prochaine action, les derniers échanges, pour la reprendre en contexte */
  const liees = l.genre === 'action' ? lignes.filter((x) => x.genre === 'entree').slice(0, 3) : [];
  const notee = l.genre === 'action' ? suivi.find((x) => x.type === 'action' && !x.fait_le && x.contenu === client.prochaine_action) : null;

  /* le fil d'activité : qui a noté et quand, la saisie si elle est plus tardive, Claude, l'échéance, la date faite */
  const fil: { cle: string; icone: ReactNode; texte: ReactNode }[] = [];
  const icone = (C: typeof Calendar, rouge = false) => <C {...I} className={cx('size-4 shrink-0', rouge ? 'text-red-500' : 'text-muted-foreground')} />;
  if (l.genre === 'action') {
    if (notee)
      fil.push({
        cle: 'notee',
        icone: icone(ClipboardCheck),
        texte: (
          <>
            <b className="font-medium">{notee.auteur || 'Prochaine action'}</b> · notée · {quand(notee.date_le)}
          </>
        ),
      });
    fil.push({
      cle: 'echeance',
      icone: icone(Calendar, enRetard),
      texte: actionLe ? (
        <>
          <b className="font-medium">Échéance</b> · {delai(actionLe)} · {dateCourte(actionLe)}
        </>
      ) : (
        <b className="font-medium">Sans échéance</b>
      ),
    });
  } else if (l.genre === 'notes') {
    fil.push({
      cle: 'notes',
      icone: icone(NotebookText),
      texte: (
        <>
          <b className="font-medium">Tableau des associés</b> · notes de la fiche
        </>
      ),
    });
    if (client.cree_le)
      fil.push({
        cle: 'creee',
        icone: icone(Calendar),
        texte: (
          <>
            <b className="font-medium">Fiche créée</b> · {dateCourte(client.cree_le)}
          </>
        ),
      });
  } else {
    fil.push({
      cle: 'ecrite',
      icone: <IconeSorte sorte={l.sorte} className="size-4 shrink-0 text-muted-foreground" />,
      texte: (
        <>
          <b className="font-medium">{s.auteur || (TYPES_SUIVI as any)[l.sorte]?.nom || 'Entrée'}</b> · {s.type === 'statut' ? 'statut changé' : s.type === 'appel' ? 'appel noté' : s.type === 'action' ? 'action notée' : 'note écrite'} · {quand(s.date_le)}
        </>
      ),
    });
    if (s.cree_le && Math.abs(new Date(s.cree_le).getTime() - new Date(s.date_le).getTime()) > 3600 * 1000)
      fil.push({
        cle: 'saisie',
        icone: icone(FileText),
        texte: (
          <>
            <b className="font-medium">Saisie</b> · {quand(s.cree_le)}
          </>
        ),
      });
    if (s.source === 'claude')
      fil.push({
        cle: 'claude',
        icone: icone(Bot),
        texte: <b className="font-medium">Via Claude</b>,
      });
    if (s.type === 'action' && s.echeance)
      fil.push({
        cle: 'echeance',
        icone: icone(Calendar, !s.fait_le && s.echeance < aujourdHui()),
        texte: (
          <>
            <b className="font-medium">Échéance</b> · {s.fait_le ? dateCourte(s.echeance) : `${delai(s.echeance)} · ${dateCourte(s.echeance)}`}
          </>
        ),
      });
    if (s.fait_le)
      fil.push({
        cle: 'faite',
        icone: <Check {...I} className="size-4 shrink-0 text-emerald-500" />,
        texte: (
          <>
            <b className="font-medium">Faite</b> · {quand(s.fait_le)}
          </>
        ),
      });
  }

  const elementsTete: (ElementMenu | 'sep')[] = [
    ...(ouverte ? [{ id: 'faite', texte: 'Marquer comme faite', icone: ic(Check), faire: () => void faireAction() }] : []),
    { id: 'copier', texte: 'Copier le texte', icone: ic(Copy), faire: () => void copier(aCopier) },
    { id: 'ajouter', texte: 'Ajouter au suivi…', icone: ic(Plus), faire: () => ajouter('note') },
    { id: 'activite', texte: "Voir l'activité", icone: ic(Bell), faire: () => activite.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) },
    ...(l.genre === 'entree' ? ['sep' as const, { id: 'supprimer', texte: "Supprimer l'entrée…", icone: ic(Trash2), faire: () => supprimer(s) }] : []),
  ];
  const sectionsClient: SectionMenu[] = [
    {
      id: 'client',
      elements: [
        { id: 'ajouter', texte: 'Ajouter au suivi…', icone: ic(Plus), faire: () => ajouter('note') },
        { id: 'action', texte: client.prochaine_action ? 'Remplacer la prochaine action…' : 'Noter la prochaine action…', icone: ic(ClipboardCheck), faire: () => ajouter('action') },
        { id: 'statut', texte: `Changer le statut…${(STATUTS as any)[client.statut] ? ` (${(STATUTS as any)[client.statut]})` : ''}`, icone: ic(ArrowRightLeft), faire: () => ajouter('statut') },
      ],
    },
  ];
  const sectionsDate: SectionMenu[] = [
    { id: 'traiter', choix: 'multiple', coches: traiter ? ['traiter'] : [], elements: [{ id: 'traiter', texte: 'Seulement ce qui est à traiter', faire: basculerTraiter }] },
    ...(l.date ? [{ id: 'copier', elements: [{ id: 'copier', texte: 'Copier la date', icone: ic(Copy), faire: () => void copier(dateCourte(l.date)) }] }] : []),
  ];
  const libelleType = l.genre === 'entree' && s.type === 'action' ? (s.fait_le ? 'Action faite' : 'Prochaine action') : NOMS[l.sorte];
  const libelleDate = l.genre === 'action' ? (actionLe ? `${dateCourte(actionLe)}, ${delai(actionLe)}` : 'Sans échéance') : l.genre === 'notes' ? 'Sans date' : quand(l.date as string);

  return (
    <Feuille
      libelle={titre}
      marque={
        <span className="flex min-w-0 items-center gap-1">
          <Badge couleur="contour">{l.ref}</Badge>
          <Bouton variante="ghost" taille="icon-sm" aria-pressed={epinglee} aria-label={epinglee ? 'Désépingler' : 'Épingler en haut de la liste'} title={epinglee ? 'Désépingler' : 'Épingler en haut de la liste'} onClick={epingler}>
            <Star {...I} className={epinglee ? 'fill-current text-amber-500' : undefined} />
          </Bouton>
          <Points libelle="Actions" elements={elementsTete} />
        </span>
      }
      titre={titre}
      description={l.genre === 'notes' ? 'Tableau des associés' : l.genre === 'action' ? (actionLe ? `Échéance ${dateCourte(actionLe)}` : 'Sans échéance') : quand(l.date as string)}
      position={position}
      precedente={precedente}
      suivante={suivante}
      fermer={fermer}
      pied={
        <>
          {ouverte ? (
            <Bouton taille="sm" onClick={() => void faireAction()}>
              <Check {...I} data-icon="inline-start" />
              Marquer comme faite
            </Bouton>
          ) : null}
          <Bouton variante="outline" taille="sm" onClick={() => ajouter('note')}>
            <Plus {...I} data-icon="inline-start" />
            Ajouter au suivi
          </Bouton>
          <Bouton variante="outline" taille="sm" onClick={() => void copier(aCopier)}>
            <Copy {...I} data-icon="inline-start" />
            Copier le texte
          </Bouton>
          {l.genre === 'entree' ? (
            <Bouton variante="destructive" taille="sm" onClick={() => supprimer(s)}>
              <Trash2 {...I} data-icon="inline-start" />
              Supprimer l&apos;entrée
            </Bouton>
          ) : null}
        </>
      }
    >
      <Section titre={l.genre === 'action' ? 'À faire' : 'Texte'}>
        <p className={cx('whitespace-pre-line', l.genre !== 'action' && !texte && 'text-muted-foreground')}>{description}</p>
      </Section>
      {liees.length ? (
        <Section titre="Derniers échanges">
          <Liste libelle="Derniers échanges">
            {liees.map((x) => (
              <Rangee key={x.id}>
                <IconeSorte sorte={x.sorte} className="size-4 shrink-0 text-muted-foreground" />
                <button type="button" className="flex min-w-0 flex-1 items-center gap-2 text-left outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50" onClick={() => ouvrir(x.id)}>
                  <TexteRangee sous={x.l2}>{x.ref}</TexteRangee>
                </button>
                <Repere>{dateCourte(x.date)}</Repere>
              </Rangee>
            ))}
          </Liste>
        </Section>
      ) : null}
      <section ref={activite} className="flex flex-col gap-2 border-b py-4 text-sm last:border-b-0">
        <h3 className="text-muted-foreground text-xs">Activité</h3>
        <ul className="flex flex-col gap-2">
          {fil.map((a) => (
            <li key={a.cle} className="flex items-start gap-2">
              {a.icone}
              <span className="min-w-0">{a.texte}</span>
            </li>
          ))}
        </ul>
      </section>
      <Section titre="Propriétés">
        <Proprietes
          lignes={[
            [
              'Type',
              <Deroulant
                key="type"
                libelle="Type…"
                titre="Type…"
                variante="ghost"
                taille="xs"
                className="-ms-2 max-w-full"
                declencheur={
                  <>
                    <IconeSorte sorte={l.sorte} />
                    <span className="truncate">{libelleType}</span>
                  </>
                }
                sections={[sectionTypes]}
              />,
            ],
            [
              l.genre === 'action' ? 'Échéance' : 'Date',
              l.genre === 'notes' ? (
                <span key="date" className="text-muted-foreground">
                  Sans date
                </span>
              ) : (
                <Deroulant
                  key="date"
                  libelle={l.genre === 'action' ? 'Échéance…' : 'Date…'}
                  titre={l.genre === 'action' ? 'Échéance…' : 'Date…'}
                  variante="ghost"
                  taille="xs"
                  className={cx('-ms-2 max-w-full', l.genre === 'action' && enRetard && 'text-red-500')}
                  declencheur={
                    <>
                      <Calendar {...I} />
                      <span className="truncate">{libelleDate}</span>
                    </>
                  }
                  sections={sectionsDate}
                />
              ),
            ],
            [
              'Auteur',
              <span key="auteur" className={cx('flex items-center gap-1.5', !(l.genre === 'entree' ? s.auteur : notee?.auteur) && 'text-muted-foreground')}>
                <User {...I} className="size-4 shrink-0" />
                {(l.genre === 'entree' ? s.auteur : l.genre === 'action' ? notee?.auteur : null) || (l.genre === 'notes' ? 'Tableau des associés' : 'Sans auteur')}
              </span>,
            ],
            ...(l.genre === 'entree'
              ? ([
                  [
                    'Source',
                    <span key="source" className="flex items-center gap-1.5">
                      {s.source === 'claude' ? <Bot {...I} className="size-4 shrink-0" /> : <FileText {...I} className="size-4 shrink-0" />}
                      {s.source === 'claude' ? 'Via Claude' : "Saisie dans l'app"}
                    </span>,
                  ],
                ] as [ReactNode, ReactNode][])
              : []),
          ]}
        />
      </Section>
      <Section titre="Client">
        <div className="flex flex-wrap items-center gap-2">
          <Deroulant
            libelle="Le suivi du client…"
            titre="Le suivi du client…"
            variante="outline"
            taille="sm"
            declencheur={
              <>
                <span className="truncate">{client.nom}</span>
                <EllipsisVertical {...I} data-icon="inline-end" />
              </>
            }
            sections={sectionsClient}
          />
          {ouverte ? (
            <Bouton variante="outline" taille="sm" onClick={() => void faireAction()}>
              <Check {...I} data-icon="inline-start" />
              Faire l&apos;action, puis la cocher
            </Bouton>
          ) : client.prochaine_action ? (
            <Bouton variante="outline" taille="sm" className={enRetard ? 'text-red-500' : undefined} title={client.prochaine_action} onClick={() => ouvrir('action')}>
              <ClipboardCheck {...I} data-icon="inline-start" />
              Prochaine action, {delai(actionLe)}
            </Bouton>
          ) : (
            <Bouton variante="outline" taille="sm" onClick={() => ajouter('action')}>
              <Plus {...I} data-icon="inline-start" />
              Noter la prochaine action
            </Bouton>
          )}
        </div>
      </Section>
    </Feuille>
  );
}

/* ═════════ la fenêtre « Ajouter au suivi » : la Dialog de la référence ═════════ */
function FenetreSuivi({ client, typeInitial, fermer, ajoute }: { client: any; typeInitial: TypeSuivi; fermer: () => void; ajoute: (entree: any, type: TypeSuivi) => void }) {
  const depot: any = useDepot();
  const [type, setType] = useState<TypeSuivi>(typeInitial);
  const [contenu, setContenu] = useState('');
  const [jour, setJour] = useState(aujourdHui());
  const [heureSaisie, setHeureSaisie] = useState(champHeure(new Date()));
  const [echeanceLe, setEcheanceLe] = useState('');
  const [statut, setStatut] = useState<string>(client.statut);
  const [envoi, setEnvoi] = useState(false);
  const complet = (type === 'statut' ? statut !== client.statut : contenu.trim() !== '') && !!jour;

  async function soumettre() {
    if (!complet || envoi) return;
    setEnvoi(true);
    const entree = await tenter(
      () =>
        depot.ajouterSuivi(client.id, {
          type,
          contenu: contenu.trim() || null,
          date_le: instant(jour, heureSaisie),
          echeance: echeanceLe || null,
          nouveau_statut: statut,
        }),
      'Ajouté au suivi',
    );
    setEnvoi(false);
    if (entree) ajoute(entree, type);
  }

  return (
    <Fenetre
      ouverte
      fermer={() => !envoi && fermer()}
      fermable={!envoi}
      titre="Ajouter au suivi"
      description={`${client.nom}. L'entrée s'ajoute à l'historique de la fiche${type === 'action' ? ' et devient sa prochaine action' : type === 'statut' ? ' et change son statut' : ''}.`}
      pied={
        <>
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-suivi" disabled={!complet || envoi}>
            <Check {...I} data-icon="inline-start" />
            {envoi ? 'Enregistrement…' : 'Ajouter au suivi'}
          </Bouton>
        </>
      }
    >
      <form
        id="efd-form-suivi"
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void soumettre();
        }}
      >
        <Champ libelle="Type" pour="suivi-type">
          <ListeNative id="suivi-type" value={type} onChange={(e) => setType(e.target.value as TypeSuivi)}>
            {Object.entries(TYPES_SUIVI).map(([cle, t]: [string, any]) => (
              <option key={cle} value={cle}>
                {t.nom}
              </option>
            ))}
          </ListeNative>
        </Champ>
        {type === 'statut' ? (
          <Champ libelle="Nouveau statut" pour="suivi-statut">
            <ListeNative id="suivi-statut" value={statut} onChange={(e) => setStatut(e.target.value)}>
              {(ORDRE_STATUTS as string[]).map((st) => (
                <option key={st} value={st}>
                  {(STATUTS as any)[st]}
                </option>
              ))}
            </ListeNative>
          </Champ>
        ) : type === 'action' ? (
          <Champ libelle="Échéance (facultatif)" pour="suivi-echeance">
            <input id="suivi-echeance" type="date" className={ENTREE} value={echeanceLe} onChange={(e) => setEcheanceLe(e.target.value)} />
          </Champ>
        ) : (
          <span />
        )}
        <Champ libelle="Texte" pour="suivi-texte" className="sm:col-span-2" aide="L'entrée est signée du compte connecté. Elle se retire ensuite depuis sa page, avec une confirmation. ⌘ Entrée pour l'ajouter.">
          <textarea
            id="suivi-texte"
            autoFocus
            className={ZONE}
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                void soumettre();
              }
            }}
            placeholder={INVITES[type]}
          />
        </Champ>
        <Champ libelle="Date" pour="suivi-date">
          <input id="suivi-date" type="date" required className={ENTREE} value={jour} onChange={(e) => setJour(e.target.value)} />
        </Champ>
        <Champ libelle="Heure" pour="suivi-heure">
          <input id="suivi-heure" type="time" className={ENTREE} value={heureSaisie} onChange={(e) => setHeureSaisie(e.target.value)} />
        </Champ>
      </form>
    </Fenetre>
  );
}
