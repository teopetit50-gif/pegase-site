"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/contact/FormulaireContact.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { useEffect, useState, useRef } from "react";
import { Loader } from "@/components/en/ui/loader";
import { COURRIEL, lienCourriel, type SujetContact } from "@/lib/en/reservation";

/* ══════════════════════════════════════════════════════════════════════
   Le formulaire du service client (08/09/2026)

   Demande de l'associé : « un formulaire comme pour l'audit, avec un carré
   pour que la personne puisse écrire ». Mêmes champs et mêmes classes que
   le formulaire de réservation (components/reservation/PriseDeCreneau.tsx :
   .rv-libelle, .rv-champ, .rv-erreur, pot de miel .rv-miel), un sujet à
   choisir et le message en grand.

   Le message part par e-mail à contact@omegaai.fr (POST /api/contact, qui
   passe par le service d'envoi), avec l'adresse du client en « répondre
   à » : depuis leur boîte, les associés répondent d'un clic. Rien n'est
   stocké ici. Tant que la clé d'envoi n'est pas posée sur le projet du
   site (RESEND_API_KEY, voir app/api/contact/route.ts), l'API répond
   « indisponible » et le formulaire montre l'autre porte, l'adresse
   e-mail — jamais un échec muet.

   14/09/2026 — WhatsApp n'est plus une porte du site (lib/reservation.ts) :
   le repli WhatsApp de l'écran « indisponible » est parti. Et le sujet
   peut arriver dans l'URL (?sujet=avant depuis /tarifs, /commencer, la
   réservation d'audit) : la liste gagne l'entrée des prospects, « Une
   question avant de commencer », pré-choisie au montage.

   Un robot pris au pot de miel reçoit l'écran « Message envoyé » : même
   règle que la réservation, on ne lui apprend rien.
   ══════════════════════════════════════════════════════════════════════ */

const SUJETS: { valeur: SujetContact; libelle: string }[] = [
  { valeur: "installation", libelle: "My installation or my meeting" },
  { valeur: "abonnement", libelle: "My subscription or an invoice" },
  { valeur: "poste", libelle: "An agent in service" },
  /* 17/09 — le sujet « L'application » est retiré : l'application
     n'est plus proposée nulle part sur le site. La valeur reste acceptée
     côté API pour un formulaire déjà ouvert dans un onglet. */
  { valeur: "site", libelle: "My website" },
  { valeur: "avant", libelle: "A question before getting started" },
  { valeur: "autre", libelle: "Something else" },
];

type Champs = {
  prenom: string;
  nom: string;
  entreprise: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
  x7: string; // pot de miel — un humain ne le voit jamais
};

const VIDE: Champs = {
  prenom: "",
  nom: "",
  entreprise: "",
  email: "",
  telephone: "",
  sujet: "",
  message: "",
  x7: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function FormulaireContact() {
  const [c, setC] = useState<Champs>(VIDE);
  const [etat, setEtat] = useState<"saisie" | "envoi" | "fait" | "indisponible" | "erreur">("saisie");

  /* 14/09 — sujet pré-choisi par l'URL (?sujet=avant…), jamais écrasé si la
     personne a déjà choisi. Lu sur window et non par useSearchParams : la
     page reste statique, sans Suspense. */
  useEffect(() => {
    try {
      const s = new URLSearchParams(window.location.search).get("sujet");
      if (s && SUJETS.some((x) => x.valeur === s)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- une seule fois au montage, depuis l'URL (système externe) : pas de cascade
        setC((prev) => (prev.sujet ? prev : { ...prev, sujet: s }));
      }
    } catch {
      /* pas de window (rendu serveur) : rien à pré-choisir */
    }
  }, []);

  /* 23/12/2026 — le formulaire, plus haut que son remplaçant, laissait
     « Message envoyé » au-dessus de l'écran : on y ramène le visiteur, et le
     lecteur d'écran l'annonce. */
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (etat !== "fait") return;
    confirmation.current?.scrollIntoView({ block: "center" });
    confirmation.current?.focus({ preventScroll: true });
  }, [etat]);

  const maj =
    (k: keyof Champs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setC((prev) => ({ ...prev, [k]: e.target.value }));

  const champsOk =
    c.prenom.trim().length > 0 &&
    c.nom.trim().length > 0 &&
    EMAIL.test(c.email.trim()) &&
    c.sujet !== "" &&
    c.message.trim().length >= 10;

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (!champsOk || etat === "envoi") return;
    setEtat("envoi");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(c),
      });
      if (r.ok) {
        setEtat("fait");
        return;
      }
      setEtat(r.status === 503 ? "indisponible" : "erreur");
    } catch {
      setEtat("erreur");
    }
  }

  if (etat === "fait") {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="ap-carte outline-none">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#050505]">
          <svg aria-hidden width="18" height="14" viewBox="0 0 18 14" fill="none">
            <path d="M1.5 7.5 6.5 12.5 16.5 1.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="r-h4 mt-5">Message sent.</h2>
        <p className="mt-3 max-w-[54ch] text-[15px] leading-[24px] text-[#3d3d3d]">
           We&apos;ll reply to{" "}
          <span className="font-semibold text-[#050505]">{c.email.trim()}</span>
          {c.telephone.trim() ? ", or on WhatsApp if you prefer" : ""}.
        </p>
      </div>
    );
  }

  const sujetLibelle = SUJETS.find((s) => s.valeur === c.sujet)?.libelle ?? "Customer service";
  const secours = `${sujetLibelle} — ${c.prenom} ${c.nom}`.trim();

  return (
    <form onSubmit={envoyer} noValidate className="ap-carte">
      <h2 className="r-h4">Write to us</h2>
      <p className="ap-sous">Reply by email</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="rv-libelle" htmlFor="ct-prenom">First name</label>
          <input id="ct-prenom" className="rv-champ" autoComplete="given-name" value={c.prenom} onChange={maj("prenom")} required />
        </div>
        <div>
          <label className="rv-libelle" htmlFor="ct-nom">Last name</label>
          <input id="ct-nom" className="rv-champ" autoComplete="family-name" value={c.nom} onChange={maj("nom")} required />
        </div>
        <div>
          <label className="rv-libelle" htmlFor="ct-email">Email address</label>
          <input id="ct-email" type="email" className="rv-champ" autoComplete="email" value={c.email} onChange={maj("email")} required />
        </div>
        <div>
          <label className="rv-libelle" htmlFor="ct-tel">
             Phone / WhatsApp <small>— optional</small>
          </label>
          <input id="ct-tel" type="tel" className="rv-champ" autoComplete="tel" placeholder="06 12 34 56 78" value={c.telephone} onChange={maj("telephone")} />
        </div>
        <div>
          <label className="rv-libelle" htmlFor="ct-entreprise">
             Company name <small>— optional</small>
          </label>
          <input id="ct-entreprise" className="rv-champ" autoComplete="organization" value={c.entreprise} onChange={maj("entreprise")} />
        </div>
        <div>
          <label className="rv-libelle" htmlFor="ct-sujet">Your request is about</label>
          <select id="ct-sujet" className="rv-champ" value={c.sujet} onChange={maj("sujet")} required>
            <option value="" disabled>Choose…</option>
            {SUJETS.map((s) => (
              <option key={s.valeur} value={s.valeur}>{s.libelle}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="rv-libelle" htmlFor="ct-message">Your message</label>
          <textarea
            id="ct-message"
            rows={6}
            className="rv-champ resize-y"
            placeholder={c.sujet === "avant" ? "Your business, what takes up most of your time, what gets lost." : "Describe the situation in as much detail as possible: what you expected, what you saw, since when."}
            value={c.message}
            onChange={maj("message")}
            required
          />
        </div>
        {/* pot de miel — mêmes précautions que la réservation : libellé
            neutre, nom sans signification, autocomplete one-time-code */}
        <div className="rv-miel" aria-hidden="true">
          <label htmlFor="ct-x7">Do not fill in</label>
          <input id="ct-x7" name="ct-x7" tabIndex={-1} autoComplete="one-time-code" value={c.x7} onChange={maj("x7")} />
        </div>
      </div>

      {etat === "indisponible" ? (
        <p className="rv-erreur mt-4" role="alert">
           Sending from the website isn&apos;t open yet. Write to us directly at{" "}
          <a href={lienCourriel(secours)} className="underline underline-offset-2">{COURRIEL}</a>.
        </p>
      ) : null}
      {etat === "erreur" ? (
        <p className="rv-erreur mt-4" role="alert">
           The message didn&apos;t go through. Try again in a moment, or write to us at{" "}
          <a href={lienCourriel(secours)} className="underline underline-offset-2">{COURRIEL}</a>.
        </p>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        {/* 25/11/2026 — charte de l'accueil : le bouton blanc de la vitrine
            (`ch-btn`), comme tous les boutons ; éteint (opacité) tant que
            le formulaire n'est pas complet, au lieu du noir / gris d'avant.
            Seul /contact monte ce formulaire. */}
        <button type="submit" disabled={!champsOk || etat === "envoi"} className="ch-btn ct-envoyer w-full sm:w-auto">
          {etat === "envoi" ? (
            <>
              <Loader aria-hidden="true" />
               Sending… </>
          ) : (
            "Send message"
          )}
        </button>
        <p className="r-note max-w-[40ch]">
           Your details are only used to reply to you. They are neither passed on nor resold. </p>
      </div>
    </form>
  );
}
