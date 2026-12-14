"use client";

/* 14/12/2026 — le lien vers l'autre langue (omegaai.fr ↔ omegaai.fr/en).
   Il mène à la même page dans l'autre langue quand elle existe, sinon à
   l'accueil (lib/langues.ts). Ce fichier n'est pas recopié par
   outils/en/traduire.mjs (outils/en/ignorer.json) : il sert aux deux
   versions et choisit son libellé d'après l'adresse. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { estAnglais, versAnglais, versFrancais } from "@/lib/langues";

export default function LienLangue({ className }: { className?: string }) {
  const chemin = usePathname() ?? "/";
  const en = estAnglais(chemin);
  return (
    <Link
      href={en ? versFrancais(chemin) : versAnglais(chemin)}
      hrefLang={en ? "fr" : "en"}
      lang={en ? "fr" : "en"}
      className={className}
    >
      {en ? "Français" : "English"}
    </Link>
  );
}
