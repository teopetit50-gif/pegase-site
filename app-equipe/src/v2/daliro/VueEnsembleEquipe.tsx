/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la vue d'ensemble sur la vue d'ensemble de DALIRO
   (05/12/2026, Teo : « tu ne dois jamais inventer une page »).

   La page est components/espace2/daliro/VueEnsemble.tsx (branche
   principale de pegase-site, 30/11) : la page « Home » d'une équipe de
   Linear. Sa feuille (./dal-home.css, préfixe dal-h-) est recopiée telle
   quelle, comme son cadre et ses icônes (./DalCadre.tsx, ./DalIcone.tsx).
   Seules les données changent.

     tête            « Aujourd'hui » et le menu « … » (nouveau client,
                     nouveau rendez-vous) ; onglets Vue d'ensemble ·
                     À valider (l'onglet Activité retiré le 06/12, Teo ;
                     À valider retiré le 07/12, sa file est dans « Actions
                     à faire »)
     titre           la tuile et « Aujourd'hui » ; la description est le
                     résumé du jour (src/ecrans/Aujourdhui.jsx, useJournee)
     pilules         les familles de Daliro deviennent les statuts, chacun
                     avec son compte, vers la liste filtrée ; puis À valider,
                     Relances, Agenda (À ranger, À faire, Réglages chez Daliro)
     Vos clients     « Vos chantiers » : vos fiches, les plus pressées d'abord
     colonne droite  Membres (les personnes qui suivent des fiches) et Aller à
   Retirés faute de données dans l'app : l'étoile et les « Épinglés », le
   panneau « Interrogez vos chantiers », la météo de la semaine, le lien à
   copier, le « + » des membres. À la place de la météo, la journée, les
   actions à faire, les prochains jours et la semaine : depuis le 07/12/2026
   (Teo), les cartes de la Vue d'ensemble d'espace2 (./JourneeAccueil.tsx,
   components/espace2/Accueil.tsx sans la courbe) ; avant, les écrans de
   l'app (Aujourdhui dansPage). Le placement sur grand écran est dans
   ../habillage.css.
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo } from 'react';
import Link from '../lien';
import { DalCarte, DalMenu } from './DalCadre';
import { DalIcone, type NomDalIcone } from './DalIcone';
import './dal-home.css';
import { useInterface } from '../../coquille/Communs.jsx';
import { capitale, jourLong } from '../../lib/dates.js';
import { ORDRE_STATUTS, STATUTS } from '../../lib/libelles.js';
import { useJournee } from '../../ecrans/Aujourdhui.jsx';
import { JourneeAccueil } from './JourneeAccueil';

/* l'icône de chaque statut, dans le sprite de Linear (les familles de Daliro ont les leurs) */
const ICONES: Record<string, NomDalIcone> = { nouveau: 'IssueStatusBacklog', contacte: 'Phone', rdv: 'Calendar', pilote: 'IssueStatusStarted', client: 'IssueStatusDone', perdu: 'StatusCanceled' };
const initiales = (nom: string) =>
  nom
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');

export function VueEnsembleEquipe() {
  const ui: any = useInterface();
  const { etat, jour, maintenant, resume }: any = useJournee(false);
  const comptes = useMemo(() => {
    const c: Record<string, number> = Object.fromEntries(ORDRE_STATUTS.map((s: string) => [s, 0]));
    for (const x of etat.clients) if (x.statut in c) c[x.statut] += 1;
    return c;
  }, [etat.clients]);
  /* « Vos chantiers » : vos fiches (suivies par vous, sinon toutes), hors perdus, les plus pressées d'abord */
  const moi = etat.membre?.nom || null;
  const clients = useMemo(() => {
    const miens = etat.clients.filter((c: any) => c.statut !== 'perdu' && (!moi || c.suivi_par === moi));
    const liste = miens.length ? miens : etat.clients.filter((c: any) => c.statut !== 'perdu');
    return [...liste].sort((a: any, b: any) => (a.prochaine_action_le || '9999').localeCompare(b.prochaine_action_le || '9999') || a.nom.localeCompare(b.nom, 'fr'));
  }, [etat.clients, moi]);
  /* « Membres » : les personnes qui suivent des fiches, vous d'abord */
  const membres = useMemo(() => {
    const noms = new Set<string>();
    if (moi) noms.add(moi);
    for (const c of etat.clients) if (c.suivi_par) noms.add(c.suivi_par);
    return [...noms];
  }, [etat.clients, moi]);
  const allerA: { cle: string; libelle: string; icone: NomDalIcone; href: string; compte?: number }[] = [
    ...ORDRE_STATUTS.map((s: string) => ({ cle: s, libelle: (STATUTS as any)[s], icone: ICONES[s], href: `/clients?statut=${s}`, compte: comptes[s] })),
    { cle: 'relances', libelle: 'Relances', icone: 'Issues' as const, href: '/relances' },
    { cle: 'agenda', libelle: 'Agenda', icone: 'Calendar' as const, href: '/agenda' },
  ];
  const pilules = (avecChevron: boolean) =>
    allerA.map((a) => (
      <Link key={a.cle} href={a.href} className="dal-h-pilule">
        <span className="dal-h-pilule-icone">
          <DalIcone nom={a.icone} />
        </span>
        <span>{a.libelle}</span>
        {a.compte !== undefined ? <span className="dal-h-pilule-compte">{a.compte}</span> : null}
        {avecChevron ? <DalIcone nom="Chevron" className="dal-h-chevron" /> : null}
      </Link>
    ));
  return (
    <DalCarte className="eq-dal-accueil">
      <h1 className="v2-sr">Aujourd&apos;hui</h1>
      <header className="dal-tete">
        <div className="dal-ligne1">
          <Link href="/" className="dal-fil" aria-current="page">
            <DalIcone nom="Home" style={{ color: 'var(--dal-equipe)' }} />
            <span>Aujourd&apos;hui</span>
          </Link>
          <DalMenu
            libelle="Actions"
            options={[
              { libelle: 'Nouveau client', icone: 'Plus', action: () => ui.nouveauClient() },
              { libelle: 'Nouveau rendez-vous', icone: 'Calendar', action: () => ui.nouveauRdv() },
            ]}
          />
          <span className="dal-pousse" />
        </div>
        <nav className="dal-ligne2" aria-label="Vues">
          <Link href="/" className="dal-onglet" aria-current="page">
            Vue d&apos;ensemble
          </Link>
        </nav>
      </header>
      <div className="dal-defile">
        <div className="dal-h-corps">
          <div className="dal-h-principal">
            <div className="dal-h-titre">
              <span className="dal-h-tuile" aria-hidden="true">
                <DalIcone nom="Home" taille={24} />
              </span>
              <p className="dal-h-nom">Aujourd&apos;hui</p>
            </div>
            <div className="dal-h-description">
              <p>{`${capitale(jourLong(maintenant))}. ${resume}`}</p>
            </div>
            <nav className="dal-h-replis" aria-label="Aller à">
              {pilules(false)}
            </nav>
            <section className="dal-h-section" aria-labelledby="dal-h-clients">
              <div className="dal-h-section-tete">
                <h2 id="dal-h-clients" className="dal-h-section-titre">
                  Vos clients
                </h2>
                <button type="button" className="dal-rond" aria-label="Nouveau client" title="Nouveau client" onClick={() => ui.nouveauClient()}>
                  <DalIcone nom="Plus" />
                </button>
                <Link href="/clients" className="dal-rond" aria-label="Voir tous les clients" title="Voir tous les clients">
                  <DalIcone nom="Section" />
                </Link>
              </div>
              {clients.length === 0 ? (
                <p className="dal-h-aide">Aucun client suivi. « Nouveau client » crée la première fiche.</p>
              ) : (
                <ul className="dal-h-liste">
                  {clients.map((c: any) => (
                    <li key={c.id}>
                      <Link
                        href={`/clients/${c.id}`}
                        className="dal-h-rangee"
                        title={c.prochaine_action ? `${c.prochaine_action}${c.prochaine_action_le ? (c.prochaine_action_le < jour ? ' (en retard)' : '') : ''}` : undefined}
                      >
                        <DalIcone nom="Page" />
                        <span className="dal-h-rangee-texte">{c.nom}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            {/* à la place de la météo de Daliro : les actions, la semaine, la journée et les prochains jours, en cartes d'espace2 */}
            <div className="eq-dal-habille-accueil v2-va oc-va-simple">
              <JourneeAccueil />
            </div>
          </div>
          <aside className="dal-h-droite" aria-label="Équipe et raccourcis">
            <div className="dal-h-droite-bloc">
              {membres.length ? (
                <section className="dal-h-droite-section">
                  <h2 className="dal-h-libelle">Membres</h2>
                  <div className="dal-h-membres">
                    {membres.map((nom) => (
                      <span key={nom} className="dal-h-membre" title={nom === moi ? `${nom} (vous)` : nom}>
                        <span className="dal-h-avatar">{initiales(nom)}</span>
                      </span>
                    ))}
                  </div>
                </section>
              ) : null}
              <section className="dal-h-droite-section">
                <h2 className="dal-h-libelle">Aller à</h2>
                <nav className="dal-h-aller" aria-label="Aller à">
                  {pilules(true)}
                </nav>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </DalCarte>
  );
}
