"use client";

import { useEffect } from "react";

/* 23/12/2026 — quand on passe d'une langue à l'autre sans recharger, le
   gabarit racine n'est pas refait : on change ici la langue de <html>, et on
   remet le français en quittant /en. À la première ouverture, c'est
   lib/langue-page.ts qui la donne. */
export default function LangueHtml() {
  useEffect(() => {
    document.documentElement.lang = "en";
    return () => {
      document.documentElement.lang = "fr";
    };
  }, []);
  return null;
}
