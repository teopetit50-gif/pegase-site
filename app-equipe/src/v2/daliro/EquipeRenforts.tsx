/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Renforts, sur la page Équipes de DALIRO (05/12/2026 ;
   l'audit sur site d'abord, validé par Teo ; demande relayée par la
   session de l'étape R2).

   Le dessin est celui de components/espace2/daliro/EquipesListe.tsx
   (branche principale de pegase-site) : Linear, liste des Initiatives.
   Feuilles recopiées telles quelles : ./dal-initiatives.css (préfixe
   dal-in-), ./dal-ticket.css ; briques : ./DalCadre, ./DalIcone. Seul le
   contenu change : l'intervenant devient un renfort ou un associé.

     une ligne par renfort (equipe_renforts : les freelances à la journée,
       décision du 03/12/2026) et par associé qui part en mission (les
       noms des auditeurs des missions sans renfort) ;
     Nom          le nom ; dessous le profil, le niveau, le tarif par jour,
                  la zone (pour un associé : ses missions)
     Statut       celui du renfort (Piste, Journée d'accueil faite, Actif,
                  Arrêté) ; pour un associé : sur place, mission prévue,
                  rien de prévu
     Priorité     urgent si un renfort part en mission sans être actif
     Resp.        qui le forme
     Prochain     le premier jour de sa prochaine mission
     Missions     combien de missions il fait ou a faites
     Santé        vert : actif ; rouge : prévu en mission sans être actif
     Jours        ses jours sur place, toutes missions comprises
   Sous l'en-tête, la phrase d'avis porte le besoin de fin mars
   (BESOIN_FIN_MARS, hypothèse du plan) face aux renforts actifs.
   « Ajouter un renfort » prend la place de « Passages et absences » ; un
   clic sur un renfort ouvre sa fiche (lot 5, 06/12/2026 : FicheRenfort.tsx,
   la fiche d'un intervenant de Daliro : profil, tests, avis après chaque
   mission, arrêt sur un doute ; « Modifier la fiche » y ouvre la fenêtre
   de l'app). Le rond de droite mène aux audits sur site, à la place de l'annuaire.
   Retirés faute de geste dans la fenêtre du Mac : les cases de sélection
   et l'export CSV (comme pour la liste des groupes).
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import Link, { naviguer } from '../lien';
import { DalCarte, DalMenu, type OptionMenu } from './DalCadre';
import { DalIcone, type NomDalIcone } from './DalIcone';
import './dal-ticket.css';
import './dal-initiatives.css';
import { useDepot, useEtat } from '../../donnees/depot.js';
import { Bouton as BoutonJs, Champ as ChampJs, Dialogue as DialogueJs, ouRien, tenter } from '../../coquille/Communs.jsx';
import { aujourdHui } from '../../lib/dates.js';
import { BESOIN_FIN_MARS, NIVEAUX, PROFILS, STATUTS_RENFORT, finMission, lireMission } from '../../lib/missions-audit.js';
import { suiviRenfort } from '../../lib/equipe.js'; // lot 5 : tests, avis, doute

/* Le bouton, le champ et la fenêtre de l'app sont écrits en JavaScript (src/coquille/Communs.jsx) : TypeScript y lit
   chaque prop comme obligatoire. Ces types disent lesquelles le sont vraiment. */
const Bouton = BoutonJs as (props: { icone?: string; plein?: boolean; danger?: boolean; children?: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) => ReturnType<typeof BoutonJs>;
const Champ = ChampJs as (props: { libelle: string; large?: boolean; aide?: ReactNode; children?: ReactNode }) => ReturnType<typeof ChampJs>;
const Dialogue = DialogueJs as (props: { titre: string; fermer: () => void; pied?: ReactNode; etroit?: boolean; children?: ReactNode }) => ReturnType<typeof DialogueJs>;

/* Les lignes de la base (renfort, mission, client) et le dépôt arrivent de src/donnees et de src/lib, écrits en
   JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que cette page lit, pas plus. */
type LigneRenfort = {
  id: string; nom: string; profil: string; niveau: string; statut: string; tarif_jour?: number | string | null; zone?: string | null;
  contact?: string | null; forme_par?: string | null; notes?: string | null; supprime_le?: string | null;
};
type LigneMission = { client_id: string; supprime_le?: string | null };
type LigneClient = { id: string; nom: string };
type Mission = { client_id: string; debut: string | null; jours: number; auditeurs: { nom: string; renfort_id: string | null }[] }; // ce que lireMission rend d'une mission
type MissionDatee = Mission & { debut: string };
type Libelles = Record<string, string | undefined>; // un profil, un niveau ou un statut inconnu de la liste s'affiche tel qu'il est en base
type ChampsRenfort = { nom: string; profil: string; niveau: string; statut: string; tarif_jour: number | null; zone: unknown; contact: unknown; forme_par: unknown; notes: unknown };
type Depot = { creerRenfort: (champs: ChampsRenfort) => Promise<unknown>; modifierRenfort: (id: string, champs: ChampsRenfort) => Promise<unknown> };

type Genre = 'renfort' | 'associe';
type Teinte = 'jaune' | 'gris' | 'violet' | 'rouge';
type Ligne = {
  cle: string;
  genre: Genre;
  nom: string;
  resume: string;
  icone: NomDalIcone;
  statut: { libelle: string; icone: NomDalIcone; teinte: Teinte };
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
const initiales = (nom: string) =>
  String(nom || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');
const ICONE_PROFIL: Record<string, NomDalIcone> = { auditeur: 'Checklist', consultant: 'Briefcase', developpeur: 'Wrench' };
const STATUT_RENFORT: Record<string, { icone: NomDalIcone; teinte: Teinte }> = {
  piste: { icone: 'IssueStatusBacklog', teinte: 'gris' },
  accueilli: { icone: 'IssueStatusTodo', teinte: 'gris' },
  actif: { icone: 'IssueStatusStarted', teinte: 'jaune' },
  arrete: { icone: 'IssueStatusDone', teinte: 'violet' },
};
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
    const st = STATUT_RENFORT[r.statut] || STATUT_RENFORT.piste;
    return {
      cle: `r:${r.id}`,
      genre: 'renfort',
      nom: r.nom,
      resume: [(PROFILS as Libelles)[r.profil] || r.profil, (NIVEAUX as Libelles)[r.niveau] || null, r.tarif_jour ? euros(Number(r.tarif_jour)) : null, r.zone || null].filter(Boolean).join(' · '),
      icone: ICONE_PROFIL[r.profil] || 'Users',
      statut: { libelle: (STATUTS_RENFORT as Libelles)[r.statut] || 'Piste', ...st },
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
      icone: 'Team',
      statut: enCours
        ? { libelle: 'Sur place', icone: 'IssueStatusStarted', teinte: 'jaune' }
        : prochain
          ? { libelle: 'Mission prévue', icone: 'IssueStatusTodo', teinte: 'gris' }
          : { libelle: 'Rien de prévu', icone: 'IssueStatusDone', teinte: 'violet' },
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

const VIDE = { nom: '', profil: 'auditeur', niveau: 'nouveau', statut: 'piste', tarif_jour: '', zone: '', contact: '', forme_par: '', notes: '' };

/* la fiche d'un renfort : ajouter ou modifier (fenêtre de l'app, comme un rendez-vous) ; la page Membres s'en sert aussi */
export function FenetreRenfort({ renfort, fermer }: { renfort: LigneRenfort | null; fermer: () => void }) {
  const depot: Depot = useDepot()!; // src/main.jsx pose toujours le dépôt au-dessus des écrans (FournisseurDepot)
  const [f, setF] = useState(() => (renfort ? { ...VIDE, ...Object.fromEntries((Object.keys(VIDE) as (keyof typeof VIDE)[]).map((k) => [k, renfort[k] ?? ''])) } : VIDE));
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = (cle: keyof typeof VIDE) => ({ value: String(f[cle] ?? ''), onChange: (e: { target: { value: string } }) => setF({ ...f, [cle]: e.target.value }) });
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
  return (
    <Dialogue
      titre={renfort ? `Modifier ${renfort.nom}` : 'Ajouter un renfort'}
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-renfort" disabled={envoi}>
            {renfort ? 'Enregistrer' : "Ajouter à l'équipe"}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-renfort" className="eq-formulaire" onSubmit={enregistrer}>
        <Champ libelle="Nom" large>
          <input className="eq-champ" data-premier type="text" {...champ('nom')} />
        </Champ>
        <Champ libelle="Profil">
          <select className="eq-champ" {...champ('profil')}>
            {Object.entries(PROFILS).map(([cle, libelle]) => (
              <option key={cle} value={cle}>
                {libelle as string}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Niveau">
          <select className="eq-champ" {...champ('niveau')}>
            {Object.entries(NIVEAUX).map(([cle, libelle]) => (
              <option key={cle} value={cle}>
                {libelle as string}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Statut">
          <select className="eq-champ" {...champ('statut')}>
            {Object.entries(STATUTS_RENFORT).map(([cle, libelle]) => (
              <option key={cle} value={cle}>
                {libelle as string}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Tarif par jour (€ HT)">
          <input className="eq-champ" type="text" inputMode="decimal" {...champ('tarif_jour')} />
        </Champ>
        <Champ libelle="Zone">
          <input className="eq-champ" type="text" {...champ('zone')} placeholder="Guadeloupe, à distance…" />
        </Champ>
        <Champ libelle="Qui le forme">
          <input className="eq-champ" type="text" {...champ('forme_par')} />
        </Champ>
        <Champ libelle="Contact" large>
          <input className="eq-champ" type="text" {...champ('contact')} placeholder="Téléphone ou e-mail" />
        </Champ>
        <Champ libelle="Notes" large>
          <textarea className="eq-champ" {...champ('notes')} />
        </Champ>
        {erreur && (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        )}
      </form>
    </Dialogue>
  );
}

export default function EquipeRenforts() {
  const etat = useEtat();
  const [onglet, setOnglet] = useState<Onglet>('tous');
  const [tri, setTri] = useState<Tri>('prochain');
  const [fenetre, setFenetre] = useState<{ renfort: LigneRenfort | null } | null>(null);
  const auj = aujourdHui();
  const renforts = useMemo<LigneRenfort[]>(() => (etat.renforts || []).filter((r: LigneRenfort) => !r.supprime_le), [etat.renforts]);
  const clients = useMemo(() => new Map<string, LigneClient>(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  /* lot 5 : sous le nom d'un renfort, ses tests passés et un doute noté (sa fiche, #/equipe/renforts/<id>, dit le reste) */
  const toutes = useMemo(
    () =>
      lignesDe(renforts, etat.missions || [], clients, auj).map((l) => {
        if (!l.renfort) return l;
        const s = suiviRenfort(etat, l.renfort);
        const tests = s.tests.filter((t) => t.dernier).length;
        const doute = s.doute && !s.arret && l.renfort.statut !== 'arrete';
        return { ...l, resume: [l.resume, tests ? `tests ${tests}/${s.tests.length}` : null, doute ? 'doute noté' : null].filter(Boolean).join(' · ') };
      }),
    [renforts, etat, clients, auj],
  );
  const lignes = useMemo(() => {
    const l = toutes.filter((x) => onglet === 'tous' || x.genre === onglet);
    const rang = { urgent: 0, haute: 1, aucune: 2 } as const;
    const sr = { rouge: 0, aucune: 1, vert: 2 } as const;
    return [...l].sort((a, b) =>
      tri === 'nom' ? a.nom.localeCompare(b.nom, 'fr') : tri === 'priorite' ? rang[a.priorite] - rang[b.priorite] || a.nom.localeCompare(b.nom, 'fr') : tri === 'sante' ? sr[a.sante] - sr[b.sante] || a.nom.localeCompare(b.nom, 'fr') : (a.prochain ?? '9999').localeCompare(b.prochain ?? '9999') || a.nom.localeCompare(b.nom, 'fr'),
    );
  }, [toutes, onglet, tri]);
  /* le besoin de fin mars face aux renforts actifs */
  const actifs = renforts.filter((r) => r.statut === 'actif');
  const besoin = BESOIN_FIN_MARS.map((b) => {
    const n = actifs.filter((r) => r.profil === b.profil).length;
    const nom = ((PROFILS as Libelles)[b.profil] || b.profil).split(' ')[0].toLowerCase();
    return `${nom}${b.nombre > 1 ? 's' : ''} ${n}/${b.nombre}`;
  }).join(', ');
  const options: OptionMenu[] = [
    ...TRIS.map((x) => ({ libelle: `Trier par ${x.libelle.toLowerCase()}`, icone: (tri === x.cle ? 'IssueStatusDone' : 'Filtre') as NomDalIcone, action: () => setTri(x.cle) })),
    'sep',
    { libelle: 'Ajouter un renfort', icone: 'Plus', action: () => setFenetre({ renfort: null }) },
  ];
  const enTete = (cle: Tri, libelle: string) => (
    <button type="button" className="dal-in-col dal-in-tri" aria-current={tri === cle ? 'true' : undefined} onClick={() => setTri(cle)}>
      {libelle}
    </button>
  );

  return (
    <DalCarte>
      <h1 className="v2-sr">Renforts</h1>
      <header className="dal-tete">
        <div className="dal-ligne1 dal-in-ligne1">
          <span className="dal-in-page">Renforts</span>
          <span className="dal-pousse" />
          <button type="button" className="dal-in-nouveau" onClick={() => setFenetre({ renfort: null })}>
            <DalIcone nom="Plus" taille={14} />
            <span>Ajouter un renfort</span>
          </button>
        </div>
        <nav className="dal-ligne2 dal-in-ligne2" aria-label="Renforts">
          <span className="dal-in-onglets">
            {ONGLETS.map((x) => (
              <button key={x.cle} type="button" className="dal-onglet dal-in-onglet" aria-current={onglet === x.cle ? 'page' : undefined} onClick={() => setOnglet(x.cle)}>
                {x.libelle}
              </button>
            ))}
          </span>
          <span className="dal-pousse" />
          <DalMenu libelle="Options d'affichage : trier les lignes" icone="Affichage" alignement="droite" options={options} />
          <Link href="/audits" className="dal-rond dal-rond--plein" aria-label="Audits sur site" title="Audits sur site : qui va où, et quand">
            <DalIcone nom="Calendar" />
          </Link>
        </nav>
      </header>
      <div className="dal-defile">
        <div className="dal-in-entete">
          <span />
          <span />
          {enTete('nom', 'Nom')}
          <span className="dal-in-col">Statut</span>
          {enTete('priorite', 'Priorité')}
          <span className="dal-in-col">Forme</span>
          {enTete('prochain', 'Prochain')}
          <span className="dal-in-col">Missions</span>
          {enTete('sante', 'Santé')}
          <span className="dal-in-col">Jours</span>
        </div>
        <p className="dal-in-avis">
          {renforts.length
            ? `${actifs.length} renfort${actifs.length > 1 ? 's' : ''} actif${actifs.length > 1 ? 's' : ''} sur ${renforts.length} · besoin de fin mars : ${besoin} (hypothèse du plan du 03/12).`
            : `Aucun renfort pour l'instant · besoin de fin mars : ${besoin} (hypothèse du plan du 03/12, pas un engagement).`}
        </p>
        <ul className="dal-in-lignes">
          {lignes.map((l) => (
            <li key={l.cle} className="dal-in-li">
              <button
                type="button"
                className="dal-in-ligne"
                title={l.renfort ? `Ouvrir la fiche de ${l.nom} : profil, tests, avis après chaque mission` : `${l.nom} : ses missions dans les audits sur site`}
                onClick={() => naviguer(l.renfort ? `/equipe/renforts/${l.renfort.id}` : '/audits')}
              >
                <span className="dal-in-case" aria-hidden="true" />
                <span className="dal-in-titre">
                  <span className="dal-in-icone">
                    <DalIcone nom={l.icone} />
                  </span>
                  <span className="dal-in-textes">
                    <span className="dal-in-nom">{l.nom}</span>
                    <span className="dal-in-resume">{l.resume}</span>
                  </span>
                </span>
                <span className="dal-in-statut" data-teinte={l.statut.teinte}>
                  <DalIcone nom={l.statut.icone} />
                  <span>{l.statut.libelle}</span>
                </span>
                <span className="dal-in-prio" data-prio={l.priorite} title={l.priorite === 'urgent' ? 'Prévu en mission sans être actif' : undefined}>
                  <DalIcone nom={l.priorite === 'urgent' ? 'Priority1' : l.priorite === 'haute' ? 'Priority2' : 'Priority0'} />
                </span>
                <span className="dal-in-owner" title={l.formePar ? `Formé par ${l.formePar}` : undefined}>
                  {l.formePar ? <span className="dal-ini-avatar dal-ini-avatar--16">{initiales(l.formePar) || '?'}</span> : null}
                </span>
                <span className="dal-in-cible">{l.prochain ? court(l.prochain) : ''}</span>
                <span className="dal-in-projets">
                  <DalIcone nom="Project" />
                  <span>{l.missions}</span>
                </span>
                <span className="dal-in-sante" data-sante={l.sante}>
                  <span />
                </span>
                <span className="dal-in-actifs">{l.jours}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {fenetre ? <FenetreRenfort renfort={fenetre.renfort} fermer={() => setFenetre(null)} /> : null}
    </DalCarte>
  );
}
