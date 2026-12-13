// Point d'entrée. L'ordre des feuilles compte : la base de l'accueil, les règles de l'image, puis les ajouts de l'app.
import { createRoot } from 'react-dom/client';
import '../styles/base.css';
import '../styles/omega.css';
import '../styles/app.css';
import '../styles/accueil.css';
import '../styles/r2.css';
import '../styles/mission.css';
import '../styles/synthese.css';
import '../styles/proposition.css';
// L'habit d'espace2 (05/12) : ses feuilles, telles quelles, puis la police Geist et les retouches de l'app.
import './v2/espace2/espace2.css';
import './v2/espace2/client.css';
import './v2/habillage.css';
import { amorcerTheme } from './v2/theme.ts';
import { App } from './App.jsx';
import { creerDepot } from './donnees/depot.js';
import { creerSourceRecette } from './donnees/source-recette.js';
import { creerSourceSupabase } from './donnees/source-supabase.js';
import { installerAgendaGoogle } from './google/agenda.js';
import { abonnerLien, installerGoogle, lireLien } from './google/lien.js';
import { oublierMail } from './google/mail.js';
import { creerMiroir, installerMiroir } from './google/miroir.js';
import { installerNatif, installerRetourConnexion } from './lib/natif.js';
import { installerPont } from './pont/pont.js';
import { installerWhatsApp } from './whatsapp/lien.js';
// La DA d'efferd (12/12/2026) : ses jetons en sombre et en clair, puis ses composants. Importées après App.jsx, ces
// feuilles passent après celles des pages dans le paquet : à force égale, le dessin de la référence l'emporte.
import './v2/efferd/efferd.css';
import './v2/efferd/composants.css';
import './v2/efferd/coquille.css';
// Les pages refaites sur le balisage de la référence (13/12/2026) : les règles de sa feuille pour leurs classes, sans
// calque et rehaussées par l'identifiant #omega de <html> (outils/efferd-tw/generer.py). En dernier : elles gagnent.
import './v2/efferd/tw.css';
// Le design « verre bleu » du 19/12/2026 (reel montré par Teo) : ses jetons et la coquille redessinée, en tout dernier.
import './v2/efferd/verre.css';

// __RECETTE__ est posé par build.mjs : le bundle livré ne contient que la source Supabase.
const depot = creerDepot(__RECETTE__ ? creerSourceRecette() : creerSourceSupabase(), { miroir: creerMiroir() });
depot.demarrer();
installerGoogle(); // l'agenda et la boîte mail Google, par la fenêtre du Mac (voir src/google/lien.js)
installerAgendaGoogle();
abonnerLien(() => !lireLien().relie && oublierMail()); // délié : plus rien de la boîte ne reste en mémoire
installerMiroir(depot); // ce qui change dans Google pour un rendez-vous de l'app y revient
installerWhatsApp(); // WhatsApp Web, dans une vue à part de la fenêtre du Mac (voir src/whatsapp/lien.js)
installerPont(depot); // ce que Claude peut demander à l'app (voir src/pont/pont.js)
installerNatif(); // la barre du haut sert de barre de titre dans la fenêtre du Mac
installerRetourConnexion(depot); // le lien de connexion cliqué dans l'e-mail revient dans la fenêtre
// #omega rehausse les règles recopiées de la référence ; style-nova est le style shadcn de la référence (sur son <body>)
document.documentElement.id = 'omega';
document.documentElement.classList.add('style-nova');
amorcerTheme(); // le thème choisi est posé avant le premier rendu : pas d'éclair blanc en sombre
createRoot(document.getElementById('racine')).render(<App depot={depot} />);
