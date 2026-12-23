import { FORMATS, dateLongue, heure } from "@/lib/mail/confirmation";
import { COURRIEL } from "@/lib/reservation";
import { SECTEURS } from "@/lib/creneaux";

/* ══════════════════════════════════════════════════════════════════════
   Le mail qui prévient Omega d'une nouvelle demande (23/12/2026)

   Teo : « tout doit tomber dans ma boîte mail », par contact@omegaai.fr.
   Jusqu'ici une réservation n'écrivait qu'au client
   (/api/reservation/confirmation) : l'équipe la découvrait en ouvrant la
   base ou l'agenda. Le formulaire de /contact, lui, écrivait déjà à
   contact@omegaai.fr.

   Le destinataire est fixé ici, jamais lu dans la requête. « Répondre »
   écrit au visiteur. Aucune donnée du visiteur dans les journaux : on n'y
   écrit que le résultat de l'envoi.
   ══════════════════════════════════════════════════════════════════════ */

const API_ENVOI = "https://api.resend.com/emails";
const EXPEDITEUR_PAR_DEFAUT = "Omega <bonjour@auth.omegaai.fr>";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type DemandeRecue = {
  id?: string;
  parcours?: string;
  formule?: string;
  prenom?: string;
  nom?: string;
  email?: string;
  entreprise?: string;
  secteur?: string;
  telephone?: string;
  commune?: string;
  message?: string;
  creneauISO?: string;
};

function ligne(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function echapper(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Le corps de /api/reservation (noms d'arguments SQL) → la demande lisible. */
export function depuisCorps(corps: Record<string, unknown>, id?: string): DemandeRecue {
  const t = (cle: string) => (typeof corps[cle] === "string" ? (corps[cle] as string) : undefined);
  return {
    id,
    parcours: t("p_parcours"),
    formule: t("p_formule"),
    prenom: t("p_prenom"),
    nom: t("p_nom"),
    email: t("p_email"),
    entreprise: t("p_entreprise"),
    secteur: t("p_secteur"),
    telephone: t("p_telephone"),
    commune: t("p_commune"),
    message: t("p_message"),
    creneauISO: t("p_creneau_debut"),
  };
}

export function composerInterne(d: DemandeRecue): { sujet: string; texte: string; html: string; repondreA?: string } {
  const qui = `${ligne(d.prenom, 80)} ${ligne(d.nom, 80)}`.trim() || "Sans nom";
  const entreprise = ligne(d.entreprise, 120);
  const email = ligne(d.email, 160).toLowerCase();
  const formule = ligne(d.formule, 40);
  const quand =
    d.creneauISO && !Number.isNaN(Date.parse(d.creneauISO))
      ? `${dateLongue(d.creneauISO)} à ${heure(d.creneauISO)}, heure de Guadeloupe`
      : "";
  const secteur = ligne(d.secteur, 80);
  const intitule = quand ? "Appel réservé" : "Nouvelle demande";

  const champs: [string, string][] = (
    [
      ["Quand", quand || "Pas de créneau choisi"],
      ["Demande", FORMATS[formule] ?? formule],
      ["Nom", qui],
      ["Entreprise", entreprise],
      ["E-mail", email],
      ["Téléphone", ligne(d.telephone, 40)],
      ["Secteur", SECTEURS.find((s) => s.valeur === secteur)?.libelle ?? secteur],
      ["Commune", ligne(d.commune, 120)],
    ] as [string, string][]
  ).filter(([, v]) => v);
  const message = typeof d.message === "string" ? d.message.trim().slice(0, 4000) : "";

  const pied = "Envoyé par omegaai.fr. Répondre à ce message écrit à la personne.";
  const texte = [...champs.map(([k, v]) => `${k} : ${v}`), ...(message ? ["", message] : []), "", pied].join("\n");
  const html =
    `<div style="font-family:-apple-system,Segoe UI,Inter,Roboto,sans-serif;font-size:15px;line-height:1.6;color:#121212">` +
    `<p>${champs.map(([k, v]) => `<strong>${k} :</strong> ${echapper(v)}`).join("<br>")}</p>` +
    (message ? `<p style="white-space:pre-wrap;border-left:3px solid #dcdcda;padding-left:12px">${echapper(message)}</p>` : "") +
    `<p style="color:#616161;font-size:13px">${pied}</p></div>`;

  return {
    sujet: `${intitule} : ${qui}${entreprise ? ` (${entreprise})` : ""}${quand ? `, ${quand.split(",")[0]}` : ""}`,
    texte,
    html,
    repondreA: EMAIL.test(email) ? email : undefined,
  };
}

/** Prévient Omega. Ne lève jamais : la demande est déjà enregistrée. Deux
    essais, puis une ligne dans les journaux, sans donnée du visiteur. */
export async function prevenirOmega(d: DemandeRecue): Promise<boolean> {
  const cle = process.env.RESEND_API_KEY;
  if (!cle) {
    console.error("[interne] RESEND_API_KEY absente : équipe non prévenue de la demande", d.id ?? "");
    return false;
  }
  const { sujet, texte, html, repondreA } = composerInterne(d);
  let motif = "";
  for (let essai = 0; essai < 2; essai++) {
    try {
      const r = await fetch(API_ENVOI, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cle}`,
          "Content-Type": "application/json",
          /* le second essai ne peut pas faire partir deux fois le même mail */
          ...(d.id ? { "Idempotency-Key": `interne-${d.id}` } : {}),
        },
        body: JSON.stringify({
          from: process.env.MAIL_EXPEDITEUR?.trim() || EXPEDITEUR_PAR_DEFAUT,
          to: [COURRIEL],
          ...(repondreA ? { reply_to: repondreA } : {}),
          subject: sujet,
          text: texte,
          html,
        }),
        signal: AbortSignal.timeout(8_000),
      });
      if (r.ok) return true;
      motif = `HTTP ${r.status}`;
      if (r.status >= 400 && r.status < 500 && r.status !== 429) break;
    } catch {
      motif = "injoignable";
    }
  }
  console.error("[interne] équipe non prévenue de la demande", d.id ?? "", ":", motif);
  return false;
}
