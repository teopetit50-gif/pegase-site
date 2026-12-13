/* eslint-disable @typescript-eslint/no-explicit-any -- les rendez-vous du dépôt n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet Rendez-vous de la fiche client (#/clients/<id>?onglet=rendez-vous),
   refait le 13/12/2026 sur les composants de la référence (efferd
   dashboard-12) : trois chiffres clés, les rendez-vous à venir en cartes
   d'évènement du calendrier de la référence, la répartition par type en
   barres de progression, puis les rendez-vous passés au gabarit du
   tableau « At-risk deals ».

   Rien n'est retiré de l'onglet d'avant (src/ecrans/Fiche.jsx, RendezVous) :
   « + Rendez-vous » et la carte « Ajouter un rendez-vous » ouvrent la
   fenêtre de création pour ce client, chaque rendez-vous (à venir ou passé)
   s'ouvre d'un clic, et « Par type » garde ses jauges, ses annulés et son
   total hors annulés.
   ══════════════════════════════════════════════════════════════════════ */
import { Calendar, CalendarPlus, ChevronRight, History, Phone, Plus } from 'lucide-react';
import { useInterface } from '../../../coquille/Communs.jsx';
import { ecart, heure, jourCourt } from '../../../lib/dates.js';
import { TYPES_RDV } from '../../../lib/libelles.js';
import { Badge, Bouton, GroupeAvatars, Progression, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, useLg } from '../ui';
import { ChiffreCle, I, Tableau, Vide } from '../blocs';
import { Points, ic } from '../pages/Fiche';
import { CarteOnglet } from './communs';

const GRILLE = { gridTemplateColumns: '1.25rem minmax(0,2.2fr) minmax(0,1.2fr) minmax(0,1fr) minmax(0,0.7fr)' };
const hm = (d: Date) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
const finDe = (r: any) => (r.fin ? new Date(r.fin) : new Date(new Date(r.debut).getTime() + (r.duree_min || 60) * 60000));
const quand = (v: string) => `${jourCourt(v)}, ${heure(v)}`;
const genre = (r: any) => (TYPES_RDV as any)[r.type || 'rdv']?.nom ?? 'Rendez-vous';
const participants = (r: any) => [...new Set([r.associe, r.avec_teo ? 'Teo' : null].filter(Boolean) as string[])];
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

function IconeType({ type, className }: { type?: string; className?: string }) {
  const p = { 'aria-hidden': true as const, className };
  if (type === 'call') return <Phone {...p} />;
  if (type === 'recontact') return <History {...p} />;
  return <Calendar {...p} />;
}

export function RendezVousEfferd({ client, rdv }: { client: any; rdv: any[] }) {
  const ui: any = useInterface();
  const lg = useLg();
  const maintenant = new Date();
  const aVenir = rdv.filter((r) => new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).reverse();
  const valides = rdv.filter((r) => !r.annule_le);
  const annules = rdv.length - valides.length;
  const parType = Object.entries(TYPES_RDV).map(([cle, t]: [string, any]) => [cle, t.nom as string, valides.filter((r) => (r.type || 'rdv') === cle).length] as const);
  const nouveau = () => ui.nouveauRdv({ client_id: client.id });
  const ouvrir = (r: any) => ui.ouvrirRdv(r);
  const prochain = aVenir[0];
  const dernier = passes.find((r) => !r.annule_le) ?? passes[0];

  const carte = (r: any) => {
    const titre = r.titre || 'Rendez-vous';
    const qui = participants(r);
    return (
      <div key={r.id} className="flex min-w-0 cursor-pointer flex-col justify-between gap-2.5 rounded-md border bg-card p-2.5 shadow-xs" onClick={(e) => !(e.target as HTMLElement).closest('button,a') && ouvrir(r)}>
        <div className="min-w-0">
          <p className="truncate font-medium text-xs">{titre}</p>
          <p className="mt-0.5 truncate text-muted-foreground text-xs tabular-nums">
            {jourCourt(r.debut)}, {hm(new Date(r.debut))} – {hm(finDe(r))}
            {r.lieu ? ` · ${r.lieu}` : ''}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2">
            {qui.length ? <GroupeAvatars noms={qui} /> : null}
            <span className="truncate text-muted-foreground text-xs">{ecart(r.debut)}</span>
          </span>
          <Bouton variante="outline" taille="xs" className="ms-auto" onClick={() => ouvrir(r)} aria-label={`Ouvrir le rendez-vous : ${titre}`}>
            {genre(r)}
            <ChevronRight {...I} data-icon="inline-end" />
          </Bouton>
        </div>
      </div>
    );
  };

  const ligne = (r: any) => {
    const titre = r.titre || 'Rendez-vous';
    const etat = r.annule_le ? <Badge couleur="rouge">Annulé</Badge> : r.fait ? <Badge couleur="emeraude">Fait</Badge> : <span className="text-muted-foreground text-xs">—</span>;
    const nom = (
      <button type="button" data-ligne={r.id} className="min-w-0 truncate text-left font-medium outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50" onClick={() => ouvrir(r)} aria-label={`Ouvrir le rendez-vous : ${titre}`}>
        {titre}
      </button>
    );
    return (
      <div key={r.id} role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer hover:bg-muted/50')} onClick={(e) => !(e.target as HTMLElement).closest('button,a') && ouvrir(r)}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE}>
            <span role="cell" className="flex text-muted-foreground">
              <IconeType type={r.type} className="size-4" />
            </span>
            <div role="rowheader" className="flex min-w-0 flex-col items-start">
              {nom}
              <span className="text-muted-foreground text-xs">{genre(r)}</span>
            </div>
            <span role="cell" className="min-w-0 truncate tabular-nums">
              {quand(r.debut)}
            </span>
            <span role="cell" className={cx('min-w-0 truncate', !r.lieu && 'text-muted-foreground')}>
              {r.lieu || '—'}
            </span>
            <span role="cell" className="min-w-0">
              {etat}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <IconeType type={r.type} className="size-4 shrink-0 text-muted-foreground" />
                {nom}
              </div>
              {etat}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">{genre(r)}</span>
              <span className="min-w-0 truncate text-right tabular-nums">{quand(r.debut)}</span>
            </div>
            {r.lieu ? (
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground text-xs">Lieu</span>
                <span className="min-w-0 truncate text-right">{r.lieu}</span>
              </div>
            ) : null}
          </div>
        )}
      </div>
    );
  };

  return (
    <section aria-label="Rendez-vous du client" className="flex min-w-0 flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle
          titre="À venir"
          indice="Les rendez-vous de ce client qui n'ont pas encore eu lieu. Ils sont aussi dans l'agenda."
          valeur={aVenir.length}
          sous={prochain ? `${ecart(prochain.debut).toLowerCase()} · ${prochain.titre || 'Rendez-vous'}` : 'aucun de prévu'}
          action={
            <Points
              serre
              libelle="Les rendez-vous à venir"
              elements={[
                ...(prochain ? [{ id: 'ouvrir', texte: 'Ouvrir le prochain', icone: ic(Calendar), faire: () => ouvrir(prochain) }] : []),
                { id: 'nouveau', texte: 'Nouveau rendez-vous…', icone: ic(Plus), faire: nouveau },
              ]}
            />
          }
        />
        <ChiffreCle titre="Passés" indice="Les rendez-vous déjà passés avec ce client, annulés compris." valeur={passes.length} sous={dernier ? `dernier : ${ecart(dernier.debut).toLowerCase()}` : 'aucun pour l’instant'} />
        <ChiffreCle titre="En tout" indice="Tous les rendez-vous de ce client, hors annulés." valeur={valides.length} sous={annules ? `${pluriel(annules, 'annulé')} à part` : 'aucun annulé'} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <CarteOnglet
          titre="À venir"
          className="lg:col-span-2"
          indice="Les prochains rendez-vous, du plus proche au plus lointain. Un clic ouvre le rendez-vous."
          action={
            <Bouton variante="outline" taille="sm" onClick={nouveau}>
              <Plus {...I} data-icon="inline-start" />
              Rendez-vous
            </Bouton>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {aVenir.map(carte)}
            {aVenir.length < 2 ? (
              <button
                type="button"
                onClick={nouveau}
                className="flex min-w-0 items-center gap-3 rounded-md border border-dashed p-2.5 text-left outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <CalendarPlus {...I} className="size-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0">
                  <span className="block truncate font-medium text-xs">{aVenir.length ? 'Ajouter un rendez-vous' : 'Aucun rendez-vous à venir'}</span>
                  <span className="mt-0.5 block truncate text-muted-foreground text-xs">{aVenir.length ? "Il s'ajoute aussi à l'agenda" : 'En ajouter un'}</span>
                </span>
              </button>
            ) : null}
          </div>
        </CarteOnglet>

        <CarteOnglet titre="Par type" indice="Les rendez-vous de ce client par type, hors annulés.">
          <dl className="flex flex-col gap-4">
            {parType.map(([cle, nom, n]) => (
              <div key={cle} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <IconeType type={cle} className="size-4" />
                    {nom}
                  </dt>
                  <dd className="font-medium tabular-nums">{n}</dd>
                </div>
                <Progression valeur={valides.length ? (n / valides.length) * 100 : 0} libelle={`${nom} : ${n} sur ${valides.length}`} />
              </div>
            ))}
            {annules > 0 ? (
              <div className="flex items-center justify-between gap-3 text-sm">
                <dt className="text-muted-foreground">Annulés</dt>
                <dd className="font-medium tabular-nums">{annules}</dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-3 border-t pt-4 text-sm">
              <dt className="text-muted-foreground">En tout, hors annulés</dt>
              <dd className="font-semibold tabular-nums">{valides.length}</dd>
            </div>
          </dl>
        </CarteOnglet>
      </div>

      <CarteOnglet titre="Passés" indice="Les rendez-vous passés, du plus récent au plus ancien, avec leur état (fait ou annulé)." contenu="px-2">
        {passes.length ? (
          <Tableau libelle="Rendez-vous passés" grille={GRILLE} colonnes={['', 'Rendez-vous', 'Quand', 'Lieu', 'État']}>
            {passes.map(ligne)}
          </Tableau>
        ) : (
          <Vide icone={<History {...I} />} titre="Aucun rendez-vous passé" className="mx-2 mb-2">
            Aucun rendez-vous passé avec ce client.
          </Vide>
        )}
      </CarteOnglet>
    </section>
  );
}
export default RendezVousEfferd;
