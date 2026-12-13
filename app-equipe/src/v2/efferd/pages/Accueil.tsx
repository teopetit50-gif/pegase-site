/* eslint-disable @typescript-eslint/no-explicit-any -- l'accueil lit l'état entier de l'app (src/donnees/depot.js) et les
   bibliothèques en JS de src/lib : des données sans types. */
/* L'accueil d'Omega Équipe sur le tableau de bord de la référence (efferd dashboard-12), 13/12/2026.

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ; tu as juste changé un
   peu le design actuel ». La page reprend donc la composition de la référence, carte pour carte :
     trois chiffres clés      Leads / Conversion Rate / CLV  →  rendez-vous de la semaine, actions faites, clients suivis
     la courbe                Revenue over time               →  le suivi noté sur 30 jours
     le calendrier            la semaine en onglets + la grille horaire  →  vos rendez-vous, jour par jour
     les barres               Retention Rate                  →  les rendez-vous par mois, par type
     l'entonnoir              Leads                           →  le portefeuille par statut (vers la liste filtrée)
     le tableau               At-risk deals                   →  les actions à faire, puis vos clients
   Tout ce que faisait l'ancien accueil (VueEnsembleEquipe + JourneeAccueil) reste : la file « Actions à faire »
   (comptes rendus, R2, décisions, relances, prochaines actions) avec ses gestes (case « C'est fait », ouvrir la fiche,
   le compte rendu, Relances, la carte d'une R2 ou d'une décision), « Les miennes / Toute l'équipe », « Voir les N
   autres », la journée et les prochains jours (calendrier), Ajouter un rendez-vous, Vos clients, Membres, les statuts
   avec leur compte vers la liste filtrée (entonnoir), Relances et Agenda. */
import { useMemo, useState, type ReactNode } from 'react';
import { EllipsisVertical, Check, CalendarDays, CircleCheck, Users, MessageSquareText, ListChecks, Send, Plus, CircleAlert, Clock, CalendarRange, CalendarClock, Inbox, type LucideIcon } from 'lucide-react';
import { Menu, MenuItem, MenuTrigger, Popover, Button as BoutonAria } from 'react-aria-components';
import { naviguer } from '../../lien';
import { TitreQuiMonte } from '../glisse';
import { tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot } from '../../../donnees/depot.js';
import { useJournee } from '../../../ecrans/Aujourdhui.jsx';
import { MENU_CONTENU, MENU_ITEM } from '../menus';
import { CarteValidation, cheminAFaire, finDuJour, gesteAFaire, groupeDe, lignesDe, type Ligne } from '../../pages/ValidationsEquipe';
import { ajouterJours, capitale, cleJour, debutSemaine, ecartJours, jourCourt } from '../../../lib/dates.js';
import { ORDRE_STATUTS, STATUTS } from '../../../lib/libelles.js';
import { etapeParCle, etapesDeTous } from '../../../lib/parcours.js';
import { Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, GroupeAvatars, Indice, classesBouton, cx, initiales } from '../ui';
import { AnneauVerre, BarresVerre, LigneFil, Pilules, Tuile, type TeinteTuile } from '../verre-ui';

/* 13/12/2026 (Teo : « la Vue d'ensemble est interminable à défiler ») : cinq lignes par liste, les plus pressées
   d'abord ; le reste est à un clic (« Voir les N autres », « Voir les N clients ») */
const LIMITE_ACTIONS = 5;
const LIMITE_CLIENTS = 5;
/* 19/12/2026 : les couleurs du reel (anneau à la Google, carrés de couleur du fil) */
const COULEUR_STATUT: Record<string, string> = { nouveau: '#f5a524', contacte: '#3b82f6', rdv: '#8b5cf6', pilote: '#14b8a6', client: '#22c55e', perdu: '#ef4444' };
const TUILE_STATUT: Record<string, TeinteTuile> = { nouveau: 'orange', contacte: 'bleu', rdv: 'violet', pilote: 'bleu', client: 'vert', perdu: 'rouge' };
const TUILE_GROUPE: Record<string, [TeinteTuile, LucideIcon]> = {
  retard: ['rouge', CircleAlert],
  aujourdhui: ['orange', Clock],
  semaine: ['bleu', CalendarRange],
  plus_tard: ['violet', CalendarClock],
  sans: ['noir', Inbox],
};
const nombre = (n: number) => n.toLocaleString('fr-FR');
const pourcent = (n: number) => `${Math.abs(n).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
const dateDe = (v: any) => (v ? new Date(v) : null);

/** L'échéance d'une action : « 3 j de retard », « Aujourd'hui », « Demain », « Ven. 12 déc ». */
function quand(jour: string) {
  const n = ecartJours(jour);
  if (n < 0) return `${-n} j de retard`;
  if (n === 0) return "Aujourd'hui";
  return n === 1 ? 'Demain' : jourCourt(jour).replace(/\.$/, '');
}

/** Compte dans [début, fin[ (deux périodes qui se suivent : la comparaison des cartes de chiffres). */
const compterEntre = (dates: (Date | null)[], debut: Date, fin: Date) => dates.filter((d) => d && d >= debut && d < fin).length;

/* ——— Le menu « ⋮ » et les menus de la référence (cn-dropdown-menu-*) ——— */

type Choix = { id: string; libelle: string; coche?: boolean; faire: () => void };
function MenuPoints({ libelle, choix, titre }: { libelle: string; choix: Choix[]; titre?: string }) {
  return (
    <MenuTrigger>
      <BoutonAria aria-label={libelle} data-slot="button" data-variant="ghost" data-size="icon-sm" className={classesBouton('ghost', 'icon-sm', 'text-muted-foreground')}>
        <EllipsisVertical className="lucide lucide-ellipsis-vertical" />
      </BoutonAria>
      <Popover placement="bottom end" offset={4} className={MENU_CONTENU} style={{ minWidth: 128 }}>
        <Menu aria-label={libelle} className="outline-none" onAction={(k) => choix.find((c) => c.id === k)?.faire()}>
          {titre ? (
            <MenuItem id="__titre" isDisabled className="cn-dropdown-menu-label">
              {titre}
            </MenuItem>
          ) : null}
          {choix.map((c) => (
            <MenuItem key={c.id} id={c.id} textValue={c.libelle} className={cx(MENU_ITEM, 'pr-8')}>
              {c.libelle}
              {c.coche ? (
                <span className="cn-dropdown-menu-item-indicator pointer-events-none" aria-hidden="true">
                  <Check className="lucide lucide-check" />
                </span>
              ) : null}
            </MenuItem>
          ))}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

/* ——— Une carte de chiffre clé ———
   19/12/2026 (design « verre bleu », reel montré par Teo) : la carte « 14 Live jobs · 9 crews on site right now » : l'icône
   dans un rond blanc, la variation en pastille verte ou rouge à droite, le grand chiffre, son nom, puis la comparaison. */
function CarteChiffre({ titre, indice, valeur, avant, unite = '', detail, href, icone: Icone }: { titre: string; indice: string; valeur: number; avant?: number; unite?: string; detail?: string; href?: string; icone: LucideIcon }) {
  const ecart = avant == null ? 0 : valeur - avant;
  const taux = avant ? (ecart / avant) * 100 : null;
  return (
    <Carte className="gap-3 vr-carte-chiffre" onClick={href ? () => (href.startsWith('#') ? document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }) : naviguer(href)) : undefined} data-cliquable={href ? '' : undefined}>
      <CarteEntete className="items-start">
        <span className="vr-icone-ronde" aria-hidden="true">
          <Icone strokeWidth={1.8} />
        </span>
        {taux !== null && ecart !== 0 ? <span className={ecart > 0 ? 'vr-pastille-hausse' : 'vr-pastille-baisse'}>{`${ecart > 0 ? '+' : '−'}${pourcent(taux)}`}</span> : null}
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-0.5">
        <span className="vr-chiffre-grand">{nombre(valeur)}</span>
        <span className="vr-chiffre-titre flex items-center gap-1.5">
          {titre}
          <Indice libelle={`À propos : ${titre}`} texte={indice} />
        </span>
        <span className="vr-chiffre-detail tabular-nums">
          {detail ?? (ecart !== 0 ? `${ecart > 0 ? '+' : '−'}${nombre(Math.abs(ecart))} ${unite}` : `comme ${unite.replace(/^vs /, '')}`)}
        </span>
      </CarteContenu>
    </Carte>
  );
}

function SousTitre({ children }: { children: ReactNode }) {
  return <span className="text-muted-foreground text-xs">{children}</span>;
}

/** Le portefeuille : l'anneau du reel (« Value by division »), les fiches par statut ; un statut ouvre la liste. */
export function CartePortefeuille({ clients }: { clients: any[] }) {
  const parStatut: Record<string, number> = Object.fromEntries(ORDRE_STATUTS.map((st: string) => [st, 0]));
  for (const c of clients) if (c.statut in parStatut) parStatut[c.statut] += 1;
  const parts = ORDRE_STATUTS.map((st: string) => ({ cle: st, nom: (STATUTS as any)[st], valeur: parStatut[st], couleur: COULEUR_STATUT[st] || '#94a3b8', href: `/clients?statut=${st}` }));
  /* le centre donne le total de l'anneau (perdues comprises), sinon le chiffre ne correspond pas aux parts */
  const toutes = parts.reduce((n: number, p: { valeur: number }) => n + p.valeur, 0);
  const perdues = parStatut.perdu || 0;
  return (
    <Carte className="gap-4">
      <CarteEntete className="items-start">
        <div className="flex min-w-0 flex-col gap-1">
          <CarteTitre>
            Portefeuille
            <Indice libelle="À propos du portefeuille" texte="Les fiches par statut. Un statut ouvre la liste des fiches qui y sont aujourd'hui." />
          </CarteTitre>
          <SousTitre>Les fiches par statut. Un statut ouvre la liste.</SousTitre>
        </div>
        <Bouton variante="outline" taille="xs" href="/clients">
          Voir les clients
        </Bouton>
      </CarteEntete>
      <CarteContenu>
        <AnneauVerre parts={parts} centre={nombre(toutes)} sousCentre="fiches" libelle={`Portefeuille : ${toutes} fiches, dont ${perdues} perdues`} />
      </CarteContenu>
    </Carte>
  );
}

export function AccueilEfferd() {
  const ui: any = useInterface();
  const depot: any = useDepot();
  const [equipe, setEquipe] = useState(false);
  const [toutes, setToutes] = useState(false);
  const [carte, setCarte] = useState<Ligne | null>(null);
  const [periode, setPeriode] = useState<number>(6);
  const j: any = useJournee(equipe);
  const { etat, jour, maintenant, parId, miens, actions, relances } = j;
  const parcours = useMemo(() => etapesDeTous(etat, maintenant), [etat]); // eslint-disable-line react-hooks/exhaustive-deps
  const etapeDe = (clientId: string | null | undefined) => {
    if (!clientId) return null;
    const e = parcours.get(clientId);
    const d = e ? etapeParCle(e.cle) : null;
    return d ? d.n : null;
  };

  /* « Actions à faire » : la file d'À valider et la prochaine action de chaque fiche (voir JourneeAccueil.tsx) */
  const file = useMemo(() => {
    const aValider = lignesDe(etat, jour)
      .filter((l) => l.statut === 'en_attente')
      .map((l) => ({
        id: l.id,
        titre: l.resume,
        detail:
          l.genre === 'cr'
            ? capitale(gesteAFaire(l.source))
            : l.genre === 'r2'
              ? `${l.source.porte.faits}/${l.source.porte.total} prêts`
              : l.genre === 'decision'
                ? [l.source.genre === 'tache' ? "Tâche d'équipe" : "Décision d'équipe", l.source.qui].filter(Boolean).join(' · ')
                : l.meta,
        echeance: l.echeance,
        retard: l.retard || groupeDe(l) === 'retard',
        href: l.genre === 'cr' ? `/${cheminAFaire(l.source)}` : l.genre === 'relance' ? `/relances?tache=${l.source.id}` : null,
        ligne: l.genre === 'r2' || l.genre === 'decision' ? l : null,
        clientId: l.source?.client_id || l.source?.client?.id || null,
        qui: l.genre === 'decision' ? l.source.qui || 'Équipe' : null,
        cocher: l.decidable
          ? {
              libelle: `${l.source.genre === 'tache' ? 'Marquer comme faite' : 'Marquer comme tranchée'} : ${l.resume}`,
              faire: () => depot.trancherTache(l.source.id),
              reussite: l.source.genre === 'tache' ? 'Tâche faite' : 'Décision tranchée',
            }
          : null,
      }));
    const avecRelance = new Set((relances?.aFaire ?? []).map((x: any) => x.client_id));
    const desFiches = actions
      .filter((c: any) => !avecRelance.has(c.id))
      .map((c: any) => ({
        id: `action-${c.id}`,
        titre: c.prochaine_action,
        detail: c.nom,
        echeance: finDuJour(c.prochaine_action_le),
        retard: c.prochaine_action_le < jour,
        href: `/clients/${c.id}`,
        ligne: null,
        clientId: c.id,
        qui: c.suivi_par || null,
        cocher: { libelle: `Marquer comme faite : ${c.prochaine_action}`, faire: () => depot.terminerProchaineAction(c.id), reussite: "Action faite, ajoutée à l'historique" },
      }));
    return [...aValider, ...desFiches].sort(
      (a: any, b: any) => Number(b.retard) - Number(a.retard) || (a.echeance ?? '9999').localeCompare(b.echeance ?? '9999') || a.titre.localeCompare(b.titre, 'fr'),
    );
  }, [etat, jour, actions, relances, depot]);

  const compte = { retard: 0, aujourdhui: 0, semaine: 0, plus_tard: 0, sans: 0 } as Record<string, number>;
  for (const x of file) compte[x.retard ? 'retard' : groupeDe(x)] += 1;
  const visibles = toutes ? file : file.slice(0, LIMITE_ACTIONS);


  /* « Vos clients » : vos fiches (suivies par vous, sinon toutes), hors perdues, les plus pressées d'abord */
  const moi = etat.membre?.nom || null;
  const clients = useMemo(() => {
    const miensC = etat.clients.filter((c: any) => c.statut !== 'perdu' && (!moi || c.suivi_par === moi));
    const liste = miensC.length ? miensC : etat.clients.filter((c: any) => c.statut !== 'perdu');
    return [...liste].sort((a: any, b: any) => (a.prochaine_action_le || '9999').localeCompare(b.prochaine_action_le || '9999') || a.nom.localeCompare(b.nom, 'fr'));
  }, [etat.clients, moi]);
  const membres = useMemo(() => {
    const noms = new Set<string>();
    if (moi) noms.add(moi);
    for (const c of etat.clients) if (c.suivi_par) noms.add(c.suivi_par);
    return [...noms];
  }, [etat.clients, moi]);

  /* les chiffres clés : cette semaine (lundi → dimanche) contre la semaine dernière */
  const lundi = debutSemaine(maintenant);
  const lundiAvant = ajouterJours(lundi, -7);
  const lundiApres = ajouterJours(lundi, 7);
  const datesRdv = miens.map((r: any) => dateDe(r.debut));
  const datesFaites = (etat.suivi || []).filter((s: any) => s.type === 'action' && s.fait_le).map((s: any) => dateDe(s.fait_le));
  const suivis = etat.clients.filter((c: any) => c.statut !== 'perdu');
  const crees = etat.clients.map((c: any) => dateDe(c.cree_le));

  /* la courbe : le suivi noté, jour par jour, sur 30 jours */
  const debut30 = ajouterJours(maintenant, -29);
  const serie = Array.from({ length: 30 }, (_, i) => {
    const cle = cleJour(ajouterJours(debut30, i));
    return (etat.suivi || []).filter((s: any) => s.date_le && cleJour(new Date(s.date_le)) === cle).length;
  });
  const total30 = serie.reduce((a, b) => a + b, 0);
  const avant30 = (etat.suivi || []).filter((s: any) => {
    const d = dateDe(s.date_le);
    return d && d >= ajouterJours(debut30, -30) && d < debut30;
  }).length;

  /* les barres : les rendez-vous de l'app par mois, sur neuf mois (le reel : « 3 months · 6 months · 9 months ») */
  const mois = Array.from({ length: 9 }, (_, i) => new Date(maintenant.getFullYear(), maintenant.getMonth() - 8 + i, 1));
  const rdvApp = (etat.rdv || []).filter((r: any) => !r.annule_le && !r.supprime_le);
  const parMois = mois.map((m) => ({
    nom: capitale(m.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '')),
    valeur: rdvApp.filter((r: any) => {
      const d = new Date(r.debut);
      return d.getFullYear() === m.getFullYear() && d.getMonth() === m.getMonth();
    }).length,
  }));
  const ceMois = parMois[8].valeur;
  const moisDernier = parMois[7].valeur;

  const prenom = String(etat.membre?.nom || '').trim().split(/\s+/)[0] || '';
  const sousTitreActions = file.length
    ? [
        compte.retard ? `${compte.retard} en retard` : null,
        compte.aujourdhui ? `${compte.aujourdhui} aujourd'hui` : null,
        compte.semaine ? `${compte.semaine} cette semaine` : null,
        compte.plus_tard ? `${compte.plus_tard} plus tard` : null,
        compte.sans ? `${compte.sans} sans échéance` : null,
      ]
        .filter(Boolean)
        .join(' · ')
    : 'Rien en attente';
  const nbRelances = relances?.aFaire?.length ?? 0;

  return (
    <div className="efd flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto p-4" style={{ padding: '8px 24px 24px' }}>
      {/* 19/12/2026 : le « Good afternoon, James · Tuesday 15 December · 8 things… » du reel */}
      <div className="vr-salut">
        <div>
          <h1>
            <TitreQuiMonte texte={`${maintenant.getHours() >= 18 ? 'Bonsoir' : 'Bonjour'}${prenom ? `, ${prenom}` : ''}`} />
          </h1>
          <p>
            {capitale(maintenant.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))}
            {' · '}
            {file.length === 0 ? 'rien en attente' : file.length === 1 ? '1 chose à voir' : `${file.length} choses à voir`}
          </p>
        </div>
      </div>

      {/* 1re rangée du reel : « Contract value won » (barres) et « Value by division » (anneau) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Carte className="gap-4">
          <CarteEntete className="items-start">
            <div className="flex min-w-0 flex-col gap-1">
              <CarteTitre>
                Rendez-vous par mois
                <Indice libelle="À propos des rendez-vous par mois" texte="Les rendez-vous notés dans l'app, mois par mois. La barre en couleur est le mois en cours." />
              </CarteTitre>
              <SousTitre>
                {`${nombre(ceMois)} ce mois-ci`}
                {ceMois !== moisDernier ? ` · ${ceMois > moisDernier ? '+' : '−'}${nombre(Math.abs(ceMois - moisDernier))} vs mois dernier` : ' · comme le mois dernier'}
              </SousTitre>
            </div>
            <div className="flex items-center gap-2">
              <Pilules
                libelle="Période"
                valeur={periode}
                changer={setPeriode}
                choix={[
                  { cle: 3, libelle: '3 mois' },
                  { cle: 6, libelle: '6 mois' },
                  { cle: 9, libelle: '9 mois' },
                ]}
              />
              <button type="button" className="vr-bouton-noir" onClick={() => ui.nouveauRdv()}>
                <Plus aria-hidden="true" />
                Rendez-vous
              </button>
            </div>
          </CarteEntete>
          <CarteContenu>
            <BarresVerre points={parMois.slice(9 - periode)} libelle={`Rendez-vous par mois : ${ceMois} ce mois-ci`} />
          </CarteContenu>
        </Carte>
        <CartePortefeuille clients={etat.clients} />
      </div>

      {/* 2e rangée : six chiffres, trois par ligne */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <CarteChiffre
          titre="Rendez-vous"
          indice="Vos rendez-vous de la semaine, du lundi au dimanche, Google Agenda compris."
          valeur={compterEntre(datesRdv, lundi, lundiApres)}
          avant={compterEntre(datesRdv, lundiAvant, lundi)}
          unite="vs semaine dernière"
          icone={CalendarDays}
        />
        <CarteChiffre
          titre="Actions faites"
          indice="Les prochaines actions marquées faites cette semaine, toutes fiches confondues."
          valeur={compterEntre(datesFaites, lundi, lundiApres)}
          avant={compterEntre(datesFaites, lundiAvant, lundi)}
          unite="vs semaine dernière"
          icone={CircleCheck}
        />
        <CarteChiffre
          titre="Clients suivis"
          indice="Les fiches qui ne sont pas perdues. La variation compte les fiches créées cette semaine et la semaine dernière."
          valeur={suivis.length}
          avant={suivis.length - compterEntre(crees, lundi, lundiApres)}
          unite="vs semaine dernière"
          icone={Users}
        />
        <CarteChiffre
          titre="Suivi noté"
          indice="Les notes, appels, actions et changements de statut notés dans les fiches sur les 30 derniers jours."
          valeur={total30}
          avant={avant30}
          unite="vs 30 jours avant"
          icone={MessageSquareText}
        />
        <CarteChiffre titre="À faire" indice="Les comptes rendus à boucler, les R2 à préparer, les décisions d'équipe, les relances prêtes et la prochaine action de chaque fiche." valeur={file.length} detail={sousTitreActions} icone={ListChecks} href="#actions" />
        <CarteChiffre titre="Relances prêtes" indice="Les relances écrites qui attendent d'être envoyées." valeur={nbRelances} detail={nbRelances ? 'à envoyer' : 'rien à envoyer'} icone={Send} href="/relances" />
      </div>

      {/* 3e rangée : « Supervisor feed » (le fil, carrés de couleur) et « On site today » (barres de progression) */}
      <div className="vr-rangee-fil">
        <Carte id="actions" className="gap-3">
          <CarteEntete className="items-start">
            <div className="flex min-w-0 flex-col gap-1">
              <CarteTitre>
                Actions à faire
                <Indice libelle="À propos des actions à faire" texte="Les comptes rendus à boucler, les R2 à préparer, les décisions d'équipe, les relances prêtes et la prochaine action de chaque fiche, les plus pressées d'abord." />
              </CarteTitre>
              <SousTitre>{sousTitreActions}</SousTitre>
            </div>
            <div className="flex items-center gap-2">
              <Bouton variante="outline" taille="xs" href="/relances">
                Relances
              </Bouton>
              <MenuPoints
                libelle="Les actions de qui"
                titre="Les actions de"
                choix={[
                  { id: 'moi', libelle: 'Les miennes', coche: !equipe, faire: () => setEquipe(false) },
                  { id: 'equipe', libelle: "Toute l'équipe", coche: equipe, faire: () => setEquipe(true) },
                ]}
              />
            </div>
          </CarteEntete>
          <CarteContenu>
            {visibles.length ? (
              <ul className="vr-fil">
                {visibles.map((x: any) => {
                  const g = x.retard ? 'retard' : groupeDe(x);
                  const [teinte, icone] = TUILE_GROUPE[g] || TUILE_GROUPE.sans;
                  const client = x.clientId ? parId.get(x.clientId) : null;
                  return (
                    <LigneFil
                      key={x.id}
                      tuile={<Tuile teinte={teinte} icone={icone} />}
                      titre={x.titre}
                      detail={[x.detail, x.qui || client?.suivi_par].filter(Boolean).join(' · ')}
                      href={x.ligne ? null : x.href}
                      onClick={x.ligne ? () => setCarte(x.ligne) : undefined}
                      droite={
                        <>
                          <span className={g === 'retard' ? 'vr-fil-quand vr-fil-quand--retard' : 'vr-fil-quand'}>{x.echeance ? quand(cleJour(new Date(x.echeance))) : 'Sans date'}</span>
                          {x.cocher ? (
                            <button type="button" className="vr-fil-fait" aria-label={x.cocher.libelle} title="C'est fait" onClick={() => tenter(x.cocher.faire, x.cocher.reussite)}>
                              <Check aria-hidden="true" />
                            </button>
                          ) : null}
                        </>
                      }
                    />
                  );
                })}
              </ul>
            ) : (
              <p className="vr-vide">{"Rien n'attend l'équipe pour l'instant."}</p>
            )}
            {file.length > LIMITE_ACTIONS ? (
              <button type="button" className="vr-voir-plus" onClick={() => setToutes((t) => !t)}>
                {toutes ? 'Réduire' : file.length - LIMITE_ACTIONS === 1 ? 'Voir la dernière' : `Voir les ${file.length - LIMITE_ACTIONS} autres`}
              </button>
            ) : null}
          </CarteContenu>
        </Carte>

        <Carte className="gap-3">
          <CarteEntete className="items-start">
            <div className="flex min-w-0 flex-col gap-1">
              <CarteTitre>
                Vos clients
                <Indice libelle="À propos de vos clients" texte="Les fiches que vous suivez (toutes, si vous n'en suivez aucune), hors perdues, les plus pressées d'abord. La barre montre où en est le client dans les quinze étapes du parcours." />
              </CarteTitre>
              <SousTitre>{clients.length > LIMITE_CLIENTS ? `Les ${LIMITE_CLIENTS} plus pressés sur ${clients.length}` : 'Où en est chacun dans le parcours'}</SousTitre>
            </div>
            <div className="flex items-center gap-2">
              {membres.length ? <GroupeAvatars noms={membres} max={4} /> : null}
              <Bouton variante="outline" taille="xs" href="/clients">
                Voir les clients
              </Bouton>
            </div>
          </CarteEntete>
          <CarteContenu>
            {clients.length ? (
              <ul className="vr-fil">
                {clients.slice(0, LIMITE_CLIENTS).map((c: any) => {
                  const n = etapeDe(c.id);
                  const retard = c.prochaine_action_le && c.prochaine_action_le < jour;
                  return (
                    <LigneFil
                      key={c.id}
                      tuile={<Tuile teinte={TUILE_STATUT[c.statut] || 'bleu'} texte={initiales(c.nom)} />}
                      titre={c.nom}
                      detail={[n ? `Étape ${n} sur 15` : (STATUTS as any)[c.statut], c.prochaine_action].filter(Boolean).join(' · ')}
                      barre={n ? (n / 15) * 100 : 0}
                      href={`/clients/${c.id}`}
                      droite={<span className={retard ? 'vr-fil-quand vr-fil-quand--retard' : 'vr-fil-quand'}>{c.prochaine_action_le ? quand(c.prochaine_action_le) : '—'}</span>}
                    />
                  );
                })}
              </ul>
            ) : (
              <p className="vr-vide">Aucun client suivi. « Nouveau » crée la première fiche.</p>
            )}
          </CarteContenu>
        </Carte>
      </div>
      <CarteValidation carte={carte} fermer={() => setCarte(null)} />
    </div>
  );
}
