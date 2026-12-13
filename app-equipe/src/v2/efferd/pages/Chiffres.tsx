/* eslint-disable @typescript-eslint/no-explicit-any -- le calcul est celui de src/v2/tamila/ChiffresEquipe.tsx, sur l'état de l'app et src/lib/chiffres-equipe.js : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Pilotage › « Les huit chiffres » (#/chiffres) et « Les
   coûts et la marge » (#/chiffres?vue=couts), sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Les calculs sont ceux de la page d'avant (../../tamila/ChiffresEquipe.tsx),
   recopiés tels quels : les huit chiffres (src/lib/chiffres.js), les points
   135 à 137 (src/lib/mesures-clients.js), le filtre d'un client, la période
   de 6 ou 12 mois, « Noter » (des jours, un chiffre d'affaires, un coût, le
   code d'un client), chaque ligne vers la fiche du client. Le dessin prend
   les pièces de la référence : les menus déroulants pour Filtre, Période et
   Noter, les cartes à chiffre clé et leurs listes (./Rapport.tsx), le
   graphique en barres de l'accueil (../graphes.tsx) avec, sous lui, les
   repères et la moyenne que montrait la page d'avant, les fenêtres en
   Dialog. Un chiffre sans donnée le dit toujours : « Pas encore mesuré ».
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from 'react';
import { ChevronDown, ListFilter, PenLine } from 'lucide-react';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { tenter } from '../../../coquille/Communs.jsx';
import { aujourdHui } from '../../../lib/dates.js';
import { ETAPES_PARCOURS, dossiers, etapeDuClient } from '../../../lib/parcours.js';
import { ASSOCIES, personnesEquipe } from '../../../lib/equipe.js';
import { CLE_JOURS, REPERES_JOURS } from '../../../lib/jours-client.js';
import {
  CLE_MONTANTS,
  COUTS,
  DIT_SORTE,
  DIT_TENDANCE,
  SORTES_CA,
  caParMois,
  champsJours,
  champsMontant,
  coutsDuMois,
  derniersMois,
  euros,
  huitChiffres,
  libelleMois,
  margeDuMois,
  moisCourant,
  montantExistant,
} from '../../../lib/chiffres.js';
import { CLE_CODE, CODES, DIT_CODE, NOM_PHASE, champsCode, codeDuClient, troisMesures } from '../../../lib/mesures-clients.js';
import { Bouton } from '../ui';
import { Alerte, Champ, ChiffreCle, ENTREE, Fenetre, I, ListeNative, Page, ZONE } from '../blocs';
import { Deroulant } from '../menus';
import { Barres } from '../graphes';
import { Carte, Grille, Repartition, Section, type LigneRep } from './Rapport';

type Fenetre = { sorte: 'jours'; clientId: string | null } | { sorte: 'montant'; genre: 'ca' | 'cout'; clientId: string | null } | { sorte: 'code'; clientId: string | null } | null;
const PERIODES = [6, 12];
const jours = (n: number) => `${String(n).replace('.', ',')} j`;
const pourcent = (x: number) => `${Math.round(x * 100)} %`;
const vide = (c: { base: string }): [string, string] => ['Pas encore mesuré', c.base];
/** Le mois en court sous une barre : « déc. » (la période entière se lit sous le graphique). */
const moisCourt = (m: string) => libelleMois(m).split(' ')[0];

/** Le graphique en barres de la référence, une série ; dessous, les deux repères et la moyenne de la page d'avant. */
function GrapheBarres({ valeurs, noms, serie, etiquettes, moyenne }: { valeurs: number[]; noms: string[]; serie: string; etiquettes: [string, string]; moyenne?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Barres
        series={[{ cle: 'v', nom: serie, couleur: 'var(--chart-2)' }]}
        groupes={valeurs.map((v, i) => ({ nom: noms[i] ?? String(i + 1), valeurs: { v } }))}
        libelle={`${serie} : ${etiquettes[0]}, ${etiquettes[1]}${moyenne ? `, moyenne ${moyenne}` : ''}`}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-muted-foreground text-xs">
        <span>{etiquettes[0]}</span>
        {moyenne ? <span className="tabular-nums">Moyenne : {moyenne}</span> : null}
        <span>{etiquettes[1]}</span>
      </div>
    </div>
  );
}

/* 07/12/2026 : la vue « Les coûts et la marge » (#/chiffres?vue=couts, section Pilotage) garde la même page et n'en montre
   que la marge (point 89), les trois coûts (point 88) et les jours, client par client (point 86). */
export function ChiffresEfferd({ vue = null }: { vue?: string | null } = {}) {
  const coutsSeuls = vue === 'couts';
  const etat: any = useEtat();
  const [maintenant] = useState(() => new Date());
  const [clientId, setClientId] = useState<string | null>(null);
  const [periode, setPeriode] = useState(6);
  const [fenetre, setFenetre] = useState<Fenetre>(null);
  const pose = { jours: Boolean(etat.tablesPosees?.[CLE_JOURS]), montants: Boolean(etat.tablesPosees?.[CLE_MONTANTS]), code: Boolean(etat.tablesPosees?.[CLE_CODE]) };

  const clients = useMemo(() => (etat.clients || []).filter((c: any) => !c.supprime_le && c.statut !== 'perdu').sort((a: any, b: any) => String(a.nom).localeCompare(String(b.nom), 'fr')), [etat.clients]);
  const { chiffres, nom } = useMemo(() => huitChiffres(etat, maintenant), [etat, maintenant]);
  const [c1, c2, c3, c4, c5, c6, c7, c8] = chiffres as any[];
  const [m135, m136, m137] = useMemo(() => troisMesures(etat, maintenant), [etat, maintenant]) as any[];
  const mois = useMemo(() => derniersMois(periode, maintenant), [periode, maintenant]);
  const caMois = useMemo(() => caParMois(etat, mois, clientId as any), [etat, mois, clientId]);
  const couts = useMemo(() => coutsDuMois(etat, mois), [etat, mois]);
  const marge = useMemo(() => margeDuMois(etat, mois), [etat, mois]);
  const iMarge = marge.map((v: number | null, i: number) => (v == null ? -1 : i)).reduce((a: number, b: number) => Math.max(a, b), -1);
  const lien = (id: string) => `/clients/${id}`;
  const deClient = (x: { client_id: string }) => !clientId || x.client_id === clientId;
  const nomClient = clientId ? nom(clientId) : null;
  const etiquettesMois: [string, string] = [libelleMois(mois[0]), libelleMois(mois[mois.length - 1])];

  /* ——— les lignes de chaque répartition ——— */
  const lignesJours: LigneRep[] = c1.lignes.filter(deClient).map((x: any) => {
    const cmp = c1.comparaison.get(x.client_id);
    const rang = x.rang ? `${x.rang === 1 ? '1er' : `${x.rang}e`} signé` : 'pas signé';
    const face = cmp?.precedent ? ` · ${cmp.baisse ? 'moins' : 'pas moins'} que le précédent (${jours(cmp.precedent.total)})` : '';
    return { cle: x.client_id, nom: nom(x.client_id), valeur: x.total, libelle: `${jours(x.total)} · ${rang}${face}`, href: lien(x.client_id), icone: 'Users' as const };
  });
  const lignesCa: LigneRep[] = c2.lignes.filter(deClient).map((x: any) => ({
    cle: x.client_id,
    nom: nom(x.client_id),
    valeur: x.dernier.total,
    libelle: `${euros(x.dernier.total)} en ${libelleMois(x.dernier.mois)}${x.premier.mois !== x.dernier.mois ? ` · ${euros(x.premier.total)} en ${libelleMois(x.premier.mois)}` : ''}`,
    href: lien(x.client_id),
    icone: 'Euro' as const,
  }));
  const lignesPromis: LigneRep[] = c3.lignes
    .filter((x: any) => x.promis && deClient(x))
    .map((x: any) => ({
      cle: x.client_id,
      nom: nom(x.client_id),
      valeur: x.ecart ?? 0,
      libelle: x.ecart != null ? `${pourcent(x.ecart)} du promis` : x.promis.heures_mois ? `${x.promis.heures_mois} h / mois promises, pas encore mesuré` : 'promis sans heures, pas encore mesuré',
      href: lien(x.client_id),
      icone: 'Report' as const,
    }));
  const lignesBrique: LigneRep[] = c4.lignes.filter(deClient).map((x: any) => ({
    cle: x.synthese_id,
    nom: nom(x.client_id),
    valeur: x.reponse === 'brique' ? 1 : 0,
    libelle: x.reponse === 'brique' ? `brique : ${x.brique?.nom || 'sans nom'}` : x.reponse === 'aucune' ? 'aucune brique' : 'pas encore répondu',
    href: `${lien(x.client_id)}?onglet=sur-site&poste=document`,
    icone: 'Database' as const,
  }));
  const lignesSocle: LigneRep[] = c5.lignes.filter(deClient).map((x: any) => ({ cle: x.client_id, nom: nom(x.client_id), valeur: x.part, libelle: `${pourcent(x.part)} · ${x.socle} sur ${x.total}`, href: lien(x.client_id), icone: 'Gears' as const }));
  const lignesEnvie: LigneRep[] = c6.lignes.filter(deClient).map((x: any) => ({ cle: x.client_id, nom: nom(x.client_id), valeur: x.signes, libelle: `${x.signes} signe${x.signes > 1 ? 's' : ''} sur ${x.sur}${x.termine ? '' : ' · R2 en cours'}`, href: `${lien(x.client_id)}?onglet=audit`, icone: 'Etoile' as const }));
  const lignesAchat: LigneRep[] = c7.lignes.filter(deClient).map((x: any) => ({
    cle: x.client_id,
    nom: nom(x.client_id),
    valeur: Number(x.decideur) + Number(x.budget),
    libelle: `décideur ${x.decideur ? 'connu' : 'inconnu'} · budget ${x.budget ? 'connu' : 'inconnu'}`,
    href: lien(x.client_id),
    icone: 'Signature' as const,
  }));
  const detailsDelai = c8.clients.filter(deClient);
  const lignesEtapes: LigneRep[] = c8.etapes
    .map((e: any) => {
      const attentes = e.attentes.filter(deClient);
      const faits = detailsDelai.flatMap((d: any) => d.etapes.filter((x: any) => x.cle === e.cle && !x.enCours && x.jours != null).map((x: any) => x.jours));
      const med = faits.length ? [...faits].sort((a: number, b: number) => a - b)[Math.floor(faits.length / 2)] : null;
      if (!attentes.length && med == null) return null;
      const morceaux = [med != null ? `${jours(med)} en médiane (${faits.length} fait${faits.length > 1 ? 's' : ''})` : null, attentes.length ? `${attentes.length} en cours, jusqu'à ${jours(attentes[0].jours)}` : null].filter(Boolean);
      return { cle: e.cle, nom: e.nom, valeur: Math.max(med ?? 0, attentes[0]?.jours ?? 0), libelle: morceaux.join(' · '), href: `/etapes/${e.cle}`, icone: 'Hourglass' as const };
    })
    .filter(Boolean) as LigneRep[];
  const lignesAttentes: LigneRep[] = detailsDelai
    .map((d: any) => ({ d, x: d.etapes[d.etapes.length - 1] }))
    .filter(({ x }: any) => x?.enCours && x.jours != null)
    .sort((a: any, b: any) => b.x.jours - a.x.jours)
    .slice(0, 8)
    .map(({ d, x }: any) => ({ cle: d.client_id, nom: nom(d.client_id), valeur: x.jours, libelle: `${x.nom} depuis ${jours(x.jours)}`, href: lien(d.client_id), icone: 'Clock' as const }));

  /* points 135 à 137 (10/12/2026) */
  const lignesVersion: LigneRep[] = m135.lignes.filter(deClient).map((x: any) => ({
    cle: x.client_id,
    nom: nom(x.client_id),
    valeur: x.code === 'commun_a_jour' ? 2 : x.code === 'commun_en_retard' || x.code === 'prevu_commun' ? 1 : 0,
    libelle: `${x.code ? DIT_CODE[x.code].court : 'pas noté'}${x.note ? ` · ${x.note}` : ''}`,
    href: lien(x.client_id),
    icone: 'Gears' as const,
  }));
  const lignesDonnees: LigneRep[] = m136.lignes.filter(deClient).map((x: any) => ({
    cle: x.client_id,
    nom: nom(x.client_id),
    valeur: x.jours ?? 0,
    libelle: x.etat === 'mesure' ? `${jours(x.jours)} après la signature` : x.etat === 'attend' ? `attend l'export réel depuis ${jours(x.jours)}` : 'date de signature pas dans le suivi',
    href: `${lien(x.client_id)}?onglet=pieces&poste=a-recevoir`,
    icone: 'Hourglass' as const,
  }));
  const lignesMarge: LigneRep[] = m137.lignes.filter(deClient).map((x: any) => ({
    cle: x.client_id,
    nom: nom(x.client_id),
    valeur: x.part != null ? Math.round(x.part * 100) : x.jours,
    libelle: `${(NOM_PHASE as Record<string, string>)[x.phase]} · ${x.texte}`,
    href: lien(x.client_id),
    icone: 'Euro' as const,
  }));
  const lignesPhases: LigneRep[] = m137.phases
    .filter((p: any) => p.clients)
    .map((p: any) => ({
      cle: p.cle,
      nom: p.nom,
      valeur: p.part != null ? Math.round(p.part * 100) : p.jours,
      libelle: `${p.clients} client${p.clients > 1 ? 's' : ''} · ${jours(p.jours)}${p.ca ? ` · CA ${euros(p.ca)}` : ''}${p.part != null ? ` · marge ${pourcent(p.part)}` : p.complet ? '' : ' · marge pas encore mesurée'}`,
      icone: 'Report' as const,
    }));

  /* les jours des clients signés, dans l'ordre de signature (le graphique de la première carte) */
  const signesJours = c1.lignes.filter((x: any) => x.rang != null);
  const totalCaPeriode = caMois.reduce((s: number, v: number | null) => s + (v ?? 0), 0);
  const caSaisi = caMois.some((v: number | null) => v != null);

  const rang = (r: number) => (r === 1 ? '1er' : `${r}e`);
  const noter = [
    { id: 'jours', libelle: 'Des jours passés chez un client…', pose: pose.jours, faire: () => setFenetre({ sorte: 'jours', clientId }), base: 'base/035_chiffres_equipe.sql' },
    { id: 'ca', libelle: "Un chiffre d'affaires du mois…", pose: pose.montants, faire: () => setFenetre({ sorte: 'montant', genre: 'ca', clientId }), base: 'base/035_chiffres_equipe.sql' },
    { id: 'cout', libelle: 'Un coût du mois…', pose: pose.montants, faire: () => setFenetre({ sorte: 'montant', genre: 'cout', clientId: null }), base: 'base/035_chiffres_equipe.sql' },
    { id: 'code', libelle: "Le code d'un client…", pose: pose.code, faire: () => setFenetre({ sorte: 'code', clientId }), base: 'base/038_code_clients.sql' },
  ];
  const carteJours = (
    <Carte titre="Jours, client par client" aide={`Point 86. Le total de chaque client, comparé au client signé juste avant. ${c1.base}`} valeur={String(lignesJours.length)} suffixe={`client${lignesJours.length > 1 ? 's' : ''} avec des jours notés`}>
      <Repartition lignes={lignesJours} vide={vide(c1)} />
    </Carte>
  );

  return (
    <Page titre={coutsSeuls ? 'Les coûts et la marge' : 'Les huit chiffres'}>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Deroulant
          libelle="Filtrer par client"
          taille="default"
          declencheur={
            <>
              <ListFilter {...I} data-icon="inline-start" />
              {nomClient ?? 'Filtre'}
              <ChevronDown {...I} data-icon="inline-end" />
            </>
          }
          sections={[
            {
              id: 'client',
              titre: 'Filtre',
              choix: 'unique',
              coches: [clientId ?? 'tous'],
              elements: [{ id: 'tous', texte: 'Tous les clients', faire: () => setClientId(null) }, ...clients.map((c: any) => ({ id: c.id, texte: c.nom, faire: () => setClientId(c.id) }))],
            },
          ]}
        />
        <Deroulant
          libelle="Période"
          taille="default"
          declencheur={
            <>
              <span className="text-muted-foreground">Période</span> {periode} derniers mois
              <ChevronDown {...I} data-icon="inline-end" />
            </>
          }
          sections={[
            {
              id: 'periode',
              titre: 'Période',
              choix: 'unique',
              coches: [String(periode)],
              elements: PERIODES.map((p) => {
                const m = derniersMois(p, maintenant);
                return {
                  id: String(p),
                  mots: `${p} derniers mois`,
                  texte: (
                    <span className="flex flex-col">
                      <span>{p} derniers mois</span>
                      <span className="text-muted-foreground text-xs">
                        {libelleMois(m[0])} – {libelleMois(m[m.length - 1])}
                      </span>
                    </span>
                  ),
                  faire: () => setPeriode(p),
                };
              }),
            },
          ]}
        />
        <span className="flex-1" />
        <Deroulant
          libelle="Noter"
          taille="default"
          placement="bottom end"
          declencheur={
            <>
              <PenLine {...I} data-icon="inline-start" />
              Noter
              <ChevronDown {...I} data-icon="inline-end" />
            </>
          }
          sections={[
            {
              id: 'noter',
              elements: noter.map((o) => ({
                id: o.id,
                mots: o.libelle,
                desactive: !o.pose,
                texte: o.pose ? (
                  o.libelle
                ) : (
                  <span className="flex flex-col">
                    <span>{o.libelle}</span>
                    <span className="text-muted-foreground text-xs">À installer : {o.base}</span>
                  </span>
                ),
                faire: o.faire,
              })),
            },
          ]}
        />
      </div>

      {!coutsSeuls ? (
        <>
          <Section titre="Vue d'ensemble">
            <Grille colonnes={3}>
              <Carte titre={c1.titre} aide={`Point 86. ${c1.base}`} valeur={c1.valeur} suffixe={c1.suffixe}>
                {signesJours.length ? (
                  <GrapheBarres
                    valeurs={signesJours.map((x: any) => x.total)}
                    noms={signesJours.map((x: any) => rang(x.rang))}
                    serie="Jours"
                    etiquettes={['Par client signé', `repère : moins de ${REPERES_JOURS.troisieme} au 3e`]}
                    moyenne={jours(Math.round((signesJours.reduce((s: number, x: any) => s + x.total, 0) / signesJours.length) * 10) / 10)}
                  />
                ) : (
                  <Repartition lignes={lignesJours} vide={vide(c1)} />
                )}
              </Carte>
              <Carte titre={c2.titre} aide={`Points 10 et 87. ${c2.base}`} valeur={caSaisi ? euros(totalCaPeriode) : '—'} suffixe={caSaisi ? `sur ${periode} mois${nomClient ? `, ${nomClient}` : ''}` : 'pas encore mesuré'}>
                {caSaisi ? (
                  <GrapheBarres valeurs={caMois.map((v: number | null) => v ?? 0)} noms={mois.map(moisCourt)} serie="Chiffre d'affaires" etiquettes={etiquettesMois} moyenne={euros(Math.round(totalCaPeriode / periode))} />
                ) : (
                  <Repartition lignes={[]} vide={vide(c2)} />
                )}
              </Carte>
              <Carte titre={c3.titre} aide={`Point 63. ${c3.base}`} valeur={c3.valeur} suffixe={c3.suffixe}>
                <Repartition lignes={lignesPromis} vide={vide(c3)} />
              </Carte>
            </Grille>
          </Section>

          <Section titre="Le socle">
            <Grille colonnes={3}>
              <Carte titre={c4.titre} aide={`Point 55. ${c4.base}`} valeur={c4.valeur} suffixe={c4.suffixe}>
                <Repartition lignes={lignesBrique} vide={vide(c4)} />
              </Carte>
              <Carte titre={c5.titre} aide={`Point 91. ${c5.base}`} valeur={c5.valeur} suffixe={c5.suffixe}>
                <Repartition lignes={lignesSocle} vide={vide(c5)} />
              </Carte>
              <Carte titre={m135.titre} aide={`Point 135. ${m135.base}`} valeur={m135.valeur} suffixe={m135.suffixe}>
                <Repartition lignes={lignesVersion} vide={vide(m135)} />
              </Carte>
            </Grille>
          </Section>

          <Section titre="La vente">
            <Grille>
              <Carte titre={c6.titre} aide={`Point 25. ${c6.base}`} valeur={c6.valeur} suffixe={c6.suffixe}>
                <Repartition lignes={lignesEnvie} vide={vide(c6)} />
              </Carte>
              <Carte titre={c7.titre} aide={`Point 17. ${c7.base}`} valeur={c7.valeur} suffixe={c7.suffixe}>
                <Repartition lignes={lignesAchat} vide={vide(c7)} />
              </Carte>
            </Grille>
          </Section>

          <Section titre="L'opération">
            <div className="flex flex-col gap-4">
              <Grille colonnes={3}>
                <Carte titre={c8.titre} aide={`Point 77. ${c8.base}`} valeur={c8.valeur} suffixe={c8.suffixe}>
                  <Repartition lignes={lignesEtapes} vide={vide(c8)} />
                </Carte>
                <Carte
                  titre="Où ça attend"
                  aide="Les clients dans leur étape du moment, du plus long au plus court : depuis l'entrée dans l'étape, prouvée par le parcours."
                  valeur={String(lignesAttentes.length)}
                  suffixe={lignesAttentes.length ? `client${lignesAttentes.length > 1 ? 's' : ''} en attente` : 'personne n’attend'}
                >
                  <Repartition lignes={lignesAttentes} vide={['Personne n’attend', 'Aucun client suivi dans une étape datée.']} />
                </Carte>
                <Carte titre={m136.titre} aide={`Point 136. ${m136.base}`} valeur={m136.valeur} suffixe={m136.suffixe}>
                  <Repartition lignes={lignesDonnees} vide={vide(m136)} />
                </Carte>
              </Grille>
              <Grille>
                {carteJours}
                <Carte titre="Chiffre d'affaires, client par client" aide={`Point 87. Le dernier mois saisi de chaque client, face à son premier. ${c2.base}`} valeur={String(lignesCa.length)} suffixe={`client${lignesCa.length > 1 ? 's' : ''} avec un chiffre d'affaires`}>
                  <Repartition lignes={lignesCa} vide={vide(c2)} />
                </Carte>
              </Grille>
            </div>
          </Section>
        </>
      ) : (
        <Section titre="La marge et les jours">
          <Grille>
            <Carte
              titre="La marge du mois"
              aide="Point 89. (chiffre d'affaires − les trois coûts) ÷ chiffre d'affaires, tous clients réunis. Visée : 50 % et plus. Un mois dont un montant manque n'est pas calculé."
              valeur={iMarge >= 0 ? pourcent(marge[iMarge] as number) : '—'}
              suffixe={iMarge >= 0 ? `en ${libelleMois(mois[iMarge])} · visée 50 % et plus` : 'pas encore mesurée · visée 50 % et plus'}
            >
              {iMarge >= 0 ? (
                <GrapheBarres valeurs={marge.map((v: number | null) => (v == null ? 0 : Math.max(0, Math.round(v * 100))))} noms={mois.map(moisCourt)} serie="Marge (%)" etiquettes={etiquettesMois} />
              ) : (
                <Repartition lignes={[]} vide={['Pas encore mesurée', "Il faut, pour un même mois, le chiffre d'affaires et les trois coûts : ils se notent avec « Noter »."]} />
              )}
            </Carte>
            {carteJours}
          </Grille>
        </Section>
      )}

      <Section titre="La marge par client">
        <Grille>
          <Carte titre="La marge de chaque phase" aide={`Point 137. Acquérir : de la signature au démarrage. Étendre : après le démarrage. Passer à l'échelle : le client paie un module ajouté. ${m137.base}`} valeur={m137.valeur} suffixe={m137.suffixe}>
            <Repartition lignes={lignesPhases} vide={vide(m137)} />
          </Carte>
          <Carte titre="Marge, client par client" aide={`Point 137. Jours, chiffre d'affaires, coût des renforts et marge de chaque client, par phase. ${m137.base}`} valeur={String(lignesMarge.length)} suffixe={`client${lignesMarge.length > 1 ? 's' : ''} suivi${lignesMarge.length > 1 ? 's' : ''}`}>
            <Repartition lignes={lignesMarge} vide={vide(m137)} />
          </Carte>
        </Grille>
      </Section>

      <Section titre="Les trois coûts du mois">
        <Grille colonnes={3}>
          {couts.map((c) => (
            <Carte
              key={c.cle}
              titre={c.libelle}
              aide={`Point 88. ${c.aide} Responsable : ${c.responsable}.`}
              valeur={c.dernier ? euros(c.dernier.montant) : '—'}
              suffixe={c.dernier ? `en ${libelleMois(c.dernier.mois)} · ${c.responsable}${c.tendance ? ` · ${DIT_TENDANCE[c.tendance as keyof typeof DIT_TENDANCE]}` : ''}` : `pas encore mesuré · ${c.responsable}`}
            >
              {c.valeurs.some((v: number | null) => v != null) ? (
                <GrapheBarres valeurs={c.valeurs.map((v: number | null) => v ?? 0)} noms={mois.map(moisCourt)} serie={c.libelle} etiquettes={etiquettesMois} />
              ) : (
                <Repartition lignes={[]} vide={['Pas encore mesuré', `Aucun montant saisi : ${c.responsable} ${/ et /.test(c.responsable) ? 'le notent' : 'le note'} au point de fin de mois.`]} />
              )}
            </Carte>
          ))}
        </Grille>
      </Section>

      <div className="shrink-0">
        <Grille>
          <ChiffreCle titre="Clients suivis" indice="Les fiches vivantes, hors perdues, depuis l'ouverture d'Omega Équipe." valeur={String(clients.length)} sous={`client${clients.length > 1 ? 's' : ''} suivi${clients.length > 1 ? 's' : ''} depuis l'ouverture d'Omega Équipe`} />
        </Grille>
      </div>

      {fenetre?.sorte === 'jours' ? <FenetreJoursEfferd clientId={fenetre.clientId} clients={clients} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'montant' ? <FenetreMontantEfferd genre={fenetre.genre} clientId={fenetre.clientId} clients={clients} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'code' ? <FenetreCodeEfferd clientId={fenetre.clientId} clients={clients} fermer={() => setFenetre(null)} /> : null}
    </Page>
  );
}

export default ChiffresEfferd;

/** Une erreur de saisie, sous le formulaire (le refus de la base ou d'une règle). */
function Refus({ erreur }: { erreur: string | null }) {
  return erreur ? (
    <div className="sm:col-span-2">
      <Alerte rouge titre="Refusé.">
        {erreur}
      </Alerte>
    </div>
  ) : null;
}
const optionsClients = (clients: any[]) => [
  <option key="" value="">
    Choisir…
  </option>,
  ...clients.map((c) => (
    <option key={c.id} value={c.id}>
      {c.nom}
    </option>
  )),
];

/* ——— noter des jours passés chez un client (point 86) : qui, combien, quelle étape ——— */
export function FenetreJoursEfferd({ clientId, clients, fermer }: { clientId: string | null; clients: any[]; fermer: () => void }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const parClient = useMemo(() => dossiers(etat), [etat]);
  const etapeDe = (id: string) => (id ? etapeDuClient(clients.find((c) => c.id === id) || {}, parClient.get(id) || undefined)?.cle || '' : '');
  const qui = useMemo(() => personnesEquipe(etat.renforts || []), [etat.renforts]);
  const [f, setF] = useState(() => ({ client_id: clientId || '', le: aujourdHui(), qui: etat.membre?.nom && ASSOCIES.some((a) => a === etat.membre.nom) ? etat.membre.nom : '', jours: '', etape: clientId ? etapeDe(clientId) : '', note: '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const champ = (cle: keyof typeof f) => ({ id: `jours-${cle}`, value: f[cle], onChange: (e: any) => setF({ ...f, [cle]: e.target.value, ...(cle === 'client_id' ? { etape: etapeDe(e.target.value) } : {}) }) });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    let champs;
    try {
      const renfort = qui.find((p: any) => p.nom === f.qui)?.renfort;
      champs = champsJours({ ...f, renfort_id: renfort?.id || null });
    } catch (err: any) {
      return setErreur(err.message);
    }
    setErreur(null);
    setEnvoi(true);
    const ok = await tenter(() => depot.creerDansLot(CLE_JOURS, champs), 'Jours notés');
    setEnvoi(false);
    if (ok) fermer();
  }
  return (
    <Fenetre
      ouverte
      large
      fermer={fermer}
      fermable={!envoi}
      titre="Noter des jours passés chez un client"
      pied={
        <>
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-jours" disabled={envoi}>
            {envoi ? 'Enregistrement…' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="efd-form-jours" className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => void enregistrer(e)}>
        <Champ libelle="Client" pour="jours-client_id" className="sm:col-span-2">
          <ListeNative autoFocus {...champ('client_id')}>
            {optionsClients(clients)}
          </ListeNative>
        </Champ>
        <Champ libelle="Qui" pour="jours-qui">
          <ListeNative {...champ('qui')}>
            <option value="">Choisir…</option>
            {qui.map((p: any) => (
              <option key={p.cle} value={p.nom}>
                {p.nom}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Combien de jours" pour="jours-jours" aide="Au demi-jour près.">
          <input className={ENTREE} type="number" min="0.5" max="60" step="0.5" inputMode="decimal" {...champ('jours')} />
        </Champ>
        <Champ libelle="Étape du parcours" pour="jours-etape">
          <ListeNative {...champ('etape')}>
            <option value="">Choisir…</option>
            {ETAPES_PARCOURS.map((e: any) => (
              <option key={e.cle} value={e.cle}>
                {e.libelle || e.nom}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Jour (ou dernier jour du bloc)" pour="jours-le">
          <input className={ENTREE} type="date" {...champ('le')} />
        </Champ>
        <Champ libelle="Note" pour="jours-note" className="sm:col-span-2">
          <textarea className={ZONE} rows={3} placeholder="Ce qui a pris ces jours (reprise des données, paramétrage…)" {...champ('note')} />
        </Champ>
        <Refus erreur={erreur} />
      </form>
    </Fenetre>
  );
}

/* ——— noter un chiffre d'affaires (points 10 et 87) ou un coût du mois (point 88) ——— */
export function FenetreMontantEfferd({ genre, clientId, clients, fermer }: { genre: 'ca' | 'cout'; clientId: string | null; clients: any[]; fermer: () => void }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const sortes = genre === 'ca' ? SORTES_CA.map(([cle, libelle]) => ({ cle, libelle })) : COUTS.map((c) => ({ cle: c.cle, libelle: `${c.libelle} (${c.responsable})` }));
  const [f, setF] = useState(() => ({ sorte: sortes[0].cle, client_id: clientId || '', mois: moisCourant(), montant: '', note: '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const existant = montantExistant(etat, f.sorte, genre === 'ca' ? f.client_id || null : null, f.mois);
  const champ = (cle: keyof typeof f) => ({ id: `montant-${cle}`, value: f[cle], onChange: (e: any) => setF({ ...f, [cle]: e.target.value }) });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    let champs;
    try {
      champs = champsMontant(f, { par: etat.membre?.nom || null });
    } catch (err: any) {
      return setErreur(err.message);
    }
    setErreur(null);
    setEnvoi(true);
    const ok = await tenter(() => (existant ? depot.modifierDansLot(CLE_MONTANTS, existant.id, champs) : depot.creerDansLot(CLE_MONTANTS, champs)), existant ? 'Montant remplacé' : 'Montant noté');
    setEnvoi(false);
    if (ok) fermer();
  }
  return (
    <Fenetre
      ouverte
      large
      fermer={fermer}
      fermable={!envoi}
      titre={genre === 'ca' ? "Noter un chiffre d'affaires du mois" : 'Noter un coût du mois'}
      pied={
        <>
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-montant" disabled={envoi}>
            {envoi ? 'Enregistrement…' : existant ? 'Remplacer' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="efd-form-montant" className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => void enregistrer(e)}>
        {genre === 'ca' ? (
          <Champ libelle="Client" pour="montant-client_id" className="sm:col-span-2">
            <ListeNative autoFocus {...champ('client_id')}>
              {optionsClients(clients)}
            </ListeNative>
          </Champ>
        ) : null}
        <Champ libelle={genre === 'ca' ? 'Ce que le client paie' : 'Le coût'} pour="montant-sorte">
          <ListeNative {...champ('sorte')}>
            {sortes.map((s) => (
              <option key={s.cle} value={s.cle}>
                {s.libelle}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Mois" pour="montant-mois">
          <input className={ENTREE} type="month" {...champ('mois')} />
        </Champ>
        <Champ libelle="Montant (€ HT)" pour="montant-montant" className="sm:col-span-2" aide={existant ? `Déjà noté pour ce mois : ${euros(existant.montant)}. La nouvelle saisie le remplace.` : undefined}>
          <input className={ENTREE} type="text" inputMode="decimal" autoFocus={genre === 'cout'} {...champ('montant')} />
        </Champ>
        <Champ libelle="Note" pour="montant-note" className="sm:col-span-2">
          <textarea className={ZONE} rows={3} placeholder={genre === 'ca' ? DIT_SORTE[f.sorte] : 'La facture, le détail…'} {...champ('note')} />
        </Champ>
        <Refus erreur={erreur} />
      </form>
    </Fenetre>
  );
}

/* ——— noter sur quel code tourne un client (point 135) : le produit commun, une version d'avant, ou une copie ——— */
export function FenetreCodeEfferd({ clientId, clients, fermer }: { clientId: string | null; clients: any[]; fermer: () => void }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const avant = (id: string) => (id ? codeDuClient(etat, id) : null);
  const [f, setF] = useState(() => ({ client_id: clientId || '', code: avant(clientId || '')?.code || '', note: avant(clientId || '')?.note || '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const existant = avant(f.client_id);
  const champ = (cle: keyof typeof f) => ({
    id: `code-${cle}`,
    value: f[cle],
    onChange: (e: any) => setF(cle === 'client_id' ? { client_id: e.target.value, code: avant(e.target.value)?.code || '', note: avant(e.target.value)?.note || '' } : { ...f, [cle]: e.target.value }),
  });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    let champs;
    try {
      champs = champsCode(f);
    } catch (err: any) {
      return setErreur(err.message);
    }
    setErreur(null);
    setEnvoi(true);
    const ok = await tenter(() => (existant ? depot.modifierDansLot(CLE_CODE, existant.id, { code: champs.code, note: champs.note }) : depot.creerDansLot(CLE_CODE, champs)), existant ? 'Code du client remplacé' : 'Code du client noté');
    setEnvoi(false);
    if (ok) fermer();
  }
  return (
    <Fenetre
      ouverte
      large
      fermer={fermer}
      fermable={!envoi}
      titre="Noter sur quel code tourne un client"
      pied={
        <>
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-code" disabled={envoi}>
            {envoi ? 'Enregistrement…' : existant ? 'Remplacer' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="efd-form-code" className="grid gap-4" onSubmit={(e) => void enregistrer(e)}>
        <Champ libelle="Client" pour="code-client_id">
          <ListeNative autoFocus {...champ('client_id')}>
            {optionsClients(clients)}
          </ListeNative>
        </Champ>
        <Champ
          libelle="Il tourne sur"
          pour="code-code"
          aide={existant ? `Déjà noté : ${DIT_CODE[existant.code]?.court}${existant.auteur ? ` (${existant.auteur})` : ''}. La nouvelle saisie le remplace.` : 'Point 135 : ce qui est propre à un client est un réglage du produit commun, jamais une copie.'}
        >
          <ListeNative {...champ('code')}>
            <option value="">Choisir…</option>
            {CODES.map((c) => (
              <option key={c.cle} value={c.cle}>
                {c.libelle}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Note" pour="code-note">
          <textarea className={ZONE} rows={3} placeholder={f.code === 'copie' ? 'Ce que contient la copie, à remettre dans le produit commun' : 'La version installée, ce qui est réglé pour lui…'} {...champ('note')} />
        </Champ>
        {erreur ? (
          <Alerte rouge titre="Refusé.">
            {erreur}
          </Alerte>
        ) : null}
      </form>
    </Fenetre>
  );
}
