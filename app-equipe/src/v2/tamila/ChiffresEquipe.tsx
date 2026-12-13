/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Pilotage › « Les huit chiffres » (#/chiffres), lot 5 du 06/12/2026 (« Les 91 points »,
   section 8 : « Les huit chiffres, réunis »).

   Le dessin est celui de components/espace2/tamila/Pilotage.tsx (origin/main de pegase-site) : la page Insights ›
   Reporting de Plain, copiée au 1:1 pour le Pilotage du cabinet de Tamila. Ses briques (Barres, Courbe, Repartition,
   Section, Carte, PlainCarte, useOuvert) sont déjà dans ./Pilotage.tsx, ses feuilles (./tamp.css, ./tamp-pilotage.css)
   telles quelles. Mêmes balises, mêmes classes que sa page : tamp-rapport, tamp-rtete, tamp-rboutons (boutons bordés
   et leurs menus), tamp-rzone, sections repliables de cartes à valeur et graphique, pied à volets. Seul le contenu
   change. Pourquoi elle : c'est la page de chiffres d'espace 2 la plus proche (des chiffres de pilotage tirés des
   données du cabinet, par section, avec Filtre et Période), et sa répartition sait mener à la fiche d'un client.

   Ce que la page de Tamila montre, et ce que c'est ici :
     Filtre (un responsable)      → Filtre : un client (jours, chiffre d'affaires, délai)
     Grouper par                  → retiré : chaque chiffre a sa propre répartition
     Période (7 à 90 jours)       → Période : 6 ou 12 derniers mois (chiffre d'affaires et coûts)
     Coût horaire (fenêtre)       → Noter : des jours passés, un chiffre d'affaires, un coût du mois (fenêtres de l'app)
     Vue d'ensemble · Charge ·    → Vue d'ensemble (jours, chiffre d'affaires, promis face au mesuré) · Le socle
     Marge · Séries                 (brique par mission, part du socle) · La vente (envie en R2, processus d'achat)
                                    · L'opération (délai de chaque étape) · Les trois coûts du mois
     pied « Dossiers suivis »     → « Clients suivis »
   Un chiffre sans donnée le dit : « Pas encore mesuré », et pourquoi. Aucun montant n'est inventé : le chiffre
   d'affaires et les coûts se saisissent à la main (table equipe_montants, base/035), les jours aussi (equipe_jours).
   Sans la migration, la page se lit et « Noter » dit « à installer ». Pas de couleur d'état : barres et lignes grises.

   10/12/2026, points 135 à 137 de la méthode (src/lib/mesures-clients.js) : trois cartes de plus, dans les sections qui
   existent déjà (« Une seule version » dans Le socle, « Délai jusqu'aux données » dans L'opération) et une section « La
   marge par client », montrée aussi dans la vue Les coûts et la marge. « Noter » ajoute « Le code d'un client »
   (table equipe_code_clients, base/038).
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from 'react';
import { Barres, Carte, PlainCarte, Repartition, Section, useOuvert, type LigneRep } from './Pilotage';
import { PlainIcone, TamIcone } from './TamIcone';
import './eq-chf.css';
import { useDepot, useEtat } from '../../donnees/depot.js';
import { Bouton as BoutonJs, Champ as ChampJs, Dialogue as DialogueJs, tenter } from '../../coquille/Communs.jsx';
import { aujourdHui } from '../../lib/dates.js';
import { ETAPES_PARCOURS, dossiers, etapeDuClient } from '../../lib/parcours.js';
import { ASSOCIES, personnesEquipe } from '../../lib/equipe.js';
import { CLE_JOURS, REPERES_JOURS } from '../../lib/jours-client.js';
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
} from '../../lib/chiffres.js';
import { CLE_CODE, CODES, DIT_CODE, NOM_PHASE, champsCode, codeDuClient, troisMesures } from '../../lib/mesures-clients.js';

/* les briques de la coquille sont en JavaScript : leurs props facultatives se lisent obligatoires pour TypeScript */
const Bouton: any = BoutonJs;
const Champ: any = ChampJs;
const Dialogue: any = DialogueJs;

type Fenetre = { sorte: 'jours'; clientId: string | null } | { sorte: 'montant'; genre: 'ca' | 'cout'; clientId: string | null } | { sorte: 'code'; clientId: string | null } | null;
const PERIODES = [6, 12];
const jours = (n: number) => `${String(n).replace('.', ',')} j`;
const pourcent = (x: number) => `${Math.round(x * 100)} %`;
const vide = (c: { base: string }): [string, string] => ['Pas encore mesuré', c.base];

/* 07/12/2026 : la vue « Les coûts et la marge » (#/chiffres?vue=couts, section Pilotage) garde la même page et n'en montre
   que la marge (point 89), les trois coûts (point 88) et les jours, client par client (point 86). */
export default function ChiffresEquipe({ vue = null }: { vue?: string | null } = {}) {
  const coutsSeuls = vue === 'couts';
  const etat: any = useEtat();
  const [maintenant] = useState(() => new Date());
  const [clientId, setClientId] = useState<string | null>(null);
  const [periode, setPeriode] = useState(6);
  const [fenetre, setFenetre] = useState<Fenetre>(null);
  const { ouvert: fOuvert, setOuvert: ouvrirF, boite: boiteF } = useOuvert<HTMLDivElement>();
  const { ouvert: pOuvert, setOuvert: ouvrirP, boite: boiteP } = useOuvert<HTMLDivElement>();
  const { ouvert: nOuvert, setOuvert: ouvrirN, boite: boiteN } = useOuvert<HTMLDivElement>();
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
    libelle: `${NOM_PHASE[x.phase]} · ${x.texte}`,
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

  const menuOption = (actif: boolean, libelle: string, faire: () => void, sous?: string) => (
    <button key={libelle} type="button" role="menuitemradio" aria-checked={actif} className="tamp-menu-option tamp-menu-option--grand" style={sous ? { flexDirection: 'column', alignItems: 'flex-start', gap: 0 } : undefined} onClick={faire}>
      <span>
        {libelle} {actif ? '✓' : ''}
      </span>
      {sous ? <small style={{ color: 'var(--p-texte-2)' }}>{sous}</small> : null}
    </button>
  );

  return (
    <PlainCarte>
      <div className="tamp-rapport">
        <header className="tamp-rtete">
          <h1 className="tamp-titre">{coutsSeuls ? 'Les coûts et la marge' : 'Les huit chiffres'}</h1>
          <div className="tamp-rboutons">
            <div ref={boiteF} style={{ position: 'relative' }}>
              <button type="button" className="tamp-borde" aria-haspopup="menu" aria-expanded={fOuvert} onClick={() => ouvrirF((o) => !o)}>
                <PlainIcone nom="Filtres" taille={14} />
                {nomClient ?? 'Filtre'}
              </button>
              {fOuvert ? (
                <div className="tamp-menu" role="menu" style={{ top: 34, right: 0, width: 235, maxHeight: 360, overflowY: 'auto' }}>
                  {menuOption(!clientId, 'Tous les clients', () => (setClientId(null), ouvrirF(false)))}
                  {clients.map((c: any) => menuOption(clientId === c.id, c.nom, () => (setClientId(c.id), ouvrirF(false))))}
                </div>
              ) : null}
            </div>
            <div ref={boiteP} style={{ position: 'relative' }}>
              <button type="button" className="tamp-borde" aria-haspopup="menu" aria-expanded={pOuvert} onClick={() => ouvrirP((o) => !o)}>
                Période <span>{periode} derniers mois</span>
                <TamIcone nom="Chevron" taille={14} style={{ transform: 'rotate(90deg)' }} />
              </button>
              {pOuvert ? (
                <div className="tamp-menu" role="menu" style={{ top: 34, right: 0, width: 199 }}>
                  {PERIODES.map((p) => {
                    const m = derniersMois(p, maintenant);
                    return menuOption(periode === p, `${p} derniers mois`, () => (setPeriode(p), ouvrirP(false)), `${libelleMois(m[0])} – ${libelleMois(m[m.length - 1])}`);
                  })}
                </div>
              ) : null}
            </div>
            <div ref={boiteN} style={{ position: 'relative' }}>
              <button type="button" className="tamp-borde" aria-haspopup="menu" aria-expanded={nOuvert} onClick={() => ouvrirN((o) => !o)}>
                <TamIcone nom="Write" taille={14} />
                Noter
                <TamIcone nom="Chevron" taille={14} style={{ transform: 'rotate(90deg)' }} />
              </button>
              {nOuvert ? (
                <div className="tamp-menu" role="menu" style={{ top: 34, right: 0, width: 260 }}>
                  {[
                    { libelle: 'Des jours passés chez un client…', pose: pose.jours, faire: () => setFenetre({ sorte: 'jours', clientId }) },
                    { libelle: "Un chiffre d'affaires du mois…", pose: pose.montants, faire: () => setFenetre({ sorte: 'montant', genre: 'ca', clientId }) },
                    { libelle: 'Un coût du mois…', pose: pose.montants, faire: () => setFenetre({ sorte: 'montant', genre: 'cout', clientId: null }) },
                    { libelle: "Le code d'un client…", pose: pose.code, faire: () => setFenetre({ sorte: 'code', clientId }), base: 'base/038_code_clients.sql' },
                  ].map((o: any) => (
                    <button
                      key={o.libelle}
                      type="button"
                      role="menuitem"
                      aria-disabled={!o.pose || undefined}
                      className="tamp-menu-option tamp-menu-option--grand"
                      style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}
                      onClick={() => {
                        if (!o.pose) return;
                        ouvrirN(false);
                        o.faire();
                      }}
                    >
                      <span>{o.libelle}</span>
                      {!o.pose ? <small style={{ color: 'var(--p-texte-2)' }}>À installer : {o.base || 'base/035_chiffres_equipe.sql'}</small> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </header>
        <div className="tamp-rzone">
          {!coutsSeuls ? (
            <>
          <Section titre="Vue d'ensemble">
            <div className="tamp-rgrille">
              <Carte titre={c1.titre} aide={`Point 86. ${c1.base}`} valeur={c1.valeur} suffixe={c1.suffixe}>
                {signesJours.length ? (
                  <Barres valeurs={signesJours.map((x: any) => x.total)} etiquettes={['Par client signé', `repère : moins de ${REPERES_JOURS.troisieme} au 3e`]} moyenne={jours(Math.round((signesJours.reduce((s: number, x: any) => s + x.total, 0) / signesJours.length) * 10) / 10)} />
                ) : (
                  <Repartition lignes={lignesJours} vide={vide(c1)} />
                )}
              </Carte>
              <Carte
                titre={c2.titre}
                aide={`Points 10 et 87. ${c2.base}`}
                valeur={caSaisi ? euros(totalCaPeriode) : '—'}
                suffixe={caSaisi ? `sur ${periode} mois${nomClient ? `, ${nomClient}` : ''}` : 'pas encore mesuré'}
              >
                {caSaisi ? <Barres valeurs={caMois.map((v: number | null) => v ?? 0)} etiquettes={etiquettesMois} moyenne={euros(Math.round(totalCaPeriode / periode))} /> : <Repartition lignes={[]} vide={vide(c2)} />}
              </Carte>
              <Carte titre={c3.titre} aide={`Point 63. ${c3.base}`} valeur={c3.valeur} suffixe={c3.suffixe}>
                <Repartition lignes={lignesPromis} vide={vide(c3)} />
              </Carte>
            </div>
          </Section>

          <Section titre="Le socle">
            <div className="tamp-rgrille">
              <Carte titre={c4.titre} aide={`Point 55. ${c4.base}`} valeur={c4.valeur} suffixe={c4.suffixe}>
                <Repartition lignes={lignesBrique} vide={vide(c4)} />
              </Carte>
              <Carte titre={c5.titre} aide={`Point 91. ${c5.base}`} valeur={c5.valeur} suffixe={c5.suffixe}>
                <Repartition lignes={lignesSocle} vide={vide(c5)} />
              </Carte>
              <Carte titre={m135.titre} aide={`Point 135. ${m135.base}`} valeur={m135.valeur} suffixe={m135.suffixe}>
                <Repartition lignes={lignesVersion} vide={vide(m135)} />
              </Carte>
            </div>
          </Section>

          <Section titre="La vente">
            <div className="tamp-rgrille tamp-rgrille--2">
              <Carte titre={c6.titre} aide={`Point 25. ${c6.base}`} valeur={c6.valeur} suffixe={c6.suffixe}>
                <Repartition lignes={lignesEnvie} vide={vide(c6)} />
              </Carte>
              <Carte titre={c7.titre} aide={`Point 17. ${c7.base}`} valeur={c7.valeur} suffixe={c7.suffixe}>
                <Repartition lignes={lignesAchat} vide={vide(c7)} />
              </Carte>
            </div>
          </Section>

          <Section titre="L'opération">
            <div className="tamp-rgrille">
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
            </div>
            <div className="tamp-rgrille tamp-rgrille--2">
              <Carte titre="Jours, client par client" aide={`Point 86. Le total de chaque client, comparé au client signé juste avant. ${c1.base}`} valeur={String(lignesJours.length)} suffixe={`client${lignesJours.length > 1 ? 's' : ''} avec des jours notés`}>
                <Repartition lignes={lignesJours} vide={vide(c1)} />
              </Carte>
              <Carte titre="Chiffre d'affaires, client par client" aide={`Point 87. Le dernier mois saisi de chaque client, face à son premier. ${c2.base}`} valeur={String(lignesCa.length)} suffixe={`client${lignesCa.length > 1 ? 's' : ''} avec un chiffre d'affaires`}>
                <Repartition lignes={lignesCa} vide={vide(c2)} />
              </Carte>
            </div>
          </Section>

            </>
          ) : (
            <Section titre="La marge et les jours">
              <div className="tamp-rgrille tamp-rgrille--2">
                <Carte
                  titre="La marge du mois"
                  aide="Point 89. (chiffre d'affaires − les trois coûts) ÷ chiffre d'affaires, tous clients réunis. Visée : 50 % et plus. Un mois dont un montant manque n'est pas calculé."
                  valeur={iMarge >= 0 ? pourcent(marge[iMarge] as number) : '—'}
                  suffixe={iMarge >= 0 ? `en ${libelleMois(mois[iMarge])} · visée 50 % et plus` : 'pas encore mesurée · visée 50 % et plus'}
                >
                  {iMarge >= 0 ? (
                    <Barres valeurs={marge.map((v: number | null) => (v == null ? 0 : Math.max(0, Math.round(v * 100))))} etiquettes={etiquettesMois} />
                  ) : (
                    <Repartition lignes={[]} vide={['Pas encore mesurée', "Il faut, pour un même mois, le chiffre d'affaires et les trois coûts : ils se notent avec « Noter »."]} />
                  )}
                </Carte>
              <Carte titre="Jours, client par client" aide={`Point 86. Le total de chaque client, comparé au client signé juste avant. ${c1.base}`} valeur={String(lignesJours.length)} suffixe={`client${lignesJours.length > 1 ? 's' : ''} avec des jours notés`}>
                <Repartition lignes={lignesJours} vide={vide(c1)} />
              </Carte>
              </div>
            </Section>
          )}

          <Section titre="La marge par client">
            <div className="tamp-rgrille tamp-rgrille--2">
              <Carte titre="La marge de chaque phase" aide={`Point 137. Acquérir : de la signature au démarrage. Étendre : après le démarrage. Passer à l'échelle : le client paie un module ajouté. ${m137.base}`} valeur={m137.valeur} suffixe={m137.suffixe}>
                <Repartition lignes={lignesPhases} vide={vide(m137)} />
              </Carte>
              <Carte titre="Marge, client par client" aide={`Point 137. Jours, chiffre d'affaires, coût des renforts et marge de chaque client, par phase. ${m137.base}`} valeur={String(lignesMarge.length)} suffixe={`client${lignesMarge.length > 1 ? 's' : ''} suivi${lignesMarge.length > 1 ? 's' : ''}`}>
                <Repartition lignes={lignesMarge} vide={vide(m137)} />
              </Carte>
            </div>
          </Section>

          <Section titre="Les trois coûts du mois">
            <div className="tamp-rgrille">
              {couts.map((c) => (
                <Carte
                  key={c.cle}
                  titre={c.libelle}
                  aide={`Point 88. ${c.aide} Responsable : ${c.responsable}.`}
                  valeur={c.dernier ? euros(c.dernier.montant) : '—'}
                  suffixe={c.dernier ? `en ${libelleMois(c.dernier.mois)} · ${c.responsable}${c.tendance ? ` · ${DIT_TENDANCE[c.tendance as keyof typeof DIT_TENDANCE]}` : ''}` : `pas encore mesuré · ${c.responsable}`}
                >
                  {c.valeurs.some((v: number | null) => v != null) ? (
                    <Barres valeurs={c.valeurs.map((v: number | null) => v ?? 0)} etiquettes={etiquettesMois} />
                  ) : (
                    <Repartition lignes={[]} vide={['Pas encore mesuré', `Aucun montant saisi : ${c.responsable} ${/ et /.test(c.responsable) ? 'le notent' : 'le note'} au point de fin de mois.`]} />
                  )}
                </Carte>
              ))}
            </div>
          </Section>

          <div className="tamp-rpied">
            <span>Depuis l&apos;ouverture d&apos;Omega Équipe</span>
            <h3>Clients suivis</h3>
            <span className="tamp-volets" aria-label={`${clients.length} clients`}>
              {String(clients.length)
                .padStart(3, '0')
                .split('')
                .map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
            </span>
          </div>
        </div>
      </div>
      {fenetre?.sorte === 'jours' ? <FenetreJours clientId={fenetre.clientId} clients={clients} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'montant' ? <FenetreMontant genre={fenetre.genre} clientId={fenetre.clientId} clients={clients} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'code' ? <FenetreCode clientId={fenetre.clientId} clients={clients} fermer={() => setFenetre(null)} /> : null}
    </PlainCarte>
  );
}

/* ——— noter des jours passés chez un client (point 86) : qui, combien, quelle étape ——— */
export function FenetreJours({ clientId, clients, fermer }: { clientId: string | null; clients: any[]; fermer: () => void }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const parClient = useMemo(() => dossiers(etat), [etat]);
  const etapeDe = (id: string) => (id ? etapeDuClient(clients.find((c) => c.id === id) || {}, parClient.get(id) || undefined)?.cle || '' : '');
  const qui = useMemo(() => personnesEquipe(etat.renforts || []), [etat.renforts]);
  const [f, setF] = useState(() => ({ client_id: clientId || '', le: aujourdHui(), qui: etat.membre?.nom && ASSOCIES.some((a) => a === etat.membre.nom) ? etat.membre.nom : '', jours: '', etape: clientId ? etapeDe(clientId) : '', note: '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const champ = (cle: keyof typeof f) => ({ value: f[cle], onChange: (e: any) => setF({ ...f, [cle]: e.target.value, ...(cle === 'client_id' ? { etape: etapeDe(e.target.value) } : {}) }) });
  async function enregistrer(e: any) {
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
    <Dialogue
      titre="Noter des jours passés chez un client"
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-jours" disabled={envoi}>
            Noter
          </Bouton>
        </>
      }
    >
      <form id="eq-form-jours" className="eq-formulaire" onSubmit={enregistrer}>
        <Champ libelle="Client" large>
          <select className="eq-champ" data-premier {...champ('client_id')}>
            <option value="">Choisir…</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Qui">
          <select className="eq-champ" {...champ('qui')}>
            <option value="">Choisir…</option>
            {qui.map((p: any) => (
              <option key={p.cle} value={p.nom}>
                {p.nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Combien de jours" aide="Au demi-jour près.">
          <input className="eq-champ" type="number" min="0.5" max="60" step="0.5" inputMode="decimal" {...champ('jours')} />
        </Champ>
        <Champ libelle="Étape du parcours">
          <select className="eq-champ" {...champ('etape')}>
            <option value="">Choisir…</option>
            {ETAPES_PARCOURS.map((e: any) => (
              <option key={e.cle} value={e.cle}>
                {e.libelle || e.nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Jour (ou dernier jour du bloc)">
          <input className="eq-champ" type="date" {...champ('le')} />
        </Champ>
        <Champ libelle="Note" large>
          <textarea className="eq-champ" {...champ('note')} placeholder="Ce qui a pris ces jours (reprise des données, paramétrage…)" />
        </Champ>
        {erreur ? (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        ) : null}
      </form>
    </Dialogue>
  );
}

/* ——— noter un chiffre d'affaires (points 10 et 87) ou un coût du mois (point 88) ——— */
export function FenetreMontant({ genre, clientId, clients, fermer }: { genre: 'ca' | 'cout'; clientId: string | null; clients: any[]; fermer: () => void }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const sortes = genre === 'ca' ? SORTES_CA.map(([cle, libelle]) => ({ cle, libelle })) : COUTS.map((c) => ({ cle: c.cle, libelle: `${c.libelle} (${c.responsable})` }));
  const [f, setF] = useState(() => ({ sorte: sortes[0].cle, client_id: clientId || '', mois: moisCourant(), montant: '', note: '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const existant = montantExistant(etat, f.sorte, genre === 'ca' ? f.client_id || null : null, f.mois);
  const champ = (cle: keyof typeof f) => ({ value: f[cle], onChange: (e: any) => setF({ ...f, [cle]: e.target.value }) });
  async function enregistrer(e: any) {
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
    <Dialogue
      titre={genre === 'ca' ? "Noter un chiffre d'affaires du mois" : 'Noter un coût du mois'}
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-montant" disabled={envoi}>
            {existant ? 'Remplacer' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-montant" className="eq-formulaire" onSubmit={enregistrer}>
        {genre === 'ca' ? (
          <Champ libelle="Client" large>
            <select className="eq-champ" data-premier {...champ('client_id')}>
              <option value="">Choisir…</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>
          </Champ>
        ) : null}
        <Champ libelle={genre === 'ca' ? 'Ce que le client paie' : 'Le coût'}>
          <select className="eq-champ" {...champ('sorte')}>
            {sortes.map((s) => (
              <option key={s.cle} value={s.cle}>
                {s.libelle}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Mois">
          <input className="eq-champ" type="month" {...champ('mois')} />
        </Champ>
        <Champ libelle="Montant (€ HT)" aide={existant ? `Déjà noté pour ce mois : ${euros(existant.montant)}. La nouvelle saisie le remplace.` : undefined}>
          <input className="eq-champ" type="text" inputMode="decimal" {...(genre === 'cout' ? { 'data-premier': true } : {})} {...champ('montant')} />
        </Champ>
        <Champ libelle="Note" large>
          <textarea className="eq-champ" {...champ('note')} placeholder={genre === 'ca' ? DIT_SORTE[f.sorte] : 'La facture, le détail…'} />
        </Champ>
        {erreur ? (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        ) : null}
      </form>
    </Dialogue>
  );
}

/* ——— noter sur quel code tourne un client (point 135) : le produit commun, une version d'avant, ou une copie ——— */
export function FenetreCode({ clientId, clients, fermer }: { clientId: string | null; clients: any[]; fermer: () => void }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const avant = (id: string) => (id ? codeDuClient(etat, id) : null);
  const [f, setF] = useState(() => ({ client_id: clientId || '', code: avant(clientId || '')?.code || '', note: avant(clientId || '')?.note || '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const existant = avant(f.client_id);
  const champ = (cle: keyof typeof f) => ({
    value: f[cle],
    onChange: (e: any) => setF(cle === 'client_id' ? { client_id: e.target.value, code: avant(e.target.value)?.code || '', note: avant(e.target.value)?.note || '' } : { ...f, [cle]: e.target.value }),
  });
  async function enregistrer(e: any) {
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
    <Dialogue
      titre="Noter sur quel code tourne un client"
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-code" disabled={envoi}>
            {existant ? 'Remplacer' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-code" className="eq-formulaire" onSubmit={enregistrer}>
        <Champ libelle="Client" large>
          <select className="eq-champ" data-premier {...champ('client_id')}>
            <option value="">Choisir…</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Il tourne sur" large aide={existant ? `Déjà noté : ${DIT_CODE[existant.code]?.court}${existant.auteur ? ` (${existant.auteur})` : ''}. La nouvelle saisie le remplace.` : 'Point 135 : ce qui est propre à un client est un réglage du produit commun, jamais une copie.'}>
          <select className="eq-champ" {...champ('code')}>
            <option value="">Choisir…</option>
            {CODES.map((c) => (
              <option key={c.cle} value={c.cle}>
                {c.libelle}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Note" large>
          <textarea className="eq-champ" {...champ('note')} placeholder={f.code === 'copie' ? 'Ce que contient la copie, à remettre dans le produit commun' : 'La version installée, ce qui est réglé pour lui…'} />
        </Champ>
        {erreur ? (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        ) : null}
      </form>
    </Dialogue>
  );
}
