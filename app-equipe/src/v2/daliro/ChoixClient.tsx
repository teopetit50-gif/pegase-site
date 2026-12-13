/* ═════════════════════════════════════════════════════════════════════
   Le choix des clients, dans l'Aperçu de la fiche, sous « Qui décide » (lot 1 des 91 points, 06/12/2026 ;
   points 8, 11, 28, 29 et 34).

   Page copiée d'espace2 : les rangées de l'aperçu d'un chantier de Daliro (components/espace2/daliro/ApercuChantier.tsx,
   branche principale de pegase-site), les mêmes que « Qui décide » : une étiquette, des pilules (dal-ini-rangee,
   dal-ini-pilule, ./dal-ini.css), et en bout de rangée le menu rond de Daliro (DalMenu, « Autres propriétés »,
   « Ajouter une ressource »). La saisie en place est la puce modifiable de la fiche client de Linear
   (PuceModifiable, components/espace2/lin/LinearClients.tsx) : son champ lcl-saisie, recopié tel quel dans
   ../lin/lcl-saisie.css. Pas de couleur d'état : une alerte change l'icône (le réveil), jamais la teinte.

     Le choix          la voie (pack standard ou travail sur place : la règle la propose, l'équipe la change),
                       au fond ou démo commune (trois au plus), l'effectif qui nourrit la règle
     Déjà en place     son logiciel, ce qu'il a construit, ce qu'il paie sans s'en servir
     Calendrier        le changement de logiciel prévu, la fin des contrats et leur préavis ; alerte six mois avant
     Réseau            qui nous l'a recommandé, à qui il nous a présentés (une fiche connue s'ouvre d'un clic)
   Les données : src/lib/choix-client.js, table equipe_profils_clients (base/031_choix_clients.sql). Sans la table,
   les rangées se lisent (la voie proposée par la règle) et rien ne s'écrit.
   ═════════════════════════════════════════════════════════════════════ */

import { useRef, useState } from 'react';
import Link from '../lien';
import { DalMenu, type OptionMenu } from './DalCadre';
import { DalIcone, type NomDalIcone } from './DalIcone';
import '../lin/lcl-saisie.css';
import { useDepot, useEtat } from '../../donnees/depot.js';
import { dire, tenter } from '../../coquille/Communs.jsx';
import { jourCourt } from '../../lib/dates.js';
import {
  AU_FOND_MAX,
  CLE_PROFILS,
  SORTES_DEJA,
  VOIES,
  ajouterA,
  auFond,
  dejaEnPlace,
  echeancesDuClient,
  entree,
  lireEcheance,
  peutAllerAuFond,
  periode,
  profilDe,
  recommandations,
  retirerDe,
  sorteDeja,
  trouverClient,
  voieDuClient,
} from '../../lib/choix-client.js';

type Saisie = { cle: string; libelle: string; valeur?: string; type?: string; poser: (v: string) => void };

const ICONE_VOIE: Record<string, NomDalIcone> = { pack: 'Box', sur_place: 'Factory' };
const ICONE_DEJA: Record<string, NomDalIcone> = { logiciel: 'Spreadsheet', maison: 'Brick', dort: 'Archive' };
const EXEMPLE_DEJA: Record<string, string> = {
  logiciel: 'Son logiciel (le nom, puis une note après « : »)',
  maison: 'Ce qu’il a construit (le nom, puis une note après « : »)',
  dort: 'Ce qu’il paie sans s’en servir (le nom, puis une note)',
};
const iconeEcheance = (e: any): NomDalIcone => (e.etat === 'alerte' || e.etat === 'maintenant' ? 'Alarm' : e.etat === 'passee' ? 'CompletedDate' : e.sorte === 'contrat' ? 'RecurringIssueCalendar' : 'Calendar');
/* « sam. 5 déc », sans le point final : la phrase met le sien */
const jour = (v: string) => jourCourt(v).toLowerCase().replace(/\.$/, '');
const noteePar = (x: any) => (x?.par ? ` Noté par ${x.par}${x.le ? `, le ${jour(x.le)}` : ''}.` : '');
/* « Sage X3 : dans 18 à 24 mois » → { quoi, quand } ; sans « : », tout est la date */
const couper = (t: string) => {
  const i = t.indexOf(':');
  return i < 0 ? { quoi: '', quand: t.trim() } : { quoi: t.slice(0, i).trim(), quand: t.slice(i + 1).trim() };
};

/* le champ de la puce modifiable de Linear : Entrée enregistre, Échap annule, quitter le champ enregistre */
function ChampEnPlace({ s, fermer }: { s: Saisie; fermer: () => void }) {
  const [v, setV] = useState(s.valeur || '');
  const annule = useRef(false);
  return (
    <input
      className="lcl-saisie"
      type={s.type || 'text'}
      autoFocus
      size={Math.max(24, s.libelle.length)}
      aria-label={s.libelle}
      placeholder={s.libelle}
      value={v}
      onChange={(e) => setV(e.target.value)}
      onBlur={() => {
        fermer();
        if (!annule.current && v.trim() !== (s.valeur || '')) s.poser(v.trim());
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur();
        if (e.key === 'Escape') {
          annule.current = true;
          e.currentTarget.blur();
        }
      }}
    />
  );
}

export function ChoixClient({ client, dossier }: { client: any; dossier: any }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const [saisie, setSaisie] = useState<Saisie | null>(null);
  const posee = etat.tablesPosees?.[CLE_PROFILS] !== false;
  const profil: any = (profilDe as any)(etat, client.id);
  const nom = etat.membre?.nom || null;
  const maintenant = () => new Date().toISOString();
  const v: any = (voieDuClient as any)({ client, dossier, profil });
  const f: any = (auFond as any)(etat);
  const fond = f.ids.has(client.id);
  const deja: any[] = (dejaEnPlace as any)(profil);
  const dates: any[] = (echeancesDuClient as any)(profil);
  const r: any = (recommandations as any)(etat, client.id);

  const ecrire = (champs: any, message: string) =>
    void tenter(() => (profil ? depot.modifierDansLot(CLE_PROFILS, profil.id, champs) : depot.creerDansLot(CLE_PROFILS, { client_id: client.id, ...champs })), message);
  const ouvrir = (s: Saisie) => setSaisie(s);
  const champ = (cle: string) => (saisie?.cle === cle ? <li><ChampEnPlace s={saisie} fermer={() => setSaisie(null)} /></li> : null);
  const menu = (libelle: string, icone: NomDalIcone, options: OptionMenu[]) => (posee ? <li><DalMenu libelle={libelle} icone={icone} options={options} /></li> : null);

  const choisirVoie = (cle: string | null) =>
    ecrire(cle ? { voie: cle, voie_par: nom, voie_le: maintenant() } : { voie: null, voie_par: null, voie_le: null }, cle ? `Voie : ${(VOIES as any)[cle].libelle.toLowerCase()}.` : `La voie suit la règle : ${v.proposee.cle ? (VOIES as any)[v.proposee.cle].libelle.toLowerCase() : 'à trancher'}.`);
  const basculerFond = () => {
    if (fond) return ecrire({ au_fond: false, au_fond_par: nom, au_fond_le: maintenant() }, 'Retiré du fond : il verra la démo commune, chargée de son export.');
    const p: any = (peutAllerAuFond as any)(etat, client.id);
    if (!p.ok) return dire(p.raison, { erreur: true });
    ecrire({ au_fond: true, au_fond_par: nom, au_fond_le: maintenant() }, `Au fond : ${f.n + 1} sur ${AU_FOND_MAX}.`);
  };
  const poserEffectif = (t: string) => {
    if (!t) return ecrire({ effectif: null }, 'Effectif effacé.');
    const n = Number(t.replace(/\s/g, ''));
    if (!Number.isInteger(n) || n < 1 || n > 99999) return dire(`« ${t} » n’est pas un nombre de personnes.`, { erreur: true });
    ecrire({ effectif: n }, `Effectif : ${n} personne${n > 1 ? 's' : ''}.`);
  };
  const ajouterDate = (sorte: 'logiciel' | 'contrat') => (t: string) => {
    if (!t) return;
    let { quoi, quand } = couper(t);
    let preavis: number | null = null;
    const m = quand.match(/,?\s*pr[ée]avis\s*(?:de\s*)?(\d{1,2})\s*mois\.?$/i);
    if (m) {
      preavis = Number(m[1]);
      quand = quand.slice(0, m.index).trim();
    }
    const p: any = (lireEcheance as any)(quand);
    if (!p) return dire(`Date non lue : « ${quand} ». Écrire par exemple « juin 2027 », « 2027-2028 », « 31/12/2027 » ou « dans 18 à 24 mois ».`, { erreur: true });
    if (sorte === 'contrat' && p.du !== p.au) return dire('Pour un contrat, la date de fin au jour ou au mois près : « 31/12/2027 » ou « fin juin 2027 ».', { erreur: true });
    const ligne = sorte === 'contrat' ? { sorte, quoi: quoi || null, texte: t, du: p.au, au: p.au, preavis_mois: preavis } : { sorte, quoi: quoi || null, texte: t, du: p.du, au: p.au, preavis_mois: null };
    ecrire({ calendrier: (ajouterA as any)(profil?.calendrier, (entree as any)(ligne, nom)) }, `${quoi || (sorte === 'contrat' ? 'Contrat' : 'Logiciel')} : ${(periode as any)(ligne.du, ligne.au)}.`);
  };
  const poserReco = (t: string) => {
    if (!t) return ecrire({ recommande_par: null }, '« Recommandé par » effacé.');
    const c: any = (trouverClient as any)(etat, t);
    ecrire({ recommande_par: { nom: c ? c.nom : t, client_id: c ? c.id : null, par: nom, le: maintenant() } }, `Recommandé par ${c ? c.nom : t}.`);
  };
  const ajouterPresente = (t: string) => {
    if (!t) return;
    const c: any = (trouverClient as any)(etat, t);
    ecrire({ presentes: (ajouterA as any)(profil?.presentes, (entree as any)({ nom: c ? c.nom : t, client_id: c ? c.id : null }, nom)) }, `Nous a présentés à ${c ? c.nom : t}.`);
  };
  /* une pilule qui ouvre une autre fiche quand le nom en est une, sinon le nom écrit */
  const pilulePersonne = (x: any, icone: NomDalIcone, libelle: string, titre: string) =>
    x.client_id ? (
      <Link href={`/clients/${x.client_id}`} className="dal-ini-pilule" title={titre}>
        <DalIcone nom={icone} />
        {libelle}
      </Link>
    ) : (
      <span className="dal-ini-pilule" title={titre}>
        <DalIcone nom={icone} />
        {libelle}
      </span>
    );

  const titreVoie = [
    v.choisie ? `Voie choisie${v.par ? ` par ${v.par}` : ''}${v.le ? `, le ${jour(v.le)}` : ''}.` : 'Voie proposée par la règle (moins de 10 personnes, ou un seul problème connu : le pack standard).',
    `La règle : ${v.proposee.raison}`,
    v.ecart ? 'Le choix de l’équipe ne suit pas la règle.' : '',
    v.problemes.n != null ? `Problèmes connus : ${v.problemes.n} (${v.problemes.source}).` : '',
  ]
    .filter(Boolean)
    .join(' ');
  const titreFond = fond
    ? `Travaillé au fond : ${f.n} sur ${AU_FOND_MAX}.${profil?.au_fond_par ? ` Mis au fond par ${profil.au_fond_par}${profil.au_fond_le ? `, le ${jour(profil.au_fond_le)}` : ''}.` : ''} Un clic : le retirer.`
    : `${f.n} client${f.n > 1 ? 's' : ''} sur ${AU_FOND_MAX} au fond${f.clients.length ? ` (${f.clients.map((c: any) => c.nom).join(', ')})` : ''}. Celui-ci voit la démo commune, chargée de son export. Un clic : le mettre au fond.`;

  return (
    <>
      <div className="dal-ini-rangee">
        <h3 className="dal-ini-etiquette">Le choix</h3>
        <ul className="dal-ini-pilules">
          <li>
            <span className="dal-ini-pilule" data-vide={v.cle ? undefined : ''} title={titreVoie}>
              <DalIcone nom={v.cle ? ICONE_VOIE[v.cle] : 'Triage'} />
              {v.cle && !v.choisie ? `${v.libelle} (la règle)` : v.libelle}
            </span>
          </li>
          <li>
            {posee ? (
              <button type="button" className="dal-ini-pilule" aria-pressed={fond} title={titreFond} onClick={basculerFond}>
                <DalIcone nom={fond ? 'Flag' : 'Team'} />
                {fond ? `Au fond, ${f.n} sur ${AU_FOND_MAX}` : 'Démo commune'}
              </button>
            ) : (
              <span className="dal-ini-pilule" data-vide="" title={titreFond}>
                <DalIcone nom="Team" />
                Démo commune
              </span>
            )}
          </li>
          {saisie?.cle === 'effectif' ? (
            champ('effectif')
          ) : (
            <li>
              {posee ? (
                <button
                  type="button"
                  className="dal-ini-pilule"
                  data-vide={v.effectif ? undefined : ''}
                  title={v.effectif ? `Effectif : ${v.effectif} personnes. Il sert à la règle de la voie. Un clic : le changer.` : 'Effectif inconnu : la règle de la voie en a besoin. Un clic : le noter.'}
                  onClick={() => ouvrir({ cle: 'effectif', libelle: 'Nombre de personnes', type: 'number', valeur: v.effectif ? String(v.effectif) : '', poser: poserEffectif })}
                >
                  <DalIcone nom="Members" />
                  {v.effectif ? `${v.effectif} personne${v.effectif > 1 ? 's' : ''}` : 'Effectif ?'}
                </button>
              ) : (
                <span className="dal-ini-pilule" data-vide="" title="La table du choix des clients n’est pas encore posée (base/031_choix_clients.sql) : rien ne s’écrit pour l’instant.">
                  <DalIcone nom="Lock" />
                  À installer
                </span>
              )}
            </li>
          )}
          {menu('Changer la voie', 'Points', [
            { libelle: `Pack standard${v.proposee.cle === 'pack' ? ' (la règle)' : ''}`, icone: 'Box', action: () => choisirVoie('pack') },
            { libelle: `Travail sur place${v.proposee.cle === 'sur_place' ? ' (la règle)' : ''}`, icone: 'Factory', action: () => choisirVoie('sur_place') },
            ...(v.choisie ? ['sep' as const, { libelle: 'Revenir à la règle', icone: 'Refresh' as NomDalIcone, action: () => choisirVoie(null) }] : []),
          ])}
        </ul>
      </div>
      <div className="dal-ini-rangee">
        <h3 className="dal-ini-etiquette">Déjà en place</h3>
        <ul className="dal-ini-pilules">
          {deja.map((d) => (
            <li key={d.id || d.nom}>
              <span className="dal-ini-pilule" title={`${(sorteDeja as any)(d.sorte).titre} : ${d.nom}${d.note ? ` — ${d.note}` : ''}. On ne le remplace pas d’office.${noteePar(d)}`}>
                <DalIcone nom={ICONE_DEJA[d.sorte]} />
                {d.nom}
              </span>
            </li>
          ))}
          {!deja.length && saisie?.cle !== 'deja' ? (
            <li>
              <span className="dal-ini-pilule" data-vide="" title="Son logiciel, ce qu’il a construit lui-même, ce qu’il paie sans s’en servir : le premier concurrent, qu’on ne remplace pas d’office.">
                <DalIcone nom="Spreadsheet" />
                Rien de noté
              </span>
            </li>
          ) : null}
          {champ('deja')}
          {menu('Ajouter ce qu’il a déjà', 'Plus', [
            ...SORTES_DEJA.map((s: any) => ({
              libelle: `${s.titre}…`,
              icone: ICONE_DEJA[s.cle],
              action: () =>
                ouvrir({
                  cle: 'deja',
                  libelle: EXEMPLE_DEJA[s.cle],
                  poser: (t: string) => {
                    if (!t) return;
                    const { quoi, quand } = couper(t);
                    const nomDeja = quoi || quand;
                    const note = quoi ? quand || null : null;
                    ecrire({ deja: (ajouterA as any)(profil?.deja, (entree as any)({ nom: nomDeja, sorte: s.cle, note }, nom)) }, `${s.court} : ${nomDeja}.`);
                  },
                }),
            })),
            ...(deja.length ? ['sep' as const, ...deja.map((d) => ({ libelle: `Retirer « ${d.nom} »`, icone: 'Trash' as NomDalIcone, action: () => ecrire({ deja: (retirerDe as any)(profil.deja, d.id) }, `« ${d.nom} » retiré.`) }))] : []),
          ])}
        </ul>
      </div>
      <div className="dal-ini-rangee">
        <h3 className="dal-ini-etiquette">Calendrier</h3>
        <ul className="dal-ini-pilules">
          {dates.map((e) => (
            <li key={e.id || e.libelle}>
              <span className="dal-ini-pilule" title={`${e.detail}${e.texte ? ` Dit : « ${e.texte} ».` : ''}${noteePar(e)}`}>
                <DalIcone nom={iconeEcheance(e)} />
                {e.etat === 'alerte' ? `${e.libelle} · alerte` : e.etat === 'maintenant' ? `${e.libelle} · maintenant` : e.libelle}
              </span>
            </li>
          ))}
          {!dates.length && saisie?.cle !== 'date' ? (
            <li>
              <span className="dal-ini-pilule" data-vide="" title="La date de changement de logiciel, la fin des contrats et leur préavis : une alerte s’ouvre six mois avant.">
                <DalIcone nom="Calendar" />
                Aucune date notée
              </span>
            </li>
          ) : null}
          {champ('date')}
          {menu('Ajouter une date', 'Plus', [
            { libelle: 'Changement de logiciel…', icone: 'Calendar', action: () => ouvrir({ cle: 'date', libelle: 'Sage X3 : dans 18 à 24 mois', poser: ajouterDate('logiciel') }) },
            { libelle: 'Fin d’un contrat…', icone: 'RecurringIssueCalendar', action: () => ouvrir({ cle: 'date', libelle: 'Contrat : 31/12/2027, préavis 3 mois', poser: ajouterDate('contrat') }) },
            ...(dates.length ? ['sep' as const, ...dates.map((e) => ({ libelle: `Retirer « ${e.libelle} »`, icone: 'Trash' as NomDalIcone, action: () => ecrire({ calendrier: (retirerDe as any)(profil.calendrier, e.id) }, `« ${e.libelle} » retiré.`) }))] : []),
          ])}
        </ul>
      </div>
      <div className="dal-ini-rangee">
        <h3 className="dal-ini-etiquette" title="Qui nous l’a recommandé, à qui il nous a présentés">Réseau</h3>
        <ul className="dal-ini-pilules">
          {saisie?.cle === 'reco' ? (
            champ('reco')
          ) : (
            <li>
              {r.par ? (
                pilulePersonne(r.par, 'ParentIssue', `Recommandé par ${r.par.nom}`, `Nous l’a recommandé : ${r.par.nom} (${r.par.source}).${noteePar(r.par)}`)
              ) : (
                <span className="dal-ini-pilule" data-vide="" title="Qui nous l’a recommandé : pas encore noté.">
                  <DalIcone nom="ParentIssue" />
                  Recommandé par ?
                </span>
              )}
            </li>
          )}
          {r.presentes.map((x: any) => (
            <li key={x.id || x.client_id || x.nom}>{pilulePersonne(x, 'Subissue', `A présenté ${x.nom}`, `Nous a présentés à ${x.nom} (${x.source}).${noteePar(x)}`)}</li>
          ))}
          {champ('presente')}
          {menu('Noter une recommandation', 'Plus', [
            { libelle: r.par ? 'Changer « recommandé par »…' : 'Recommandé par…', icone: 'ParentIssue', action: () => ouvrir({ cle: 'reco', libelle: 'Qui nous l’a recommandé', valeur: profil?.recommande_par?.nom || '', poser: poserReco }) },
            { libelle: 'Nous a présentés à…', icone: 'Subissue', action: () => ouvrir({ cle: 'presente', libelle: 'À qui il nous a présentés', poser: ajouterPresente }) },
            ...((profil?.presentes || []).length
              ? ['sep' as const, ...(profil.presentes as any[]).map((x) => ({ libelle: `Retirer « ${x.nom} »`, icone: 'Trash' as NomDalIcone, action: () => ecrire({ presentes: (retirerDe as any)(profil.presentes, x.id) }, `« ${x.nom} » retiré.`) }))]
              : []),
          ])}
        </ul>
      </div>
    </>
  );
}
