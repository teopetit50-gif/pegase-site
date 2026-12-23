"use client";

import { useEffect } from "react";

/* 23/12/2026 — les pages sous /en déclarent l'anglais sur <html> : le gabarit
   racine, commun aux deux langues, écrit « fr ». En quittant /en, on remet le
   français. Voir aussi outils/en/langue-html.mjs. */
export default function LangueHtml() {
  useEffect(() => {
    document.documentElement.lang = "en";
    return () => {
      document.documentElement.lang = "fr";
    };
  }, []);
  return null;
}
