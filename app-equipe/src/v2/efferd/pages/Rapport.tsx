/* ══════════════════════════════════════════════════════════════════════
   Les briques des pages de rapport (Terrain, Chiffres), sur la DA de la
   référence (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Elles remplacent celles de ../../tamila/Pilotage.tsx (le Reporting de
   Plain) avec les mêmes props, pour que les pages se portent sans toucher
   à ce qu'elles montrent :
     Section     → une section repliable, son titre au dessin des titres de
                   groupe (TitreGroupe), en h2 ;
     Carte       → la carte à chiffre clé de la référence (ChiffreCle) : le
                   titre, l'aide dans l'indice, la valeur en grand et son
                   suffixe, la liste dessous ; « Copier pour l'assistant »
                   reste, en bouton fantôme de l'en-tête ;
     Repartition → une liste de lignes : l'icône et le nom, la barre de
                   progression de la référence (Progress), le libellé ;
                   chaque ligne mène à sa fiche ; vide : l'Empty de la
                   référence.
   ══════════════════════════════════════════════════════════════════════ */

import { useRef, useState, type ComponentType, type ReactNode } from 'react';
import {
  AlarmClock,
  Briefcase,
  Building2,
  CalendarDays,
  ChartColumn,
  ChevronDown,
  Clock,
  Cog,
  Database,
  Euro,
  FileText,
  Flag,
  FolderKanban,
  Gavel,
  Hourglass,
  Mail,
  MessageSquareText,
  PenLine,
  Route,
  Shield,
  Signature,
  Star,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import Link from '../../lien';
import { copier, dire } from '../../../coquille/Communs.jsx';
import { Badge, Bouton, Carte as CarteRef, CarteContenu, CarteEntete, CarteTitre, Chiffre, Indice, Progression, cx, type Couleur } from '../ui';
import { I, Vide } from '../blocs';

/* Les icônes des lignes : les noms du jeu de Plain que les pages passent encore, rendus par leurs pendants lucide. */
const ICONES = {
  AddRelation: UserPlus,
  AlarmClock,
  Bank: Building2,
  Briefcase,
  Calendar: CalendarDays,
  Clock,
  Database,
  Email: Mail,
  Etoile: Star,
  Euro,
  Flag,
  Gears: Cog,
  Hourglass,
  Judge: Gavel,
  Page: FileText,
  Process: Route,
  Project: FolderKanban,
  ProjectLead: UserCheck,
  Report: ChartColumn,
  Shield,
  Signature,
  Users,
  Write: PenLine,
} satisfies Record<string, ComponentType<{ className?: string; 'aria-hidden'?: boolean }>>;
export type NomIcone = keyof typeof ICONES;

export type LigneRep = { cle: string; nom: string; valeur: number; libelle: string; href?: string; icone?: NomIcone; couleur?: Couleur; badge?: { texte: string; ton: 'rouge' | 'ambre' } };

/** Une liste de lignes à barre : la barre se mesure à la plus grande valeur de la liste. */
export function Repartition({ lignes, vide }: { lignes: LigneRep[]; vide: [string, string] }) {
  if (!lignes.length) {
    const Icone = ICONES.Project;
    return (
      <Vide icone={<Icone {...I} />} titre={vide[0]} className="py-6">
        {vide[1]}
      </Vide>
    );
  }
  const max = Math.max(1, ...lignes.map((l) => Math.abs(l.valeur)));
  return (
    <ul className="flex flex-col">
      {lignes.map((l) => {
        const Icone = ICONES[l.icone ?? 'Project'] ?? ICONES.Project;
        const corps = (
          <>
            <span className="flex min-w-0 items-center gap-2">
              <Icone {...I} className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate font-medium">{l.nom}</span>
              {l.badge ? <Badge couleur={l.badge.ton}>{l.badge.texte}</Badge> : null}
            </span>
            <Progression valeur={(Math.abs(l.valeur) / max) * 100} couleur={l.couleur} libelle={`${l.nom} : ${l.libelle}`} />
            {l.libelle ? <span className="text-muted-foreground text-xs">{l.libelle}</span> : null}
          </>
        );
        return (
          <li key={l.cle} className="border-b last:border-b-0">
            {l.href ? (
              <Link href={l.href} className="flex flex-col gap-2 rounded-md px-2 py-3 text-sm outline-none hover:bg-muted/50 focus-visible:ring-[3px] focus-visible:ring-ring/50">
                {corps}
              </Link>
            ) : (
              <div className="flex flex-col gap-2 px-2 py-3 text-sm">{corps}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Une section de la page : son titre replie et déplie ce qu'elle contient. */
export function Section({ titre, children }: { titre: string; children: ReactNode }) {
  const [ouverte, setOuverte] = useState(true);
  return (
    <section className="flex shrink-0 flex-col gap-3" aria-label={titre}>
      <div className="flex items-center gap-2 text-muted-foreground text-xs">
        <button type="button" className="flex items-center gap-1 hover:text-foreground" aria-expanded={ouverte} onClick={() => setOuverte((o) => !o)}>
          <ChevronDown {...I} width={14} height={14} style={ouverte ? undefined : { transform: 'rotate(-90deg)' }} />
          <h2>{titre}</h2>
        </button>
      </div>
      {ouverte ? children : null}
    </section>
  );
}

/** Les cartes d'une section : deux par rangée sur grand écran, trois au-delà quand la section en a trois. */
export function Grille({ children, colonnes = 2 }: { children: ReactNode; colonnes?: 2 | 3 }) {
  return <div className={cx('grid grid-cols-1 items-start gap-4 lg:grid-cols-2', colonnes === 3 && 'xl:grid-cols-3')}>{children}</div>;
}

/** La carte à chiffre clé : le titre et son aide, la valeur et son suffixe, puis ce qu'elle détaille. */
export function Carte({ titre, aide, valeur, suffixe, signal, children, className }: { titre: string; aide: string; valeur: string; suffixe: string; signal?: ReactNode; children: ReactNode; className?: string }) {
  const liste = useRef<HTMLDivElement>(null);
  const copierPourAssistant = () => {
    const detail = liste.current?.innerText.trim() ?? '';
    void copier(`${titre} : ${valeur} ${suffixe}\n${aide}${detail ? `\n${detail}` : ''}`).then(() => dire("Carte copiée pour l'assistant."));
  };
  return (
    <CarteRef className={cx('min-w-0', className)}>
      <CarteEntete>
        <CarteTitre>
          {titre}
          <Indice libelle={`À propos : ${titre}`} texte={aide} />
        </CarteTitre>
        <div className="flex min-w-0 items-center gap-2">
          {signal}
          <Bouton variante="ghost" taille="icon-sm" className="text-muted-foreground" aria-label={`Copier « ${titre} » pour l'assistant`} title="Copier pour l'assistant : la valeur de la carte et ce qu'elle mesure" onClick={copierPourAssistant}>
            <MessageSquareText {...I} />
          </Bouton>
        </div>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-4">
        <div className="flex flex-row items-baseline gap-2">
          <Chiffre>{valeur}</Chiffre>
          <span className="min-w-0 truncate text-muted-foreground text-xs tabular-nums">{suffixe}</span>
        </div>
        <div ref={liste} className="min-w-0">
          {children}
        </div>
      </CarteContenu>
    </CarteRef>
  );
}
