/* eslint-disable @typescript-eslint/no-explicit-any -- les skills sont lus par le pont du Mac, sans types : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Réglages › Skills de Claude (#/reglages/skills[/<dossier>]),
   sur la DA de la référence (efferd.com/view/dashboard-12, deuxième passe
   du 13/12/2026).

   La lecture est celle de la page d'avant (../../lin/SkillsClaude.tsx),
   recopiée telle quelle : les skills relus sur le Mac à chaque ouverture
   (relais « omegaSkills » de l'app Mac, photo skills.js sinon), les
   familles, les essentiels, la recherche sur le nom, la phrase et les
   instructions, la phrase rangée (ce qu'il fait, ce qui le déclenche), le
   markdown rendu en blocs. Le dessin prend les pièces de la référence :
   les onglets « line » pour les familles, une carte et son tableau par
   famille, le fil d'Ariane, le Popover pour le fichier du skill, une
   carte « Plan » collée au bord sur grand écran (un menu « Plan » en
   dessous de 1024 px).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Copy, FileText, ListTree, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button as BoutonAria, Dialog, DialogTrigger, Popover } from 'react-aria-components';
import { lesPlusRecents, versSkill } from '../../../lib/skills-lecture.js';
import { Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, Recherche, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, classesBouton, cx, useLg } from '../ui';
import { FilAriane, I, OngletsLigne, Page, Proprietes, Tableau, Vide } from '../blocs';
import { Deroulant } from '../menus';
import Link, { naviguer } from '../../lien';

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


/* l'onglet et la recherche restent quand on revient d'un skill */
const memoire = { famille: 'tous', q: '' };
const GRILLE = { gridTemplateColumns: 'minmax(0,1fr) minmax(0,2.4fr) 5rem' };
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

export function SkillsEfferd({ nom }: { nom?: string | null }) {
  const skills = useSkills();
  if (nom) {
    const s = skills.find((x) => x.dossier === nom);
    return s ? <DocumentSkill key={s.dossier} s={s} /> : <Absent dossier={nom} />;
  }
  return <ListeSkills skills={skills} />;
}
export default SkillsEfferd;

/* ——— la liste : une carte pour les familles et la recherche, puis une carte et son tableau par famille ——— */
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
  const lien = (s: Skill) => `${ICI}/${s.dossier}`;

  const ligne = (s: Skill) => {
    const resume = lirePhrase(s.phrase).resume || s.phrase;
    return (
      <div key={s.dossier} className={TABLEAU_RANGEE} role="row">
        <div className={TABLEAU_PILE}>
          <Link href={lien(s)} aria-label={`Ouvrir le skill ${s.nom}`} className="flex min-w-0 items-start gap-3">
            <FileText {...I} className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate font-medium">/{s.nom}</span>
              <span className="line-clamp-2 text-muted-foreground text-xs">{resume}</span>
            </span>
          </Link>
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-muted-foreground">Lecture</span>
            <span className="tabular-nums">{minutes(s)} min</span>
          </div>
        </div>
        <div className={TABLEAU_LIGNE} style={GRILLE}>
          <span role="rowheader" className="flex min-w-0 items-center gap-2">
            <FileText {...I} className="size-4 shrink-0 text-muted-foreground" />
            <Link href={lien(s)} aria-label={`Ouvrir le skill ${s.nom}`} className="truncate font-medium underline-offset-4 hover:underline">
              /{s.nom}
            </Link>
          </span>
          <span role="cell" className="min-w-0 truncate text-muted-foreground" title={resume}>
            {resume}
          </span>
          <span role="cell" className="text-muted-foreground tabular-nums">
            {minutes(s)} min
          </span>
        </div>
      </div>
    );
  };

  return (
    <Page titre="Skills de Claude">
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              {choisie ? choisie.nom : 'Skills de Claude'}
              <Indice
                libelle="À propos : Skills de Claude"
                texte={`Les ${skills.length} instructions qu'on donne à Claude. Chacune commence par sa phrase : c'est elle qui lui dit quand s'en servir. Relues sur ce Mac à chaque ouverture de cette page.`}
              />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">
              {choisie ? choisie.resume : `${pluriel(visibles, 'skill')}${cherche ? ` sur ${skills.length}` : ''}, chacun avec sa phrase : c'est elle qui dit à Claude quand s'en servir.`}
            </span>
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3">
          <OngletsLigne
            libelle="Familles de skills"
            actif={choisie ? choisie.cle : 'tous'}
            onglets={[{ cle: 'tous', libelle: 'Tous', compte: skills.length, faire: () => setFamille('tous') }, ...familles.map((g) => ({ cle: g.f.cle, libelle: g.f.court, compte: g.liste.length, faire: () => setFamille(g.f.cle) }))]}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Recherche valeur={q} changer={setQ} libelle="Rechercher un skill" indication="Rechercher un skill…" className="max-w-xs" />
            {q ? (
              <Bouton variante="ghost" taille="default" className="text-muted-foreground" onClick={() => setQ('')}>
                Effacer la recherche
                <X {...I} data-icon="inline-end" />
              </Bouton>
            ) : null}
          </div>
          {!choisie && !cherche && quotidien.length ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-muted-foreground text-xs">Essentiels</span>
              {quotidien.map((s) => (
                <Bouton key={s.dossier} variante="outline" taille="xs" href={lien(s)} aria-label={`Ouvrir le skill ${s.nom}`}>
                  <FileText {...I} data-icon="inline-start" />/{s.nom}
                </Bouton>
              ))}
            </div>
          ) : null}
          {skills.length === 0 ? (
            <Vide icone={<FileText {...I} />} titre="Aucun skill sur ce Mac">
              ~/.claude/skills est vide.
            </Vide>
          ) : visibles === 0 ? (
            <Vide
              icone={<Search {...I} />}
              titre={`Aucun skill ne correspond à « ${q} ».`}
              action={
                <Bouton variante="outline" taille="sm" onClick={() => setQ('')}>
                  Effacer la recherche
                </Bouton>
              }
            />
          ) : null}
        </CarteContenu>
      </Carte>

      {groupes.map((g) => (
        <Carte key={g.f.cle} className="min-w-0 shrink-0">
          <CarteEntete>
            <div className="flex min-w-0 flex-col gap-1">
              <CarteTitre>
                {g.f.nom}
                <span className="tabular-nums">{g.liste.length}</span>
              </CarteTitre>
              <span className="text-muted-foreground text-xs">{g.f.resume}</span>
            </div>
          </CarteEntete>
          <CarteContenu className="px-2">
            <Tableau libelle={g.f.nom} grille={GRILLE} colonnes={['Skill', 'Ce qu’il fait', 'Lecture']}>
              {g.liste.map(ligne)}
            </Tableau>
          </CarteContenu>
        </Carte>
      ))}
    </Page>
  );
}

/* ——— le fichier du skill : le Popover de la référence, ouvert par « Modifié le … » ——— */
function FichierSkill({ s, famille, lignes }: { s: Skill & { maj: string }; famille: Famille; lignes: number }) {
  const lieu = s.lieu ?? s.chemin ?? `~/.claude/skills/${s.dossier}`;
  return (
    <DialogTrigger>
      <BoutonAria data-slot="button" data-variant="outline" data-size="xs" className={classesBouton('outline', 'xs')}>
        <SlidersHorizontal {...I} data-icon="inline-start" />
        Modifié le {dateCourte(s.maj)}
      </BoutonAria>
      <Popover placement="bottom end" offset={4} className="efd cn-popover-content z-50 flex w-80 flex-col outline-none">
        <Dialog aria-label="Le fichier du skill" className="flex flex-col gap-4 outline-none">
          <div data-slot="popover-header" className="cn-popover-header">
            <span data-slot="popover-title" className="cn-popover-title">
              Le fichier du skill
            </span>
            <span data-slot="popover-description" className="cn-popover-description">
              Dernière modification le {dateLongue(s.maj)}
            </span>
          </div>
          <Proprietes
            lignes={[
              ['Commande', `/${s.nom}`],
              ['Famille', famille.nom],
              [
                'Dossier',
                <span key="d" className="break-all" title={`${s.chemin ?? `~/.claude/skills/${s.dossier}`}/SKILL.md`}>
                  {lieu}
                </span>,
              ],
              ['Longueur', `${lignes} lignes · ${minutes(s)} min`],
              ['Modifié', `SKILL.md · ${dateHeure(s.maj)}`],
            ]}
          />
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

/* ——— un skill, ouvert comme un document ——— */
function DocumentSkill({ s }: { s: Skill }) {
  const f = familleDe(s);
  const lg = useLg();
  const { resume, quand } = useMemo(() => lirePhrase(s.phrase), [s.phrase]);
  const corps = useMemo(() => blocs(s.corps), [s.corps]);
  const lignes = s.corps.split('\n').length;
  const [copie, setCopie] = useState(false);

  /* le texte : la phrase en citation, ce qui le déclenche, puis les instructions */
  const tout: Bloc[] = [
    ...(resume ? [{ genre: 'quote' as const, texte: resume }] : []),
    ...(quand.length
      ? [
          { genre: 'h2' as const, texte: "Quand Claude s'en sert" },
          ...quand.flatMap((q): Bloc[] => [...(q.intro ? [{ genre: 'p' as const, texte: q.intro }] : []), { genre: 'ul' as const, items: q.items }]),
        ]
      : []),
    ...corps,
  ];
  const titres = tout
    .map((b, i) => (b.genre === 'h2' || b.genre === 'h3' ? { niveau: b.genre === 'h2' ? 2 : 3, texte: b.texte, i } : null))
    .filter((t): t is { niveau: number; texte: string; i: number } => !!t);
  /* au-delà de 24 titres, le plan ne garde que les grands */
  const plan = titres.length > 24 ? titres.filter((t) => t.niveau === 2) : titres;

  /* Échap ferme le document, comme une note (un menu ou le fichier ouverts se ferment d'abord : ils gardent la touche) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement | null;
      if (e.key !== 'Escape' || e.defaultPrevented || (cible && /^(INPUT|TEXTAREA|SELECT)$/.test(cible.tagName))) return;
      if (document.querySelector('[data-slot=dialog-content], .cn-popover-content, [role=menu]')) return;
      naviguer(ICI);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);

  const copier = async () => {
    const texte = `/${s.nom}`;
    try {
      await navigator.clipboard.writeText(texte);
    } catch {
      const zone = document.createElement('textarea');
      zone.value = texte;
      document.body.appendChild(zone);
      zone.select();
      document.execCommand('copy');
      zone.remove();
    }
    setCopie(true);
    window.setTimeout(() => setCopie(false), 1600);
  };
  const allerAuTitre = (i: number) => document.getElementById(`skill-titre-${i}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });

  return (
    <Page titre={`/${s.nom}`}>
      <header className="flex shrink-0 flex-wrap items-center gap-2">
        <FilAriane elements={[{ texte: 'Skills de Claude', href: ICI }, { texte: `/${s.nom}` }]} />
        <span className="flex-1" />
        {!lg && plan.length ? (
          <Deroulant
            libelle="Plan"
            taille="xs"
            placement="bottom end"
            declencheur={
              <>
                <ListTree {...I} data-icon="inline-start" />
                Plan
                <ChevronDown {...I} data-icon="inline-end" />
              </>
            }
            sections={[{ id: 'plan', elements: plan.map((t) => ({ id: String(t.i), texte: t.texte, faire: () => allerAuTitre(t.i) })) }]}
          />
        ) : null}
        {s.maj ? <FichierSkill s={s as Skill & { maj: string }} famille={f} lignes={lignes} /> : null}
        <Bouton variante="outline" taille="xs" aria-pressed={copie} title={`Copier la commande /${s.nom}`} onClick={() => void copier()}>
          {copie ? <Check {...I} data-icon="inline-start" /> : <Copy {...I} data-icon="inline-start" />}
          {copie ? 'Commande copiée' : `Copier /${s.nom}`}
        </Bouton>
        <Bouton variante="ghost" taille="icon-sm" className="text-muted-foreground" href={ICI} aria-label="Fermer" title="Fermer">
          <X {...I} />
        </Bouton>
      </header>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Carte className="min-w-0 lg:col-span-2">
          <CarteEntete>
            <div className="flex min-w-0 flex-col gap-1">
              <CarteTitre>Les instructions</CarteTitre>
              <span className="text-muted-foreground text-xs">
                <Link href={ICI} className="underline-offset-4 hover:underline" title="Revenir à la liste des skills">
                  {f.nom}
                </Link>{' '}
                · {minutes(s)} min de lecture
              </span>
            </div>
          </CarteEntete>
          <CarteContenu className="flex flex-col gap-3 text-sm leading-relaxed">
            {tout.map((b, i) =>
              b.genre === 'ul' ? (
                <ul key={i} className="flex list-disc flex-col gap-1 ps-5">
                  {b.items.map((it, j) => (
                    <li key={j}>{it || ' '}</li>
                  ))}
                </ul>
              ) : b.genre === 'h2' ? (
                <h2 key={i} id={`skill-titre-${i}`} className="scroll-mt-8 pt-2 font-medium text-base">
                  {b.texte}
                </h2>
              ) : b.genre === 'h3' ? (
                <h3 key={i} id={`skill-titre-${i}`} className="scroll-mt-8 font-medium">
                  {b.texte}
                </h3>
              ) : b.genre === 'quote' ? (
                <blockquote key={i} className="border-l-2 ps-3 text-muted-foreground">
                  <p>{b.texte}</p>
                </blockquote>
              ) : (
                <p key={i}>{b.texte}</p>
              ),
            )}
          </CarteContenu>
        </Carte>
        {lg && plan.length ? (
          <aside aria-label="Plan du skill" className="sticky top-0 flex min-w-0 flex-col gap-4">
            <Carte>
              <CarteEntete>
                <CarteTitre>Plan</CarteTitre>
              </CarteEntete>
              <CarteContenu className="px-2">
                <nav aria-label="Plan" className="flex flex-col overflow-y-auto" style={{ maxHeight: 'calc(100vh - 12rem)' }}>
                  {plan.map((t) => (
                    <button
                      key={t.i}
                      type="button"
                      data-niveau={t.niveau}
                      className={cx('w-full truncate rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted/50', t.niveau === 3 && 'ps-5 text-muted-foreground')}
                      onClick={() => allerAuTitre(t.i)}
                    >
                      {t.texte}
                    </button>
                  ))}
                </nav>
              </CarteContenu>
            </Carte>
          </aside>
        ) : null}
      </div>
    </Page>
  );
}

/* ——— un lien vers un skill qui n'est plus sur ce Mac ——— */
function Absent({ dossier }: { dossier: string }) {
  return (
    <Page titre="Skill introuvable">
      <header className="flex shrink-0 items-center gap-2">
        <FilAriane elements={[{ texte: 'Skills de Claude', href: ICI }, { texte: 'Introuvable' }]} />
      </header>
      <Carte className="min-w-0 shrink-0">
        <CarteContenu>
          <Vide
            icone={<FileText {...I} />}
            titre="Ce skill n'est plus sur ce Mac"
            action={
              <Bouton variante="outline" taille="sm" href={ICI}>
                Revenir aux skills
              </Bouton>
            }
          >
            Aucun skill « {dossier} » sur ce Mac : ni dans ~/.claude/skills, ni dans ceux du compte Claude.
          </Vide>
        </CarteContenu>
      </Carte>
    </Page>
  );
}
