/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Terrain (#/terrain/<page>), 07/12/2026. Teo : « remplace » les sections Vendre et Livrer du rail,
   qui répétaient la fiche client, par Terrain et Pilotage.

   La fiche client dit où en est un client ; le Terrain met tous les clients côte à côte, pour les décisions que la
   méthode prend à l'échelle de l'équipe (doc « La méthode terrain d'Omega »). Quatre pages, et l'audit sur site qui
   garde la sienne (#/audits) :
     Choisir                    points 7, 8, 11, 29, 34
     Ce qui manque pour signer  points 17, 18, 24, 35
     Résultats                  points 43, 63, 64, 65
     Ventes suivantes           point 44

   Le dessin est celui des « Huit chiffres » (./ChiffresEquipe.tsx), donc de components/espace2/tamila/Pilotage.tsx
   (origin/main de pegase-site) : la page Insights › Reporting de Plain. Mêmes briques (PlainCarte, Section, Carte,
   Repartition), mêmes classes (tamp-rapport, tamp-rtete, tamp-rzone, tamp-rgrille, tamp-rpied). Seul le contenu
   change. Chaque ligne mène à la fiche du client. Pas de couleur d'état ni de pastille : barres grises, mots.
   Rien ne se saisit ici : tout se lit dans ce que les lots 1 à 6 rangent déjà (src/lib/terrain.js).
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from 'react';
import { Carte, PlainCarte, Repartition, Section, type LigneRep } from './Pilotage';
import { useEtat } from '../../donnees/depot.js';
import { pageTerrain, terrainChoisir, terrainResultats, terrainSigner, terrainVentesSuivantes } from '../../lib/terrain.js';

const fiche = (id: string, requete = '') => `/clients/${id}${requete}`;
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const heures = (n: number | null | undefined) => (n == null ? '' : `${String(Math.round(n * 10) / 10).replace('.', ',')} h`);

/* Ce que la page lit dans ce que rend src/lib/terrain.js (du JavaScript : ses lignes arrivent sans type). Les types
   ne disent que les champs lus ici, comme dans ../pages/EtapeClient.tsx. */
type LigneClient = { id: string; nom: string; supprime_le?: string | null; statut?: string | null };
type Etat = { clients?: LigneClient[] | null };
type Icone = LigneRep['icone'];

type Echeance = { libelle: string; date: string | null };
type LigneChoisir = {
  client: LigneClient;
  verdict: { cle: string; court: string; oui: number; sur: number };
  voie: { cle: string; libelle: string; choisie: boolean; raison: string };
  fond: boolean;
  problemes: number;
  echeance: Echeance | null;
  reco: string | null;
  presentes: string[];
};
type LigneDatee = LigneChoisir & { echeance: Echeance };
type Alerte = { client_id: string; client: LigneClient; echeance: { libelle: string } };
type Choix = { fond: { n: number; max: number }; lignes: LigneChoisir[]; alertes: Alerte[] };

type PieceExport = { etat: string; titre: string };
type PieceMandat = { recu: boolean };
type PieceProposition = { etat: string; relue: string | null };
type LigneSigner = {
  client: LigneClient;
  noms: { cle: string; court: string; texte: string | null }[];
  export: PieceExport | null;
  mandat: PieceMandat | null;
  proposition: PieceProposition | null;
};

type Signal = { court: string };
type LigneResultat = {
  client: LigneClient;
  premier: { texte: string; alerte: boolean; vu: boolean };
  pm: { promis: number | null; mesure: number | null };
  jalon: { texte: string; tenu: boolean };
  responsable: Signal | null;
};

type SujetHors = { id: string; fiche_id: string; poste: string; texte: string; heures_mois: number | null; client: LigneClient };
type ClientHors = { client: LigneClient; items: unknown[]; heures: number | null };

/* L'icône des lignes client : « Bank », du jeu Linear que lit Repartition (« Batiment » n'existe que dans le jeu Plain). */
const ICONE_CLIENT: Icone = 'Bank';

export default function TerrainEquipe({ page }: { page?: string | null }) {
  const etat: Etat = useEtat();
  const [maintenant] = useState(() => new Date());
  const p = pageTerrain(page);
  const n = (etat.clients || []).filter((c) => !c.supprime_le && c.statut !== 'perdu').length;
  return (
    <PlainCarte>
      <div className="tamp-rapport">
        <header className="tamp-rtete">
          <h1 className="tamp-titre">{p.libelle}</h1>
        </header>
        <div className="tamp-rzone">
          {p.cle === 'choisir' ? <Choisir etat={etat} maintenant={maintenant} /> : null}
          {p.cle === 'signer' ? <Signer etat={etat} maintenant={maintenant} /> : null}
          {p.cle === 'resultats' ? <Resultats etat={etat} maintenant={maintenant} /> : null}
          {p.cle === 'ventes-suivantes' ? <VentesSuivantes etat={etat} /> : null}
          <div className="tamp-rpied">
            <span>Depuis l&apos;ouverture d&apos;Omega Équipe</span>
            <h3>Clients suivis</h3>
            <span className="tamp-volets" aria-label={pluriel(n, 'client', 'clients')}>
              {String(n)
                .padStart(3, '0')
                .split('')
                .map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
            </span>
          </div>
        </div>
      </div>
    </PlainCarte>
  );
}

/* ——— Choisir : dirigeant, voie, au fond, calendrier, recommandations ——— */
function Choisir({ etat, maintenant }: { etat: Etat; maintenant: Date }) {
  const { fond, lignes, alertes } = useMemo((): Choix => terrainChoisir(etat, maintenant), [etat, maintenant]);
  const auFond = lignes.filter((l) => l.fond);
  const commune = lignes.filter((l) => !l.fond);
  const passe = lignes.filter((l) => l.verdict.cle === 'passe').length;
  const surPlace = lignes.filter((l) => l.voie.cle === 'sur_place').length;
  const datees = lignes.filter((l) => l.echeance) as LigneDatee[];
  const recos = lignes.filter((l) => l.reco || l.presentes.length);
  const ligne = (l: LigneChoisir, libelle: string, valeur: number, icone: Icone = ICONE_CLIENT): LigneRep => ({ cle: l.client.id, nom: l.client.nom, valeur, libelle, href: fiche(l.client.id), icone });
  const aucun: [string, string] = ['Aucun prospect', 'Les prospects sont les fiches vivantes pas encore signées.'];
  return (
    <>
      <Section titre="Au fond ou démo commune">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="Au fond" aide="Point 11. Trois prospects au plus, travaillés au fond ; les autres voient la démo commune, chargée de leur export. Se coche sur la fiche du client." valeur={`${fond.n} sur ${fond.max}`} suffixe={fond.n < fond.max ? `il reste ${pluriel(fond.max - fond.n, 'place', 'places')}` : 'complet'}>
            <Repartition lignes={auFond.map((l) => ligne(l, `${l.voie.libelle} · ${l.verdict.court}`, Math.max(1, l.problemes), 'Etoile'))} vide={['Personne au fond', 'Aucun prospect n’est coché « au fond » sur sa fiche.']} />
          </Carte>
          <Carte titre="Démo commune" aide="Point 11. Les prospects qui ne sont pas au fond voient la démo commune, chargée de leur export, tant qu'ils n'ont pas passé la grille du dirigeant." valeur={String(commune.length)} suffixe={commune.length > 1 ? 'prospects' : 'prospect'}>
            <Repartition lignes={commune.map((l) => ligne(l, `${l.verdict.court} · ${l.voie.libelle}`, Math.max(1, l.problemes)))} vide={aucun} />
          </Carte>
        </div>
      </Section>

      <Section titre="Le dirigeant et la voie">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="La grille du dirigeant" aide="Point 7. Trois questions sur le dirigeant, cochées sur la fiche du client : trois oui, elle passe et la voie lourde s'ouvre ; un non, démo commune." valeur={String(passe)} suffixe={`sur ${pluriel(lignes.length, 'prospect passe', 'prospects passent')}`}>
            <Repartition lignes={lignes.map((l) => ligne(l, `${l.verdict.court} · ${l.verdict.oui} sur ${l.verdict.sur} à oui`, l.verdict.oui, 'Judge'))} vide={aucun} />
          </Carte>
          <Carte titre="La voie" aide="Points 8 et 9. Moins de 10 personnes, ou un seul problème connu : le pack standard. Le travail sur place seulement pour un gain de trois à dix fois. Le choix de l'équipe passe avant la règle." valeur={String(surPlace)} suffixe="en travail sur place">
            <Repartition lignes={lignes.map((l) => ligne(l, l.voie.choisie ? `${l.voie.libelle}, choisie` : `${l.voie.libelle} · ${l.voie.raison}`, Math.max(1, l.problemes), 'Process'))} vide={aucun} />
          </Carte>
        </div>
      </Section>

      <Section titre="Le calendrier des changements">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="Changements de logiciel et fins de contrat" aide="Point 29. La date où le client change de logiciel, ou la fin d'un contrat : le pack d'aujourd'hui place Omega comme remplaçant ce jour-là. Se note sur la fiche du client." valeur={String(datees.length)} suffixe={datees.length > 1 ? 'prospects datés' : 'prospect daté'}>
            <Repartition
              lignes={[...datees].sort((a, b) => String(a.echeance.date).localeCompare(String(b.echeance.date))).map((l, i, t) => ligne(l, l.echeance.libelle, t.length - i, 'Calendar'))}
              vide={['Aucune date notée', 'Aucun prospect n’a de date de changement ni de fin de contrat sur sa fiche.']}
            />
          </Carte>
          <Carte titre="À six mois ou moins" aide="Point 29. L'alerte tombe six mois avant la date : c'est le moment de reprendre contact." valeur={String(alertes.length)} suffixe={alertes.length > 1 ? 'alertes ouvertes' : 'alerte ouverte'}>
            <Repartition
              lignes={alertes.map((a, i) => ({ cle: `${a.client_id}-${i}`, nom: a.client.nom, valeur: 1, libelle: a.echeance.libelle, href: fiche(a.client_id), icone: 'AlarmClock' as const }))}
              vide={['Aucune alerte', 'Aucune date ne tombe dans les six prochains mois.']}
            />
          </Carte>
        </div>
      </Section>

      <Section titre="Recommandations">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="Qui nous l'a recommandé" aide="Point 34. Aux Antilles, les clients arrivent par recommandation. Se note sur la fiche du client." valeur={String(lignes.filter((l) => l.reco).length)} suffixe="prospects recommandés">
            <Repartition lignes={lignes.filter((l) => l.reco).map((l) => ligne(l, `par ${l.reco}`, 1, 'AddRelation'))} vide={['Personne de noté', 'Aucune fiche ne dit qui nous a recommandés.']} />
          </Carte>
          <Carte titre="Qui il nous a présentés" aide="Point 34. La R1 se termine par « À part vous, qui a ce problème autour de vous ? », et on demande la mise en relation, pas seulement le nom." valeur={String(recos.reduce((s, l) => s + l.presentes.length, 0))} suffixe="mises en relation">
            <Repartition lignes={lignes.filter((l) => l.presentes.length).map((l) => ligne(l, l.presentes.join(', '), l.presentes.length, 'Users'))} vide={['Aucune mise en relation', 'Aucun prospect ne nous a encore présentés à quelqu’un.']} />
          </Carte>
        </div>
      </Section>
    </>
  );
}

/* ——— Ce qui manque pour signer : les trois noms et le budget, l'export réel, la proposition ——— */
const ICONE_NOM: Record<string, Icone> = { decideur: 'Signature', porteur: 'ProjectLead', frein: 'Shield', budget: 'Euro' };
function Signer({ etat, maintenant }: { etat: Etat; maintenant: Date }) {
  const { lignes } = useMemo((): { lignes: LigneSigner[] } => terrainSigner(etat, maintenant), [etat, maintenant]);
  const cles = ['decideur', 'porteur', 'frein', 'budget'];
  const aucun: [string, string] = ['Aucun prospect contacté', 'Les prospects sans étape du parcours n’apparaissent pas ici.'];
  const avecExport = lignes.filter((l) => l.export) as (LigneSigner & { export: PieceExport })[];
  const avecMandat = lignes.filter((l) => l.mandat) as (LigneSigner & { mandat: PieceMandat })[];
  const avecProp = lignes.filter((l) => l.proposition) as (LigneSigner & { proposition: PieceProposition })[];
  return (
    <>
      <Section titre="Qui décide, et le budget">
        <div className="tamp-rgrille tamp-rgrille--2">
          {cles.map((cle) => {
            const court = lignes[0]?.noms.find((x) => x.cle === cle)?.court || cle;
            const connus = lignes.filter((l) => l.noms.find((x) => x.cle === cle)?.texte).length;
            return (
              <Carte
                key={cle}
                titre={court}
                aide="Points 17 et 18. Se note dans la salle de la R1 ; une case restée vide crée la tâche « Appel court » à sept jours."
                valeur={`${connus} sur ${lignes.length}`}
                suffixe={connus > 1 ? 'connus' : 'connu'}
              >
                <Repartition
                  lignes={lignes.map((l) => {
                    const x = l.noms.find((y) => y.cle === cle);
                    return { cle: l.client.id, nom: l.client.nom, valeur: x?.texte ? 1 : 0, libelle: x?.texte ? x.texte : 'Manque : à l’appel court', href: fiche(l.client.id, '?onglet=audit&etape=r1'), icone: ICONE_NOM[cle] };
                  })}
                  vide={aucun}
                />
              </Carte>
            );
          })}
        </div>
      </Section>

      <Section titre="Les pièces">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="L'export réel" aide="Point 24. Demandé à J-5 de la R2 : la démo se construit sur ses données, et c'est aussi un test d'engagement. Suivi dans Pièces › À recevoir." valeur={String(avecExport.filter((l) => l.export.etat === 'recu').length)} suffixe={`reçu${avecExport.length ? ` sur ${avecExport.length}` : ''}`}>
            <Repartition lignes={avecExport.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: l.export.etat === 'recu' ? 1 : 0, libelle: l.export.titre, href: fiche(l.client.id, '?onglet=pieces'), icone: 'Database' as const }))} vide={['Aucun export attendu', 'Il se demande dès que la R2 a une date.']} />
          </Carte>
          <Carte titre="Le mail de mandat" aide="Point 46. Le dirigeant l'envoie à son informatique et à son intégrateur, nous en copie, le jour de la signature. Suivi dans Pièces › À recevoir." valeur={String(avecMandat.filter((l) => l.mandat.recu).length)} suffixe={`parti${avecMandat.length ? ` sur ${avecMandat.length}` : ''}`}>
            <Repartition lignes={avecMandat.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: l.mandat.recu ? 1 : 0, libelle: l.mandat.recu ? 'Parti' : 'Pas encore parti', href: fiche(l.client.id, '?onglet=pieces'), icone: 'Email' as const }))} vide={['Aucun mandat attendu', 'Il entre dans « À recevoir » à la signature.']} />
          </Carte>
        </div>
      </Section>

      <Section titre="La proposition">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="Où en est la proposition" aide="Points 19 et 20. Un résultat vendu, le calcul du gain visible, le plafond d'un cinquième du gain ; Teo valide." valeur={String(avecProp.length)} suffixe={avecProp.length > 1 ? 'propositions' : 'proposition'}>
            <Repartition lignes={avecProp.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: 1, libelle: l.proposition.etat, href: fiche(l.client.id, '?onglet=proposition'), icone: 'Page' as const }))} vide={['Aucune proposition', 'Aucun prospect n’a encore de proposition rangée.']} />
          </Carte>
          <Carte titre="Relue par un associé" aide="Point 35. Vingt minutes, par un associé qui n'était pas au rendez-vous, pour démolir le plan avant « Valider »." valeur={String(avecProp.filter((l) => l.proposition.relue).length)} suffixe={`relue${avecProp.length ? ` sur ${avecProp.length}` : ''}`}>
            <Repartition lignes={avecProp.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: l.proposition.relue ? 1 : 0, libelle: l.proposition.relue ? `Relue par ${l.proposition.relue}` : 'Pas encore relue', href: fiche(l.client.id, '?onglet=proposition'), icone: 'Write' as const }))} vide={['Aucune proposition', 'Rien à relire pour l’instant.']} />
          </Carte>
        </div>
      </Section>
    </>
  );
}

/* ——— Résultats : premier résultat, promis face au mesuré, jalon de direction, responsable ——— */
function Resultats({ etat, maintenant }: { etat: Etat; maintenant: Date }) {
  const { lignes } = useMemo((): { lignes: LigneResultat[] } => terrainResultats(etat, maintenant), [etat, maintenant]);
  const aucun: [string, string] = ['Aucun client signé', 'Cette page se remplit à la première signature.'];
  const vus = lignes.filter((l) => l.premier.vu).length;
  const enRetard = lignes.filter((l) => l.premier.alerte).length;
  const mesures = lignes.filter((l) => l.pm.mesure != null);
  const tenus = lignes.filter((l) => l.jalon.tenu).length;
  const signaux = lignes.filter((l) => l.responsable) as (LigneResultat & { responsable: Signal })[];
  return (
    <>
      <Section titre="Le premier résultat">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="Vu par le client dans les sept jours" aide="Point 43. Une relance partie, une facture fournisseur traitée : le client voit un premier résultat dans les sept jours après la bascule ; l'alerte tombe au huitième." valeur={`${vus} sur ${lignes.length}`} suffixe={enRetard ? `vus · ${enRetard} en retard` : 'vus'}>
            <Repartition lignes={lignes.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: l.premier.vu ? 1 : 0, libelle: l.premier.texte, href: fiche(l.client.id, '?onglet=demarrage&poste=bascule&etape=demarrage'), icone: 'Flag' as const }))} vide={aucun} />
          </Carte>
          <Carte titre="Tenus par un associé" aide="Point 65. Les trois premiers clients signés sont tenus par un associé, sur place, avec un freelance en binôme." valeur={String(signaux.length)} suffixe="à revoir">
            <Repartition lignes={signaux.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: 1, libelle: l.responsable.court, href: fiche(l.client.id), icone: 'ProjectLead' as const }))} vide={['Rien à signaler', 'Les trois premiers clients signés ont un associé pour responsable, ou personne n’est encore signé.']} />
          </Carte>
        </div>
      </Section>

      <Section titre="Promis face au mesuré">
        <div className="tamp-rgrille tamp-rgrille--2">
          <Carte titre="Heures rendues par mois" aide="Point 63. Ce que la proposition promettait, face à ce que mesure le suivi mensuel, à 30 jours puis chaque mois." valeur={String(mesures.length)} suffixe={`client${mesures.length > 1 ? 's' : ''} mesuré${mesures.length > 1 ? 's' : ''}`}>
            <Repartition
              lignes={lignes.map((l) => ({
                cle: l.client.id,
                nom: l.client.nom,
                valeur: l.pm.mesure ?? 0,
                libelle: l.pm.mesure != null ? `${heures(l.pm.mesure)} mesurées${l.pm.promis != null ? ` pour ${heures(l.pm.promis)} promises` : ''}` : l.pm.promis != null ? `${heures(l.pm.promis)} promises, pas encore mesurées` : 'Ni promis ni mesuré',
                href: fiche(l.client.id, '?onglet=suivi-mensuel&poste=mois&etape=suivi-mensuel'),
                icone: 'Report' as const,
              }))}
              vide={aucun}
            />
          </Carte>
          <Carte titre="Le jalon de direction" aide="Point 64. Une heure avec le dirigeant, Timothée et Teo, six à huit semaines après le démarrage : le gain promis face au gain mesuré, puis la demande du module suivant." valeur={`${tenus} sur ${lignes.length}`} suffixe="tenus">
            <Repartition lignes={lignes.map((l) => ({ cle: l.client.id, nom: l.client.nom, valeur: l.jalon.tenu ? 1 : 0, libelle: l.jalon.texte, href: fiche(l.client.id, '?onglet=suivi-mensuel&poste=jalon'), icone: 'Calendar' as const }))} vide={aucun} />
          </Carte>
        </div>
      </Section>
    </>
  );
}

/* ——— Ventes suivantes : le hors du périmètre signé, relevé à l'audit ——— */
function VentesSuivantes({ etat }: { etat: Etat }) {
  const { clients, items } = useMemo((): { clients: ClientHors[]; items: SujetHors[] } => terrainVentesSuivantes(etat), [etat]);
  const total = clients.reduce((s, x) => s + (x.heures ?? 0), 0);
  const vide: [string, string] = ['Rien de relevé', 'Le « hors du périmètre signé » se note dans chaque fiche poste de l’audit sur site.'];
  return (
    <Section titre="Hors du périmètre signé">
      <div className="tamp-rgrille tamp-rgrille--2">
        <Carte titre="Par client" aide="Point 44. Une fois sur place, on trouve des problèmes plus précieux que ceux qu'on venait régler : ce sont les prochains modules à vendre, au jalon de direction." valeur={heures(total) || '0 h'} suffixe="perdues par mois">
          <Repartition lignes={clients.map((x) => ({ cle: x.client.id, nom: x.client.nom, valeur: x.heures ?? 0, libelle: `${pluriel(x.items.length, 'sujet', 'sujets')}${x.heures != null ? ` · ${heures(x.heures)} par mois` : ''}`, href: fiche(x.client.id, '?onglet=sur-site'), icone: ICONE_CLIENT }))} vide={vide} />
        </Carte>
        <Carte titre="Les sujets, du plus coûteux au moins coûteux" aide="Point 44. Chaque sujet relevé dans une fiche poste, avec le temps perdu par mois quand il est chiffré." valeur={String(items.length)} suffixe={items.length > 1 ? 'sujets' : 'sujet'}>
          <Repartition lignes={items.map((i) => ({ cle: `${i.fiche_id}-${i.id}`, nom: `${i.client.nom} · ${i.poste}`, valeur: i.heures_mois ?? 0, libelle: `${i.texte}${i.heures_mois != null ? ` · ${heures(i.heures_mois)} par mois` : ''}`, href: fiche(i.client.id, '?onglet=sur-site'), icone: 'Briefcase' as const }))} vide={vide} />
        </Carte>
      </div>
    </Section>
  );
}
