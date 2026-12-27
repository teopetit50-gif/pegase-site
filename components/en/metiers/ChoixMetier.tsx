"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/metiers/ChoixMetier.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   Le choix du métier : un champ fermé, une liste avec recherche (26/12/2026)

   Teo : « ça fait trop de modules à défiler, sur téléphone et même sur Mac ;
   si demain il y en a 15, c'est trop long ». Une carte ou un onglet par
   métier allongeait la page à chaque ajout. Ici la page garde la même
   hauteur : la liste s'ouvre par-dessus, haute de cinq lignes et demie, et
   défile dedans. Dessin repris de deux composants de 21st.dev : le champ
   (Combobox, halaska-studio) et la liste à aperçu unique (Interactive List
   Preview, hyperiux).

   Un vrai <details> : il s'ouvre sans JavaScript, et les liens vers les pages
   des métiers restent dans le HTML. Les métiers arrivent en propriétés :
   importer textes.ts ici enverrait toutes les pages au navigateur.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown, Search } from "lucide-react";
import { Scene } from "@/components/charte/Cartes";

export type MetierChoix = { slug: string; choix: string; mots: string };
export type MetierApercu = MetierChoix & {
  texte: string;
  fiche: { titre: string; lignes: { nom: string; montant: string }[] };
};
type TextesChamp = { titre: string; invite: string; chercher: string; vide: string; appel: { href: string; texte: string } };

/** « Hôtels » et « hotel » se valent : sans accent, sans majuscule, sans pluriel. */
const plat = (t: string) =>
  t.normalize("NFD").replace(/\p{M}/gu, "").replace(/œ/gi, "oe").replace(/’/g, "'").toLowerCase();
const mots = (t: string) => plat(t).split(/\s+/).filter(Boolean).map((m) => (m.length > 3 ? m.replace(/[sx]$/, "") : m));

export function ChampMetier({
  metiers,
  actuel,
  textes,
  titreCache = false,
  surVue,
}: {
  metiers: MetierChoix[];
  actuel?: string;
  textes: TextesChamp;
  /** le titre de la section le dit déjà : il ne reste que pour les lecteurs d'écran */
  titreCache?: boolean;
  /** le métier survolé ou atteint au clavier */
  surVue?: (slug: string) => void;
}) {
  const id = useId();
  const boite = useRef<HTMLDetailsElement>(null);
  const recherche = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");

  const cherches = mots(q);
  const trouves = metiers.filter((m) => {
    const texte = plat(`${m.choix} ${m.mots}`);
    return cherches.every((c) => texte.includes(c));
  });
  const choisi = metiers.find((m) => m.slug === actuel);

  const fermer = () => {
    if (boite.current) boite.current.open = false;
  };

  useEffect(() => {
    const dehors = (e: PointerEvent) => {
      if (boite.current?.open && !boite.current.contains(e.target as Node)) boite.current.open = false;
    };
    document.addEventListener("pointerdown", dehors);
    return () => document.removeEventListener("pointerdown", dehors);
  }, []);

  const auChangement = () => {
    const d = boite.current;
    if (!d) return;
    if (!d.open) {
      setQ("");
      return;
    }
    /* le clavier d'un téléphone couvrirait la liste : on n'y entre pas d'office */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) recherche.current?.focus({ preventScroll: true });
    /* la liste sort de l'écran : on remonte juste ce qu'il faut */
    const bas = d.querySelector(".m-choix-panneau")!.getBoundingClientRect().bottom + 16 - window.innerHeight;
    const haut = d.getBoundingClientRect().top - 88;
    if (bas > 0 && haut > 0) window.scrollBy({ top: Math.min(bas, haut) });
  };

  const auClavier = (e: KeyboardEvent<HTMLDetailsElement>) => {
    const d = boite.current;
    if (!d?.open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      fermer();
      d.querySelector("summary")?.focus();
      return;
    }
    const liens = Array.from(d.querySelectorAll<HTMLAnchorElement>(".m-choix-liste a"));
    if (e.key === "Enter" && e.target === recherche.current) {
      e.preventDefault();
      if (q.trim()) liens[0]?.click();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const i = liens.indexOf(document.activeElement as HTMLAnchorElement) + (e.key === "ArrowDown" ? 1 : -1);
    if (i < 0) recherche.current?.focus();
    else liens[Math.min(i, liens.length - 1)]?.focus();
  };

  return (
    <div className="m-champ">
      <p className={titreCache ? "m-champ-titre sr-only" : "m-champ-titre"} id={`${id}-titre`}>
        {textes.titre}
      </p>
      <details
        ref={boite}
        className="m-choix"
        onToggle={auChangement}
        onKeyDown={auClavier}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) fermer();
        }}
      >
        <summary aria-labelledby={`${id}-titre ${id}-valeur`}>
          <span id={`${id}-valeur`} data-vide={choisi ? undefined : ""}>
            {choisi?.choix ?? textes.invite.replace("{n}", String(metiers.length))}
          </span>
          <ChevronDown aria-hidden="true" size={18} strokeWidth={1.75} />
        </summary>
        <div className="m-choix-panneau">
          <label className="m-choix-recherche">
            <Search aria-hidden="true" size={16} strokeWidth={1.75} />
            <input
              ref={recherche}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={textes.chercher}
              aria-label={textes.chercher}
              autoComplete="off"
              enterKeyHint="go"
            />
          </label>
          <nav aria-label={textes.titre} hidden={!trouves.length}>
            {/* data-lenis-prevent : la molette défile la liste, pas la page */}
            <ul className="m-choix-liste" data-lenis-prevent>
              {trouves.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/en/metiers/${m.slug}`}
                    aria-current={m.slug === actuel ? "page" : undefined}
                    onClick={fermer}
                    onMouseEnter={() => surVue?.(m.slug)}
                    onFocus={() => surVue?.(m.slug)}
                  >
                    {m.choix}
                    {m.slug === actuel && <Check aria-hidden="true" size={16} strokeWidth={2} />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div role="status">
            {!trouves.length && (
              <p className="m-choix-vide">
                {textes.vide}{" "}
                <Link href={textes.appel.href} className="ch-lien">
                  {textes.appel.texte}
                </Link>
              </p>
            )}
          </div>
        </div>
      </details>
    </div>
  );
}

/* /metiers : le champ à gauche, un seul aperçu à droite, qui suit la ligne
   survolée. Sous 1024 px l'aperçu s'efface : le doigt va droit à la page. */
export function ChoisirMetier({
  metiers,
  textes,
  lien,
  children,
}: {
  metiers: MetierApercu[];
  textes: TextesChamp;
  lien: string;
  children: ReactNode;
}) {
  const [vu, setVu] = useState(metiers[0].slug);
  const m = metiers.find((x) => x.slug === vu) ?? metiers[0];
  return (
    <div className="m-choisir">
      <div className="m-choisir-gauche">
        {children}
        <div className="m-selecteur">
          <ChampMetier metiers={metiers} textes={textes} titreCache surVue={setVu} />
        </div>
      </div>
      <div className="m-choisir-droite" data-apparitions="bloc">
        <Scene className="m-apercu">
          <div className="m-apercu-fiche" key={m.slug}>
            <p>{m.fiche.titre}</p>
            <ul>
              {m.fiche.lignes.map((r) => (
                <li key={r.nom}>
                  <span>{r.nom}</span>
                  <span>{r.montant}</span>
                </li>
              ))}
            </ul>
          </div>
        </Scene>
        <div className="m-apercu-texte">
          <h3>{m.choix}</h3>
          <p>{m.texte}</p>
          <Link href={`/en/metiers/${m.slug}`} className="ch-lien">
            {lien}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
