/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/HerosOffre.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 1 · les deux cartes de prix (22/12/2026)

   Repris d'AetherFlow (modèle acheté par Teo, 21st.dev), section
   « Simple Pricing That Grows With Your Team ». Même ossature : deux
   grandes cartes blanches côte à côte ; dans chacune, en haut, un panneau
   teinté (nom, phrase, prix, bouton), et dessous la liste des points ; une
   lueur derrière les deux. Écarts voulus :
   · le prix devient un MOT (« Un forfait », « Prix fixe ») : aucun montant
     public depuis le 07/12 ;
   · pas de « Most popular » : ce sont les deux choses qu'on paie, pas deux
     formules à choisir ;
   · le violet et le rose deviennent les bleus de la charte (« la couleur »,
     charte.css), clairs sur les deux cartes, un ton plus soutenus sur le
     forfait (Teo, 23/12) ; les boutons noirs en pilule deviennent le
     bouton blanc d'Omega, les coches des pictogrammes (Folio) ;
   · le titre reste à gauche, comme sur toutes nos pages.
   La version du 21/12 (bascule entre deux cartes) est dans l'historique git.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { type ComponentType } from "react";
import {
  CalendarCheck,
  Database,
  Download,
  FolderOpen,
  Gauge,
  LayoutGrid,
  Link2,
  MapPin,
  ShieldCheck,
  Sparkles,
  SquareCheck,
  Users,
  type LucideProps,
} from "lucide-react";
import Pastille from "@/components/charte/Pastille";
import Bouton from "@/components/charte/Bouton";
import { BOUTON, HEROS, OFFRES, RESERVER } from "@/components/en/tarifs/textes";

const ICONES: Record<string, ComponentType<LucideProps>> = {
  utilisateurs: Users,
  modules: LayoutGrid,
  ia: Sparkles,
  lieu: MapPin,
  bouclier: ShieldCheck,
  dossier: FolderOpen,
  trace: SquareCheck,
  export: Download,
  lien: Link2,
  seuil: Gauge,
  test: Database,
  calendrier: CalendarCheck,
};

export default function HerosOffre() {
  return (
    <div className="tf-heros">
      <header className="tf-heros-tete">
        <div>
          <Pastille>{HEROS.pastille}</Pastille>
          <h1 className="ch-titre ch-titre--page">
            {HEROS.titre}
            <br />
            <span>{HEROS.suite}</span>
          </h1>
        </div>
        <div>
          <p className="ch-chapo">{HEROS.chapo}</p>
          <p className="tf-heros-note">
            {HEROS.note}{" "}
            <Link href={HEROS.lienNote.href} className="ch-lien">
              {HEROS.lienNote.texte}
            </Link>
          </p>
        </div>
      </header>

      <div className="tf-prix">
        <span className="ch-lueur tf-prix-lueur" aria-hidden="true" />
        {OFFRES.map((o) => (
          <article key={o.cle} className="tf-prix-carte">
            <div className={`tf-prix-panneau ch-teinte ${o.lien ? "" : "tf-prix-panneau--forfait"}`}>
              <h2>{o.nom}</h2>
              <p>{o.description}</p>
              <p className="tf-prix-mot">
                <strong>{o.mot}</strong> <span>{o.precision}</span>
              </p>
              {o.lien ? (
                <Bouton href={o.lien.href} icone="chevron" plein>
                  {o.lien.texte}
                </Bouton>
              ) : (
                <Bouton href={RESERVER} icone="calendrier" plein>
                  {BOUTON}
                </Bouton>
              )}
            </div>
            <ul>
              {o.points.map((p, i) => {
                const Ic = ICONES[p.icone] ?? SquareCheck;
                return (
                  <li key={p.texte}>
                    <span className="ch-picto" data-ton={i % 6} aria-hidden="true">
                      <Ic className="size-4" strokeWidth={1.9} />
                    </span>
                    {p.texte}
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
