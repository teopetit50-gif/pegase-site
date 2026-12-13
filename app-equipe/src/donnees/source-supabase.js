// La vraie base : Supabase, avec la session du compte connecté. Les règles RLS décident de ce qui sort.
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_CLE_PUBLIQUE } from '../config.js';
import { NATIF, RETOUR_CONNEXION } from '../lib/natif.js';
import { ESPACE } from '../lib/pieces.js';

const PAGE = 1000;
const TYPES_LIEN = ['email', 'magiclink', 'signup', 'invite', 'recovery'];
const compte = (session) => (session ? { id: session.user.id, email: session.user.email } : null);

// La demande de lien faite depuis cette app : un lien qui revient n'est accepté que s'il y répond.
const CLE_DEMANDE = 'omega-equipe-lien-demande';
const DUREE_DEMANDE = 60 * 60 * 1000; // un lien vaut une heure
const noterDemande = (email) => localStorage.setItem(CLE_DEMANDE, JSON.stringify({ email: email.toLowerCase(), quand: Date.now() }));
function lireDemande() {
  try {
    const demande = JSON.parse(localStorage.getItem(CLE_DEMANDE));
    return demande && Date.now() - demande.quand < DUREE_DEMANDE ? demande : null;
  } catch {
    return null;
  }
}
/** Les paramètres d'un lien de retour, qu'ils soient après « ? » ou après « # ». */
function parametresDuLien(lien) {
  const [avant, apres = ''] = String(lien).split('#');
  const parametres = new URLSearchParams(apres);
  for (const [cle, valeur] of new URLSearchParams(avant.split('?')[1] || '')) if (!parametres.has(cle)) parametres.set(cle, valeur);
  return parametres;
}
/** L'adresse inscrite dans un jeton de session (lue sans la vérifier : le serveur le fait à l'ouverture). */
function emailDuJeton(jeton) {
  try {
    const corps = jeton.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return String(JSON.parse(atob(corps)).email || '').toLowerCase();
  } catch {
    return '';
  }
}

export function creerSourceSupabase() {
  const supabase = createClient(SUPABASE_URL, SUPABASE_CLE_PUBLIQUE, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'omega-equipe-session' },
  });
  const verifier = ({ data, error }) => {
    if (error) throw new Error(error.message);
    return data;
  };
  return {
    mode: 'supabase',
    async session() {
      return compte(verifier(await supabase.auth.getSession()).session);
    },
    surSession(prevenir) {
      const { data } = supabase.auth.onAuthStateChange((evenement, session) => {
        // Le rafraîchissement du jeton ne change pas de compte : rien à recharger.
        if (evenement === 'TOKEN_REFRESHED' || evenement === 'INITIAL_SESSION') return;
        prevenir(compte(session));
      });
      return () => data.subscription.unsubscribe();
    },
    async connexion(email, motDePasse) {
      verifier(await supabase.auth.signInWithPassword({ email, password: motDePasse }));
    },
    /** Envoie l'e-mail de connexion (lien, et code si le modèle du projet en met un). Ne crée jamais de compte. */
    async demanderLien(email) {
      // Dans l'app Mac, le lien de l'e-mail renvoie vers l'app. Si le projet n'autorise pas cette adresse de retour,
      // le service de comptes l'ignore et le lien ouvre le site du projet : il reste alors à le coller.
      const options = { shouldCreateUser: false, ...(NATIF ? { emailRedirectTo: RETOUR_CONNEXION } : {}) };
      verifier(await supabase.auth.signInWithOtp({ email, options }));
      noterDemande(email);
    },
    /**
     * Le lien cliqué dans l'e-mail, rendu à l'app par le navigateur (omega-equipe://connexion#…).
     * Accepté seulement s'il répond à une demande faite ici depuis moins d'une heure, pour la même adresse,
     * et si personne n'est connecté : un lien venu d'ailleurs ne peut pas changer le compte ouvert.
     * Rend vrai quand une session vient de s'ouvrir.
     */
    async retourLien(lien) {
      if (verifier(await supabase.auth.getSession()).session) return false;
      const p = parametresDuLien(lien);
      if (p.get('error') || p.get('error_code')) throw new Error(p.get('error_description') || p.get('error') || 'Lien refusé.');
      const demande = lireDemande();
      if (!demande) throw new Error("Ce lien ne répond à aucune demande faite depuis cette app. Demandez un lien ici, puis cliquez sur celui que vous recevez.");
      const acces = p.get('access_token');
      const suite = p.get('refresh_token');
      if (!acces || !suite) throw new Error('Ce lien ne contient pas de connexion. Demandez-en un nouveau.');
      if (emailDuJeton(acces) !== demande.email) throw new Error("Ce lien est celui d'un autre compte que l'adresse demandée.");
      const { session } = verifier(await supabase.auth.setSession({ access_token: acces, refresh_token: suite }));
      if (session?.user?.email?.toLowerCase() !== demande.email) {
        await supabase.auth.signOut({ scope: 'local' });
        throw new Error("Ce lien est celui d'un autre compte que l'adresse demandée.");
      }
      localStorage.removeItem(CLE_DEMANDE);
      return true;
    },
    /** `saisie` est le lien copié depuis l'e-mail, ou le code à chiffres. */
    async validerLien(email, saisie) {
      const texte = saisie.trim();
      let adresse = null;
      try {
        adresse = new URL(texte);
      } catch {
        // pas une adresse : ce sera un code
      }
      if (adresse) {
        const jeton = adresse.searchParams.get('token_hash') || adresse.searchParams.get('token');
        if (!jeton) throw new Error('Ce lien ne contient pas de jeton de connexion. Copiez le lien du bouton de l\'e-mail, en entier.');
        const type = TYPES_LIEN.includes(adresse.searchParams.get('type')) ? adresse.searchParams.get('type') : 'email';
        verifier(await supabase.auth.verifyOtp({ token_hash: jeton, type }));
        localStorage.removeItem(CLE_DEMANDE);
        return;
      }
      const code = texte.replace(/\s/g, '');
      if (!/^\d{6,10}$/.test(code)) throw new Error('Collez le lien reçu par e-mail, ou tapez le code à chiffres.');
      verifier(await supabase.auth.verifyOtp({ email, token: code, type: 'email' }));
    },
    async deconnexion() {
      await supabase.auth.signOut();
    },
    /** La ligne du compte connecté dans equipe_membres, ou rien s'il n'est pas inscrit. */
    async membre() {
      return verifier(await supabase.from('equipe_membres').select('user_id, nom, role, portee, sensible').maybeSingle());
    },
    /** Toutes les lignes non supprimées d'une table, lues par pages. */
    async lire(table) {
      const lignes = [];
      for (let debut = 0; ; debut += PAGE) {
        const page = verifier(
          await supabase.from(table).select('*').is('supprime_le', null).order('cree_le').order('id').range(debut, debut + PAGE - 1),
        );
        lignes.push(...page);
        if (page.length < PAGE) return lignes;
      }
    },
    async ajouter(table, ligne) {
      return verifier(await supabase.from(table).insert(ligne).select().single());
    },
    async modifier(table, id, champs) {
      return verifier(await supabase.from(table).update(champs).eq('id', id).select().single());
    },
    /** Range le fichier d'une pièce dans l'espace privé (base/013_pieces.sql). Jamais de remplacement : un chemin ne sert qu'une fois. */
    async envoyerFichier(chemin, fichier) {
      const { error } = await supabase.storage.from(ESPACE).upload(chemin, fichier, { contentType: fichier.type || 'application/octet-stream', upsert: false });
      // Un premier envoi coupé avant la réponse a pu arriver : le fichier est déjà là, c'est ce qu'on voulait.
      if (error && !/already exists|duplicate/i.test(error.message)) throw new Error(error.message);
    },
    /** Le fichier d'une pièce, si les règles de la base le permettent au compte connecté. */
    async lireFichier(chemin) {
      return verifier(await supabase.storage.from(ESPACE).download(chemin));
    },
  };
}
