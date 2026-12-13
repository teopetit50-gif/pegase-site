// La fenêtre : coin des feux, barre latérale, barre du haut.
// Le balisage est celui de l'image de l'accueil (components/accueil-sx/gen/SxFiche.tsx), classe pour classe.
// Seul le contenu change : voir docs/app-equipe/DESIGN.md § 10.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icone } from './Icone.jsx';
import { Avatar, Confirmation, FournisseurInterface, LigneMenu, LogoOmega, Menu, Messages, actionnable, copier, dire, tenter } from './Communs.jsx';
import { Recherche } from './Recherche.jsx';
import { useDepot, useEtat, estDansMonAgenda, parDebut } from '../donnees/depot.js';
import { aller, avancer, reculer, useRoute } from '../lib/route.js';
import { aujourdHui, ajouterJours, cleJour, debutSemaine, heure, jourBref, jourCourt, jourMois, versDate } from '../lib/dates.js';
import { STATUTS } from '../lib/libelles.js';
import { NATIF, ouvrirClaude } from '../lib/natif.js';
import { brancherInterface } from '../pont/pont.js';
import { Aujourdhui } from '../ecrans/Aujourdhui.jsx';
import { Clients } from '../ecrans/Clients.jsx';
import { Fiche } from '../ecrans/Fiche.jsx';
import { Groupe, Groupes } from '../ecrans/Groupes.jsx';
import { lireSchema, texteGroupe } from '../lib/groupes.js';
import { Agenda } from '../ecrans/Agenda.jsx';
import { Mail } from '../ecrans/Mail.jsx';
import { WhatsApp } from '../ecrans/WhatsApp.jsx';
import { EcranEtape, Relances, compteRelances, texteParcours } from '../ecrans/Parcours.jsx';
import { etapeParCle } from '../lib/parcours.js';
import { DialogueClient, DialogueGoogle, DialogueRdv } from '../ecrans/Dialogues.jsx';
import { googleSeuls, lireAgenda } from '../google/agenda.js';
import { delier, relier, useGoogle } from '../google/lien.js';
import { oublierWhatsApp, rechargerWhatsApp, useWhatsApp } from '../whatsapp/lien.js';

/** Le fil d'Ariane de l'écran courant. */
function filAriane(route, etat) {
  if (route.ecran === 'clients') return [{ nom: 'Clients' }];
  if (route.ecran === 'fiche') {
    const client = etat.clients.find((c) => c.id === route.id);
    return [{ nom: 'Clients', vers: 'clients' }, { nom: client?.nom || 'Fiche introuvable' }];
  }
  if (route.ecran === 'groupes') return [{ nom: 'Groupes' }];
  if (route.ecran === 'groupe') {
    const groupe = etat.groupes.find((g) => g.id === route.id);
    return [{ nom: 'Groupes', vers: 'groupes' }, { nom: groupe?.nom || 'Groupe introuvable' }];
  }
  if (route.ecran === 'agenda') {
    const jour = versDate(route.jour || aujourdHui());
    const titre = route.vue === 'jour' ? jourCourt(jour) : `Semaine du ${jourBref(debutSemaine(jour))}`;
    return [{ nom: 'Agenda', vers: 'agenda' }, { nom: titre }];
  }
  if (route.ecran === 'mail') return route.fil ? [{ nom: 'Mail', vers: `mail?boite=${route.boite}` }, { nom: 'Conversation' }] : [{ nom: 'Mail' }];
  if (route.ecran === 'whatsapp') return [{ nom: 'WhatsApp' }];
  if (route.ecran === 'relances') return [{ nom: 'Relances' }];
  if (route.ecran === 'etape') {
    const e = etapeParCle(route.cle);
    return [{ nom: e.bloc === 'vendre' ? 'On vend' : 'On livre' }, { nom: e.libelle }];
  }
  return [{ nom: "Aujourd'hui" }];
}

/** Ce que « Partager » copie : l'essentiel de l'écran, en texte simple. */
function resume(route, etat) {
  if (route.ecran === 'fiche') {
    const c = etat.clients.find((x) => x.id === route.id);
    if (!c) return '';
    return [
      c.nom,
      c.contact,
      c.telephone,
      c.email,
      `Statut : ${STATUTS[c.statut] || c.statut}`,
      c.prochaine_action && `Prochaine action : ${c.prochaine_action}${c.prochaine_action_le ? ` (${jourCourt(c.prochaine_action_le)})` : ''}`,
    ].filter(Boolean).join('\n');
  }
  if (route.ecran === 'groupe') {
    const groupe = etat.groupes.find((g) => g.id === route.id);
    return groupe ? texteGroupe(groupe, lireSchema(groupe, etat.societes), new Map(etat.clients.map((c) => [c.id, c]))) : '';
  }
  if (route.ecran === 'groupes') return etat.groupes.map((g) => g.nom).sort((a, b) => a.localeCompare(b, 'fr')).join('\n');
  if (route.ecran === 'mail' || route.ecran === 'whatsapp') return ''; // rien à copier : le contenu d'un message ne quitte pas l'écran par ce bouton
  if (route.ecran === 'etape' || route.ecran === 'relances') return texteParcours(route, etat);
  const jour = route.ecran === 'agenda' && route.jour ? versDate(route.jour) : new Date();
  const jours = route.ecran === 'agenda' && route.vue === 'semaine' ? Array.from({ length: 7 }, (_, i) => cleJour(ajouterJours(debutSemaine(jour), i))) : [cleJour(jour)];
  const parId = new Map(etat.clients.map((c) => [c.id, c]));
  const lignes = [...etat.rdv.filter((r) => estDansMonAgenda(r, etat.membre) && !r.annule_le), ...googleSeuls(lireAgenda().evenements, etat.rdv).filter((e) => !e.journee)]
    .filter((r) => jours.includes(cleJour(new Date(r.debut))))
    .sort(parDebut)
    .map((r) => `${jourCourt(r.debut)}, ${heure(r.debut)} : ${r.titre}${parId.get(r.client_id) ? ` (${parId.get(r.client_id).nom})` : ''}`);
  const titre = jours.length > 1 ? `Semaine du ${jourMois(jours[0])}` : jourCourt(jour);
  return [`Rendez-vous, ${titre}`, ...(lignes.length ? lignes : ['Aucun rendez-vous.'])].join('\n');
}

export function Coquille() {
  const depot = useDepot();
  const etat = useEtat();
  const route = useRoute();
  const google = useGoogle();
  const wa = useWhatsApp();
  const [replie, setReplie] = useState(false);
  const [recherche, setRecherche] = useState(false);
  const [menu, setMenu] = useState(null); // { nom, ancre, cote }
  const [dialogue, setDialogue] = useState(null); // { sorte: 'rdv' | 'client' | 'confirmer', … }

  const fermerDialogue = useCallback(() => setDialogue(null), []);
  const fermerMenu = useCallback(() => setMenu(null), []);
  const ouvrirMenu = (nom, cote = 'droite') => (e) => setMenu({ nom, cote, ancre: e.currentTarget.getBoundingClientRect() });

  const interfaceEcrans = useMemo(() => ({
    ouvrirRdv: (rdv) => setDialogue(rdv.google ? { sorte: 'google', evenement: rdv } : { sorte: 'rdv', rdv }),
    nouveauRdv: (brouillon = {}) => setDialogue({ sorte: 'rdv', brouillon }),
    nouveauClient: () => setDialogue({ sorte: 'client' }),
    modifierClient: (client) => setDialogue({ sorte: 'client', client }),
    ouvrirRecherche: () => setRecherche(true),
    /** Demande un oui avant une suppression, puis l'exécute. */
    confirmer: (demande) => setDialogue({ sorte: 'confirmer', ...demande }),
  }), []);

  // Le pont de Claude se sert de cette fenêtre : savoir si elle est libre, y demander un oui avant de supprimer.
  const occupe = useRef(false);
  useEffect(() => {
    occupe.current = !!dialogue || recherche || !!menu;
  });
  useEffect(() => brancherInterface({
    libre: () => !occupe.current,
    confirmer: ({ titre, texte, supprimer }) => new Promise((repondre, echouer) => {
      setDialogue({
        sorte: 'confirmer',
        titre,
        texte,
        faire: async () => {
          try {
            await supprimer();
            repondre(true);
          } catch (e) {
            echouer(e);
            throw e;
          }
        },
        surRefus: () => repondre(false),
      });
    }),
  }), []);

  useEffect(() => {
    const touche = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setRecherche((ouverte) => !ouverte);
      }
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);

  const fil = filAriane(route, etat);
  const surClients = route.ecran === 'clients' || route.ecran === 'fiche';
  const surGroupes = route.ecran === 'groupes' || route.ecran === 'groupe';
  const relancesAFaire = compteRelances(etat);
  const deconnecter = () => { fermerMenu(); depot.deconnexion(); };
  const actualiser = () => { fermerMenu(); tenter(() => depot.recharger(), 'Données à jour'); };
  const relierGoogle = () => { fermerMenu(); tenter(() => relier(etat.compte?.email)); };
  const delierGoogle = () => {
    fermerMenu();
    setDialogue({
      sorte: 'confirmer',
      titre: 'Délier Google ?',
      texte: `L'app ne lira plus l'agenda ni la boîte mail de ${google.compte || 'ce compte'}, et l'accord est retiré chez Google. Rien n'est supprimé : vos événements et vos messages restent dans Google, vos rendez-vous restent dans l'app.`,
      libelle: 'Délier',
      fait: 'Google est délié',
      faire: delier,
    });
  };
  const oublierWa = () => {
    fermerMenu();
    setDialogue({
      sorte: 'confirmer',
      titre: 'Oublier WhatsApp sur ce Mac ?',
      texte: "La session WhatsApp de cette app est effacée de ce Mac : il faudra scanner de nouveau le QR code pour s'en servir ici. Vos conversations restent dans WhatsApp. Sur votre téléphone, cet appareil reste dans « Appareils connectés » tant que vous ne l'y retirez pas.",
      libelle: 'Oublier',
      fait: 'WhatsApp est oublié sur ce Mac',
      faire: oublierWhatsApp,
    });
  };
  const lignesWhatsApp = wa.disponible && wa.charge && (
    <>
      <hr />
      <LigneMenu icone="chat-round-line-outline" faire={oublierWa}>Oublier WhatsApp sur ce Mac</LigneMenu>
    </>
  );
  const lignesGoogle = google.configure && (
    google.relie ? (
      <>
        <hr />
        <LigneMenu icone="link-outline" faire={delierGoogle}>Délier Google ({google.compte || 'compte relié'})</LigneMenu>
      </>
    ) : (
      <>
        <hr />
        <LigneMenu icone="link-outline" faire={relierGoogle}>Relier Google (agenda et mail)</LigneMenu>
      </>
    )
  );
  const discussion = () => (route.ecran === 'fiche' ? aller(`clients/${route.id}?onglet=suivi`) : setRecherche(true));

  return (
    <FournisseurInterface value={interfaceEcrans}>
      <div className="platform-illustration eq-fenetre">
        <div className={`platform-app sb-app${replie ? ' eq-replie' : ''}${NATIF ? ' eq-natif' : ''}`}>
          <div className="sb-topbar">
            <div className="sb-window-controls">
              <span className="sb-traffic" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <Icone
                nom="panel-right-outline"
                taille={16}
                className="sb-topbar-toggle"
                {...actionnable(() => setReplie((r) => !r))}
                aria-label={replie ? 'Afficher la barre latérale' : 'Masquer la barre latérale'}
              />
              <span className="sb-history">
                <Icone
                  nom="alt-arrow-left-outline"
                  taille={15}
                  className={route.peutReculer ? '' : 'is-disabled'}
                  {...actionnable(reculer)}
                  tabIndex={route.peutReculer ? 0 : -1}
                  aria-label="Page précédente"
                  aria-disabled={!route.peutReculer}
                />
                <Icone
                  nom="alt-arrow-right-outline"
                  taille={15}
                  className={route.peutAvancer ? '' : 'is-disabled'}
                  {...actionnable(avancer)}
                  tabIndex={route.peutAvancer ? 0 : -1}
                  aria-label="Page suivante"
                  aria-disabled={!route.peutAvancer}
                />
              </span>
            </div>
          </div>

          <aside className="sb-sidebar" aria-label="Navigation du logiciel">
            <div className="sb-workspace" {...actionnable(ouvrirMenu('espace', 'gauche'))} aria-haspopup="menu">
              <LogoOmega />
              <strong>Omega</strong>
              <Icone nom="sort-vertical-bold" taille={14} />
            </div>
            <div className="sb-search" {...actionnable(() => setRecherche(true))} aria-label="Rechercher un client ou un rendez-vous">
              <Icone nom="magnifier-outline" taille={14} />
              <span>Rechercher</span>
              <kbd>⌘K</kbd>
            </div>
            <ul className="sb-nav" role="none">
              <li className={route.ecran === 'aujourdhui' ? 'is-active' : undefined} {...actionnable(() => aller(''), 'link')} aria-current={route.ecran === 'aujourdhui' ? 'page' : undefined}>
                <Icone nom="home-smile-bold" taille={16} />
                <span>Aujourd&apos;hui</span>
              </li>
            </ul>
            <p className="sb-nav-label">Suivi</p>
            <ul className="sb-nav" role="none">
              <li className={surClients ? 'is-active' : undefined} {...actionnable(() => aller('clients'), 'link')} aria-current={surClients ? 'page' : undefined}>
                <Icone nom="users-group-rounded-bold" taille={16} />
                <span>Clients</span>
                <em>{etat.clients.length}</em>
              </li>
              <li className={surGroupes ? 'is-active' : undefined} {...actionnable(() => aller('groupes'), 'link')} aria-current={surGroupes ? 'page' : undefined}>
                <Icone nom="buildings-bold" taille={16} />
                <span>Groupes</span>
                {etat.groupes.length > 0 && <em>{etat.groupes.length}</em>}
              </li>
              <li className={route.ecran === 'relances' ? 'is-active' : undefined} {...actionnable(() => aller('relances'), 'link')} aria-current={route.ecran === 'relances' ? 'page' : undefined}>
                <Icone nom="bell-bing-bold" taille={16} />
                <span>Relances</span>
                {relancesAFaire > 0 && <em>{relancesAFaire}</em>}
              </li>
              <li className={route.ecran === 'agenda' ? 'is-active' : undefined} {...actionnable(() => aller('agenda'), 'link')} aria-current={route.ecran === 'agenda' ? 'page' : undefined}>
                <Icone nom="calendar-date-bold" taille={16} />
                <span>Agenda</span>
              </li>
              <li className={route.ecran === 'mail' ? 'is-active' : undefined} {...actionnable(() => aller('mail'), 'link')} aria-current={route.ecran === 'mail' ? 'page' : undefined}>
                <Icone nom="inbox-line-bold" taille={16} />
                <span>Mail</span>
              </li>
              <li className={route.ecran === 'whatsapp' ? 'is-active' : undefined} {...actionnable(() => aller('whatsapp'), 'link')} aria-current={route.ecran === 'whatsapp' ? 'page' : undefined}>
                <Icone nom="chat-round-line-bold" taille={16} />
                <span>WhatsApp</span>
                {wa.nonLus > 0 && <em className="is-badge" aria-label={`${wa.nonLus} non lu${wa.nonLus > 1 ? 's' : ''}`}>{wa.nonLus}</em>}
              </li>
            </ul>
            {/* Les blocs « On vend » et « On livre » (le parcours en 14 étapes) sont retirés de la barre (Teo, 04/12 au soir).
                Les écrans d'étape restent derrière l'adresse etapes/<clé> (src/lib/route.js). */}
            <div className="sb-sidebar-foot">
              <div className="sb-user" {...actionnable(ouvrirMenu('espace', 'gauche'))} aria-haspopup="menu">
                <Avatar nom={etat.membre?.nom} className="sb-user-avatar" />
                <div>
                  <strong>{etat.membre?.nom}</strong>
                  <small>{etat.membre?.role}</small>
                </div>
              </div>
            </div>
          </aside>

          <div className="sb-app-main">
            <div className="sb-record">
              <div className="platform-panel-header sb-record-header">
                <ol className="sb-breadcrumb" aria-label="Fil d'Ariane">
                  {fil.flatMap((maillon, i) => {
                    const dernier = i === fil.length - 1;
                    const element = dernier
                      ? <li key={i} aria-current="page">{maillon.nom}</li>
                      : <li key={i} {...actionnable(() => aller(maillon.vers), 'link')}>{maillon.nom}</li>;
                    return i ? [<Icone key={`s${i}`} nom="alt-arrow-right-outline" taille={12} />, element] : [element];
                  })}
                </ol>
                <div className="platform-payroll-tools">
                  <button type="button" aria-label="Partager" title="Copier l'essentiel de cet écran" onClick={() => (route.ecran === 'mail' ? dire('Rien à copier sur cet écran : ouvrez la conversation dans Gmail pour la transférer') : route.ecran === 'whatsapp' ? dire('Rien à copier sur cet écran : une conversation se transfère depuis WhatsApp') : copier(resume(route, etat)))}>
                    <Icone nom="square-share-line-outline" taille={17} />
                    Partager
                  </button>
                  <span className="platform-tool-divider" aria-hidden="true" />
                  <button type="button" aria-label="Discussion" title={route.ecran === 'fiche' ? 'Ouvrir le suivi de ce client' : 'Choisir un client pour ouvrir son suivi'} onClick={discussion}>
                    <Icone nom="dialog-2-outline" taille={18} />
                  </button>
                  <button type="button" aria-label="Aide" aria-haspopup="menu" onClick={ouvrirMenu('aide')}>
                    <Icone nom="question-circle-outline" taille={18} />
                  </button>
                  <button type="button" aria-label="Plus d'options" aria-haspopup="menu" onClick={ouvrirMenu('options')}>
                    <Icone nom="trois-points" />
                  </button>
                  <span className="platform-tool-divider" aria-hidden="true" />
                  <button type="button" className="platform-ask-ai" aria-haspopup="menu" onClick={ouvrirMenu('ia')}>
                    <Icone nom="bulle" />
                    Demander à l&apos;IA
                  </button>
                </div>
              </div>

              {route.ecran === 'aujourdhui' && <Aujourdhui />}
              {route.ecran === 'clients' && <Clients route={route} />}
              {route.ecran === 'fiche' && <Fiche route={route} />}
              {route.ecran === 'groupes' && <Groupes />}
              {route.ecran === 'groupe' && <Groupe route={route} />}
              {route.ecran === 'agenda' && <Agenda route={route} />}
              {route.ecran === 'mail' && <Mail route={route} />}
              {route.ecran === 'whatsapp' && <WhatsApp couvert={!!dialogue || recherche || !!menu} />}
              {route.ecran === 'relances' && <Relances />}
              {route.ecran === 'etape' && <EcranEtape route={route} />}
            </div>
          </div>
        </div>

      {menu?.nom === 'espace' && (
        <Menu ancre={menu.ancre} cote={menu.cote} fermer={fermerMenu}>
          <ul>
            <LigneMenu icone="refresh-outline" faire={actualiser}>Actualiser les données</LigneMenu>
            {lignesGoogle}
            {lignesWhatsApp}
            <hr />
            <LigneMenu icone="logout-2-outline" faire={deconnecter}>Se déconnecter</LigneMenu>
          </ul>
        </Menu>
      )}
      {menu?.nom === 'options' && (
        <Menu ancre={menu.ancre} fermer={fermerMenu}>
          <ul>
            <LigneMenu icone="users-group-rounded-outline" faire={() => { fermerMenu(); interfaceEcrans.nouveauClient(); }}>Nouveau client</LigneMenu>
            <LigneMenu icone="calendar-mark-outline" faire={() => { fermerMenu(); interfaceEcrans.nouveauRdv(route.ecran === 'fiche' ? { client_id: route.id } : {}); }}>Nouveau rendez-vous</LigneMenu>
            <hr />
            <LigneMenu icone="panel-right-outline" faire={() => { fermerMenu(); setReplie((r) => !r); }}>{replie ? 'Afficher la barre latérale' : 'Masquer la barre latérale'}</LigneMenu>
            <LigneMenu icone="refresh-outline" faire={actualiser}>Actualiser les données</LigneMenu>
            {route.ecran === 'whatsapp' && wa.disponible && <LigneMenu icone="chat-round-line-outline" faire={() => { fermerMenu(); rechargerWhatsApp(); }}>Recharger WhatsApp</LigneMenu>}
            <LigneMenu icone="logout-2-outline" faire={deconnecter}>Se déconnecter</LigneMenu>
          </ul>
        </Menu>
      )}
      {menu?.nom === 'aide' && (
        <Menu ancre={menu.ancre} fermer={fermerMenu}>
          <ul>
            <LigneMenu icone="magnifier-outline" raccourci="⌘K" faire={() => { fermerMenu(); setRecherche(true); }}>Rechercher</LigneMenu>
            <LigneMenu icone="keyboard-outline" raccourci="Échap" faire={fermerMenu}>Fermer une fenêtre</LigneMenu>
          </ul>
          <hr />
          <p>Rien ne s&apos;efface pour de bon : une suppression demande toujours une confirmation et part à la corbeille.</p>
        </Menu>
      )}
      {menu?.nom === 'ia' && (
        <Menu ancre={menu.ancre} fermer={fermerMenu}>
          {NATIF ? (
            <>
              <p><strong>Claude est relié à cette app.</strong> Écrivez-lui « book-moi un rendez-vous avec… jeudi à 10 h » ou « ajoute une note sur… » : l&apos;action apparaît ici, dans l&apos;agenda ou la fiche.</p>
              <p>Une suppression demandée à Claude s&apos;affiche d&apos;abord ici : rien n&apos;est supprimé sans votre oui.</p>
              <hr />
              <ul>
                <LigneMenu icone="arrow-right-up-outline" faire={() => { fermerMenu(); ouvrirClaude(); }}>Ouvrir Claude</LigneMenu>
              </ul>
            </>
          ) : (
            <p><strong>Claude se relie à l&apos;app installée sur le Mac.</strong> Dans cette app, vos demandes à Claude apparaissent dans l&apos;agenda ou la fiche.</p>
          )}
        </Menu>
      )}

      {recherche && <Recherche fermer={() => setRecherche(false)} />}
      {dialogue?.sorte === 'rdv' && <DialogueRdv rdv={dialogue.rdv} brouillon={dialogue.brouillon} fermer={fermerDialogue} />}
      {dialogue?.sorte === 'google' && <DialogueGoogle evenement={dialogue.evenement} fermer={fermerDialogue} />}
      {dialogue?.sorte === 'client' && <DialogueClient client={dialogue.client} fermer={fermerDialogue} />}
      {dialogue?.sorte === 'confirmer' && (
        <Confirmation
          titre={dialogue.titre}
          texte={dialogue.texte}
          libelle={dialogue.libelle}
          surNon={() => {
            dialogue.surRefus?.();
            fermerDialogue();
          }}
          surOui={async () => {
            const faire = dialogue.faire;
            fermerDialogue();
            if (await tenter(faire)) dire(dialogue.fait || 'Mis à la corbeille');
          }}
        />
      )}
      <Messages />
      </div>
    </FournisseurInterface>
  );
}
