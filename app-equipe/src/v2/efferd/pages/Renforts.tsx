/* eslint-disable @typescript-eslint/no-explicit-any -- la page lit l'état de l'app (src/donnees/depot.js) : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Renforts, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Le dessin reprend les pièces de la référence, comme la liste des
   groupes (./Groupes.tsx) : la carte et son en-tête, le groupe de
   bascules, le menu « Trié par », le tableau « At-risk deals » (une pile
   sous 1024 px, une grille au-delà), les badges, l'avatar ; la fenêtre
   d'un renfort est la Dialog de la référence, avec ses champs. Tout ce
   que faisait la page d'avant (src/v2/daliro/EquipeRenforts.tsx) reste,
   avec la même logique, recopiée :

     une ligne par renfort (equipe_renforts : les freelances à la journée,
       décision du 03/12/2026) et par associé qui part en mission (les
       noms des auditeurs des missions sans renfort) ;
     Nom          le nom ; dessous le profil, le niveau, le tarif par jour,
                  la zone, les tests passés, un doute noté (pour un
                  associé : ses missions)
     Statut       celui du renfort (Piste, Journée d'accueil faite, Actif,
                  Arrêté) ; pour un associé : sur place, mission prévue,
                  rien de prévu
     Priorité     urgent si un renfort part en mission sans être actif
     Formé par    qui le forme
     Prochaine    le premier jour de sa prochaine mission
     Missions     combien de missions il fait ou a faites
     Santé        prêt : actif ; pas prêt : prévu en mission sans être actif
     Jours        ses jours sur place, toutes missions comprises
   Sous le titre, la phrase d'avis porte le besoin de fin mars
   (BESOIN_FIN_MARS, hypothèse du plan) face aux renforts actifs.
   « Ajouter un renfort » ouvre la fenêtre ; un clic sur un renfort ouvre
   sa fiche (#/equipe/renforts/<id>), sur un associé les audits sur site.
   La fenêtre sert aussi la page Membres et la fiche d'un renfort.
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState, type CSSProperties } from 'react';
import { ArrowUp, CalendarRange, ChevronDown, Plus, UserPlus } from 'lucide-react';
import Link from '../../lien';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, type TeinteBadge } from '../ui';
import { Deroulant } from '../menus';
import { Alerte, Bascule, Bascules, Champ, ENTREE, Fenetre, I, ListeNative, Page, Tableau, Vide, ZONE } from '../blocs';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { ouRien, tenter } from '../../../coquille/Communs.jsx';
import { aujourdHui } from '../../../lib/dates.js';
import { BESOIN_FIN_MARS, NIVEAUX, PROFILS, STATUTS_RENFORT, finMission, lireMission } from '../../../lib/missions-audit.js';
import { AVIS_MISSION, CLE_SUIVI_PERSONNES, RESULTATS_TEST, ROLES, TESTS_RENFORT, champsSuiviPersonne, suiviRenfort } from '../../../lib/equipe.js';

/* Les lignes de la base (renfort, mission, client) et le dépôt arrivent de src/donnees et de src/lib, écrits en
   JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que cette page lit, pas plus. */
export type LigneRenfort = {
  id: string;
  nom: string;
  profil: string;
  niveau: string;
  statut: string;
  tarif_jour?: number | string | null;
  zone?: string | null;
  contact?: string | null;
  forme_par?: string | null;
  notes?: string | null;
  supprime_le?: string | null;
};
type LigneMission = { client_id: string; supprime_le?: string | null };
type LigneClient = { id: string; nom: string };
type Mission = { client_id: string; debut: string | null; jours: number; auditeurs: { nom: string; renfort_id: string | null }[] }; // ce que lireMission rend d'une mission
type MissionDatee = Mission & { debut: string };
type Libelles = Record<string, string | undefined>; // un profil, un niveau ou un statut inconnu de la liste s'affiche tel qu'il est en base
type ChampsRenfort = { nom: string; profil: string; niveau: string; statut: string; tarif_jour: number | null; zone: unknown; contact: unknown; forme_par: unknown; notes: unknown };
type Depot = { creerRenfort: (champs: ChampsRenfort) => Promise<unknown>; modifierRenfort: (id: string, champs: ChampsRenfort) => Promise<unknown> };

type Genre = 'renfort' | 'associe';
type Ligne = {
  cle: string;
  genre: Genre;
  nom: string;
  resume: string;
  statut: { libelle: string; teinte: TeinteBadge };
  priorite: 'urgent' | 'haute' | 'aucune';
  formePar: string | null;
  prochain: string | null;
  missions: number;
  sante: 'vert' | 'rouge' | 'aucune';
  jours: number;
  renfort: LigneRenfort | null;
};
const ONGLETS = [
  { cle: 'tous', libelle: 'Tous' },
  { cle: 'renfort', libelle: 'Renforts' },
  { cle: 'associe', libelle: 'Associés' },
] as const;
type Onglet = (typeof ONGLETS)[number]['cle'];
const TRIS = [
  { cle: 'nom', libelle: 'Nom' },
  { cle: 'prochain', libelle: 'Prochaine mission' },
  { cle: 'priorite', libelle: 'Priorité' },
  { cle: 'sante', libelle: 'Santé' },
] as const;
type Tri = (typeof TRIS)[number]['cle'];

const court = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const plat = (s: string) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
/* le statut d'un renfort, en badge : actif en vert, arrêté en contour, le reste en gris */
const TEINTE_RENFORT: Record<string, TeinteBadge> = { piste: 'neutre', accueilli: 'neutre', actif: 'emeraude', arrete: 'contour' };
const euros = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n)} € / jour`;

function lignesDe(renforts: LigneRenfort[], missionsBrutes: LigneMission[], clients: Map<string, LigneClient>, auj: string): Ligne[] {
  const missions = missionsBrutes.filter((m) => !m.supprime_le && clients.has(m.client_id)).map((m): Mission => lireMission(m));
  /* les missions d'une personne : par son renfort, sinon par son nom */
  const parRenfort = new Map<string, Mission[]>();
  const parNom = new Map<string, { nom: string; ms: Mission[] }>();
  for (const m of missions)
    for (const a of m.auditeurs) {
      const r = a.renfort_id ? renforts.find((x) => x.id === a.renfort_id) : a.nom ? renforts.find((x) => plat(x.nom) === plat(a.nom)) : null;
      if (r) parRenfort.set(r.id, [...(parRenfort.get(r.id) || []), m]);
      else if (a.nom) {
        const e = parNom.get(plat(a.nom)) || { nom: a.nom, ms: [] as Mission[] };
        e.ms.push(m);
        parNom.set(plat(a.nom), e);
      }
    }
  const calendrier = (ms: Mission[]) => {
    const datees = ms.filter((m) => m.debut) as MissionDatee[];
    const enCours = datees.some((m) => m.debut <= auj && (finMission(m) ?? m.debut) >= auj);
    const prochain = datees.map((m) => m.debut).filter((d) => d > auj).sort()[0] ?? null;
    return { enCours, prochain, jours: ms.reduce((s, m) => s + (m.jours || 0), 0) };
  };
  const deRenforts: Ligne[] = renforts.map((r) => {
    const ms = parRenfort.get(r.id) || [];
    const { enCours, prochain, jours } = calendrier(ms);
    const pasPret = (enCours || !!prochain) && r.statut !== 'actif';
    return {
      cle: `r:${r.id}`,
      genre: 'renfort',
      nom: r.nom,
      resume: [(PROFILS as Libelles)[r.profil] || r.profil, (NIVEAUX as Libelles)[r.niveau] || null, r.tarif_jour ? euros(Number(r.tarif_jour)) : null, r.zone || null].filter(Boolean).join(' · '),
      statut: { libelle: (STATUTS_RENFORT as Libelles)[r.statut] || 'Piste', teinte: TEINTE_RENFORT[r.statut] ?? 'neutre' },
      priorite: pasPret ? 'urgent' : 'aucune',
      formePar: r.forme_par || null,
      prochain,
      missions: ms.length,
      sante: pasPret ? 'rouge' : r.statut === 'actif' ? 'vert' : 'aucune',
      jours,
      renfort: r,
    };
  });
  const dAssocies: Ligne[] = [...parNom.values()].map(({ nom, ms }) => {
    const { enCours, prochain, jours } = calendrier(ms);
    const noms = [...new Set(ms.map((m) => clients.get(m.client_id)?.nom).filter(Boolean))];
    return {
      cle: `a:${plat(nom)}`,
      genre: 'associe',
      nom,
      resume: ['Associé', noms.slice(0, 2).join(', ') + (noms.length > 2 ? ` et ${noms.length - 2} autre${noms.length > 3 ? 's' : ''}` : '')].filter(Boolean).join(' · '),
      statut: enCours ? { libelle: 'Sur place', teinte: 'ambre' } : prochain ? { libelle: 'Mission prévue', teinte: 'neutre' } : { libelle: 'Rien de prévu', teinte: 'contour' },
      priorite: 'aucune',
      formePar: null,
      prochain,
      missions: ms.length,
      sante: 'vert',
      jours,
      renfort: null,
    };
  });
  return [...deRenforts, ...dAssocies];
}

const VIDE_RENFORT = { nom: '', profil: 'auditeur', niveau: 'nouveau', statut: 'piste', tarif_jour: '', zone: '', contact: '', forme_par: '', notes: '' };

/** La fenêtre d'un renfort : l'ajouter ou le modifier. Les pages Membres et la fiche d'un renfort s'en servent aussi. */
export function FenetreRenfortEfferd({ renfort, fermer }: { renfort: LigneRenfort | null; fermer: () => void }) {
  const depot: Depot = useDepot()!; // src/main.jsx pose toujours le dépôt au-dessus des écrans (FournisseurDepot)
  const [f, setF] = useState(() => (renfort ? { ...VIDE_RENFORT, ...Object.fromEntries((Object.keys(VIDE_RENFORT) as (keyof typeof VIDE_RENFORT)[]).map((k) => [k, renfort[k] ?? ''])) } : VIDE_RENFORT));
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = (cle: keyof typeof VIDE_RENFORT) => ({ id: `renfort-${cle}`, value: String(f[cle] ?? ''), onChange: (e: { target: { value: string } }) => setF({ ...f, [cle]: e.target.value }) });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!f.nom.trim()) return setErreur('Le nom est obligatoire.');
    const tarif = String(f.tarif_jour).trim() === '' ? null : Number(String(f.tarif_jour).replace(',', '.'));
    if (tarif !== null && !(tarif > 0)) return setErreur('Le tarif par jour doit être un nombre positif.');
    setErreur(null);
    setEnvoi(true);
    const champs = { nom: f.nom.trim(), profil: f.profil, niveau: f.niveau, statut: f.statut, tarif_jour: tarif, zone: ouRien(f.zone), contact: ouRien(f.contact), forme_par: ouRien(f.forme_par), notes: ouRien(f.notes) };
    const reussi = await tenter(() => (renfort ? depot.modifierRenfort(renfort.id, champs) : depot.creerRenfort(champs)), renfort ? 'Renfort modifié' : "Renfort ajouté à l'équipe");
    setEnvoi(false);
    if (reussi) fermer();
  }
  const liste = (cle: 'profil' | 'niveau' | 'statut', valeurs: Record<string, string>) => (
    <ListeNative {...champ(cle)}>
      {Object.entries(valeurs).map(([k, libelle]) => (
        <option key={k} value={k}>
          {libelle}
        </option>
      ))}
    </ListeNative>
  );
  return (
    <Fenetre
      ouverte
      large
      fermer={fermer}
      fermable={!envoi}
      titre={renfort ? `Modifier ${renfort.nom}` : 'Ajouter un renfort'}
      description="Un renfort est un freelance payé à la journée : son profil, son niveau, qui le forme."
      pied={
        <>
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-renfort" disabled={envoi}>
            {envoi ? 'Enregistrement…' : renfort ? 'Enregistrer' : "Ajouter à l'équipe"}
          </Bouton>
        </>
      }
    >
      <form id="efd-form-renfort" className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => void enregistrer(e)}>
        <Champ libelle="Nom" pour="renfort-nom" className="sm:col-span-2" erreur={erreur === 'Le nom est obligatoire.' ? erreur : undefined}>
          <input className={ENTREE} type="text" autoFocus aria-invalid={erreur === 'Le nom est obligatoire.' || undefined} {...champ('nom')} />
        </Champ>
        <Champ libelle="Profil" pour="renfort-profil">
          {liste('profil', PROFILS)}
        </Champ>
        <Champ libelle="Niveau" pour="renfort-niveau">
          {liste('niveau', NIVEAUX)}
        </Champ>
        <Champ libelle="Statut" pour="renfort-statut">
          {liste('statut', STATUTS_RENFORT)}
        </Champ>
        <Champ libelle="Tarif par jour (€ HT)" pour="renfort-tarif_jour" erreur={erreur?.startsWith('Le tarif') ? erreur : undefined}>
          <input className={ENTREE} type="text" inputMode="decimal" aria-invalid={erreur?.startsWith('Le tarif') || undefined} {...champ('tarif_jour')} />
        </Champ>
        <Champ libelle="Zone" pour="renfort-zone">
          <input className={ENTREE} type="text" placeholder="Guadeloupe, à distance…" {...champ('zone')} />
        </Champ>
        <Champ libelle="Qui le forme" pour="renfort-forme_par">
          <input className={ENTREE} type="text" {...champ('forme_par')} />
        </Champ>
        <Champ libelle="Contact" pour="renfort-contact" className="sm:col-span-2">
          <input className={ENTREE} type="text" placeholder="Téléphone ou e-mail" {...champ('contact')} />
        </Champ>
        <Champ libelle="Notes" pour="renfort-notes" className="sm:col-span-2">
          <textarea className={ZONE} rows={3} {...champ('notes')} />
        </Champ>
        {erreur && erreur !== 'Le nom est obligatoire.' && !erreur.startsWith('Le tarif') ? (
          <div className="sm:col-span-2">
            <Alerte rouge titre="Refusé.">
              {erreur}
            </Alerte>
          </div>
        ) : null}
      </form>
    </Fenetre>
  );
}

/* la grille des rangées au-delà de 1024 px : nom, statut, priorité, formé par, prochaine, missions, santé, jours */
const GRILLE: CSSProperties = { gridTemplateColumns: 'minmax(0,2.4fr) 9rem 6rem minmax(0,1fr) 7rem 5rem 6rem 4rem' };

export function RenfortsEfferd() {
  const etat = useEtat();
  const [onglet, setOnglet] = useState<Onglet>('tous');
  const [tri, setTri] = useState<Tri>('prochain');
  const [fenetre, setFenetre] = useState<{ renfort: LigneRenfort | null } | null>(null);
  const auj = aujourdHui();
  const renforts = useMemo<LigneRenfort[]>(() => (etat.renforts || []).filter((r: LigneRenfort) => !r.supprime_le), [etat.renforts]);
  const clients = useMemo(() => new Map<string, LigneClient>(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  /* sous le nom d'un renfort, ses tests passés et un doute noté (sa fiche, #/equipe/renforts/<id>, dit le reste) */
  const toutes = useMemo(
    () =>
      lignesDe(renforts, etat.missions || [], clients, auj).map((l) => {
        if (!l.renfort) return l;
        const s = suiviRenfort(etat, l.renfort);
        const tests = s.tests.filter((t: { dernier: unknown }) => t.dernier).length;
        const doute = s.doute && !s.arret && l.renfort.statut !== 'arrete';
        return { ...l, resume: [l.resume, tests ? `tests ${tests}/${s.tests.length}` : null, doute ? 'doute noté' : null].filter(Boolean).join(' · ') };
      }),
    [renforts, etat, clients, auj],
  );
  const comptes = useMemo(() => ({ tous: toutes.length, renfort: toutes.filter((x) => x.genre === 'renfort').length, associe: toutes.filter((x) => x.genre === 'associe').length }), [toutes]);
  const lignes = useMemo(() => {
    const l = toutes.filter((x) => onglet === 'tous' || x.genre === onglet);
    const rang = { urgent: 0, haute: 1, aucune: 2 } as const;
    const sr = { rouge: 0, aucune: 1, vert: 2 } as const;
    return [...l].sort((a, b) =>
      tri === 'nom'
        ? a.nom.localeCompare(b.nom, 'fr')
        : tri === 'priorite'
          ? rang[a.priorite] - rang[b.priorite] || a.nom.localeCompare(b.nom, 'fr')
          : tri === 'sante'
            ? sr[a.sante] - sr[b.sante] || a.nom.localeCompare(b.nom, 'fr')
            : (a.prochain ?? '9999').localeCompare(b.prochain ?? '9999') || a.nom.localeCompare(b.nom, 'fr'),
    );
  }, [toutes, onglet, tri]);
  /* le besoin de fin mars face aux renforts actifs */
  const actifs = renforts.filter((r) => r.statut === 'actif');
  const besoin = BESOIN_FIN_MARS.map((b) => {
    const n = actifs.filter((r) => r.profil === b.profil).length;
    const nom = ((PROFILS as Libelles)[b.profil] || b.profil).split(' ')[0].toLowerCase();
    return `${nom}${b.nombre > 1 ? 's' : ''} ${n}/${b.nombre}`;
  }).join(', ');
  const triActuel = TRIS.find((x) => x.cle === tri)!;
  const entete = (cle: Tri, libelle: string) => (
    <button type="button" className={cx('-ms-1 inline-flex items-center gap-1 rounded-md px-1 hover:text-foreground', tri === cle && 'text-foreground')} aria-pressed={tri === cle} onClick={() => setTri(cle)} title={`Trier par ${libelle.toLowerCase()}`}>
      {libelle}
      {tri === cle ? <ArrowUp {...I} className="size-3" /> : null}
    </button>
  );

  return (
    <Page titre="Renforts">
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Renforts
              <Indice libelle="À propos des renforts" texte="Les freelances payés à la journée (décision du 03/12/2026) et les associés qui partent en mission. Un clic sur un renfort ouvre sa fiche : profil, tests, avis après chaque mission." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">
              {renforts.length
                ? `${actifs.length} renfort${actifs.length > 1 ? 's' : ''} actif${actifs.length > 1 ? 's' : ''} sur ${renforts.length} · besoin de fin mars : ${besoin} (hypothèse du plan du 03/12).`
                : `Aucun renfort pour l'instant · besoin de fin mars : ${besoin} (hypothèse du plan du 03/12, pas un engagement).`}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <Bouton variante="outline" taille="sm" onClick={() => setFenetre({ renfort: null })}>
              <UserPlus {...I} data-icon="inline-start" />
              Ajouter un renfort
            </Bouton>
            <Bouton href="/audits" variante="ghost" taille="icon-sm" className="text-muted-foreground" aria-label="Audits sur site" title="Audits sur site : qui va où, et quand">
              <CalendarRange {...I} />
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Bascules libelle="Personnes montrées">
              {ONGLETS.map((x) => (
                <Bascule key={x.cle} actif={onglet === x.cle} libelle={x.libelle} onClick={() => setOnglet(x.cle)}>
                  {x.libelle}
                  <span className="text-muted-foreground text-xs tabular-nums">{comptes[x.cle]}</span>
                </Bascule>
              ))}
            </Bascules>
            <Deroulant
              libelle="Trier par"
              taille="default"
              declencheur={
                <>
                  <span className="text-muted-foreground">Trié par</span> {triActuel.libelle}
                  <ChevronDown {...I} data-icon="inline-end" />
                </>
              }
              sections={[{ id: 'tri', titre: 'Trier par', choix: 'unique', coches: [tri], elements: TRIS.map((x) => ({ id: x.cle, texte: x.libelle, faire: () => setTri(x.cle) })) }]}
            />
          </div>

          {!lignes.length ? (
            <Vide
              icone={<UserPlus {...I} />}
              titre={onglet === 'associe' ? 'Aucun associé en mission' : "Aucun renfort pour l'instant"}
              action={
                onglet === 'associe' ? null : (
                  <Bouton variante="outline" taille="sm" onClick={() => setFenetre({ renfort: null })}>
                    <Plus {...I} data-icon="inline-start" />
                    Ajouter un renfort
                  </Bouton>
                )
              }
            >
              {onglet === 'associe' ? 'Un associé paraît ici dès qu’il est auditeur d’une mission sur site.' : 'Ajoutez les freelances qui partent en mission : leur profil, leur niveau, qui les forme.'}
            </Vide>
          ) : (
            <Tableau libelle="Renforts" grille={GRILLE} colonnes={[entete('nom', 'Nom'), 'Statut', entete('priorite', 'Priorité'), 'Formé par', entete('prochain', 'Prochaine'), 'Missions', entete('sante', 'Santé'), 'Jours']}>
              {lignes.map((l) => {
                const nom = (
                  <span className="flex min-w-0 items-center gap-3">
                    <Avatar nom={l.nom} />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate font-medium">{l.nom}</span>
                      <span className="truncate text-muted-foreground text-xs">{l.resume}</span>
                    </span>
                  </span>
                );
                const statut = <Badge couleur={l.statut.teinte}>{l.statut.libelle}</Badge>;
                const priorite =
                  l.priorite === 'urgent' ? (
                    <Badge couleur="rouge" titre="Prévu en mission sans être actif">
                      Urgent
                    </Badge>
                  ) : (
                    <span className="text-muted-foreground text-xs">Aucune</span>
                  );
                const formePar = l.formePar ? (
                  <span className="flex min-w-0 items-center gap-2" title={`Formé par ${l.formePar}`}>
                    <Avatar nom={l.formePar} className="size-5" />
                    <span className="truncate text-xs">{l.formePar}</span>
                  </span>
                ) : (
                  <span className="text-muted-foreground text-xs">—</span>
                );
                const prochain = l.prochain ? <span className="text-xs tabular-nums">{court(l.prochain)}</span> : <span className="text-muted-foreground text-xs">—</span>;
                const sante =
                  l.sante === 'aucune' ? (
                    <span className="text-muted-foreground text-xs">—</span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs" title={l.sante === 'rouge' ? 'Prévu en mission sans être actif' : l.genre === 'renfort' ? 'Actif' : 'Associé'}>
                      <span className={cx('size-2 shrink-0 rounded-full', l.sante === 'rouge' ? 'bg-red-500' : 'bg-emerald-500')} aria-hidden="true" />
                      {l.sante === 'rouge' ? 'Pas prêt' : 'Prêt'}
                    </span>
                  );
                return (
                  <Link
                    key={l.cle}
                    href={l.renfort ? `/equipe/renforts/${l.renfort.id}` : '/audits'}
                    role="row"
                    className={cx(TABLEAU_RANGEE, 'block outline-none hover:bg-muted/50 focus-visible:ring-[3px] focus-visible:ring-ring/50')}
                    title={l.renfort ? `Ouvrir la fiche de ${l.nom} : profil, tests, avis après chaque mission` : `${l.nom} : ses missions dans les audits sur site`}
                  >
                    <div className={TABLEAU_PILE}>
                      <div className="flex items-center justify-between gap-3">
                        {nom}
                        {statut}
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Prochaine mission</span>
                        {prochain}
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Missions · jours</span>
                        <span className="text-xs tabular-nums">
                          {l.missions} · {l.jours}
                        </span>
                      </div>
                      {l.formePar ? (
                        <div className="flex items-center justify-between gap-3">
                          <span className="shrink-0 text-muted-foreground text-xs">Formé par</span>
                          {formePar}
                        </div>
                      ) : null}
                      {l.priorite === 'urgent' || l.sante !== 'aucune' ? (
                        <div className="flex items-center justify-between gap-3">
                          <span className="shrink-0 text-muted-foreground text-xs">Santé</span>
                          <span className="flex items-center gap-2">
                            {l.priorite === 'urgent' ? priorite : null}
                            {sante}
                          </span>
                        </div>
                      ) : null}
                    </div>
                    <div className={TABLEAU_LIGNE} style={GRILLE}>
                      <span role="cell" className="min-w-0">
                        {nom}
                      </span>
                      <span role="cell">{statut}</span>
                      <span role="cell">{priorite}</span>
                      <span role="cell" className="min-w-0">
                        {formePar}
                      </span>
                      <span role="cell">{prochain}</span>
                      <span role="cell" className="text-xs tabular-nums">
                        {l.missions}
                      </span>
                      <span role="cell">{sante}</span>
                      <span role="cell" className="text-xs tabular-nums">
                        {l.jours}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </Tableau>
          )}
        </CarteContenu>
      </Carte>
      {fenetre ? <FenetreRenfortEfferd renfort={fenetre.renfort} fermer={() => setFenetre(null)} /> : null}
    </Page>
  );
}

/* ═════════ les fenêtres du suivi de l'équipe (equipe_personnes_suivi, base/035) ═════════
   Le rôle revu au point de fin de mois (point 51, page Membres), le test d'un renfort (points 80 et 81), l'avis
   après une mission et l'arrêt sur un doute (point 83, fiche du renfort) : la logique de
   src/v2/daliro/SuiviEquipe.tsx, recopiée, dans la Dialog de la référence. Sans la table, personne ne les ouvre. */
type SorteSuivi = 'role' | 'test' | 'avis' | 'arret';
const TITRES_SUIVI: Record<SorteSuivi, string> = { role: 'Revoir le rôle', test: 'Noter un test', avis: "Noter l'avis après la mission", arret: 'Arrêter la collaboration' };

export function FenetreSuiviEfferd({
  sorte,
  qui,
  renfort = null,
  mission = null,
  valeur = '',
  cle = '',
  fermer,
}: {
  sorte: SorteSuivi;
  qui: string;
  renfort?: LigneRenfort | null;
  mission?: { id: string; libelle: string } | null;
  valeur?: string;
  cle?: string;
  fermer: () => void;
}) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const [f, setF] = useState(() => ({ valeur, cle: cle || (sorte === 'test' ? (TESTS_RENFORT.find((t) => t.profil === renfort?.profil) || TESTS_RENFORT[0]).cle : ''), le: aujourdHui(), note: '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const champ = (k: keyof typeof f) => ({ id: `suivi-${k}`, value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }) });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    let champs;
    try {
      champs = champsSuiviPersonne({ sorte, qui, renfort_id: renfort?.id || null, mission_id: mission?.id || null, ...f, par: etat.membre?.nom || null });
    } catch (err) {
      return setErreur((err as Error).message);
    }
    setErreur(null);
    setEnvoi(true);
    const ok = await tenter(
      async () => {
        await depot.creerDansLot(CLE_SUIVI_PERSONNES, champs);
        // L'arrêt se voit aussi sur la fiche du renfort : son statut passe à « Arrêté ».
        if (sorte === 'arret' && renfort && renfort.statut !== 'arrete') await depot.modifierRenfort(renfort.id, { statut: 'arrete' });
      },
      sorte === 'arret' ? 'Collaboration arrêtée' : sorte === 'role' ? 'Rôle revu' : sorte === 'test' ? 'Test noté' : 'Avis noté',
    );
    setEnvoi(false);
    if (ok) fermer();
  }
  const choisir = (k: 'valeur' | 'cle', options: [string, string][], premier = true) => (
    <ListeNative {...champ(k)}>
      {premier ? <option value="">Choisir…</option> : null}
      {options.map(([v, libelle]) => (
        <option key={v} value={v}>
          {libelle}
        </option>
      ))}
    </ListeNative>
  );
  return (
    <Fenetre
      ouverte
      fermer={fermer}
      fermable={!envoi}
      titre={`${TITRES_SUIVI[sorte]} · ${qui}`}
      description={sorte === 'arret' ? "La collaboration s'arrête : sa fiche passe à « Arrêté » et il ne figure plus dans l'équipe. Payer à la journée rend ce choix simple." : undefined}
      pied={
        <>
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton variante={sorte === 'arret' ? 'destructive' : 'default'} type="submit" form="efd-form-suivi" disabled={envoi}>
            {envoi ? 'Enregistrement…' : sorte === 'arret' ? 'Arrêter' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="efd-form-suivi" className="flex flex-col gap-4" onSubmit={(e) => void enregistrer(e)}>
        {sorte === 'role' ? (
          <Champ libelle="Son rôle ce mois-ci" pour="suivi-valeur" aide={ROLES.find((r) => r.cle === f.valeur)?.aide}>
            {choisir(
              'valeur',
              ROLES.map((r) => [r.cle, r.libelle]),
            )}
          </Champ>
        ) : null}
        {sorte === 'test' ? (
          <>
            <Champ libelle="Le test" pour="suivi-cle" aide={TESTS_RENFORT.find((t) => t.cle === f.cle)?.aide}>
              {choisir(
                'cle',
                TESTS_RENFORT.map((t) => [t.cle, t.libelle]),
                false,
              )}
            </Champ>
            <Champ libelle="Résultat" pour="suivi-valeur">
              {choisir('valeur', Object.entries(RESULTATS_TEST))}
            </Champ>
          </>
        ) : null}
        {sorte === 'avis' ? (
          <Champ libelle={mission ? `Après la mission : ${mission.libelle}` : 'Avis'} pour="suivi-valeur" aide="Un doute après la mission 1 ou 2 arrête la collaboration (point 83) : « s'il y a doute, la conviction est suffisante ».">
            {choisir('valeur', Object.entries(AVIS_MISSION))}
          </Champ>
        ) : null}
        <Champ libelle="Le" pour="suivi-le">
          <input className={ENTREE} type="date" {...champ('le')} />
        </Champ>
        <Champ libelle={sorte === 'avis' && f.valeur === 'doute' ? 'Ce qui a fait naître le doute' : 'Note'} pour="suivi-note" erreur={erreur ?? undefined}>
          <textarea className={ZONE} rows={3} {...champ('note')} />
        </Champ>
      </form>
    </Fenetre>
  );
}

export default RenfortsEfferd;
