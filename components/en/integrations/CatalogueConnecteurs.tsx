"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/integrations/CatalogueConnecteurs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { ConnecteurAffiche } from "@/lib/en/connecteurs";

/* ══════════════════════════════════════════════════════════════════════
   <CatalogueConnecteurs> — l'annuaire de /integrations (29/11/2026)

   La page répond à une seule question : « est-ce que ça marche avec MON
   outil ? ». À 96 connecteurs, la grille filtrée de <GrilleOutils> ne
   suffit plus (quinze puces sur deux rangées, et aucun moyen de taper un
   nom). D'où le gabarit des annuaires d'intégrations : un champ de
   recherche, les familles en colonne à gauche, la grille à droite.

   RÈGLES TENUES.
   • Par défaut, « Essentiels » : douze cartes, pas quatre-vingt-seize
     (Teo, 07/08 : « 29 cartes ouvertes d'un coup, c'était trop »).
   • LE HTML CONTIENT LES 96. Les cartes hors filtre portent `hidden`
     (display:none, hors de l'arbre d'accessibilité) : noms et phrases
     restent lisibles sans JavaScript, et sans JavaScript les Essentiels
     s'affichent.
   • La recherche porte sur TOUT le catalogue : taper bascule sur « Tous ».
     Choisir une famille vide le champ. Sans résultat, la carte « sur
     mesure » prend la place de la grille (règle de vente du 14/11 : l'outil
     absent se raccorde, chaque support le dit).
   • Les familles sont un groupe radio : flèches, Début, Fin.
   • Aucune carte n'est un lien : elles ne mènent nulle part, donc aucun
     survol qui laisserait croire qu'on peut cliquer.
   • Ce fichier n'importe que des TYPES de lib/connecteurs : la valeur
     tirerait simple-icons dans le bundle client.
   ══════════════════════════════════════════════════════════════════════ */

const normaliser = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export default function CatalogueConnecteurs({
  connecteurs,
  familles,
}: {
  connecteurs: ConnecteurAffiche[];
  familles: readonly string[];
}) {
  /* 0 = Essentiels, 1..n = les familles, n + 1 = Tous */
  const options = [
    {
      libelle: "Essentials",
      nb: connecteurs.filter((c) => c.essentiel).length,
      garde: (c: ConnecteurAffiche) => c.essentiel,
    },
    ...familles.map((f) => ({
      libelle: f,
      nb: connecteurs.filter((c) => c.famille === f).length,
      garde: (c: ConnecteurAffiche) => c.famille === f,
    })),
    { libelle: "All", nb: connecteurs.length, garde: () => true },
  ];
  const TOUS = options.length - 1;

  const [actif, setActif] = useState(0);
  const [requete, setRequete] = useState("");
  const puces = useRef<(HTMLButtonElement | null)[]>([]);

  const q = normaliser(requete);
  const visible = (c: ConnecteurAffiche) =>
    q ? c.cles.includes(q) : options[actif].garde(c);
  const nb = connecteurs.filter(visible).length;

  const choisir = (i: number, focus = true) => {
    setActif(i);
    setRequete("");
    if (focus) puces.current[i]?.focus();
  };

  const clavier = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let cible: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") cible = (i + 1) % options.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      cible = (i - 1 + options.length) % options.length;
    if (e.key === "Home") cible = 0;
    if (e.key === "End") cible = options.length - 1;
    if (cible === null) return;
    e.preventDefault();
    choisir(cible);
  };

  return (
    <div className="it-annuaire">
      {/* ── la colonne de gauche : recherche, puis familles ── */}
      <div className="it-filtres">
        <label className="it-recherche">
          <Search aria-hidden size={17} strokeWidth={1.75} className="it-recherche-loupe" />
          <span className="sr-only">Search for a tool</span>
          <input
            type="search"
            value={requete}
            placeholder="Gmail, Qonto…"
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setRequete(e.target.value);
              if (e.target.value) setActif(TOUS);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setRequete("");
            }}
          />
          {requete && (
            <button
              type="button"
              className="it-recherche-vider"
              aria-label="Clear search"
              onClick={() => setRequete("")}
            >
              <X aria-hidden size={15} strokeWidth={2} />
            </button>
          )}
        </label>

        <div role="radiogroup" aria-label="Tool families" className="it-familles">
          {options.map((o, i) => {
            const coche = i === actif;
            return (
              <button
                key={o.libelle}
                ref={(el) => {
                  puces.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={coche}
                tabIndex={coche ? 0 : -1}
                onClick={() => choisir(i)}
                onKeyDown={(e) => clavier(e, i)}
                className="it-famille"
              >
                <span>{o.libelle}</span>
                <span className="it-famille-nb">{o.nb}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── la grille ── */}
      <div className="it-resultats">
        <p className="it-compte" aria-live="polite">
          {q
            ? `${nb} result${nb > 1 ? "s" : ""} for “ ${requete.trim()} »`
            : `${nb} connecteur${nb > 1 ? "s" : ""}`}
        </p>

        <div className="it-liste-cadre">
          <ul className="it-liste">
            {connecteurs.map((c) => (
              <li key={c.nom} hidden={!visible(c)} className="it-fiche">
                <div className="it-fiche-tete">
                  {/* le nom est juste à côté : le logo est décoratif */}
                  <span className="it-logo" aria-hidden>
                    {c.path ? (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill={`#${c.hex}`}>
                        <path d={c.path} />
                      </svg>
                    ) : (
                      <span className="it-sigle">{c.sigle}</span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="it-nom">{c.nom}</p>
                    <p className="it-fiche-famille">{c.famille}</p>
                  </div>
                </div>
                <p className="it-role">{c.role}</p>
              </li>
            ))}
          </ul>
        </div>

        {nb === 0 && (
          <div className="it-vide">
            <p className="it-vide-titre">
               No tool in the catalog matches “ {requete.trim()} ».
            </p>
            <p className="it-vide-texte">
               If your tool gives access to its data, we connect it on a custom basis. We confirm it during the audit, before any commitment. </p>
            <Link href="/en/reserver-un-audit" className="ch-lien">
               Discuss it during the audit <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
