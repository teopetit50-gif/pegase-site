/* Les morceaux de page de la référence (efferd.com/view/dashboard-12, shadcn/ui « nova »), partagés par les pages
   refaites le 13/12/2026 : la page elle-même, les onglets « line », l'Alert, l'Empty, la Sheet de détail, la Dialog,
   la barre de sélection flottante, le groupe de bascules et la pagination du tableau. Chacun reprend le balisage de
   shadcn avec ses classes ; leurs règles viennent de la feuille de la référence, recopiées dans ./tw.css par
   outils/efferd-tw/generer.py (qui lit ce fichier). Rien ici n'invente un dessin : ce sont les pièces de l'agenda
   (./pages/Agenda.tsx), sorties pour servir aux autres pages. */
import { Fragment, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, ChevronUp, Info, X } from 'lucide-react';
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components';
import Link from '../lien';
import { Deroulant } from './menus';
import { Bouton, CarteContenu, Carte, CarteEntete, CarteTitre, Chiffre, Indice, ONGLETS, ONGLET_LIGNE, TABLEAU, TABLEAU_TETE, cx, useLg } from './ui';

export const I = { 'aria-hidden': true } as const;

/* ——— La page : la colonne de cartes de la référence (gap-4, p-4), qui défile seule sous la barre du haut ——— */
export function Page({ titre, children, className }: { titre: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx('efd flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto p-4', className)}>
      <h1 className="sr-only">{titre}</h1>
      {children}
    </div>
  );
}

/* ——— Le fil d'Ariane (Breadcrumb de shadcn « nova ») : les pages au-dessus, puis la page où l'on est ——— */
export function FilAriane({ elements }: { elements: { texte: ReactNode; href?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" data-slot="breadcrumb" className="min-w-0">
      <ol data-slot="breadcrumb-list" className="cn-breadcrumb-list flex flex-wrap items-center break-words">
        {elements.map((e, i) => (
          <Fragment key={i}>
            {i > 0 ? (
              <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className="cn-breadcrumb-separator">
                <ChevronRight />
              </li>
            ) : null}
            <li data-slot="breadcrumb-item" className="cn-breadcrumb-item inline-flex items-center">
              {e.href && i < elements.length - 1 ? (
                <Link href={e.href} data-slot="breadcrumb-link" className="cn-breadcrumb-link">
                  {e.texte}
                </Link>
              ) : (
                <span data-slot="breadcrumb-page" role="link" aria-disabled="true" aria-current="page" className="cn-breadcrumb-page">
                  {e.texte}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

/* ——— Un chiffre clé : la carte KPI de la référence (titre xs, « (i) », chiffre 24 px, une ligne dessous) ——— */
export function ChiffreCle({ titre, indice, valeur, sous, action, className }: { titre: string; indice?: ReactNode; valeur: ReactNode; sous?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <Carte className={className}>
      <CarteEntete>
        <CarteTitre>
          {titre}
          {indice ? <Indice libelle={`À propos : ${titre}`} texte={indice} /> : null}
        </CarteTitre>
        {action}
      </CarteEntete>
      <CarteContenu className="flex flex-row items-baseline gap-2">
        <Chiffre>{valeur}</Chiffre>
        {sous ? <span className="min-w-0 truncate text-muted-foreground text-xs tabular-nums">{sous}</span> : null}
      </CarteContenu>
    </Carte>
  );
}

/* ——— Les onglets « line » (le calendrier de la référence), en liens : chacun garde son adresse ——— */
/** Un onglet mène à une adresse (`href`) ou change un réglage de la page (`faire`, la période de l'Activité). */
export type Onglet = { cle: string; libelle: ReactNode; href?: string; faire?: () => void; compte?: number | null };
export function OngletsLigne({ libelle, onglets, actif, className }: { libelle: string; onglets: Onglet[]; actif: string; className?: string }) {
  const boutons = onglets.some((o) => o.faire);
  const Liste = boutons ? 'div' : 'nav';
  return (
    <div data-slot="tabs" data-orientation="horizontal" className={cx('cn-tabs group/tabs flex min-w-0 data-horizontal:flex-col', className)}>
      <Liste aria-label={libelle} role={boutons ? 'tablist' : undefined} data-slot="tabs-list" data-variant="line" className={cx(ONGLETS, 'h-10 w-fit max-w-full gap-1 overflow-x-auto bg-transparent')} style={{ justifyContent: 'flex-start' }}>
        {onglets.map((o) => {
          const dedans = (
            <>
              {o.libelle}
              {o.compte != null ? <span className="text-muted-foreground text-xs tabular-nums">{o.compte}</span> : null}
            </>
          );
          return o.faire ? (
            <button key={o.cle} type="button" role="tab" aria-selected={o.cle === actif} className={ONGLET_LIGNE} data-active={o.cle === actif ? '' : undefined} onClick={o.faire}>
              {dedans}
            </button>
          ) : (
            <Link key={o.cle} href={o.href ?? '#'} className={ONGLET_LIGNE} data-active={o.cle === actif ? '' : undefined} aria-current={o.cle === actif ? 'page' : undefined}>
              {dedans}
            </Link>
          );
        })}
      </Liste>
    </div>
  );
}

/* ——— L'Alert (nova) : une icône, un titre, une phrase, et son bouton à droite ——— */
export function Alerte({ titre, children, action, rouge = false, icone }: { titre: ReactNode; children?: ReactNode; action?: ReactNode; rouge?: boolean; icone?: ReactNode }) {
  return (
    <div role={rouge ? 'alert' : 'status'} data-slot="alert" className={cx('cn-alert group/alert relative grid w-full', rouge ? 'cn-alert-variant-destructive' : 'cn-alert-variant-default')}>
      {icone ?? <Info {...I} />}
      <div data-slot="alert-title" className="cn-alert-title">
        {titre}
      </div>
      {children ? (
        <div data-slot="alert-description" className="cn-alert-description">
          {children}
        </div>
      ) : null}
      {action ? (
        <div data-slot="alert-action" className="cn-alert-action">
          {action}
        </div>
      ) : null}
    </div>
  );
}

/* ——— L'Empty (nova) : l'icône dans son carré, un titre, une phrase, et au besoin un geste ——— */
export function Vide({ icone, titre, children, action, className }: { icone: ReactNode; titre: ReactNode; children?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div data-slot="empty" className={cx('cn-empty flex min-w-0 flex-1 flex-col items-center justify-center border text-center', className)}>
      <div data-slot="empty-header" className="cn-empty-header flex max-w-sm flex-col items-center">
        <div data-slot="empty-icon" data-variant="icon" className="cn-empty-media cn-empty-media-icon flex shrink-0 items-center justify-center">
          {icone}
        </div>
        <div data-slot="empty-title" className="cn-empty-title">
          {titre}
        </div>
        {children ? (
          <div data-slot="empty-description" className="cn-empty-description text-muted-foreground">
            {children}
          </div>
        ) : null}
      </div>
      {action ? (
        <div data-slot="empty-content" className="cn-empty-content flex w-full max-w-sm min-w-0 flex-col items-center">
          {action}
        </div>
      ) : null}
    </div>
  );
}

/* ——— Le groupe de bascules « outline » (ToggleGroup) et un de ses éléments ——— */
export function Bascules({ libelle, children }: { libelle: string; children: ReactNode }) {
  return (
    <div role="radiogroup" aria-label={libelle} data-slot="toggle-group" data-variant="outline" data-size="sm" data-spacing="0" className="cn-toggle-group group/toggle-group flex w-fit items-center">
      {children}
    </div>
  );
}
export function Bascule({ actif, libelle, onClick, children, titre }: { actif: boolean; libelle: string; onClick: () => void; children: ReactNode; titre?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={actif}
      aria-label={titre ? libelle : undefined}
      title={titre}
      data-slot="toggle-group-item"
      data-state={actif ? 'on' : 'off'}
      data-variant="outline"
      data-size="sm"
      data-spacing="0"
      className="cn-toggle cn-toggle-variant-outline cn-toggle-size-sm cn-toggle-group-item group/toggle inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none focus:z-10 focus-visible:z-10 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/* ——— Une puce de filtre : son nom, et la croix qui le retire ——— */
export function Puce({ libelle, retirer }: { libelle: string; retirer: () => void }) {
  return (
    <Bouton variante="secondary" taille="xs" aria-label={`Retirer le filtre ${libelle}`} title="Retirer ce filtre" onClick={retirer}>
      {libelle}
      <X {...I} data-icon="inline-end" />
    </Bouton>
  );
}

/* ——— La barre d'actions de la sélection, flottante en bas, au dessin du menu de la référence ——— */
export function BarreSelection({ texte, vider, children }: { texte: ReactNode; vider: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 z-50 flex justify-center" style={{ bottom: 16 }}>
      <div role="toolbar" aria-label="Sélection" className="efd flex items-center gap-2 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
        <span className="px-2 text-sm tabular-nums">{texte}</span>
        {children}
        <Bouton variante="ghost" taille="icon-sm" aria-label="Tout désélectionner" title="Tout désélectionner (Échap)" onClick={vider}>
          <X {...I} />
        </Bouton>
      </div>
    </div>
  );
}

/* ——— La Sheet de détail (à droite, sans voile) : en-tête (pastille, ligne précédente et suivante, fermer), titre,
   description, corps qui défile en sections, pied. Échap la ferme quand aucun menu ni aucune fenêtre n'est ouvert. ——— */
export function Feuille({
  libelle,
  marque,
  titre,
  description,
  precedente,
  suivante,
  position,
  fermer,
  pied,
  children,
  large = false,
}: {
  libelle: string;
  marque?: ReactNode;
  titre: ReactNode;
  description?: ReactNode;
  precedente?: (() => void) | null;
  suivante?: (() => void) | null;
  /** « 2 sur 7 », quand la feuille parcourt une liste */
  position?: string | null;
  fermer: () => void;
  pied?: ReactNode;
  children: ReactNode;
  /** une feuille plus large (32rem au lieu de 24), pour lire un mail ou une discussion */
  large?: boolean;
}) {
  useEffect(() => {
    const echap = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('[role=dialog], [aria-modal=true], [role=menu]')) fermer();
    };
    document.addEventListener('keydown', echap);
    return () => document.removeEventListener('keydown', echap);
  }, [fermer]);
  const parcours = precedente !== undefined || suivante !== undefined;
  return (
    <aside aria-label={libelle} data-slot="sheet-content" data-side="right" className={cx('efd cn-sheet-content fixed flex flex-col shadow-lg', large && 'sm:max-w-lg')}>
      <div data-slot="sheet-header" className="cn-sheet-header flex flex-col">
        <div className="flex items-center gap-1">
          {marque}
          <span className="ms-auto flex items-center gap-1">
            {position ? <span className="px-1 text-muted-foreground text-xs tabular-nums">{position}</span> : null}
            {parcours ? (
              <>
                <Bouton variante="ghost" taille="icon-sm" aria-label="Ligne précédente" title="Ligne précédente (↑)" disabled={!precedente} onClick={() => precedente?.()}>
                  <ChevronUp {...I} />
                </Bouton>
                <Bouton variante="ghost" taille="icon-sm" aria-label="Ligne suivante" title="Ligne suivante (↓)" disabled={!suivante} onClick={() => suivante?.()}>
                  <ChevronDown {...I} />
                </Bouton>
              </>
            ) : null}
            <Bouton variante="ghost" taille="icon-sm" aria-label="Fermer" title="Fermer (Échap)" onClick={fermer}>
              <X {...I} />
            </Bouton>
          </span>
        </div>
        <h2 data-slot="sheet-title" className="cn-sheet-title">
          {titre}
        </h2>
        {description ? (
          <p data-slot="sheet-description" className="cn-sheet-description">
            {description}
          </p>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto px-4">{children}</div>
      {pied ? (
        <div data-slot="sheet-footer" className="cn-sheet-footer flex flex-wrap items-center">
          {pied}
        </div>
      ) : null}
    </aside>
  );
}
/** Une section du corps d'une feuille : son titre en petit, puis son contenu, séparée de la suivante par un filet. */
export function Section({ titre, children, className }: { titre: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx('flex flex-col gap-2 border-b py-4 text-sm last:border-b-0', className)}>
      <h3 className="text-muted-foreground text-xs">{titre}</h3>
      {children}
    </section>
  );
}
/** Des paires « libellé : valeur » en deux colonnes (le détail d'une ligne). */
export function Proprietes({ lignes }: { lignes: [ReactNode, ReactNode][] }) {
  return (
    <dl className="grid gap-x-4 gap-y-2" style={{ gridTemplateColumns: 'minmax(7rem, auto) 1fr' }}>
      {lignes.map(([k, v], i) => (
        <div key={i} className="contents">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="min-w-0">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
export const LIEN = 'underline-offset-4 hover:underline';

/* ——— La Dialog (nova) : le voile, la fenêtre au centre, un titre, une phrase, le corps, et le pied grisé ——— */
export function Fenetre({
  ouverte,
  fermer,
  titre,
  description,
  pied,
  children,
  fermable = true,
  large = false,
}: {
  ouverte: boolean;
  fermer: () => void;
  titre: ReactNode;
  description?: ReactNode;
  pied?: ReactNode;
  children?: ReactNode;
  fermable?: boolean;
  large?: boolean;
}) {
  /* La Dialog est en « display: contents » (ses blocs sont les rangées de la grille dialog-content) : elle ne peut
     pas prendre le focus elle-même. Sans champ en autoFocus, le focus restait sur la page et Échap ne fermait
     rien ; comme la Dialog de la référence, on le pose sur le premier élément atteignable de la fenêtre. */
  const tete = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ouverte) return;
    const id = requestAnimationFrame(() => {
      const boite = tete.current?.closest<HTMLElement>('[data-slot=dialog-content]');
      if (!boite || boite.contains(document.activeElement)) return;
      boite.querySelector<HTMLElement>('input:not([type=hidden]):not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])')?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [ouverte]);
  return (
    <ModalOverlay isOpen={ouverte} onOpenChange={(o) => !o && fermable && fermer()} isDismissable={fermable} isKeyboardDismissDisabled={!fermable} data-slot="dialog-overlay" className="efd cn-dialog-overlay fixed inset-0 isolate z-50">
      <Modal data-slot="dialog-content" className={cx('cn-dialog-content fixed top-[50%] left-[50%] z-50 w-full translate-x-[-50%] translate-y-[-50%] outline-none', large && 'sm:max-w-lg')} style={{ maxHeight: 'calc(100dvh - 2rem)', overflowY: 'auto' }}>
        <Dialog className="contents outline-none">
          <div ref={tete} data-slot="dialog-header" className="cn-dialog-header flex flex-col">
            <Heading slot="title" data-slot="dialog-title" className="cn-dialog-title cn-font-heading">
              {titre}
            </Heading>
            {description ? (
              <p data-slot="dialog-description" className="cn-dialog-description">
                {description}
              </p>
            ) : null}
          </div>
          {children}
          {pied ? (
            <div data-slot="dialog-footer" className="cn-dialog-footer flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              {pied}
            </div>
          ) : null}
          {fermable ? (
            <Bouton variante="ghost" taille="icon-sm" className="cn-dialog-close" aria-label="Fermer" title="Fermer" onClick={fermer}>
              <X {...I} />
            </Bouton>
          ) : null}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

/* ——— Le tableau « At-risk deals » : l'en-tête (au-delà de 1024 px), puis les rangées que la page donne ——— */
export function Tableau({ libelle, colonnes, grille, children, className }: { libelle: string; colonnes: ReactNode[]; grille: CSSProperties; children: ReactNode; className?: string }) {
  const lg = useLg();
  return (
    <div className={cx(TABLEAU, className)} role="table" aria-label={libelle}>
      {lg ? (
        <div role="row" className={TABLEAU_TETE} style={grille}>
          {colonnes.map((c, i) => (
            <span key={i} role="columnheader" className="min-w-0 truncate">
              {c}
            </span>
          ))}
        </div>
      ) : null}
      {children}
    </div>
  );
}

/* ——— La pagination du tableau : lignes par page, « 1-10 sur 42 », page précédente et suivante ——— */
export function Pagination({ total, page, parPage, changer }: { total: number; page: number; parPage: number; changer: (p: { page?: number; parPage?: number }) => void }) {
  const nbPages = Math.max(1, Math.ceil(total / parPage));
  const p = Math.min(page, nbPages);
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 text-muted-foreground text-sm">
      <div className="flex items-center gap-2">
        <Deroulant
          libelle="Lignes par page"
          titre="Lignes par page"
          declencheur={
            <>
              <span className="tabular-nums">{parPage}</span>
              <ChevronsUpDown {...I} data-icon="inline-end" />
            </>
          }
          sections={[{ id: 'n', choix: 'unique', coches: [String(parPage)], elements: [10, 25, 50].map((k) => ({ id: String(k), texte: String(k), faire: () => changer({ parPage: k, page: 1 }) })) }]}
        />
        <span>lignes par page</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="tabular-nums">
          {total ? (p - 1) * parPage + 1 : 0}-{Math.min(p * parPage, total)} sur {total}
        </span>
        <Bouton variante="outline" taille="icon-sm" aria-label="Page précédente" title="Page précédente" disabled={p <= 1} onClick={() => changer({ page: p - 1 })}>
          <ChevronLeft {...I} />
        </Bouton>
        <Bouton variante="outline" taille="icon-sm" aria-label="Page suivante" title="Page suivante" disabled={p >= nbPages} onClick={() => changer({ page: p + 1 })}>
          <ChevronRight {...I} />
        </Bouton>
      </div>
    </div>
  );
}

/** Le titre d'un groupe de lignes (« En retard 3 ») avec, au besoin, le bouton qui le replie. */
export function TitreGroupe({ libelle, compte, replie, basculer, apres }: { libelle: ReactNode; compte?: number; replie?: boolean; basculer?: () => void; apres?: ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-3 text-muted-foreground text-xs">
      {basculer ? (
        <button type="button" className="-ms-1 flex items-center gap-1 hover:text-foreground" aria-expanded={!replie} onClick={basculer}>
          <ChevronDown {...I} width={14} height={14} style={replie ? { transform: 'rotate(-90deg)' } : undefined} />
          <h3>{libelle}</h3>
        </button>
      ) : (
        <h3>{libelle}</h3>
      )}
      {compte != null ? <span className="tabular-nums">{compte}</span> : null}
      {apres}
    </div>
  );
}

/* ——— Les champs (Field, Label, Input, Textarea, NativeSelect de shadcn « nova ») ——— */
export const ENTREE = 'cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';
export const ZONE = 'cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50';
/** Un champ : son libellé au-dessus, l'entrée, puis l'aide ou l'erreur. `pour` relie le libellé à l'entrée (son id). */
export function Champ({ libelle, pour, aide, erreur, children, className }: { libelle: ReactNode; pour?: string; aide?: ReactNode; erreur?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div data-slot="field" data-orientation="vertical" data-invalid={erreur ? 'true' : undefined} className={cx('cn-field group/field flex w-full flex-col', className)}>
      <label data-slot="field-label" htmlFor={pour} className="cn-label cn-field-label flex w-fit items-center select-none">
        {libelle}
      </label>
      {children}
      {erreur ? (
        <div role="alert" data-slot="field-error" className="cn-field-error text-destructive">
          {erreur}
        </div>
      ) : aide ? (
        <p data-slot="field-description" className="cn-field-description text-left text-muted-foreground">
          {aide}
        </p>
      ) : null}
    </div>
  );
}
/** La liste déroulante native (NativeSelect) : le select sans flèche du système, et le chevron de la référence. */
export function ListeNative({ children, className, ...p }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div data-slot="native-select-wrapper" className={cx('cn-native-select-wrapper group/native-select relative w-full', className)}>
      <select data-slot="native-select" className="cn-native-select outline-none disabled:pointer-events-none disabled:cursor-not-allowed" {...p}>
        {children}
      </select>
      <ChevronDown {...I} data-slot="native-select-icon" className="cn-native-select-icon pointer-events-none absolute select-none" />
    </div>
  );
}
