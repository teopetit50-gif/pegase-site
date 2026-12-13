// L'onglet « Réponses » d'une fiche client : l'étape 3 de la méthode, entre le compte rendu et la démo.
// Claude propose deux ou trois réponses par problème du compte rendu (src/lib/reponses.js) ; ici l'équipe coche
// les problèmes qu'on construit pour la R2 et retient une réponse pour chacun. Ses choix s'enregistrent seuls.
// De ces choix sort la liste de construction de la démo du client, avec une case « construit » par ligne.
// Rien n'est inventé : sans réponses, l'onglet dit comment en demander. Rien ne part chez le client d'ici.
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { actionnable, copier, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { heure, jourCourt } from '../lib/dates.js';
import { SORTES_PROBLEME, SORTES_REPONSE, avancement, avecSorteEtParAn, choixDe, construction, ditConstruit, libelleGain, libelleJours, libelleSorte, reperes, resume, retenue, texteConstruction } from '../lib/reponses.js';
import '../v2/lin/lin.css';
import '../v2/lin/linear-cycle.css';
import { typo } from './Audit.jsx';
import { GroupeAudit, Pastille, Rubrique, apercu } from './GroupeAudit.jsx';
import { IconeDocument } from '../v2/lin/icones';
import { Circle, CircleAlert, CircleCheck, CircleDot, Copy, FileText, Link2, Trash2 } from 'lucide-react';

const ATTENTE = 700; // ms sans clic avant d'enregistrer
const NOUVEL_ESSAI = 5000;
const ADRESSE = /^https:\/\/\S+$/;
/** Ce que la liste de construction rappelle de la réponse retenue : d'abord ce qui est à faire. */
const DANS_LA_LISTE = [
  ['construit', 'À construire'],
  ['fournit', 'Il nous fournit'],
  ['montre', 'En R2, on lui montre'],
];

/** La ligne de résumé d'un jeu de réponses, avec le jour où il a été proposé. */
export function resumeReponses(jeu) {
  return [resume(jeu.problemes, jeu.choix), jeu.cree_le && `proposées le ${jourCourt(jeu.cree_le).toLowerCase()}`].filter(Boolean).join(' · ');
}

/** La ligne qui mène aux réponses, dans la vue d'ensemble du client. */
export function LigneReponses({ jeu }) {
  return (
    <a className="sb-doc" {...actionnable(() => aller(`clients/${jeu.client_id}?onglet=reponses&rep=${jeu.id}`), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="file-check-outline" taille={15} />
      </span>
      <div>
        <strong>{jeu.titre}</strong>
        <p>{resumeReponses(jeu)}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

export function Reponses({ client, jeux, comptesRendus, choisi }) {
  if (!jeux.length) {
    return (
      <div className="eq-defile">
        <div className="eq-vide eq-vide-action">
          <p>
            Pas encore de réponses pour ce client. Une fois le compte rendu rangé, demandez-les à Claude : «&nbsp;propose les réponses pour {client.nom}&nbsp;». Elles
            arrivent ici : vous cochez les problèmes à construire pour la R2 et vous retenez une réponse pour chacun.
          </p>
        </div>
      </div>
    );
  }
  const jeu = jeux.find((x) => x.id === choisi) || jeux[0];
  // La clé remet l'écran à neuf quand on passe d'un jeu à l'autre : chacun a ses choix.
  return <Page key={jeu.id} client={client} jeu={jeu} tous={jeux} compteRendu={comptesRendus.find((x) => x.id === jeu.compte_rendu_id)} />;
}

/**
 * L'enregistrement des choix : 0,7 s après le dernier clic, une écriture à la fois, le dernier choix gagne.
 * Rien n'est perdu si l'écriture échoue : elle repart seule. C'est lui qui tient les choix affichés :
 * l'écran s'y abonne (useSyncExternalStore), ce qui évite d'en garder une seconde copie à resynchroniser.
 */
function creerEnregistreur(ecrireEnBase, dire, depart) {
  let derniere = depart;
  let aEcrire = false;
  const abonnes = new Set();
  const prevenir = () => abonnes.forEach((f) => f());
  let minuterie = null;
  let file = Promise.resolve();
  const partir = () => {
    clearTimeout(minuterie);
    minuterie = null;
    if (!aEcrire) return file;
    aEcrire = false;
    const instantane = derniere;
    file = file.then(async () => {
      try {
        await ecrireEnBase(instantane);
        if (!aEcrire) dire('ecrit');
      } catch {
        aEcrire = true;
        dire('erreur');
        clearTimeout(minuterie);
        minuterie = setTimeout(partir, NOUVEL_ESSAI);
      }
    });
    return file;
  };
  return {
    lire: () => derniere,
    abonner(f) {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    partir,
    noter(suite) {
      derniere = suite;
      aEcrire = true;
      dire('attente');
      clearTimeout(minuterie);
      minuterie = setTimeout(partir, ATTENTE);
      prevenir();
    },
    /** Les choix relus depuis la base remplacent ceux de l'écran, sauf si un choix d'ici attend encore de partir : alors c'est lui qui gagne. */
    recevoir(recus) {
      if (aEcrire || JSON.stringify(recus) === JSON.stringify(derniere)) return;
      derniere = recus;
      prevenir();
    },
  };
}

function Page({ client, jeu, tous, compteRendu }) {
  const depot = useDepot();
  const ui = useInterface();
  const membre = useEtat().membre;
  const [etat, setEtat] = useState('repos'); // repos | attente | ecrit | erreur
  const [enregistreur] = useState(() => creerEnregistreur((instantane) => depot.noterChoixReponses(jeu.id, instantane), setEtat, jeu.choix || {}));
  const choix = useSyncExternalStore(enregistreur.abonner, enregistreur.lire);

  // Un autre membre a choisi, puis « Actualiser » : ses choix arrivent par la base.
  useEffect(() => {
    enregistreur.recevoir(jeu.choix || {});
  }, [jeu.choix, enregistreur]);
  // On quitte l'onglet, la fiche ou l'app : ce qui n'est pas encore parti part tout de suite.
  useEffect(() => {
    const partir = () => enregistreur.partir();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, [enregistreur]);

  /** Change le choix d'un problème ; un champ remis à rien disparaît, un choix vide ne laisse pas de trace. */
  const changer = (numero, champs) => {
    const courant = { ...choixDe(enregistreur.lire(), numero), ...champs };
    for (const cle of Object.keys(courant)) if (courant[cle] == null || courant[cle] === false) delete courant[cle];
    const suite = { ...enregistreur.lire() };
    if (Object.keys(courant).length) suite[numero] = courant;
    else delete suite[numero];
    enregistreur.noter(suite);
  };
  const SANS_CONSTRUCTION = { construit: null, construit_par: null, construit_le: null };
  const cocher = (numero, oui) => changer(numero, { coche: oui });
  // Retenir une réponse coche le problème ; cliquer de nouveau sur la réponse retenue la libère.
  const retenir = (numero, lettre) =>
    changer(numero, choixDe(enregistreur.lire(), numero).reponse === lettre ? { reponse: null, par: null, ...SANS_CONSTRUCTION } : { reponse: lettre, par: membre?.nom ?? null, coche: true, ...SANS_CONSTRUCTION });
  const construire = (numero, oui) => changer(numero, oui ? { construit: true, construit_par: membre?.nom ?? null, construit_le: new Date().toISOString() } : SANS_CONSTRUCTION);

  // Patron ou facile, et le chiffre par an : du jeu, ou du compte rendu pour un jeu rangé avant le 06/12/2026.
  const problemes = useMemo(() => avecSorteEtParAn(jeu.problemes, compteRendu?.contenu), [jeu.problemes, compteRendu?.contenu]);
  const ou = avancement(jeu.problemes, choix);
  const lignes = construction(jeu.problemes, choix);
  // Une seule ligne ouverte à la fois, comme la fiche d'audit : la page tient sur un écran.
  const [ouvert, setOuvert] = useState(null);
  const basculer = (cle) => setOuvert((o) => (o === cle ? null : cle));
  const copierListe = () => copier(texteConstruction(jeu.problemes, choix, [`À construire dans la démo de ${client.nom}`, jeu.demo_url]));
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer ces réponses ?',
      texte: `« ${jeu.titre} » : elles sont retirées de la fiche du client, avec les choix de l'équipe, et gardées en corbeille dans la base.`,
      faire: () => depot.supprimerReponses(jeu.id),
      fait: 'Réponses mises à la corbeille',
    });
  const DIT = { repos: jeu.choix_maj_le ? `Choisi le ${jourCourt(jeu.choix_maj_le).toLowerCase()}${jeu.choix_par ? ` par ${jeu.choix_par}` : ''}` : 'Rien de choisi', attente: 'Enregistrement…', ecrit: 'Enregistré', erreur: 'Non enregistré, nouvel essai…' };

  // La hauteur des lignes : la plus longue colonne remplit l'écran.
  const droite = 1 + Math.max(lignes.length, 1) + (jeu.sources || compteRendu ? 1 : 0);
  const nLignes = Math.max(problemes.length, droite, 6);

  return (
    // 06/12/2026 (Teo : « les pages que t'as screen ne sont pas des pages d'espace 2 ») : le dessin de la fiche d'audit,
    // lui-même la page Skills de Claude reprise d'espace 2 (src/v2/lin, GroupeAudit.jsx). En tête, le titre et la carte
    // des réponses ; à gauche, une ligne déroulante par problème (dépliée : la case « Pour la R2 » et le tableau des
    // réponses possibles) ; à droite, la démo : son adresse, puis une ligne par problème coché, à construire.
    <div className="lin ld eq-audit-ld" style={{ '--eq-lignes': nLignes }}>
      <div className="lin-projet">
        <article className="lin-projet-texte">
          <div className="eq-audit-tete">
            <div>
              <span className="lin-tuile" aria-hidden="true">
                <IconeDocument />
              </span>
              <h2 className="lin-projet-h1">{jeu.titre}</h2>
              <p className="lin-projet-resume">{typo(resume(jeu.problemes, choix))}</p>
            </div>
            <section className="lin-carte-droite eq-audit-carte" aria-label="Les réponses">
              <h3>
                Réponses
                <span className="eq-audit-carte-etat">
                  {ou.coches > 0 && (
                    <span title="Problèmes cochés pour la R2 déjà construits dans sa démo">
                      {ou.construits}/{ou.coches} construites{' · '}
                    </span>
                  )}
                  <span role="status">{DIT[etat]}</span>
                </span>
              </h3>
              <span className="ld-pastilles">
                {tous.length > 1 &&
                  tous.map((x) => (
                    <Pastille
                      key={x.id}
                      icone={<IconeDocument />}
                      titre={`${jourCourt(x.cree_le).toLowerCase()} · ${heure(x.cree_le)}`}
                      actif={x.id === jeu.id}
                      onClick={() => aller(`clients/${client.id}?onglet=reponses&rep=${x.id}`)}
                    />
                  ))}
                <Pastille icone={<Copy />} titre="Copier la liste" libelle="Copier la liste à construire" onClick={ou.coches ? copierListe : undefined} />
                <Pastille icone={<Trash2 />} titre="Supprimer" libelle="Supprimer ces réponses" onClick={supprimer} />
              </span>
            </section>
          </div>

          <div className="eq-audit-colonnes">
            <Rubrique titre="Les problèmes" compte={problemes.length}>
              {problemes.map((p) => {
                const c = choixDe(choix, p.numero);
                const r = retenue(p, choix);
                const coche = c.coche === true;
                const etatP = coche && r && c.construit === true ? 'ok' : coche && r ? 'retenue' : coche ? 'alerte' : 'neutre';
                return (
                  <GroupeAudit
                    key={p.numero}
                    cle={`p-${p.numero}`}
                    titre={`${p.numero} · ${typo(p.probleme)}`}
                    icone={<IconeProbleme etat={etatP} />}
                    apercu={apercu([p.cout, p.par_an && `par an : ${p.par_an}`])}
                    badge={p.patron ? SORTES_PROBLEME[p.patron] : null}
                    tonBadge="gris"
                    compte={coche ? (r ? `${r.lettre} retenue` : 'à retenir') : null}
                    ouvert={ouvert === `p-${p.numero}`}
                    basculer={basculer}
                  >
                    <Probleme jeu={jeu} probleme={p} choix={c} cocher={cocher} retenir={retenir} nu />
                  </GroupeAudit>
                );
              })}
            </Rubrique>

            <Rubrique titre="La démo" compte={ou.coches ? `${ou.construits}/${ou.coches}` : null}>
              <GroupeAudit
                cle="adresse"
                titre="L’adresse de la démo"
                icone={<Link2 />}
                apercu={jeu.demo_url || 'Pas encore en ligne'}
                ouvert={ouvert === 'adresse'}
                basculer={basculer}
              >
                <AdresseDemo jeu={jeu} />
              </GroupeAudit>
              {lignes.length === 0 && <li className="ld-vide">Aucun problème coché pour l&apos;instant : la liste se remplit avec vos choix.</li>}
              {lignes.map((l) => (
                <GroupeAudit
                  key={l.numero}
                  cle={`l-${l.numero}`}
                  titre={l.reponse ? `${l.numero} · ${l.reponse.lettre} · ${typo(l.reponse.titre)}` : `${l.numero} · ${typo(l.probleme)}`}
                  icone={<IconeProbleme etat={l.reponse ? (l.construit ? 'ok' : 'retenue') : 'alerte'} />}
                  apercu={l.reponse ? (l.construit ? ditConstruit(l) : apercu([l.reponse.construit])) : 'Réponse à retenir, dans la ligne du problème'}
                  compte={l.reponse ? (l.construit ? 'construite' : 'à construire') : null}
                  ouvert={ouvert === `l-${l.numero}`}
                  basculer={basculer}
                >
                  <LigneConstruction ligne={l} construire={construire} />
                </GroupeAudit>
              ))}
              {(jeu.sources || compteRendu) && (
                <GroupeAudit cle="sources" titre="Les sources" icone={<FileText />} apercu={apercu([jeu.sources, compteRendu?.titre])} ouvert={ouvert === 'sources'} basculer={basculer}>
                  <p className="eq-cr-note">
                    {jeu.sources && typo(`Proposées d’après : ${jeu.sources.replace(/\.\s*$/, '')}.`)}
                    {jeu.sources && compteRendu && ' '}
                    {compteRendu && (
                      <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=compte-rendu&cr=${compteRendu.id}`), 'link')}>
                        {compteRendu.titre}
                      </span>
                    )}
                  </p>
                </GroupeAudit>
              )}
            </Rubrique>
          </div>
        </article>
      </div>
    </div>
  );
}

/** L'icône d'un problème, en gris : un cercle vide s'il n'est pas coché, « ! » sans réponse retenue, un point avec, ✓ une fois construit. */
const ICONES_PROBLEME = { ok: CircleCheck, retenue: CircleDot, alerte: CircleAlert, neutre: Circle };
function IconeProbleme({ etat }) {
  const I = ICONES_PROBLEME[etat] || Circle;
  return <I className={`eq-cr-etat is-${etat === 'retenue' ? 'neutre' : etat}`} aria-hidden="true" />;
}

/** Un problème du compte rendu : la case « pour la R2 », puis une ligne par réponse possible. */
function Probleme({ jeu, probleme: p, choix: c, cocher, retenir, nu = false }) {
  const coche = c.coche === true;
  // Une réponse construite ne se change pas d'un clic : on décoche d'abord « construit », dans la liste.
  const verrou = c.construit === true && Boolean(c.reponse);
  // Le tableau des réponses (charte terrain du 06/12/2026, point 3) : sept colonnes, au dessin du tableau des projets
  // de Linear (lin-table-tete, lin-table-ligne : ../v2/lin/lin.css, espace 2). Aux quatre de toujours s'ajoutent la
  // sorte, le gain et les jours, de vrais champs (reperes() les lit au début de « construit » pour un jeu plus ancien).
  const table = (
    <div className="eq-rep-lin" role="radiogroup" aria-label={`Réponses possibles au problème ${p.numero}`}>
      <div className="lin-table-tete" aria-hidden="true">
        <span />
        <span>Réponse · ce qu’il reçoit</span>
        <span>Sorte</span>
        <span>Gain</span>
        <span>Jours</span>
        <span>En R2, on lui montre</span>
        <span>À construire</span>
        <span>Il nous fournit</span>
      </div>
      {p.reponses.map((r) => {
        const prise = c.reponse === r.lettre;
        const x = reperes(r);
        return (
          <label key={r.lettre} className={`lin-table-ligne${prise ? ' is-retenue' : ''}${verrou && !prise ? ' is-verrou' : ''}`} title={verrou ? 'Déjà construite : décochez « construit » dans la liste pour changer de réponse.' : undefined}>
            <span>
              <input
                type="radio"
                name={`rep-${jeu.id}-${p.numero}`}
                checked={prise}
                disabled={verrou}
                onChange={() => retenir(p.numero, r.lettre)}
                onClick={() => prise && retenir(p.numero, r.lettre)}
                aria-label={`Réponse ${r.lettre} : ${r.titre}`}
              />
            </span>
            <span className="eq-rep-lin-reponse">
              <span className="lin-table-titre">
                {r.lettre} · {typo(r.titre)}
              </span>
              {r.conseillee && <span className="lin-carte-pastille">conseillée</span>}
              <span className="eq-rep-lin-texte">{typo(r.recoit)}</span>
            </span>
            <span className="eq-rep-lin-sorte">
              {x.sorte ? <span className="lin-carte-pastille">{libelleSorte({ sorte: x.sorte })}</span> : <span className="lin-meta">non dite</span>}
              {x.sorte === 'a_creer' && x.vue_chez?.length > 0 && <span className="lin-meta">vue chez {x.vue_chez.join(' et ')}</span>}
            </span>
            <span className="lin-table-chiffre">{libelleGain(x.gain) || <span className="lin-meta">non dit</span>}</span>
            <span className="lin-table-valeur">{libelleJours(x.jours) || <span className="lin-meta">non dit</span>}</span>
            <span className="eq-rep-lin-texte">{typo(r.montre)}</span>
            <span className="eq-rep-lin-texte">{typo(x.construit)}</span>
            <span className="eq-rep-lin-texte">{typo(r.fournit)}</span>
          </label>
        );
      })}
    </div>
  );
  // Sous la ligne déroulante, des sections (Teo, 06/12/2026 : « plutôt des sections comme ça », en montrant la carte
  // « Réponses » d'en-tête) : une carte par réponse, au dessin de lin-carte-droite d'espace 2 (../v2/lin/lin.css), bord
  // fin, rayon 10, sans fond. En tête la lettre et le titre, sous eux la sorte, le gain et les jours ; puis chaque champ,
  // son libellé en gris au-dessus. Un clic sur la carte retient la réponse.
  const sections = (
    <div className="eq-rep-sections" role="radiogroup" aria-label={`Réponses possibles au problème ${p.numero}`}>
      {p.reponses.map((r) => {
        const prise = c.reponse === r.lettre;
        const x = reperes(r);
        const meta = [
          x.sorte ? SORTES_REPONSE[x.sorte] : 'sorte non dite',
          libelleGain(x.gain) ? `gain ${libelleGain(x.gain)}` : 'gain non dit',
          libelleJours(x.jours) || 'jours non dits',
        ].join(' · ');
        const champs = [
          ['Ce qu’il reçoit', r.recoit],
          ['En R2, on lui montre', r.montre],
          ['À construire', x.construit],
          ['Il nous fournit', r.fournit],
          x.sorte === 'a_creer' && x.vue_chez?.length ? ['Vue chez', x.vue_chez.join(' et ')] : null,
        ].filter(Boolean);
        return (
          <label key={r.lettre} className={`eq-rep-section${prise ? ' is-retenue' : ''}${verrou && !prise ? ' is-verrou' : ''}`} title={verrou ? 'Déjà construite : décochez « construit » dans la liste pour changer de réponse.' : undefined}>
            <span className="eq-rep-section-tete">
              <input
                type="radio"
                name={`rep-${jeu.id}-${p.numero}`}
                checked={prise}
                disabled={verrou}
                onChange={() => retenir(p.numero, r.lettre)}
                onClick={() => prise && retenir(p.numero, r.lettre)}
                aria-label={`Réponse ${r.lettre} : ${r.titre}`}
              />
              <span>
                {r.lettre} · {typo(r.titre)}
              </span>
              {r.conseillee && <span className="lin-carte-pastille">conseillée</span>}
            </span>
            <span className="eq-rep-section-meta">{meta}</span>
            {champs.map(([titre, valeur]) => (
              <span key={titre} className="eq-rep-champ">
                <span>{titre}</span>
                <span>{valeur ? typo(valeur) : 'non dit'}</span>
              </span>
            ))}
          </label>
        );
      })}
    </div>
  );
  // nu : dans la ligne déroulante du problème, sans cadre ni titre (la ligne les porte déjà).
  if (nu) {
    return (
      <>
        <div className="eq-rep-nu">
          <label className={`eq-audit-case eq-rep-pour${coche ? ' is-coche' : ''}`}>
            <input type="checkbox" checked={coche} onChange={(e) => cocher(p.numero, e.target.checked)} />
            <span>Pour la R2</span>
          </label>
          <p className="eq-cr-note">Cochez s&apos;il se construit pour la R2, puis retenez une réponse : vos choix s&apos;enregistrent seuls.</p>
        </div>
        {(p.cout || p.par_an) && (
          <p className="eq-rep-cout">
            {typo([p.cout && `Ce que ça lui coûte : ${p.cout}`, p.par_an && `par an : ${p.par_an}`].filter(Boolean).join(' · '))}
          </p>
        )}
        {sections}
      </>
    );
  }
  return (
    <section id={`rep-${p.numero}`} className={`eq-audit-carte eq-rep-carte${coche ? ' is-coche' : ''}`}>
      <header>
        <b>{p.numero}</b>
        <h3>{typo(p.probleme)}</h3>
        {/* Charte terrain du 06/12/2026, règle 1 : l'étiquette orange de la liste groupée de Linear pour un problème du
            patron, la pastille grise des cartes pour les autres (espace 2, ../v2/lin). */}
        {p.patron && (
          <span className={p.patron === 'patron' ? 'lcy-groupe-badge' : 'lin-carte-pastille'} title={p.patron === 'patron' ? 'Le dirigeant l’a cité lui-même' : p.patron === 'facile' ? 'Il vient de plus bas, ou compte peu pour le dirigeant : jamais la cible à lui seul' : 'À vérifier à l’appel court'}>
            {SORTES_PROBLEME[p.patron]}
          </span>
        )}
        <label className={`eq-audit-case eq-rep-pour${coche ? ' is-coche' : ''}`}>
          <input type="checkbox" checked={coche} onChange={(e) => cocher(p.numero, e.target.checked)} />
          <span>Pour la R2</span>
        </label>
      </header>
      {(p.cout || p.par_an) && (
        <p className="eq-rep-cout">
          {typo([p.cout && `Ce que ça lui coûte : ${p.cout}`, p.par_an && `par an : ${p.par_an}`].filter(Boolean).join(' · '))}
        </p>
      )}
      {table}
    </section>
  );
}

/** L'adresse de la démo du client, si elle est en ligne : enregistrée quand on quitte le champ. */
function AdresseDemo({ jeu }) {
  const depot = useDepot();
  const [adresse, setAdresse] = useState(jeu.demo_url || '');
  const saisie = adresse.trim();
  const valide = saisie === '' || ADRESSE.test(saisie);
  const ranger = () => {
    if (!valide || saisie === (jeu.demo_url || '')) return;
    tenter(() => depot.modifierReponses(jeu.id, { demo_url: saisie || null }), saisie ? 'Adresse de la démo enregistrée' : 'Adresse de la démo retirée');
  };
  return (
    <div className="eq-rep-demo">
      <label>
        <span className="eq-etiquette">Adresse de la démo, si elle est en ligne</span>
        <input
          className="eq-champ"
          type="url"
          inputMode="url"
          placeholder="https://…"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          onBlur={ranger}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          aria-invalid={!valide}
        />
      </label>
      {jeu.demo_url && ADRESSE.test(jeu.demo_url) && (
        <a className="eq-lien" href={jeu.demo_url} target="_blank" rel="noreferrer noopener">
          Ouvrir la démo
        </a>
      )}
      {!valide && <span className="eq-rep-attente">L&apos;adresse commence par https://</span>}
    </div>
  );
}

/** Une ligne de la liste de construction, dépliée : la case « construit », puis ce qu'il faut faire, fournir et montrer. */
function LigneConstruction({ ligne: l, construire }) {
  if (!l.reponse) {
    return (
      <p className="eq-rep-attente">
        <strong>{l.numero}</strong> · {typo(l.probleme)} : réponse à retenir, dans la ligne du problème à gauche.
      </p>
    );
  }
  return (
    <div className={`eq-rep-fait${l.construit ? ' is-fait' : ''}`}>
      <div>
        <label className="eq-audit-case">
          <input type="checkbox" checked={l.construit} onChange={(e) => construire(l.numero, e.target.checked)} aria-label={`${l.numero} construit`} />
          <span>
            <strong>Construit dans sa démo</strong>
          </span>
        </label>
        <small>{l.construit ? ditConstruit(l) : 'À construire'}</small>
      </div>
      <dl>
        <div>
          <dt>Sorte · gain · jours</dt>
          <dd>{[libelleSorte(reperes(l.reponse)), libelleGain(reperes(l.reponse).gain), libelleJours(reperes(l.reponse).jours)].filter(Boolean).join(' · ') || 'non dits'}</dd>
        </div>
        {DANS_LA_LISTE.map(([cle, libelle]) => (
          <div key={cle}>
            <dt>{libelle}</dt>
            <dd>{typo(cle === 'construit' ? reperes(l.reponse).construit : l.reponse[cle])}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
