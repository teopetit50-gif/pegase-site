/* eslint-disable @typescript-eslint/no-explicit-any -- le point sur l'affaire : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Le point » de la fiche client (#/clients/<id>?onglet=suivi),
   refait le 13/12/2026 sur les composants de la référence (efferd
   dashboard-12) : trois chiffres clés en tête, comme le tableau de bord
   (le dernier échange, le prochain rendez-vous, les relances faites),
   puis les cartes de la page d'avant (src/v2/pages/PointAffaire.tsx) :
   À regarder en premier, À qui est la balle, Depuis le dernier échange,
   Ce qu'on lui a promis, Ce qu'il nous doit, Ce qu'on ne sait toujours pas.

   Les données (src/lib/point-affaire.js) et les gestes (terminer la
   prochaine action, cocher une ligne du plan d'action du compte rendu)
   sont ceux d'avant. Rien n'est inventé : une carte sans donnée le dit.
   L'historique du suivi reste entier à ?onglet=suivi&vue=historique.
   ══════════════════════════════════════════════════════════════════════ */
import { ArrowRight, ArrowUpRight, Bell, Calendar, History, Plus } from 'lucide-react';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { tenter, useInterface } from '../../../coquille/Communs.jsx';
import { heure, jourBref } from '../../../lib/dates.js';
import { ligneDePlan } from '../../../lib/compte-rendu.js';
import { pointAffaire } from '../../../lib/point-affaire.js';
import { Avatar, Badge, Bouton, type TeinteBadge } from '../ui';
import { ChiffreCle } from '../blocs';
import { Points, Propriete, VoirTout, ic } from '../pages/Fiche';
import { CarteOnglet, Liste, Rangee, Repere, Rien, TexteRangee } from './communs';

type Vers = { onglet: string; cr?: string; prop?: string } | null;
const TEINTE_VERDICT: Record<string, TeinteBadge> = { risque: 'rouge', chaud: 'emeraude', tiede: 'ambre', froid: 'neutre' };

export function PointEfferd({ client, dossier, suivi }: { client: any; dossier: any; suivi: any[] }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const ui: any = useInterface();
  const moi: string | null = etat.membre?.nom || null;
  const p: any = pointAffaire({ client, dossier, suivi, relances: etat.relances || [] });

  const base = `/clients/${client.id}`;
  const versLien = (v: Vers) => (v ? `${base}?onglet=${v.onglet}${v.cr ? `&cr=${v.cr}` : ''}${v.prop ? `&prop=${v.prop}` : ''}` : null);
  const historique = `${base}?onglet=suivi&vue=historique`;
  const compteRendu = p.cr ? `${base}?onglet=compte-rendu&cr=${p.cr.id}` : null;
  const rdvAVenir = p.aVenir ? (dossier.rdv || []).find((r: any) => r.id === p.aVenir.id) : null;

  /* cocher une ligne du plan d'action : le même geste que dans le compte rendu (src/ecrans/CompteRendu.jsx) */
  const cocher = (l: any, message: string) => {
    const cr = (dossier.comptesRendus || []).find((c: any) => c.id === l.cr_id);
    if (!cr) return;
    const plan = (Array.isArray(cr.plan) ? cr.plan : []).map((x: any) => (x.id === l.ligne_id ? { ...x, fait_le: new Date().toISOString(), fait_par: moi } : x));
    void tenter(() => depot.modifierPlan(cr.id, plan.map(ligneDePlan)), message);
  };
  const terminer = () => void tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");

  /* les lignes d'un côté du plan d'action : quoi, qui, la date à droite, le geste */
  const plan = (lignes: any[], geste: string, message: string, rien: string, libelle: string) =>
    lignes.length ? (
      <Liste libelle={libelle}>
        {lignes.map((l) => (
          <Rangee key={l.id}>
            <TexteRangee titre={l.texte} sous={l.qui}>
              {l.texte}
            </TexteRangee>
            <Repere retard={!!l.retard} titre={l.detail}>
              {l.meta}
            </Repere>
            <Bouton variante="ghost" taille="xs" aria-label={`${geste} : ${l.texte}`} onClick={() => cocher(l, message)}>
              {geste}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Bouton>
          </Rangee>
        ))}
      </Liste>
    ) : (
      <Rien>{rien}</Rien>
    );

  const relances = p.relances.faites
    ? `${p.relances.faites} relance${p.relances.faites > 1 ? 's faites' : ' faite'}, la dernière le ${p.relances.derniere}`
    : "Aucune relance faite pour l'instant";
  const versCompteRendu = compteRendu ? (
    <VoirTout href={compteRendu} titre="Ouvrir le compte rendu">
      Compte rendu
    </VoirTout>
  ) : null;

  return (
    <section aria-label="Le point sur l'affaire" className="flex min-w-0 flex-col gap-4">
      {/* les chiffres clés */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle
          titre="Dernier échange"
          indice="Le dernier rendez-vous passé, appel noté au suivi ou relance faite."
          valeur={p.dernier ? jourBref(p.dernier.le) : '—'}
          sous={p.dernier ? `${p.dernier.libelle} · ${p.dernier.jours ? `il y a ${p.dernier.jours} j` : "aujourd'hui"}` : 'Aucun échange noté'}
          action={<Points serre libelle="Le suivi" elements={[{ id: 'historique', texte: "Tout l'historique du suivi", icone: ic(History), href: historique }]} />}
        />
        <ChiffreCle
          titre="Prochain rendez-vous"
          indice="Le prochain rendez-vous calé avec le client."
          valeur={rdvAVenir ? jourBref(rdvAVenir.debut) : '—'}
          sous={rdvAVenir ? `${heure(rdvAVenir.debut)} · ${p.aVenir.titre}` : 'Aucun rendez-vous à venir'}
          action={
            <Points
              serre
              libelle="Rendez-vous du client"
              elements={[
                ...(rdvAVenir ? [{ id: 'ouvrir', texte: 'Ouvrir le rendez-vous', icone: ic(Calendar), faire: () => ui.ouvrirRdv?.(rdvAVenir) }] : []),
                { id: 'nouveau', texte: 'Nouveau rendez-vous…', icone: ic(Plus), faire: () => ui.nouveauRdv({ client_id: client.id }) },
                { id: 'tous', texte: 'Tous les rendez-vous', icone: ic(Calendar), href: `${base}?onglet=rendez-vous` },
              ]}
            />
          }
        />
        <ChiffreCle
          titre="Relances faites"
          indice="Les relances de ce client marquées faites dans la page Relances."
          valeur={p.relances.faites}
          sous={p.relances.faites ? `la dernière le ${p.relances.derniere}` : "aucune pour l'instant"}
          action={<Points serre libelle="Les relances" elements={[{ id: 'relances', texte: 'Ouvrir les relances', icone: ic(Bell), href: '/relances' }]} />}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* À regarder en premier : le prochain geste, puis ce qui met l'affaire en danger */}
        <CarteOnglet
          className="lg:col-span-2"
          titre="À regarder en premier"
          indice="La prochaine action de la fiche, puis ce qui met l'affaire en danger, le plus grave d'abord : une promesse en retard, un compte rendu à relire, une proposition sans réponse, un long silence."
          action={p.verdict ? <Badge couleur={TEINTE_VERDICT[p.verdict.cle] || 'neutre'} titre={`L'affaire : ${p.verdict.libelle}`}>{p.verdict.libelle}</Badge> : null}
        >
          {p.premier.length ? (
            <Liste libelle="À regarder en premier">
              {p.premier.map((s: any) => {
                const lien = versLien(s.vers);
                return (
                  <Rangee key={s.id}>
                    <TexteRangee titre={s.complet || s.texte}>{s.texte}</TexteRangee>
                    {s.meta ? (
                      <Repere retard={!!s.retard} titre={s.detail || undefined}>
                        {s.meta}
                      </Repere>
                    ) : null}
                    {s.geste ? (
                      <Bouton variante="ghost" taille="xs" onClick={terminer}>
                        C&apos;est fait
                        <ArrowRight aria-hidden="true" data-icon="inline-end" />
                      </Bouton>
                    ) : lien ? (
                      <Bouton href={lien} variante="ghost" taille="xs">
                        Ouvrir
                        <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
                      </Bouton>
                    ) : null}
                  </Rangee>
                );
              })}
            </Liste>
          ) : (
            <Rien>Rien ne presse sur cette affaire.</Rien>
          )}
        </CarteOnglet>

        {/* À qui est la balle */}
        <CarteOnglet titre="À qui est la balle" indice="Qui suit la fiche, ce qui attend chez nous ou chez lui, notre contact et le dernier échange.">
          <dl>
            <Propriete libelle="Suit la fiche" vide={!client.suivi_par}>
              {client.suivi_par ? (
                <>
                  <Avatar nom={client.suivi_par} />
                  <span className="truncate">{client.suivi_par}</span>
                </>
              ) : (
                'Personne ne suit la fiche'
              )}
            </Propriete>
            <Propriete libelle="La balle">
              <span className="truncate" title={p.balle.phrase}>
                {p.balle.phrase}
              </span>
            </Propriete>
            <Propriete libelle="Notre contact" vide={!client.contact}>
              <span className="truncate">{client.contact || 'Contact à noter'}</span>
            </Propriete>
            <Propriete libelle="Dernier échange" vide={!p.dernier}>
              <span className="truncate">{p.dernier ? `${p.dernier.quand}, ${p.dernier.jours ? `il y a ${p.dernier.jours} j` : "aujourd'hui"}` : 'Aucun échange noté'}</span>
            </Propriete>
          </dl>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-muted-foreground text-xs">
            <span>{relances}.</span>
            <VoirTout href="/relances" titre="Ouvrir les relances">
              Relances
            </VoirTout>
          </div>
        </CarteOnglet>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Depuis le dernier échange : ce qui a été noté au suivi après le dernier rendez-vous */}
        <CarteOnglet
          titre="Depuis le dernier échange"
          indice="Ce qui a été noté au suivi depuis le dernier rendez-vous."
          action={
            <VoirTout href={historique} titre="Tout l'historique du suivi">
              Historique
            </VoirTout>
          }
        >
          {p.depuis.length ? (
            <Liste libelle="Depuis le dernier échange">
              {p.depuis.map((s: any) => (
                <Rangee key={s.id}>
                  <TexteRangee titre={s.complet || undefined}>{s.texte}</TexteRangee>
                  {s.meta ? <Repere>{s.meta}</Repere> : null}
                </Rangee>
              ))}
            </Liste>
          ) : (
            <Rien>{p.depuisQuoi ? `Rien de noté depuis le rendez-vous du ${p.depuisQuoi.quand.toLowerCase().replace(/\.$/, '')}.` : "Rien de noté au suivi pour l'instant."}</Rien>
          )}
        </CarteOnglet>

        {/* Ce qu'on ne sait toujours pas : la carte du compte rendu */}
        <CarteOnglet
          titre="Ce qu'on ne sait toujours pas"
          indice="La carte « Ce qu'on ne sait toujours pas » du dernier compte rendu."
          action={
            <>
              {p.inconnus ? <Badge couleur="contour">{p.inconnus.length ? `${p.inconnus.length} point${p.inconnus.length > 1 ? 's' : ''}` : 'Tout est su'}</Badge> : null}
              {versCompteRendu}
            </>
          }
        >
          {p.inconnus?.length ? (
            <Liste libelle="Ce qu'on ne sait toujours pas">
              {p.inconnus.map((q: any) => (
                <Rangee key={q.id}>
                  <span className="min-w-0 flex-1">{q.texte}</span>
                </Rangee>
              ))}
            </Liste>
          ) : (
            <Rien>{p.inconnus ? 'Le compte rendu ne laisse aucune question ouverte.' : p.cr ? "Le compte rendu n'a pas de carte « Ce qu'on ne sait toujours pas »." : "Pas encore de compte rendu : rien n'est noté."}</Rien>
          )}
        </CarteOnglet>

        {/* Ce qu'on lui a promis : le plan d'action, côté Omega */}
        <CarteOnglet titre="Ce qu'on lui a promis" indice="Le plan d'action du compte rendu, côté Omega : ce qui reste à faire." action={versCompteRendu}>
          {plan(p.promis, 'Fait', 'Action faite', p.cr ? 'Rien de promis qui reste à faire.' : "Pas encore de compte rendu : rien n'est noté.", "Ce qu'on lui a promis")}
        </CarteOnglet>

        {/* Ce qu'il nous doit : le plan d'action, côté client */}
        <CarteOnglet titre="Ce qu'il nous doit" indice="Le plan d'action du compte rendu, côté client : ce qu'on attend de lui." action={versCompteRendu}>
          {plan(p.attendu, 'Reçu', 'Noté comme reçu', p.cr ? "Rien n'est attendu de lui." : "Pas encore de compte rendu : rien n'est noté.", "Ce qu'il nous doit")}
        </CarteOnglet>
      </div>
    </section>
  );
}

export default PointEfferd;
