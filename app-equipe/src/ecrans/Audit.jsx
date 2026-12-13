// L'onglet « Audit » d'une fiche client : la fiche préparée avant le rendez-vous, à remplir pendant.
// Le texte de la fiche est lu par src/lib/audit.js ; ici on l'affiche et on enregistre ce qui est noté.
// Rien n'est inventé : sans fiche, l'onglet dit comment en demander une.
// En tête de la fiche, la salle du rendez-vous (src/ecrans/Salle.jsx, 04/12/2026) : chrono, contrat de départ,
// douze points de qualification, chiffres et promesses. Elle s'enregistre dans les mêmes réponses, sous « salle.… ».
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { actionnable, copier, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { jourCourt } from '../lib/dates.js';
import { ACHATS, STATUTS_DECOUPAGE, aDesNotesALaMain, avancement, estAbordee, estFicheLancement, estFicheRestitution, lireFiche, nomVersion, sansGras, texteDecoupage, texteReponses } from '../lib/audit.js';
import { texteSalleRestitution } from '../lib/restitution.js';
import { ficheVierge } from '../lib/fiches-vierges.js';
import { lireSynthese, syntheseDuClient } from '../lib/synthese-audit.js';
import { texteSalle } from '../lib/salle.js';
import { BoutonSalle, ChronoSalle, Salle } from './Salle.jsx';
import { GroupeAudit, Pastille, Rubrique, apercu } from './GroupeAudit.jsx';
import { IconeDocument } from '../v2/lin/icones';
import { Copy, PenLine, Trash2 } from 'lucide-react';
// Une fiche R2 a sa propre salle (src/ecrans/R2.jsx, 05/12/2026) : sa situation, les scènes et son avis, la décision.
import { BoutonSalleR2, ChronoSalleR2, SalleR2, jeuDuClient } from './R2.jsx';
import { texteSalleR2 } from '../lib/r2.js';

const ATTENTE = 700; // ms sans frappe avant d'enregistrer
const NOUVEL_ESSAI = 5000;
/** Les espaces qui ne doivent pas se couper, devant « ? », « : », « ! », « ; », « » » et après « « ». */
export const typo = (texte) => String(texte).replace(/ ([?:!;»%€])/g, ' $1').replace(/« /g, '« ');

/** « **gras** suite » : le gras devient du gras, tout le reste reste du texte. */
function Gras({ texte }) {
  return typo(texte)
    .split('**')
    .map((morceau, i) => (morceau ? i % 2 ? <strong key={i}>{morceau}</strong> : <span key={i}>{morceau}</span> : null));
}

/**
 * Les repères [12:34] d'un compte rendu (src/ecrans/CompteRendu.jsx) : quand l'écran fournit ce contexte,
 * chaque repère devient un bouton qui ouvre la transcription à cette réplique, coloré selon ce que la vérification en dit.
 * { verifier(texte) → [{ heure, etat, juste? }], ouvrir(repere) }. Sans contexte (fiche d'audit), le texte reste du texte.
 */
export const ContexteReperes = createContext(null);
const REPERE_TEXTE = /\[((?:\d{1,2}:)?\d{1,2}:\d{2})\]/;
const TITRE_REPERE = {
  trouvee: 'Trouvé dans la transcription : ouvrir à cette réplique',
  ailleurs: 'Dans la transcription, mais pas à cette minute',
  introuvable: 'Introuvable dans la transcription : à vérifier',
  repere: 'Ouvrir la transcription à cette minute',
  sans_transcription: 'Pas de transcription rangée pour ce rendez-vous',
};

export function Riche({ texte }) {
  const reperes = useContext(ContexteReperes);
  if (!reperes || !REPERE_TEXTE.test(texte)) return <Gras texte={texte} />;
  const verifies = reperes.verifier(texte);
  const morceaux = String(texte).split(new RegExp(REPERE_TEXTE.source, 'g'));
  // split avec une capture : texte, heure, texte, heure…
  return morceaux.map((m, k) => {
    if (k % 2 === 0) return m ? <Gras key={k} texte={m} /> : null;
    const v = verifies[(k - 1) / 2] || { heure: m, etat: 'repere' };
    const titre = v.etat === 'ailleurs' && v.juste ? `${TITRE_REPERE.ailleurs} : plutôt à ${v.juste}` : TITRE_REPERE[v.etat];
    return (
      <button key={k} type="button" className={`eq-repere is-${v.etat}`} title={titre} aria-label={`${m} · ${titre}`} onClick={() => reperes.ouvrir(v)}>
        {m}
      </button>
    );
  });
}

/** Une zone de saisie qui grandit avec ce qu'on y écrit. */
export function Zone({ valeur, surChange, ...reste }) {
  const zone = useRef(null);
  const mesurer = () => {
    const z = zone.current;
    if (!z) return;
    z.style.height = 'auto';
    z.style.height = `${z.scrollHeight + 2}px`;
  };
  useLayoutEffect(mesurer, [valeur]);
  // La largeur change, les lignes se replient autrement : on remesure.
  useEffect(() => {
    window.addEventListener('resize', mesurer);
    return () => window.removeEventListener('resize', mesurer);
  }, []);
  return <textarea ref={zone} rows={1} className="eq-champ eq-audit-zone" value={valeur} onChange={(e) => surChange(e.target.value)} {...reste} />;
}

export function Case({ coche, surChange, children }) {
  return (
    <label className={`eq-audit-case${coche ? ' is-coche' : ''}`}>
      <input type="checkbox" checked={coche} onChange={(e) => surChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

/** Où en est une fiche, en quelques mots : « R1 · 12 réponses sur 33 ». */
export function etatAudit(audit) {
  const { questions, repondues } = avancement(lireFiche(audit.contenu), audit.reponses || {});
  const notes = repondues ? `${repondues} ${repondues > 1 ? 'réponses' : 'réponse'} sur ${questions}` : `${questions} ${questions > 1 ? 'questions' : 'question'}, rien de noté`;
  return `${audit.version} · ${notes}`;
}
/** La même ligne, avec le jour où la fiche a été préparée : « R1 · 12 réponses sur 33 · préparée le 3 déc. ». */
export function resumeAudit(audit) {
  return [etatAudit(audit), audit.cree_le && `préparée le ${jourCourt(audit.cree_le).toLowerCase()}`].filter(Boolean).join(' · ');
}

/** La ligne qui mène à une fiche d'audit, dans la vue d'ensemble du client. */
export function LigneAudit({ audit }) {
  return (
    <a className="sb-doc" {...actionnable(() => aller(`clients/${audit.client_id}?onglet=audit&fiche=${audit.id}`), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="clipboard-check-outline" taille={15} />
      </span>
      <div>
        <strong>{audit.titre}</strong>
        <p>{resumeAudit(audit)}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

/* Une fiche vierge devenue une vraie fiche à la première note garde la clé de la page vierge : l'écran ne se remonte pas,
   et ce qu'on est en train d'écrire reste où il est (id de la fiche créée → clé de la page vierge). */
const NEES_VIERGES = new Map();

export function Audit({ client, audits, choisie, lancement = false, restitution = false, r2 = false }) {
  // 07/12/2026 (Teo : « même si on n'en a pas encore fait avec eux, il faut que tu crées déjà la page, et ensuite on
  // remplira ») : sans fiche, la page de la fiche vierge de l'étape (src/lib/fiches-vierges.js), prête à remplir.
  // Rien n'est écrit en base avant la première note.
  if (!audits.length) {
    const etape = restitution ? 'restitution' : lancement ? 'lancement' : r2 ? 'r2' : 'r1';
    return <FicheAudit key={`vierge-${client.id}-${etape}`} client={client} audit={ficheVierge(client, etape)} audits={[]} />;
  }
  const audit = audits.find((a) => a.id === choisie) || audits[0];
  // La clé remet l'écran à neuf quand on passe d'une fiche à l'autre : chaque fiche a ses réponses.
  return <FicheAudit key={NEES_VIERGES.get(audit.id) || audit.id} client={client} audit={audit} audits={audits} />;
}

function FicheAudit({ client, audit, audits }) {
  const depot = useDepot();
  const etatApp = useEtat();
  const ui = useInterface();
  const cartes = useMemo(() => lireFiche(audit.contenu), [audit.contenu]);
  const [reponses, setReponses] = useState(() => audit.reponses || {});
  const [etat, setEtat] = useState('repos'); // repos | attente | ecrit | erreur

  // ——— enregistrement : 0,7 s après la dernière frappe, une écriture à la fois, la dernière saisie gagne ———
  const derniere = useRef(reponses);
  const aEcrire = useRef(false);
  const minuterie = useRef(null);
  const file = useRef(Promise.resolve());
  const ecrire = useRef(null);
  const creee = useRef(null); // l'id de la fiche créée à la première note d'une fiche vierge
  const cleVierge = `vierge-${client.id}-${audit.version === 'R2' ? 'r2' : estFicheLancement(audit) ? 'lancement' : estFicheRestitution(audit) ? 'restitution' : 'r1'}`;
  // La fonction d'écriture est remise à jour après chaque rendu (elle lit audit.id et depot du rendu courant) ;
  // minuteries et départs de page l'appellent par la référence.
  useLayoutEffect(() => {
    ecrire.current = () => {
      clearTimeout(minuterie.current);
      minuterie.current = null;
      if (!aEcrire.current) return file.current;
      aEcrire.current = false;
      const instantane = derniere.current;
      file.current = file.current.then(async () => {
        try {
          // Une fiche vierge (pas encore en base) se crée à sa première note, avec cette note ; ensuite on note dans celle-là.
          if (!audit.id && !creee.current) {
            // L'identifiant est choisi ici et la clé d'affichage posée AVANT la création : la fiche arrive dans les données
            // pendant creerAudit, et React la redessine aussitôt ; avec sa clé déjà connue, rien ne se remonte (cartes
            // ouvertes et curseur gardés).
            const id = crypto.randomUUID();
            NEES_VIERGES.set(id, cleVierge);
            const a = await depot.creerAudit({ id, client_id: audit.client_id, version: audit.version, titre: audit.titre, contenu: audit.contenu, reponses: instantane });
            if (!a?.id) throw new Error('fiche non créée');
            creee.current = a.id;
            if (a.id !== id) NEES_VIERGES.set(a.id, cleVierge);
          }
          await depot.noterAudit(audit.id || creee.current, instantane);
          if (!aEcrire.current) setEtat('ecrit');
        } catch {
          // Rien n'est perdu : la saisie reste à l'écran, et l'écriture repart seule.
          aEcrire.current = true;
          setEtat('erreur');
          clearTimeout(minuterie.current);
          minuterie.current = setTimeout(() => ecrire.current(), NOUVEL_ESSAI);
        }
      });
      return file.current;
    };
  });
  const noter = (cle, valeur) => {
    const suite = { ...derniere.current };
    if (valeur === '' || valeur === false || valeur == null) delete suite[cle];
    else suite[cle] = valeur;
    derniere.current = suite;
    setReponses(suite);
    aEcrire.current = true;
    setEtat('attente');
    clearTimeout(minuterie.current);
    minuterie.current = setTimeout(() => ecrire.current(), ATTENTE);
  };
  // Les notes relues depuis la base (un autre membre a écrit, puis « Actualiser ») remplacent celles de l'écran,
  // sauf si une saisie d'ici attend encore de partir : dans ce cas c'est elle qui gagne.
  useEffect(() => {
    const recues = audit.reponses || {};
    if (aEcrire.current || JSON.stringify(recues) === JSON.stringify(derniere.current)) return;
    derniere.current = recues;
    setReponses(recues);
  }, [audit.reponses]);
  // On quitte l'onglet, la fiche ou l'app : ce qui n'est pas encore parti part tout de suite.
  useEffect(() => {
    const partir = () => ecrire.current();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, []);

  const ou = avancement(cartes, reponses);
  const parCarte = new Map(ou.parCarte.map((c) => [c.id, c]));
  // Le gros point ouvert : un seul à la fois, pour que la fiche tienne sur un écran.
  const [ouvert, setOuvert] = useState(null);
  const basculer = (cle) => setOuvert((o) => (o === cle ? null : cle));
  const estR2 = audit.version === 'R2';
  // La visio de lancement et la préparation de la restitution n'ont pas de salle ici : ce sont des trames à remplir.
  // (La réunion de restitution se tient dans sa propre salle, src/v2/daliro/RestitutionEquipe.tsx.)
  const lancement = estFicheLancement(audit);
  const restitution = estFicheRestitution(audit);
  const sansSalle = lancement || restitution;
  const nomFiche = lancement ? 'Visio de lancement' : restitution ? 'Restitution' : 'Fiche d’audit';
  // 10/12/2026 (Teo : « tous nos audits, on va les faire avec Fathom […] on a juste besoin d'avoir toutes les questions sous
  // les yeux, sans les endroits de réponse ») : une fiche R1 ou R2 montre ses questions seules. Après le rendez-vous, la
  // fonction Supabase « fathom » range sous chaque question ce qu'il a répondu (audit.decoupage, supabase/functions/fathom).
  // « Noter à la main » rouvre les champs, quand le client refuse l'enregistrement ; une fiche où l'on a déjà écrit les garde
  // ouverts, comme le lancement et la restitution, qui restent des trames à remplir. Le choix est gardé sur ce Mac.
  const decoupage = audit.decoupage?.questions ? audit.decoupage : null;
  const cleMain = `omega.audit.main.${audit.id || cleVierge}`;
  const [aLaMain, setALaMain] = useState(() => {
    try {
      const garde = localStorage.getItem(cleMain);
      if (garde != null) return garde === '1';
    } catch {
      /* stockage fermé : on part du réglage par défaut */
    }
    return sansSalle || aDesNotesALaMain(cartes, audit.reponses || {});
  });
  const basculerMain = () => {
    const suite = !aLaMain;
    setALaMain(suite);
    try {
      localStorage.setItem(cleMain, suite ? '1' : '0');
    } catch {
      /* rien : le choix vaut pour cette fois */
    }
  };
  const idsQuestions = (c) => c.elements.flatMap((e) => (e.type === 'memo' ? e.contenu || [] : [e])).filter((e) => e.type === 'question').map((e) => e.id);
  const abordees = (ids) => ids.filter((id) => estAbordee(decoupage?.questions[id]) || (reponses[id] || '').trim()).length;
  const toutesAbordees = decoupage ? abordees(cartes.flatMap(idsQuestions)) : 0;
  const copierNotes = () =>
    copier(
      [
        texteReponses(cartes, reponses, [`${nomFiche} · ${client.nom} · ${nomVersion(audit.version)}`, audit.quand]),
        decoupage ? `CE QUE FATHOM A ENTENDU, QUESTION PAR QUESTION\n${texteDecoupage(cartes, decoupage)}` : null,
        restitution
          ? texteSalleRestitution(lireSynthese(syntheseDuClient(etatApp.syntheses, client.id)), reponses)
          : lancement
            ? null
            : estR2
              ? texteSalleR2(reponses, jeuDuClient(etatApp.reponses, client.id), audit.contenu)
              : texteSalle(reponses),
      ]
        .filter(Boolean)
        .join('\n\n'),
    );
  const supprimer = () =>
    ui.confirmer({
      titre: lancement ? 'Supprimer la fiche de la visio de lancement ?' : restitution ? 'Supprimer la fiche de la restitution ?' : "Supprimer cette fiche d'audit ?",
      texte: `« ${audit.titre} » : elle est retirée de la fiche du client, avec ce qui y est noté, et gardée en corbeille dans la base.`,
      faire: () => depot.supprimerAudit(audit.id),
      fait: "Fiche d'audit mise à la corbeille",
    });
  // La fiche en une rubrique de lignes déroulantes : à droite de la salle, ou seule pour le lancement et la restitution.
  const rubriqueFiche = cartes.length > 0 && (
    <Rubrique titre={sansSalle ? nomFiche : 'La fiche'} compte={cartes.length}>
      {cartes.map((c) => {
        const n = parCarte.get(c.id);
        const textes = c.elements.flatMap((e) => (e.type === 'memo' ? e.contenu || [] : [e])).map((e) => e.texte).filter(Boolean);
        return (
          <GroupeAudit
            key={c.id}
            cle={c.id}
            titre={typo(c.titre)}
            apercu={apercu(textes.slice(0, 3))}
            compte={n.questions > 0 ? `${decoupage ? abordees(idsQuestions(c)) : n.repondues}/${n.questions}` : null}
            ouvert={ouvert === c.id}
            basculer={basculer}
          >
            <Elements carte={c} elements={c.elements} reponses={reponses} noter={noter} saisie={aLaMain} decoupage={decoupage?.questions} />
            {!c.lecture && (aLaMain || (reponses[`${c.id}.notes`] || '').trim()) && (
              <Zone valeur={reponses[`${c.id}.notes`] || ''} surChange={(v) => noter(`${c.id}.notes`, v)} placeholder="Notes…" aria-label={`Notes : ${c.titre}`} />
            )}
          </GroupeAudit>
        );
      })}
      {decoupage?.hors_trame?.length > 0 && (
        <GroupeAudit
          cle="hors-trame"
          titre="Hors trame"
          apercu={apercu(decoupage.hors_trame.map((h) => h.titre))}
          compte={decoupage.hors_trame.length}
          ouvert={ouvert === 'hors-trame'}
          basculer={basculer}
        >
          <div className="eq-audit-points">
            {decoupage.hors_trame.map((h, j) => (
              <div key={j} className="eq-audit-question is-fait">
                <span aria-hidden="true">·</span>
                <div>
                  <label>{typo(h.titre)}</label>
                  <Entendu d={{ statut: 'repondue', resume: h.resume, extraits: h.extraits }} statut={false} />
                </div>
              </div>
            ))}
          </div>
        </GroupeAudit>
      )}
    </Rubrique>
  );
  const DIT = {
    repos: audit.reponses_maj_le
      ? `Noté le ${jourCourt(audit.reponses_maj_le).toLowerCase()}`
      : decoupage
        ? `Fathom découpé le ${jourCourt(audit.decoupe_le || decoupage.fait_le).toLowerCase()}`
        : !audit.id
          ? 'Fiche vierge : elle s’enregistre à la première note'
          : aLaMain
            ? 'Rien de noté'
            : 'Fathom enregistre', attente: 'Enregistrement…', ecrit: 'Enregistré', erreur: 'Non enregistré, nouvel essai…' };

  return (
    // 06/12/2026 (Teo : « la page d'audit tient sur une page », puis « j'aime bien ce style-là [la page Skills de Claude],
    // mais chaque phrase est un menu déroulant ») : le dessin de la page Skills de Claude (src/v2/lin/SkillsClaude.tsx,
    // la liste des notes de Linear reprise d'espace 2). En tête, le titre et la carte du rendez-vous ; puis la salle et
    // la fiche en rubriques, une ligne déroulante par partie (GroupeAudit.jsx). Une seule ligne ouverte à la fois.
    <div className="lin ld eq-audit-ld">
      <div className="lin-projet">
        <article className="lin-projet-texte">
          {/* En tête : le titre à gauche ; à droite, la carte de la page projet Linear (lin-carte-droite, espace 2), sans
              fond ni ombre (Teo, 06/12 : « dans un carré en haut à droite, propre, avec des bords et sans fond »). */}
          <div className="eq-audit-tete">
            <div>
              <span className="lin-tuile" aria-hidden="true">
                <IconeDocument />
              </span>
              <h2 className="lin-projet-h1">{audit.titre}</h2>
              {audit.quand && <p className="lin-projet-resume">{typo(audit.quand)}</p>}
            </div>
            <section className="lin-carte-droite eq-audit-carte" aria-label="Le rendez-vous">
              <h3>
                {sansSalle ? 'Fiche' : estR2 ? 'La R2' : 'La R1'}
                <span className="eq-audit-carte-etat">
                  <span title={decoupage ? 'Questions abordées, d’après la transcription Fathom et les notes' : 'Questions de la fiche qui ont une réponse'}>
                    {decoupage ? `${toutesAbordees}/${ou.questions} abordées` : aLaMain || ou.repondues ? `${ou.repondues}/${ou.questions} réponses` : `${ou.questions} questions`}
                  </span>
                  {' · '}
                  <span role="status">{DIT[etat]}</span>
                </span>
              </h3>
              <span className="ld-pastilles">
                {sansSalle ? null : estR2 ? <ChronoSalleR2 reponses={reponses} /> : <ChronoSalle reponses={reponses} />}
                {sansSalle ? null : estR2 ? <BoutonSalleR2 client={client} reponses={reponses} noter={noter} /> : <BoutonSalle client={client} reponses={reponses} noter={noter} />}
                {audits.length > 1 &&
                  audits.map((a) => (
                    <Pastille
                      key={a.id}
                      icone={<IconeDocument />}
                      titre={`${nomVersion(a.version)} · ${jourCourt(a.cree_le).toLowerCase()}`}
                      actif={a.id === audit.id}
                      onClick={() => aller(`clients/${client.id}?onglet=audit&fiche=${a.id}`)}
                    />
                  ))}
                <Pastille
                  icone={<PenLine />}
                  titre={aLaMain ? 'Questions seules' : 'Noter à la main'}
                  libelle={aLaMain ? 'Revenir aux questions seules : Fathom enregistre' : 'Noter à la main : le client refuse l’enregistrement'}
                  actif={aLaMain}
                  onClick={basculerMain}
                />
                <Pastille icone={<Copy />} titre="Copier les notes" onClick={copierNotes} />
                {audit.id ? <Pastille icone={<Trash2 />} titre="Supprimer" libelle="Supprimer cette fiche d'audit" onClick={supprimer} /> : null}
              </span>
            </section>
          </div>

          {sansSalle ? rubriqueFiche : estR2 ? (
            <SalleR2 client={client} audit={audit} reponses={reponses} noter={noter} ouvert={ouvert} basculer={basculer}>
              {rubriqueFiche}
            </SalleR2>
          ) : (
            <Salle client={client} audit={audit} reponses={reponses} noter={noter} ouvert={ouvert} basculer={basculer}>
              {rubriqueFiche}
            </Salle>
          )}
        </article>
      </div>
    </div>
  );
}

/** Une question de la fiche : son texte, l'aide, ce que Fathom a entendu, et la zone de réponse si l'on note à la main. */
function Question({ x, reponses, noter, saisie, d }) {
  const note = (reponses[x.id] || '').trim();
  const champ = saisie || note;
  return (
    <div className={`eq-audit-question${note || estAbordee(d) ? ' is-fait' : ''}`}>
      <span aria-hidden="true">{x.num}</span>
      <div>
        <label htmlFor={champ ? `audit-${x.id}` : undefined}>{typo(sansGras(x.texte))}</label>
        {x.aide && (
          <p>
            <Riche texte={x.aide} />
          </p>
        )}
        {d && <Entendu d={d} />}
        {champ && <Zone id={`audit-${x.id}`} valeur={reponses[x.id] || ''} surChange={(v) => noter(x.id, v)} placeholder="Sa réponse…" />}
      </div>
    </div>
  );
}

/** Ce que Fathom a entendu pour une question : le statut, sa réponse en une phrase, puis ses répliques mot pour mot. */
function Entendu({ d, statut = true }) {
  const extraits = Array.isArray(d.extraits) ? d.extraits : [];
  return (
    <div className={`eq-audit-entendu is-${d.statut}`}>
      {statut && <span className="eq-audit-entendu-etat">{STATUTS_DECOUPAGE[d.statut] || d.statut}</span>}
      {d.resume ? <p>{typo(d.resume)}</p> : null}
      {extraits.length > 0 && (
        <details>
          <summary>{extraits.length > 1 ? `${extraits.length} répliques` : '1 réplique'} de la transcription</summary>
          <ul>
            {extraits.map((x) => (
              <li key={x.n}>
                <span className="eq-audit-entendu-heure">{x.debut}</span>
                {x.qui ? <strong>{x.qui}</strong> : null}
                {typo(x.texte)}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

/** Les éléments d'une carte, ceux qui se suivent et se ressemblent rangés ensemble. */
/** `tableau`, facultatif : une fonction (élément, rang) qui rend un tableau à sa façon, ou rien pour garder le dessin d'ici. */
/** `saisie` : faux, les questions et les champs s'affichent sans zone de réponse (sauf ceux où l'on a déjà écrit).
 *  `decoupage` : { [id]: { statut, resume, extraits } }, ce que Fathom a entendu, rangé sous chaque question. */
export function Elements({ carte, elements, reponses, noter, tableau = null, saisie = true, decoupage = null }) {
  const groupes = [];
  for (const e of elements) {
    const sorte = e.type === 'info' ? 'infos' : e.type === 'question' || e.type === 'case' ? 'points' : e.type === 'champ' ? 'champs' : null;
    const dernier = groupes[groupes.length - 1];
    if (sorte && dernier?.sorte === sorte) dernier.elements.push(e);
    else groupes.push(sorte ? { sorte, elements: [e] } : { sorte: e.type, element: e });
  }
  return groupes.map((g, i) => {
    const e = g.element;
    if (g.sorte === 'infos') {
      return (
        <ul key={i} className="eq-audit-infos">
          {g.elements.map((x, j) => (
            <li key={j}>
              <Riche texte={x.texte} />
            </li>
          ))}
        </ul>
      );
    }
    if (g.sorte === 'points') {
      return (
        <div key={i} className="eq-audit-points">
          {g.elements.map((x) =>
            x.type === 'case' ? (
              <Case key={x.id} coche={reponses[x.id] === true} surChange={(v) => noter(x.id, v)}>
                <Riche texte={x.texte} />
              </Case>
            ) : (
              <Question key={x.id} x={x} reponses={reponses} noter={noter} saisie={saisie} d={decoupage?.[x.id]} />
            ),
          )}
        </div>
      );
    }
    if (g.sorte === 'champs') {
      return (
        <div key={i} className="eq-audit-champs">
          {g.elements.map((x) => {
            const champ = saisie || (reponses[x.id] || '').trim();
            const d = decoupage?.[x.id];
            return (
              <div key={x.id} className="eq-audit-champ">
                {champ ? (
                  <label htmlFor={`audit-${x.id}`} className="eq-etiquette">
                    {typo(sansGras(x.texte))}
                  </label>
                ) : (
                  <span className="eq-etiquette">{typo(sansGras(x.texte))}</span>
                )}
                {d && <Entendu d={d} />}
                {champ && <Zone id={`audit-${x.id}`} valeur={reponses[x.id] || ''} surChange={(v) => noter(x.id, v)} />}
              </div>
            );
          })}
        </div>
      );
    }
    if (g.sorte === 'p') {
      return (
        <p key={i} className="eq-audit-texte">
          <Riche texte={e.texte} />
        </p>
      );
    }
    if (g.sorte === 'citation') {
      return (
        <blockquote key={i} className="eq-audit-dit">
          <Riche texte={e.texte} />
        </blockquote>
      );
    }
    if (g.sorte === 'h3') {
      return (
        <div key={i} className="eq-audit-sous-titre">
          <h4>{typo(e.texte)}</h4>
          {e.tag && <span className="sb-when">{typo(e.tag)}</span>}
        </div>
      );
    }
    if (g.sorte === 'memo') {
      return (
        <details key={i} className="eq-audit-memo">
          <summary>{typo(e.titre)}</summary>
          <Elements carte={carte} elements={e.contenu} reponses={reponses} noter={noter} tableau={tableau} saisie={saisie} decoupage={decoupage} />
        </details>
      );
    }
    if (g.sorte === 'tableau') {
      const autre = tableau ? tableau(e, i) : null;
      if (autre) return autre;
      return (
        <table key={i} className="eq-audit-table">
          <tbody>
            {e.lignes.map((ligne, j) => (
              <tr key={j}>
                {ligne.map((cellule, k) => (j ? <td key={k}><Riche texte={cellule} /></td> : <th key={k}><Riche texte={cellule} /></th>))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    if (g.sorte === 'dore') {
      return (
        <div key={i} className="eq-audit-achats">
          <strong>Ce qu&apos;il achèterait vraiment</strong>
          <p>{typo('Cocher ce qu’on entend derrière sa réponse.')}</p>
          {ACHATS.map(([titre, detail], j) => {
            const cle = `${carte.id}.achat${j + 1}`;
            return (
              <Case key={cle} coche={reponses[cle] === true} surChange={(v) => noter(cle, v)}>
                {typo(titre)} <small>{typo(detail)}</small>
              </Case>
            );
          })}
        </div>
      );
    }
    return null;
  });
}
