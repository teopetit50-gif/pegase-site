/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Réglages › Skills de Claude (06/12/2026 ; Teo : « une page où il y a écrit tous les skills qu'on
   utilise et qu'on donne à Claude en instruction, avec sa phrase au-dessus », puis, sur la première version en
   cartes : « c'est mal rangé et trop long à lire, fais un truc plus pratique, et beau à lire »).

   Le dessin est celui de components/espace2/Notes.tsx (branche principale de pegase-site) : la liste et le document
   de projet de Linear. Feuilles recopiées telles quelles : ./lin.css et ./linear-docs.css (préfixe ld-).
   Mêmes balises, mêmes classes ; seul le contenu change :
     · la liste = la liste des notes : les onglets « Notes · Modèles » deviennent les familles de skills, la ligne
       « Favoris » ceux qu'on prend chaque jour, les périodes les familles ; une ligne de 36 par skill (son nom, le
       début de sa phrase, sa durée de lecture) ; la recherche porte sur le nom, la phrase et les instructions ;
     · un skill s'ouvre comme une note (#/reglages/skills/<dossier>) : fil d'Ariane, « Modifié le … » et son volet
       (commande, famille, dossier, longueur), copier la commande, fermer ; la colonne de 805 avec le titre, les
       pastilles (famille, lecture), puis le texte rendu comme chez Linear : sa phrase en citation, en tête, la liste
       de ce qui le déclenche, puis ses instructions ; le plan des titres au bord gauche.
   Ce que la note sait faire et qu'un skill n'a pas (écrire, favoris, modèles, menu « ··· ») n'est pas repris : la
   page se lit, on ne modifie pas un skill d'ici.

   Les skills sont relus sur le Mac à chaque ouverture de la page (useSkills, plus bas ; avant le 07/12, seulement à
   chaque construction de l'app, outils/skills.mjs → skills.js, qui reste la photo de secours) :
   ceux de ~/.claude/skills, ceux du compte Claude synchronisés et les plugins envoyés par Teo (depuis le 07/12/2026,
   la méthode Omega et le motion design y sont).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Clock, Copy, Folder, History, Search, SlidersHorizontal, X } from "lucide-react";
import Link, { naviguer } from "../lien";
import { IconeDocument } from "./icones";
import { lesPlusRecents, versSkill } from "../../lib/skills-lecture.js";
import "./lin.css";
import "./linear-docs.css";

type Skill = { dossier: string; nom: string; phrase: string; corps: string; maj?: string; chemin?: string; lieu?: string };

const ICI = "/reglages/skills";
/* La photo prise à la construction (skills.js), puis, dans l'app Mac, la lecture du disque faite par la fenêtre à
   chaque demande (relais « omegaSkills », mac/OmegaEquipe.swift) : la page la refait à chaque ouverture et chaque fois
   que la fenêtre revient au premier plan. Hors de l'app Mac (aperçu dans un navigateur), la demande échoue et la
   photo reste. */
let SKILLS: Skill[] = ((window as any).__SKILLS__ as Skill[] | undefined) ?? [];
async function relire(): Promise<boolean> {
  try {
    const relais = (window as any).webkit?.messageHandlers?.omegaSkills;
    if (!relais) return false;
    const bruts = JSON.parse(await relais.postMessage({}));
    if (!Array.isArray(bruts)) return false;
    SKILLS = lesPlusRecents(bruts.map(versSkill)) as Skill[];
    return true;
  } catch {
    return false;
  }
}
function useSkills(): Skill[] {
  const [liste, setListe] = useState(SKILLS);
  useEffect(() => {
    let vivant = true;
    const maj = () => {
      relire().then((ok) => {
        if (vivant && ok) setListe(SKILLS);
      });
    };
    maj();
    window.addEventListener("focus", maj);
    return () => {
      vivant = false;
      window.removeEventListener("focus", maj);
    };
  }, []);
  return liste;
}

/* Les familles, dans l'ordre de la page. Un skill qui n'est dans aucune va dans « Autres skills ». */
type Famille = { cle: string; nom: string; court: string; resume: string; dossiers: string[] };
const FAMILLES: Famille[] = [
  {
    cle: "parcours",
    nom: "Le parcours client",
    court: "Parcours client",
    resume: "Du premier rendez-vous à la relance : ils préparent et rangent les documents d'un client dans l'app.",
    dossiers: ["fiche-audit", "compte-rendu", "reponses", "proposition", "relances"],
  },
  {
    cle: "vendre",
    nom: "Vendre et décider",
    court: "Vendre",
    resume: "Suivre la méthode terrain, préparer un argumentaire, trancher une décision, tirer parti d'une vidéo ou du corpus de veille.",
    dossiers: ["methode-omega", "argumentaire-automatisation", "le-conseil", "analyser-video", "veille-automatisation", "patterns-automatisation"],
  },
  {
    cle: "travailler",
    nom: "Travailler et livrer",
    court: "Travailler",
    resume: "Mener une grosse tâche jusqu'au bout, faire un site, le tester et le mettre en ligne.",
    dossiers: ["objectif", "livrer", "methode-site", "playwright-cli", "graphify"],
  },
  {
    cle: "reseaux",
    nom: "Réseaux et contenu",
    court: "Réseaux",
    resume: "Écrire, monter et relire ce qui part sur Instagram, LinkedIn et dans les publicités.",
    dossiers: ["bibliotheque-omega", "reseaux-omega", "legendes-reseaux", "montage-reels", "motion-design-omega", "style-leo-grindars", "content-principles", "humanizer", "pubs-omega", "seedance-2-5"],
  },
  {
    cle: "design",
    nom: "Design",
    court: "Design",
    resume: "Dessiner une page, une marque, une présentation ou un système de design.",
    dossiers: ["design", "design-system", "brand", "banner-design", "slides", "apple-design", "emil-design-eng", "impeccable", "taste-skill", "awesome-design-skills", "ui-styling", "ui-ux-pro-max", "img2threejs"],
  },
  {
    cle: "animation",
    nom: "Animation",
    court: "Animation",
    resume: "Trouver où animer une interface, puis l'animer, avec GSAP ou sans.",
    dossiers: ["animation-vocabulary", "find-animation-opportunities", "improve-animations", "review-animations", "gsap-core", "gsap-frameworks", "gsap-performance", "gsap-plugins", "gsap-react", "gsap-scrolltrigger", "gsap-timeline", "gsap-utils"],
  },
];
const AUTRES: Famille = { cle: "autres", nom: "Autres skills", court: "Autres", resume: "Les skills qui ne sont encore dans aucune famille.", dossiers: [] };
const familleDe = (s: Skill) => FAMILLES.find((f) => f.dossiers.includes(s.dossier)) ?? AUTRES;

/* La ligne « Favoris » de la liste, ici « Essentiels » : ceux qu'on prend chaque jour. */
const AU_QUOTIDIEN = ["fiche-audit", "compte-rendu", "reponses", "proposition", "relances", "objectif", "livrer"];

const normaliser = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const dateCourte = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
const dateLongue = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const dateHeure = (iso: string) => `${dateCourte(iso)}, ${new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
/* lecture à 230 mots la minute, au moins une */
const minutes = (s: Skill) => Math.max(1, Math.round(`${s.phrase} ${s.corps}`.split(/\s+/).filter(Boolean).length / 230));

/* ——— la phrase, rangée : ce que fait le skill d'un côté, ce qui le déclenche de l'autre ———
   Une phrase de la description où au moins deux formules entre « » se suivent (séparées seulement par une virgule,
   « ou », « et ») est une liste de déclencheurs : ce qui précède la liste en devient l'introduction (« À charger
   quand Teo dit : »), chaque formule une ligne, et ce qui suit la dernière (« quand /x est tapé », « quand une
   routine… ») aussi. Le reste de la description se lit tel quel, en citation. */
type Quand = { intro: string; items: string[] };
function lirePhrase(phrase: string): { resume: string; quand: Quand[] } {
  const phrases = phrase.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý«(/])/);
  const resume: string[] = [];
  const quand: Quand[] = [];
  for (const p of phrases) {
    const formules = [...p.matchAll(/«\s*([^»]+?)\s*»/g)];
    /* la plus longue suite de formules qui se suivent */
    let debut = 0;
    let meilleur: [number, number] = [0, 0];
    for (let k = 1; k <= formules.length; k++) {
      const suit = k < formules.length && /^\s*,?\s*(ou|et)?\s*$/.test(p.slice(formules[k - 1].index! + formules[k - 1][0].length, formules[k].index));
      if (!suit) {
        if (k - debut > meilleur[1] - meilleur[0]) meilleur = [debut, k];
        debut = k;
      }
    }
    if (meilleur[1] - meilleur[0] < 2) {
      resume.push(p);
      continue;
    }
    const suite = formules.slice(meilleur[0], meilleur[1]);
    const premiere = suite[0];
    const derniere = suite[suite.length - 1];
    const intro = p.slice(0, premiere.index).replace(/[\s,;:]+$/, "").trim();
    const items = suite.map((m) => `« ${m[1]} »`);
    const apres = p.slice(derniere.index! + derniere[0].length).replace(/^[\s,;:]+/, "");
    for (const bout of apres.split(/,\s*(?:et\s+|ou\s+)?(?=quand |lorsque |dès |si )|\s+et\s+(?=quand )/)) {
      const b = bout.replace(/^(et|ou)\s+/, "").replace(/[\s.;,]+$/, "").trim();
      if (b.length > 3) items.push(b.charAt(0).toUpperCase() + b.slice(1));
    }
    quand.push({ intro: intro ? `${intro} :` : "", items });
  }
  return { resume: resume.join(" ").trim(), quand };
}

/* ——— les instructions : le markdown du SKILL.md rendu avec les blocs d'une note Linear ———
   « # » et « ## » → titre, « ### » et plus → sous-titre, listes (puces, numéros, tableaux, code) → liste,
   « > » → citation, le reste → paragraphe (les lignes qui se suivent forment un seul paragraphe). */
type Bloc = { genre: "p" | "h2" | "h3" | "quote"; texte: string } | { genre: "ul"; items: string[] };
const propre = (t: string) =>
  t
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(^|[\s(«])\*([^*\s][^*]*?)\*(?=[\s).,;:!?»]|$)/g, "$1$2")
    .trim();
const PUCE = /^\s*([-*+•]|\d+[.)])\s+/;
function blocs(corps: string): Bloc[] {
  const out: Bloc[] = [];
  const lignes = corps.split("\n");
  const item = (texte: string) => {
    const dernier = out[out.length - 1];
    if (dernier && dernier.genre === "ul") dernier.items.push(texte);
    else out.push({ genre: "ul", items: [texte] });
  };
  let i = 0;
  let suite: "p" | "li" | "quote" | null = null;
  while (i < lignes.length) {
    const l = lignes[i];
    const t = l.trim();
    if (t.startsWith("```")) {
      i++;
      while (i < lignes.length && !lignes[i].trim().startsWith("```")) {
        if (lignes[i].trim()) item(lignes[i].trim());
        i++;
      }
      i++;
      suite = null;
      continue;
    }
    if (!t || /^(-{3,}|\*{3,}|_{3,})$/.test(t) || t.startsWith("<!--")) {
      i++;
      suite = null;
      continue;
    }
    const h = t.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      out.push({ genre: h[1].length <= 2 ? "h2" : "h3", texte: propre(h[2]) });
      i++;
      suite = null;
      continue;
    }
    if (t.startsWith("|")) {
      const rangs: string[][] = [];
      while (i < lignes.length && lignes[i].trim().startsWith("|")) {
        const r = lignes[i].trim();
        if (!/^\|[\s:|-]+\|?$/.test(r)) rangs.push(r.replace(/^\||\|$/g, "").split("|").map((c) => propre(c)));
        i++;
      }
      const [tete, ...reste] = rangs;
      if (tete && reste.length) out.push({ genre: "p", texte: tete.filter(Boolean).join(" · ") });
      for (const r of reste.length ? reste : rangs) item(r.filter(Boolean).join(" · "));
      suite = null;
      continue;
    }
    if (t.startsWith(">")) {
      const texte = propre(t.replace(/^>\s?/, ""));
      const dernier = out[out.length - 1];
      if (suite === "quote" && dernier && dernier.genre === "quote") dernier.texte += ` ${texte}`;
      else if (texte) out.push({ genre: "quote", texte });
      suite = "quote";
      i++;
      continue;
    }
    if (PUCE.test(l)) {
      item(propre(l.replace(PUCE, "")));
      suite = "li";
      i++;
      continue;
    }
    const dernier = out[out.length - 1];
    if (suite === "li" && dernier && dernier.genre === "ul" && /^\s{2,}/.test(l)) dernier.items[dernier.items.length - 1] += ` ${propre(t)}`;
    else if (suite === "p" && dernier && dernier.genre === "p") dernier.texte += ` ${propre(t)}`;
    else {
      out.push({ genre: "p", texte: propre(t) });
      suite = "p";
    }
    i++;
  }
  return out;
}

/* ——— un bouton rond de 28 (copier, fermer) ——— */
function Rond({ libelle, icone, onClick, ouvert, presse }: { libelle: string; icone: React.ReactNode; onClick: () => void; ouvert?: boolean; presse?: boolean }) {
  return (
    <button type="button" className="lin-rond" aria-label={libelle} title={libelle} aria-expanded={ouvert} aria-pressed={presse} onClick={onClick}>
      {icone}
    </button>
  );
}

/* l'onglet et la recherche restent quand on revient d'un skill */
const memoire = { famille: "tous", q: "" };

export default function SkillsClaude({ nom }: { nom?: string | null }) {
  const skills = useSkills();
  if (nom) {
    const s = skills.find((x) => x.dossier === nom);
    return s ? <DocumentSkill key={s.dossier} s={s} /> : <Absent dossier={nom} />;
  }
  return <ListeSkills skills={skills} />;
}

/* ——— la liste ——— */
function ListeSkills({ skills }: { skills: Skill[] }) {
  const [famille, setFamille] = useState(memoire.famille);
  const [q, setQ] = useState(memoire.q);
  useEffect(() => {
    memoire.famille = famille;
    memoire.q = q;
  }, [famille, q]);

  /* dans une famille, les skills dans l'ordre où on s'en sert (celui de FAMILLES) ; les autres par nom */
  const familles = useMemo(
    () =>
      [...FAMILLES, AUTRES]
        .map((f) => ({ f, liste: f.dossiers.length ? f.dossiers.map((d) => skills.find((s) => s.dossier === d)).filter((s): s is Skill => !!s) : skills.filter((s) => familleDe(s) === f) }))
        .filter((g) => g.liste.length),
    [skills],
  );
  const choisie = familles.find((g) => g.f.cle === famille)?.f ?? null;
  const cherche = normaliser(q.trim());
  const groupes = familles
    .filter((g) => !choisie || g.f === choisie)
    .map((g) => ({ ...g, liste: cherche ? g.liste.filter((s) => normaliser(`${s.nom} ${s.phrase} ${s.corps}`).includes(cherche)) : g.liste }))
    .filter((g) => g.liste.length);
  const visibles = groupes.reduce((t, g) => t + g.liste.length, 0);
  const quotidien = AU_QUOTIDIEN.map((d) => skills.find((s) => s.dossier === d)).filter((s): s is Skill => !!s);
  const ouvrir = (s: Skill) => naviguer(`${ICI}/${s.dossier}`);

  const ligne = (s: Skill) => (
    <li key={s.dossier} className="ld-ligne">
      <button type="button" className="ld-ligne-ouvrir" aria-label={`Ouvrir le skill ${s.nom}`} onClick={() => ouvrir(s)} />
      <IconeDocument />
      <span className="ld-ligne-titre">/{s.nom}</span>
      <span className="ld-ligne-apercu">{lirePhrase(s.phrase).resume || s.phrase}</span>
      <span className="ld-ligne-meta">
        {cherche && !choisie ? <span>{familleDe(s).court}</span> : null}
        <span>{minutes(s)} min</span>
      </span>
    </li>
  );

  return (
    <div className="lin ld">
      <h1 className="v2-sr">Skills de Claude</h1>
      <header className="lin-tete">
        <nav className="lin-fil" aria-label="Fil d'Ariane">
          <span className="lin-fil-ici lin-fil-projet" aria-current="page">
            <IconeDocument />
            Skills de Claude
          </span>
        </nav>
      </header>

      <div className="lin-outils">
        <nav className="lin-onglets" aria-label="Familles de skills">
          <Link
            href={ICI}
            className="v2-btn v2-btn--petit"
            data-actif={!choisie ? "" : undefined}
            aria-current={!choisie ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              setFamille("tous");
            }}
          >
            Tous
            <span className="ld-compte">{skills.length}</span>
          </Link>
          {familles.map((g) => (
            <Link
              key={g.f.cle}
              href={ICI}
              className="v2-btn v2-btn--petit"
              data-actif={choisie === g.f ? "" : undefined}
              aria-current={choisie === g.f ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                setFamille(g.f.cle);
              }}
            >
              {g.f.court}
              <span className="ld-compte">{g.liste.length}</span>
            </Link>
          ))}
        </nav>
        <div className="lin-outils-droite">
          <label className="ld-recherche">
            <Search aria-hidden="true" />
            <input type="search" value={q} placeholder="Rechercher un skill…" aria-label="Rechercher un skill" onChange={(e) => setQ(e.target.value)} />
            {q ? (
              <button type="button" className="ld-recherche-effacer" aria-label="Effacer la recherche" onClick={() => setQ("")}>
                <X aria-hidden="true" />
              </button>
            ) : null}
          </label>
        </div>
      </div>

      <div className="lin-projet">
        <article className="lin-projet-texte">
          <span className="lin-tuile" aria-hidden="true">
            <IconeDocument />
          </span>
          <h2 className="lin-projet-h1">{choisie ? choisie.nom : "Skills de Claude"}</h2>
          <p className="lin-projet-resume">
            {choisie
              ? choisie.resume
              : `Les ${skills.length} instructions qu'on donne à Claude. Chacune commence par sa phrase : c'est elle qui lui dit quand s'en servir. Relues sur ce Mac à chaque ouverture de cette page.`}
          </p>

          {!choisie && !cherche && quotidien.length ? (
            <div className="lin-projet-ligne">
              <span className="lin-projet-etiquette">Essentiels</span>
              <span className="ld-pastilles">
                {quotidien.map((s) => (
                  <span key={s.dossier} className="ld-pastille">
                    <button type="button" className="ld-pastille-ouvrir" aria-label={`Ouvrir le skill ${s.nom}`} onClick={() => ouvrir(s)} />
                    <IconeDocument />
                    <span className="ld-pastille-titre">/{s.nom}</span>
                  </span>
                ))}
              </span>
            </div>
          ) : null}

          {groupes.map((g) => (
            <section key={g.f.cle} aria-label={g.f.nom}>
              <h3 className="lin-projet-h2">
                {g.f.nom}
                <span className="ld-compte">{g.liste.length}</span>
              </h3>
              <ul className="ld-lignes">{g.liste.map(ligne)}</ul>
            </section>
          ))}
          {skills.length === 0 ? <p className="ld-rien">Aucun skill sur ce Mac : ~/.claude/skills est vide.</p> : null}
          {skills.length > 0 && visibles === 0 ? <p className="ld-rien">Aucun skill ne correspond à « {q} ».</p> : null}
        </article>
      </div>
    </div>
  );
}

/* ——— un skill, ouvert comme un document ——— */
function DocumentSkill({ s }: { s: Skill }) {
  const f = familleDe(s);
  const { resume, quand } = useMemo(() => lirePhrase(s.phrase), [s.phrase]);
  const corps = useMemo(() => blocs(s.corps), [s.corps]);
  const lignes = s.corps.split("\n").length;
  const [infos, setInfos] = useState(false);
  const [copie, setCopie] = useState(false);
  const refInfos = useRef<HTMLDivElement>(null);

  /* le texte : la phrase en citation, ce qui le déclenche, puis les instructions */
  const tout: Bloc[] = [
    ...(resume ? [{ genre: "quote" as const, texte: resume }] : []),
    ...(quand.length
      ? [
          { genre: "h2" as const, texte: "Quand Claude s'en sert" },
          ...quand.flatMap((q): Bloc[] => [...(q.intro ? [{ genre: "p" as const, texte: q.intro }] : []), { genre: "ul" as const, items: q.items }]),
        ]
      : []),
    ...corps,
  ];
  const titres = tout
    .map((b, i) => (b.genre === "h2" || b.genre === "h3" ? { niveau: b.genre === "h2" ? 2 : 3, texte: b.texte, i } : null))
    .filter((t): t is { niveau: number; texte: string; i: number } => !!t);
  /* au-delà de 24 titres, le plan ne garde que les grands */
  const plan = titres.length > 24 ? titres.filter((t) => t.niveau === 2) : titres;

  useEffect(() => {
    if (!infos) return;
    const clic = (e: MouseEvent) => {
      if (refInfos.current && !refInfos.current.contains(e.target as Node)) setInfos(false);
    };
    document.addEventListener("mousedown", clic);
    return () => document.removeEventListener("mousedown", clic);
  }, [infos]);
  /* Échap ferme le document, comme une note */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement | null;
      if (e.key !== "Escape" || (cible && /^(INPUT|TEXTAREA|SELECT)$/.test(cible.tagName))) return;
      if (infos) setInfos(false);
      else naviguer(ICI);
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [infos]);

  const copier = async () => {
    const texte = `/${s.nom}`;
    try {
      await navigator.clipboard.writeText(texte);
    } catch {
      const zone = document.createElement("textarea");
      zone.value = texte;
      document.body.appendChild(zone);
      zone.select();
      document.execCommand("copy");
      zone.remove();
    }
    setCopie(true);
    window.setTimeout(() => setCopie(false), 1600);
  };
  const allerAuTitre = (i: number) => document.getElementById(`ld-titre-${i}`)?.scrollIntoView({ block: "start", behavior: "smooth" });

  return (
    <div className="lin ld">
      <h1 className="v2-sr">/{s.nom}</h1>
      <header className="lin-tete">
        <nav className="lin-fil" aria-label="Fil d'Ariane">
          <Link href={ICI} className="lin-fil-equipe">
            <IconeDocument />
            Skills de Claude
          </Link>
          <span className="lin-fil-sep" aria-hidden="true">
            ›
          </span>
          <span className="lin-fil-ici lin-fil-projet" aria-current="page">
            <IconeDocument />/{s.nom}
          </span>
        </nav>
        <div className="lin-tete-ronds">
          {s.maj ? (
            <div className="lin-ancre" ref={refInfos}>
              <button type="button" className="ld-edite" aria-haspopup="dialog" aria-expanded={infos} onClick={() => setInfos((v) => !v)}>
                <SlidersHorizontal aria-hidden="true" />
                Modifié le {dateCourte(s.maj)}
              </button>
              {infos ? (
                <div className="ld-infos" role="dialog" aria-label="Le fichier du skill">
                  <div className="ld-infos-ligne">
                    <span className="ld-infos-etiquette">Commande</span>
                    <span className="ld-infos-qui">/{s.nom}</span>
                  </div>
                  <div className="ld-infos-ligne">
                    <span className="ld-infos-etiquette">Famille</span>
                    <span className="ld-infos-qui">{f.nom}</span>
                  </div>
                  <div className="ld-infos-ligne">
                    <span className="ld-infos-etiquette">Dossier</span>
                    <span className="ld-infos-qui" title={`${s.chemin ?? `~/.claude/skills/${s.dossier}`}/SKILL.md`}>
                      {s.lieu ?? s.chemin ?? `~/.claude/skills/${s.dossier}`}
                    </span>
                  </div>
                  <div className="ld-infos-ligne">
                    <span className="ld-infos-etiquette">Longueur</span>
                    <span className="ld-infos-qui">{lignes} lignes</span>
                    <span className="ld-infos-date">{minutes(s)} min</span>
                  </div>
                  <div className="ld-infos-ligne">
                    <span className="ld-infos-etiquette">Modifié</span>
                    <span className="ld-infos-qui">SKILL.md</span>
                    <span className="ld-infos-date">{dateHeure(s.maj)}</span>
                  </div>
                  <div className="ld-infos-pied">
                    <button type="button" onClick={() => setInfos(false)}>
                      <History aria-hidden="true" />
                      Dernière modification le {dateLongue(s.maj)}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
          <Rond libelle={copie ? "Commande copiée" : `Copier /${s.nom}`} presse={copie} onClick={copier} icone={copie ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />} />
          <Rond libelle="Fermer" onClick={() => naviguer(ICI)} icone={<X aria-hidden="true" />} />
        </div>
      </header>

      {plan.length ? (
        <div className="ld-plan">
          <div className="ld-plan-tirets" aria-hidden="true">
            {plan.map((t) => (
              <span key={t.i} className="ld-plan-tiret" data-niveau={t.niveau} />
            ))}
          </div>
          <nav className="ld-plan-volet" aria-label="Plan">
            {plan.map((t) => (
              <button key={t.i} type="button" data-niveau={t.niveau} onClick={() => allerAuTitre(t.i)}>
                {t.texte}
              </button>
            ))}
          </nav>
        </div>
      ) : null}

      <div className="ld-doc">
        <div className="ld-doc-colonne">
          <div className="ld-doc-haut">
            <span className="ld-doc-icone" aria-hidden="true">
              <IconeDocument />
            </span>
          </div>
          <h2 className="ld-titre">/{s.nom}</h2>
          <div className="ld-props">
            <button type="button" className="ld-pastille" onClick={() => naviguer(ICI)} title="Revenir à la liste des skills">
              <Folder aria-hidden="true" />
              <span className="ld-pastille-titre">{f.nom}</span>
            </button>
            <span className="ld-pastille">
              <Clock aria-hidden="true" />
              <span className="ld-pastille-titre">{minutes(s)} min de lecture</span>
            </span>
          </div>
          <div className="ld-corps">
            <div className="ld-rendu">
              {tout.map((b, i) =>
                b.genre === "ul" ? (
                  <ul key={i}>
                    {b.items.map((it, j) => (
                      <li key={j}>{it || " "}</li>
                    ))}
                  </ul>
                ) : b.genre === "h2" ? (
                  <h2 key={i} id={`ld-titre-${i}`}>
                    {b.texte}
                  </h2>
                ) : b.genre === "h3" ? (
                  <h3 key={i} id={`ld-titre-${i}`}>
                    {b.texte}
                  </h3>
                ) : b.genre === "quote" ? (
                  <blockquote key={i}>
                    <p>{b.texte}</p>
                  </blockquote>
                ) : (
                  <p key={i}>{b.texte}</p>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— un lien vers un skill qui n'est plus sur ce Mac ——— */
function Absent({ dossier }: { dossier: string }) {
  return (
    <div className="lin ld">
      <h1 className="v2-sr">Skill introuvable</h1>
      <header className="lin-tete">
        <nav className="lin-fil" aria-label="Fil d'Ariane">
          <Link href={ICI} className="lin-fil-equipe">
            <IconeDocument />
            Skills de Claude
          </Link>
        </nav>
      </header>
      <div className="lin-projet">
        <article className="lin-projet-texte">
          <h2 className="lin-projet-h1">Ce skill n'est plus sur ce Mac</h2>
          <p className="lin-projet-resume">Aucun skill « {dossier} » sur ce Mac : ni dans ~/.claude/skills, ni dans ceux du compte Claude.</p>
          <p className="ld-rien">
            <Link href={ICI} className="v2-lien-souligne">
              Revenir aux skills
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
}
