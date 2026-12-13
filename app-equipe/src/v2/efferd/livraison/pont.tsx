/* ══════════════════════════════════════════════════════════════════════
   Le pont des écrans de livraison (13/12/2026) : les pièces que la mise en
   place, la formation, le démarrage, le suivi mensuel et le jalon tiraient
   des anciennes pages (CarteCentrale de Linear, Note et Interrupteur
   d'espace2, menus de Linear, icônes de Daliro), refaites sur les
   composants de la référence (efferd dashboard-12), avec les mêmes noms et
   les mêmes propriétés : la logique des écrans reste telle quelle.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Bot, Circle, CircleCheck, CircleDashed, CircleDot, CircleX, Clock, Flag, MoreHorizontal, Signal, SignalHigh, SignalLow, SignalMedium, TriangleAlert } from 'lucide-react';
import { Badge as BadgeRef, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, cx, type TeinteBadge } from '../ui';
import { Fenetre, I, Proprietes } from '../blocs';
import { Deroulant, type ElementMenu } from '../menus';
import { DalIcone as DalIconeAvant, type NomDalIcone } from '../../daliro/DalIcone';

export type NavCarte = { position: number; total: number; precedente?: () => void; suivante?: () => void };

/** La carte au milieu d'avant (lin/CarteCentrale.tsx) : la fenêtre de la référence, son titre, la ligne d'état, le corps, le pied. */
export function CarteCentrale({
  ouverte,
  fermer,
  libelle,
  sur,
  statut,
  nav,
  gauche,
  piedGauche,
  titre,
  chiffre,
  echeance,
  children,
  notes,
  actions,
}: {
  ouverte: boolean;
  fermer: () => void;
  libelle: string;
  sur: string;
  statut?: ReactNode;
  nav?: NavCarte | null;
  gauche?: ReactNode;
  piedGauche?: ReactNode;
  titre: ReactNode;
  chiffre?: ReactNode;
  echeance?: { texte: string; urgence?: 'retard' | 'aujourdhui' } | null;
  children?: ReactNode;
  notes?: ReactNode;
  actions?: ReactNode;
  classe?: string;
}) {
  return (
    <Fenetre
      ouverte={ouverte}
      fermer={fermer}
      large
      titre={<span aria-label={libelle}>{titre}</span>}
      description={sur.charAt(0) + sur.slice(1).toLowerCase()}
      pied={
        <div className="flex w-full min-w-0 flex-wrap items-center justify-end gap-2">
          {nav ? (
            <div className="flex flex-1 items-center gap-2">
              <Bouton variante="outline" taille="sm" disabled={!nav.precedente} onClick={nav.precedente}>
                Précédent
              </Bouton>
              <Bouton variante="outline" taille="sm" disabled={!nav.suivante} onClick={nav.suivante}>
                Suivant
              </Bouton>
              <span className="text-muted-foreground text-xs tabular-nums">{`${nav.position}/${nav.total}`}</span>
            </div>
          ) : null}
          {actions}
        </div>
      }
    >
      <div className="flex min-w-0 flex-col gap-4 text-sm">
        {statut || chiffre || echeance ? (
          <div className="flex flex-wrap items-center gap-2">
            {statut ? (
              <BadgeRef couleur="contour" className="gap-1">
                {statut}
              </BadgeRef>
            ) : null}
            {chiffre ? <BadgeRef couleur="neutre">{chiffre}</BadgeRef> : null}
            {echeance ? (
              <BadgeRef couleur={echeance.urgence === 'retard' ? 'rouge' : echeance.urgence === 'aujourdhui' ? 'ambre' : 'contour'} className="gap-1">
                <Clock {...I} className="size-3" />
                {echeance.texte}
              </BadgeRef>
            ) : null}
          </div>
        ) : null}
        {gauche ? (
          <div className="flex flex-col gap-2">
            {gauche}
            {piedGauche}
          </div>
        ) : null}
        {children}
        {notes}
      </div>
    </Fenetre>
  );
}

/** La feuille (un devis, un PV) posée dans la carte au milieu. */
export function Feuille({ titre, sous, nom, sousNom, lignes, texte, total }: { titre: string; sous?: string | null; nom?: string | null; sousNom?: string[]; lignes?: [string, string][]; texte?: string | null; total?: [string, string] | null }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 text-sm">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-medium">{titre}</p>
        <p className="text-muted-foreground text-xs">{sous ?? ''}</p>
      </div>
      {nom || sousNom?.length ? (
        <div className="flex flex-col gap-0.5">
          {nom ? <p className="font-medium">{nom}</p> : null}
          {(sousNom ?? []).map((s) => (
            <p key={s} className="text-muted-foreground text-xs">
              {s}
            </p>
          ))}
        </div>
      ) : null}
      {texte ? <p className="whitespace-pre-line text-pretty">{texte}</p> : <Proprietes lignes={(lignes ?? []).map(([l, v]) => [l, v])} />}
      {total ? (
        <div className="flex justify-between border-t pt-3 font-medium">
          <span>{total[0]}</span>
          <span>{total[1]}</span>
        </div>
      ) : null}
    </div>
  );
}

type Teinte = 'gris' | 'bleu' | 'vert' | 'orange' | 'rouge' | 'violet' | 'ambre' | string;

/** La note d'espace2 : une phrase grisée dans un cadre, rouge pour une alerte. */
export function Note({ teinte = 'gris', children, role }: { teinte?: Teinte; children: ReactNode; role?: 'status' | 'alert' }) {
  return (
    <p role={role} className={cx('rounded-lg border bg-card p-3 text-pretty text-sm', teinte === 'rouge' ? 'text-destructive' : 'text-muted-foreground')}>
      {children}
    </p>
  );
}

const TEINTES: Record<string, TeinteBadge> = { gris: 'neutre', bleu: 'contour', vert: 'emeraude', orange: 'ambre', ambre: 'ambre', rouge: 'rouge', violet: 'contour' };
/** Le badge d'espace2, rendu par celui de la référence. */
export function Badge({ teinte = 'gris', children, title }: { teinte?: Teinte; moyen?: boolean; children: ReactNode; title?: string }) {
  return (
    <BadgeRef couleur={TEINTES[teinte] || 'neutre'} titre={title}>
      {children}
    </BadgeRef>
  );
}

/** L'interrupteur (Switch de la référence) et sa phrase. */
export function Interrupteur({ actif, onChange, children, desactive }: { actif: boolean; onChange: (v: boolean) => void; children: ReactNode; desactive?: boolean }) {
  const etat = actif ? { 'data-checked': '' } : { 'data-unchecked': '' };
  return (
    <label className={cx('flex items-center gap-3 text-sm', desactive ? 'opacity-50' : null)}>
      <button
        type="button"
        role="switch"
        aria-checked={actif}
        disabled={desactive}
        data-slot="switch"
        data-size="default"
        {...etat}
        onClick={() => onChange(!actif)}
        className="cn-switch peer group/switch relative inline-flex shrink-0 items-center outline-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span data-slot="switch-thumb" {...etat} className="cn-switch-thumb pointer-events-none block ring-0 transition-transform" />
      </button>
      <span className="min-w-0 text-pretty">{children}</span>
    </label>
  );
}

/** Un menu à contenu libre (lin/Lin.tsx, Menu) : un bouton, puis une boîte sous lui ; Échap ou un clic dehors la ferment. */
export function Menu({ bouton, children, largeur }: { bouton: (ouvert: boolean, basculer: () => void) => ReactNode; children: (fermer: () => void) => ReactNode; largeur?: number }) {
  const [ouvert, setOuvert] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: MouseEvent) => {
      if (boite.current && !boite.current.contains(e.target as Node)) setOuvert(false);
    };
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && setOuvert(false);
    document.addEventListener('mousedown', dehors);
    document.addEventListener('keydown', echap);
    return () => {
      document.removeEventListener('mousedown', dehors);
      document.removeEventListener('keydown', echap);
    };
  }, [ouvert]);
  const style: CSSProperties = { width: largeur ?? 260 };
  return (
    <div ref={boite} className="relative inline-flex">
      {bouton(ouvert, () => setOuvert((o) => !o))}
      {ouvert ? (
        <div className="cn-popover-content absolute top-full left-0 z-50 mt-1 flex flex-col gap-2" style={style}>
          {children(() => setOuvert(false))}
        </div>
      ) : null}
    </div>
  );
}

export type Option = { cle: string; libelle: string; icone?: ReactNode; meta?: string; coche?: boolean; href?: string; action?: () => void };
const enElements = (options: Option[]): ElementMenu[] => options.map((o) => ({ id: o.cle, texte: o.meta ? `${o.libelle} · ${o.meta}` : o.libelle, mots: o.libelle, icone: o.icone, faire: o.action, href: o.href }));

/** Le menu d'options de Linear : le déroulant de la référence ; une option cochée se montre cochée. */
export function MenuOptions({ declencheur, titre, options, libelle }: { declencheur: ReactNode; titre: string; options: Option[]; teinte?: string; largeur?: number; aDroite?: boolean; plat?: boolean; libelle?: string; raccourci?: string; rond?: boolean }) {
  const coches = options.filter((o) => o.coche).map((o) => o.cle);
  return <Deroulant libelle={libelle || titre} titre={libelle || titre} declencheur={declencheur} sections={[{ titre, choix: coches.length || options.some((o) => o.coche === false) ? 'unique' : undefined, coches, elements: enElements(options) }]} />;
}

/** Le menu « … » d'une ligne. */
export function MenuActions({ titre, options }: { titre: string; options: Option[]; rond?: boolean; aGauche?: boolean }) {
  return <Deroulant libelle={titre} titre={titre} variante="ghost" taille="icon-sm" declencheur={<MoreHorizontal {...I} />} sections={[{ elements: enElements(options) }]} />;
}

/** Le menu de Daliro et de Tavaro : la même chose, sous une icône. */
export type OptionMenu = { libelle: string; action?: () => void; href?: string; icone?: unknown; danger?: boolean; desactive?: boolean; actif?: boolean };
export function DalMenu({ libelle, options }: { libelle: string; options: OptionMenu[]; icone?: unknown; alignement?: 'gauche' | 'droite'; plein?: boolean; actif?: boolean }) {
  return (
    <Deroulant
      libelle={libelle}
      titre={libelle}
      variante="ghost"
      taille="icon-sm"
      declencheur={<MoreHorizontal {...I} />}
      sections={[{ elements: options.map((o, i) => ({ id: String(i), texte: o.libelle, faire: o.action, href: o.href, desactive: o.desactive })) }]}
    />
  );
}
export const TavMenu = DalMenu;

/** La carte de droite de Linear (un titre, une action, un corps). */
export function CarteDroite({ titre, action, children }: { titre: string; action?: ReactNode; children: ReactNode }) {
  return (
    <Carte className="min-w-0" aria-label={titre}>
      <CarteEntete>
        <CarteTitre>{titre}</CarteTitre>
        {action}
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-2 text-sm">{children}</CarteContenu>
    </Carte>
  );
}

/** Les cadres de Plain et de Varelo : une carte de la référence. */
export function PlainCarte({ className, children }: { className?: string; children: ReactNode }) {
  return <Carte className={cx('min-w-0', className)}>{children}</Carte>;
}
export const VarCarte = PlainCarte;

/** La priorité de Linear, en barres de signal. */
export function IconePriorite({ niveau, titre }: { niveau: 0 | 1 | 2 | 3 | 4; titre: string }) {
  const C = niveau === 1 ? TriangleAlert : niveau === 2 ? SignalHigh : niveau === 3 ? SignalMedium : niveau === 4 ? SignalLow : Signal;
  return (
    <span className={cx('inline-flex', niveau === 1 ? 'text-destructive' : 'text-muted-foreground')} role="img" aria-label={titre} title={titre}>
      <C {...I} className="size-4" />
    </span>
  );
}

/** La santé d'un lot (IconesProjet) : un point de couleur, comme les badges de la référence. */
export function IconeSante({ etat }: { etat: 'on' | 'risk' | 'off' | null }) {
  const C = etat === 'on' ? CircleCheck : etat === 'risk' ? CircleDot : etat === 'off' ? CircleX : Circle;
  return <C {...I} className={cx('size-4', etat === 'on' ? 'text-foreground' : etat === 'off' ? 'text-destructive' : 'text-muted-foreground')} />;
}

/** L'état d'avancement d'un lot (IconesProjet) : l'anneau de la référence. */
export function IconeStatut({ statut, pct = 0 }: { statut: string; pct?: number }) {
  const r = 6;
  const c = 2 * Math.PI * r;
  const fait = statut === 'receptionne' ? 100 : Math.max(0, Math.min(100, pct));
  return (
    <svg viewBox="0 0 16 16" className="size-4 text-foreground" aria-hidden="true">
      <circle cx="8" cy="8" r={r} fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth={2} />
      <circle cx="8" cy="8" r={r} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray={`${(c * fait) / 100} ${c}`} transform="rotate(-90 8 8)" />
    </svg>
  );
}

/* Les icônes de Daliro qui disent un état prennent celles de lucide, comme la référence ; les autres restent. */
const LUCIDE: Partial<Record<string, typeof Circle>> = {
  IssueStatusDone: CircleCheck,
  IssueStatusTodo: Circle,
  IssueStatusStarted: CircleDot,
  IssueStatusReview: CircleDot,
  IssueStatusBacklog: CircleDashed,
  IssueStatusTriage: CircleDashed,
  StatusCanceled: CircleX,
  Agent: Bot,
  Flag,
  Clock,
  Alert: TriangleAlert,
};
export function DalIcone({ nom, taille = 16, className, style }: { nom: NomDalIcone; taille?: number; className?: string; style?: CSSProperties }) {
  const C = LUCIDE[nom];
  if (C) return <C {...I} width={taille} height={taille} className={className} style={style} />;
  return <DalIconeAvant nom={nom} taille={taille} className={className} style={style} />;
}
export type { NomDalIcone };

/* le crochet d'ouverture de Tamila (un état et la boîte qui se ferme au clic dehors) : de la logique, sans dessin */
export { useOuvert } from '../../tamila/Pilotage';
