/* Les briques des onglets de la fiche client refaits sur la référence (efferd dashboard-12), 13/12/2026.
   Rien de neuf : la carte, son en-tête et son « (i) », la liste en rangées du tableau « At-risk deals »
   (rangée filetée, px-3 py-2.5), le repère à droite (rouge quand il est en retard) et la phrase d'une carte vide. */
import type { ReactNode } from 'react';
import { Carte, CarteContenu, CarteEntete, CarteTitre, Indice, TABLEAU, TABLEAU_RANGEE, cx } from '../ui';

/** Une carte de la référence : le titre en petit (avec son « (i) »), ce qu'on fait à droite, puis le contenu. */
export function CarteOnglet({ titre, indice, action, className, contenu, children, id }: { titre: ReactNode; indice?: ReactNode; action?: ReactNode; className?: string; contenu?: string; children: ReactNode; id?: string }) {
  return (
    <Carte className={className}>
      <CarteEntete>
        <CarteTitre id={id}>
          {titre}
          {indice ? <Indice libelle={`À propos : ${typeof titre === 'string' ? titre : 'cette carte'}`} texte={indice} /> : null}
        </CarteTitre>
        {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
      </CarteEntete>
      <CarteContenu className={contenu}>{children}</CarteContenu>
    </Carte>
  );
}

/** La liste d'une carte : les rangées du tableau de la référence. */
export function Liste({ libelle, children, className }: { libelle?: string; children: ReactNode; className?: string }) {
  return (
    <ul aria-label={libelle} className={cx(TABLEAU, className)}>
      {children}
    </ul>
  );
}
export function Rangee({ children, className, titre }: { children: ReactNode; className?: string; titre?: string }) {
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex min-w-0 items-center gap-3 px-3 py-2.5 text-sm', className)} title={titre}>
      {children}
    </li>
  );
}
/** Le texte d'une rangée, qui se coupe, et sa petite ligne dessous. */
export function TexteRangee({ children, sous, titre }: { children: ReactNode; sous?: ReactNode; titre?: string }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="truncate" title={titre}>
        {children}
      </span>
      {sous ? <span className="truncate text-muted-foreground text-xs">{sous}</span> : null}
    </span>
  );
}
/** Le repère à droite d'une rangée (une date, un délai) : rouge quand il est dépassé. */
export function Repere({ children, retard = false, titre }: { children: ReactNode; retard?: boolean; titre?: string }) {
  return (
    <span className={cx('shrink-0 text-xs tabular-nums', retard ? 'text-red-500' : 'text-muted-foreground')} title={titre}>
      {children}
    </span>
  );
}
/** La phrase d'une carte sans donnée : rien n'est inventé. */
export function Rien({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground text-sm">{children}</p>;
}
