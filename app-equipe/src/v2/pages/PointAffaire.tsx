/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Le point » de la fiche client sur le « Point du matin »
   d'espace2 (07/12/2026).

   Teo, le 07/12, de l'onglet Activité (la boîte « À payer », le journal
   du suivi) : « ce qui est affiché, ça me sert à rien ». Il a validé
   « Le point sur l'affaire » et rappelé la règle : reprendre une page
   d'espace2, ne jamais en créer une. C'est le « Point du matin »
   (components/espace2/Point.tsx, origin/main de pegase-site), déjà
   repris pour le point de la semaine de la mise en place
   (../daliro/MiseEnPlaceEquipe.tsx).

   Recopiés : la grille et ses sept cartes dans leur ordre (v2-pm-*,
   ../espace2/espace2.css et client.css, intacts) ; le titre de carte
   qui mène à la page, le badge, les lignes (texte, repère à droite,
   action au survol), les blocs de « Qualité des données », les lignes
   de personnes d'« Équipe & continuité » et son pied.

   Seules les données changent (src/lib/point-affaire.js) :
     · À regarder en premier    → le prochain geste (la prochaine
                                   action de la fiche, « C'est fait »
                                   au survol), puis ce qui met l'affaire
                                   en danger ; le badge dit « À risque »,
                                   sinon le verdict du dernier compte
                                   rendu ;
     · Depuis la dernière édition → Depuis le dernier échange (le suivi
                                   noté après le dernier rendez-vous) ;
                                   son titre mène à tout l'historique ;
     · Encaissements            → Ce qu'on lui a promis (plan d'action du
                                   compte rendu, côté Omega) ;
     · Documents                → Ce qu'il nous doit (côté client) ;
     · Qualité des données      → Ce qu'on ne sait toujours pas (la carte
                                   du compte rendu) ;
     · Équipe & continuité      → À qui est la balle, le dernier échange,
                                   les relances ;
     · Prochaine édition        → Prochain rendez-vous.
   Les gestes restent ceux de l'app : terminerProchaineAction et
   modifierPlan. L'historique (BoiteSuivi.tsx) reste entier, à
   ?onglet=suivi&vue=historique. Rien n'est inventé : une carte sans
   donnée le dit.
   ══════════════════════════════════════════════════════════════════════ */

import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, User } from "lucide-react";
import Link from "../lien";
import "./point-affaire.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { tenter } from "../../coquille/Communs.jsx";
import { ligneDePlan } from "../../lib/compte-rendu.js";
import { pointAffaire } from "../../lib/point-affaire.js";

type Vers = { onglet: string; cr?: string; prop?: string } | null;

/* la carte du Point du matin : le titre mène à la page, le badge à droite */
function Carte({ titre, classe, lien, badge, children }: { titre: string; classe?: string; lien?: string; badge?: string; children: ReactNode }) {
  return (
    <section className={`v2-carte v2-pm-carte${classe ? ` ${classe}` : ""}`} aria-label={titre}>
      <div className="v2-pm-tete">
        <h2>
          {lien ? (
            <Link href={lien} className="oc-pm-titre">
              {titre} <ChevronRight width={14} height={14} aria-hidden="true" />
            </Link>
          ) : (
            titre
          )}
        </h2>
        {badge ? <span className="v2-pm-badge">{badge}</span> : null}
      </div>
      <div className="v2-pm-corps">{children}</div>
    </section>
  );
}

export function PointAffaire({ client, dossier, suivi }: { client: any; dossier: any; suivi: any[] }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const moi: string | null = etat.membre?.nom || null;
  const p: any = pointAffaire({ client, dossier, suivi, relances: etat.relances || [] });

  const base = `/clients/${client.id}`;
  const versLien = (v: Vers) => (v ? `${base}?onglet=${v.onglet}${v.cr ? `&cr=${v.cr}` : ""}${v.prop ? `&prop=${v.prop}` : ""}` : null);
  const historique = `${base}?onglet=suivi&vue=historique`;
  const compteRendu = p.cr ? `${base}?onglet=compte-rendu&cr=${p.cr.id}` : undefined;

  /* cocher une ligne du plan d'action : le même geste que dans le compte rendu (src/ecrans/CompteRendu.jsx) */
  const cocher = (l: any, message: string) => {
    const cr = (dossier.comptesRendus || []).find((c: any) => c.id === l.cr_id);
    if (!cr) return;
    const plan = (Array.isArray(cr.plan) ? cr.plan : []).map((x: any) => (x.id === l.ligne_id ? { ...x, fait_le: new Date().toISOString(), fait_par: moi } : x));
    void tenter(() => depot.modifierPlan(cr.id, plan.map(ligneDePlan)), message);
  };
  const terminer = () => void tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");

  /* les lignes d'un côté du plan d'action : quoi, qui, la date à droite, le geste au survol */
  const plan = (lignes: any[], geste: string, message: string, rien: string) =>
    lignes.length ? (
      <ul className="v2-pm-liste">
        {lignes.map((l) => (
          <li key={l.id}>
            <span className="v2-pm-texte">
              <span title={l.texte}>{l.texte}</span>
              {l.qui ? <small>{l.qui}</small> : null}
            </span>
            <span className="oc-meta" data-retard={l.retard ? "" : undefined} title={l.detail}>
              {l.meta}
            </span>
            <button type="button" className="v2-pm-action" aria-label={`${geste} : ${l.texte}`} onClick={() => cocher(l, message)}>
              {geste} <ArrowRight width={14} height={14} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    ) : (
      <p className="v2-pm-rien">{rien}</p>
    );

  const relances = p.relances.faites
    ? `${p.relances.faites} relance${p.relances.faites > 1 ? "s faites" : " faite"}, la dernière le ${p.relances.derniere}`
    : "Aucune relance faite pour l'instant";

  return (
    <div className="v2-pm oc-pm-simple eq-pa">
      <h1 className="v2-sr">Le point sur l&apos;affaire</h1>
      <div className="v2-pm-grille">
        {/* ——— À regarder en premier ——— */}
        <Carte titre="À regarder en premier" classe="v2-pm-large" badge={p.verdict?.libelle}>
          {p.premier.length ? (
            <ul className="v2-pm-liste">
              {p.premier.map((s: any) => {
                const lien = versLien(s.vers);
                return (
                  <li key={s.id}>
                    <span className="v2-pm-texte">
                      <span title={s.complet || s.texte}>{s.texte}</span>
                    </span>
                    {s.meta ? (
                      <span className="oc-meta" data-retard={s.retard ? "" : undefined} title={s.detail || undefined}>
                        {s.meta}
                      </span>
                    ) : null}
                    {s.geste ? (
                      <button type="button" className="v2-pm-action" onClick={terminer}>
                        C&apos;est fait <ArrowRight width={14} height={14} aria-hidden="true" />
                      </button>
                    ) : lien ? (
                      <Link href={lien} className="v2-pm-action">
                        Ouvrir <ArrowUpRight width={14} height={14} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="v2-pm-rien">Rien ne presse sur cette affaire.</p>
          )}
        </Carte>

        {/* ——— Depuis le dernier échange ——— */}
        <Carte titre="Depuis le dernier échange" lien={historique}>
          {p.depuis.length ? (
            <ul className="v2-pm-liste">
              {p.depuis.map((s: any) => (
                <li key={s.id}>
                  <span className="v2-pm-texte">
                    <span title={s.complet || undefined}>{s.texte}</span>
                  </span>
                  {s.meta ? <span className="oc-meta">{s.meta}</span> : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="v2-pm-rien">{p.depuisQuoi ? `Rien de noté depuis le rendez-vous du ${p.depuisQuoi.quand.toLowerCase().replace(/\.$/, "")}.` : "Rien de noté au suivi pour l'instant."}</p>
          )}
        </Carte>

        {/* ——— Ce qu'on lui a promis ——— */}
        <Carte titre="Ce qu'on lui a promis" lien={compteRendu}>
          {plan(p.promis, "Fait", "Action faite", p.cr ? "Rien de promis qui reste à faire." : "Pas encore de compte rendu : rien n'est noté.")}
        </Carte>

        {/* ——— Ce qu'il nous doit ——— */}
        <Carte titre="Ce qu'il nous doit" lien={compteRendu}>
          {plan(p.attendu, "Reçu", "Noté comme reçu", p.cr ? "Rien n'est attendu de lui." : "Pas encore de compte rendu : rien n'est noté.")}
        </Carte>

        {/* ——— Ce qu'on ne sait toujours pas ——— */}
        <Carte titre="Ce qu'on ne sait toujours pas" lien={compteRendu} badge={p.inconnus ? (p.inconnus.length ? `${p.inconnus.length} point${p.inconnus.length > 1 ? "s" : ""}` : "Tout est su") : undefined}>
          {p.inconnus?.length ? (
            <div className="v2-pm-qualite">
              {p.inconnus.map((q: any) => (
                <div key={q.id}>
                  <p>{q.texte}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="v2-pm-rien">{p.inconnus ? "Le compte rendu ne laisse aucune question ouverte." : p.cr ? "Le compte rendu n'a pas de carte « Ce qu'on ne sait toujours pas »." : "Pas encore de compte rendu : rien n'est noté."}</p>
          )}
        </Carte>

        {/* ——— À qui est la balle ——— */}
        <Carte titre="À qui est la balle" classe="v2-pm-large">
          <div className="v2-pm-equipe">
            <div className="v2-pm-equipe-ligne">
              <span className="v2-pm-equipe-qui">
                <User width={20} height={20} aria-hidden="true" className="v2-pm-icone" />
                <span className="v2-pm-texte">
                  <span>{client.suivi_par || "Personne ne suit la fiche"}</span>
                  {client.suivi_par ? <small>suit la fiche</small> : null}
                </span>
              </span>
              <span className="v2-pm-texte v2-pm-equipe-remp">
                <small>La balle</small>
                <span>{p.balle.phrase}</span>
              </span>
            </div>
            <div className="v2-pm-equipe-ligne">
              <span className="v2-pm-equipe-qui">
                <User width={20} height={20} aria-hidden="true" className="v2-pm-icone" />
                <span className="v2-pm-texte">
                  <span>{client.contact || "Contact à noter"}</span>
                  {client.contact ? <small>notre contact</small> : null}
                </span>
              </span>
              <span className="v2-pm-texte v2-pm-equipe-remp">
                <small>Dernier échange</small>
                <span>{p.dernier ? `${p.dernier.quand}, ${p.dernier.jours ? `il y a ${p.dernier.jours} j` : "aujourd'hui"}` : "Aucun échange noté"}</span>
              </span>
            </div>
            <div className="v2-pm-equipe-pied">
              <span>{relances}.</span>
              <Link href="/relances" className="v2-pm-action" data-toujours="">
                Relances <ArrowUpRight width={14} height={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Carte>

        {/* ——— Prochain rendez-vous ——— */}
        <Carte titre="Prochain rendez-vous" classe="v2-pm-haut" lien={`${base}?onglet=rendez-vous`}>
          {p.aVenir ? (
            <ul className="v2-pm-liste">
              <li>
                <span className="v2-pm-texte">
                  <span title={p.aVenir.titre}>{p.aVenir.titre}</span>
                </span>
                <span className="oc-meta">{p.aVenir.quand}</span>
              </li>
            </ul>
          ) : (
            <p className="v2-pm-rien">Aucun rendez-vous à venir.</p>
          )}
        </Carte>
      </div>
    </div>
  );
}
