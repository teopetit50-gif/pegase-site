/* eslint-disable @typescript-eslint/no-explicit-any -- les lignes de la base n'ont pas de types, comme dans l'écran d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   La restitution de l'audit (onglet « Restitution » de la fiche client),
   refaite le 13/12/2026 sur les composants de la référence (efferd
   dashboard-12) : trois chiffres clés, la salle de la réunion en cartes à
   rangées (avant, circuits, grille gain/effort, plan, décision), l'encart
   d'envoi du récapitulatif, puis le support à projeter.
   Règles et gestes repris de src/v2/daliro/RestitutionEquipe.tsx : tout se
   note dans la fiche RESTITUTION (clés « rst.* », src/lib/restitution.js) ;
   Claude ne note ni la décision, ni l'envoi, ni « Plan validé ».
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, Clock, Euro, Flag, FolderKanban, LayoutList, Mail, Maximize, Phone, RefreshCw, Send, Signature, TriangleAlert, Users } from 'lucide-react';
import { naviguer } from '../../lien';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { dire, useInterface } from '../../../coquille/Communs.jsx';
import { jourCourt } from '../../../lib/dates.js';
import { eurosLisibles, heuresLisibles } from '../../../lib/synthese-audit.js';
import { AVIS_CIRCUIT, AVIS_PROBLEME, CASES_GRILLE, CLE_RST, REPONSES_DECISION, avancementSalle, ceQuiMarche, essentiel, etatRestitution, grille, mailRecapitulatif, planArrete, premierChoix } from '../../../lib/restitution.js';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Case, cx } from '../ui';
import { ChiffreCle, I, Vide } from '../blocs';
import { BlocPage, Choix, Envoi, Etat, Groupe, Intro, Ligne, Liste, Puce, Rangee, Rangees, Saisie } from './kit';

type Note = Record<string, string | undefined>;
const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : '');
const parMois = (h: number | null) => (h == null ? '—' : `${heuresLisibles(h)}/mois`);
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const objet = (v: unknown): Note => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Note) : {});
const ATTENTE = 700;
const NOUVEL_ESSAI = 4000;
const R: any = { etat: etatRestitution, plan: planArrete, grille, mail: mailRecapitulatif };

export function RestitutionEfferd({ client, poste }: { client: any; poste: string | null }) {
  const etat: any = useEtat();
  const e: any = R.etat(client, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions });
  const preparer = `/clients/${client.id}?onglet=audit&etape=restitution${e.fiche ? `&fiche=${e.fiche.id}` : ''}`;
  if (!e.synthese || !e.fiche) {
    return (
      <Vide
        icone={<Users {...I} />}
        titre={!e.synthese ? 'Pas encore de synthèse' : 'Pas encore de fiche de restitution'}
        action={
          e.synthese ? (
            <Bouton variante="outline" taille="sm" onClick={() => naviguer(preparer)}>
              Préparer la restitution
            </Bouton>
          ) : undefined
        }
      >
        {!e.synthese
          ? `La restitution part de la synthèse et du plan. Quand l'audit est fait, demandez à Claude : « fais la synthèse de l'audit de ${client.nom} ».`
          : "La salle de la réunion et le support se notent dans la fiche de la restitution. Créez-la d'abord, pour préparer l'appel « pas de surprise » avec le dirigeant."}
      </Vide>
    );
  }
  if (poste === 'support') return <Support key={e.fiche.id} client={client} e={e} />;
  return <Salle key={e.fiche.id} client={client} e={e} preparer={preparer} signataire={etat.membre?.nom || ''} membre={etat.membre?.nom || null} />;
}
export default RestitutionEfferd;

/** L'enregistrement des notes, comme la fiche d'audit : 0,7 s après la dernière frappe. */
function useNotes(fiche: any) {
  const depot: any = useDepot();
  const [reponses, setReponses] = useState<Record<string, unknown>>(() => fiche.reponses || {});
  const [etat, setEtat] = useState<'repos' | 'attente' | 'ecrit' | 'erreur'>('repos');
  const derniere = useRef<Record<string, unknown>>(reponses);
  const aEcrire = useRef(false);
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null);
  const file = useRef<Promise<unknown>>(Promise.resolve());
  const ecrire = useRef<() => Promise<unknown>>(() => Promise.resolve());
  useLayoutEffect(() => {
    ecrire.current = () => {
      clearTimeout(minuterie.current!);
      minuterie.current = null;
      if (!aEcrire.current) return file.current;
      aEcrire.current = false;
      const instantane = derniere.current;
      file.current = file.current.then(async () => {
        try {
          await depot.noterAudit(fiche.id, instantane);
          if (!aEcrire.current) setEtat('ecrit');
        } catch {
          aEcrire.current = true;
          setEtat('erreur');
          clearTimeout(minuterie.current!);
          minuterie.current = setTimeout(() => ecrire.current(), NOUVEL_ESSAI);
        }
      });
      return file.current;
    };
  });
  const noter = (cle: string, valeur: unknown, { aussitot = false } = {}) => {
    const suite = { ...derniere.current };
    if (valeur === '' || valeur === false || valeur == null) delete suite[cle];
    else suite[cle] = valeur;
    derniere.current = suite;
    setReponses(suite);
    aEcrire.current = true;
    setEtat('attente');
    clearTimeout(minuterie.current!);
    if (aussitot) return ecrire.current();
    minuterie.current = setTimeout(() => ecrire.current(), ATTENTE);
    return file.current;
  };
  // Relues depuis la base (le récapitulatif noté depuis Mail, un autre membre) : elles remplacent l'écran, sauf saisie en attente.
  useEffect(() => {
    const recues = fiche.reponses || {};
    if (aEcrire.current || JSON.stringify(recues) === JSON.stringify(derniere.current)) return;
    derniere.current = recues;
    queueMicrotask(() => setReponses(recues));
  }, [fiche.reponses]);
  useEffect(() => {
    const partir = () => void ecrire.current();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, []);
  return { reponses, noter, etat };
}

function Salle({ client, e, preparer, signataire, membre }: { client: any; e: any; preparer: string; signataire: string; membre: string | null }) {
  const ui: any = useInterface();
  const s: any = e.synthese;
  const { reponses, noter, etat } = useNotes(e.fiche);
  const fiche = { ...e.fiche, reponses };
  const plan: any[] = R.plan(s, reponses);
  const lignesGrille: any[] = R.grille(s);
  const choisis: string[] = premierChoix(s, reponses);
  const ou: any = avancementSalle(s, reponses);
  const marche: string[] = ceQuiMarche(fiche);
  const decision = objet(reponses[CLE_RST.decision]);
  const recap = objet(reponses[CLE_RST.recap]);
  const validation = objet(reponses[CLE_RST.validation]);
  const noterObjet = (cle: string, champ: string, valeur: string | null) => {
    const suite: Note = { ...objet(reponses[cle]), [champ]: valeur ?? undefined };
    if (valeur === '' || valeur == null) delete suite[champ];
    noter(cle, Object.keys(suite).length ? suite : null);
  };
  const basculerLot1 = (code: string) => {
    const suite = choisis.includes(code) ? choisis.filter((c) => c !== code) : [...choisis, code];
    noter(CLE_RST.lot1, suite, { aussitot: true });
  };
  const DIT: Record<string, string> = { repos: '', attente: 'Enregistrement…', ecrit: 'Enregistré', erreur: 'Non enregistré, nouvel essai…' };
  const fenetre = e.fenetre ? `Réunion à tenir entre le ${le(e.fenetre.du)} et le ${le(e.fenetre.au)} (J+7 à J+10 après l'audit sur site). ` : '';
  const validerPlan = () =>
    ui.confirmer({
      titre: 'Plan validé ?',
      libelle: 'Noter « Plan validé »',
      texte: `${client.nom} a confirmé le plan par écrit, en réponse au récapitulatif. L'app le note et le client passe à la Mise en place.`,
      faire: () => noter(CLE_RST.validation, { le: new Date().toISOString(), par: membre }, { aussitot: true }),
      fait: 'Plan validé : le client passe à la Mise en place',
    });
  const retirerValidation = () => void noter(CLE_RST.validation, null, { aussitot: true }).then(() => dire('Validation retirée'));
  const premiere = (CASES_GRILLE as any[]).find((g) => lignesGrille.some((p) => p.case === g.cle))?.cle;

  return (
    <section aria-label="Restitution" className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>Réunion de restitution</CarteTitre>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {DIT[etat] ? (
              <span role="status">
                <Badge couleur={etat === 'erreur' ? 'rouge' : etat === 'ecrit' ? 'emeraude' : 'neutre'}>{DIT[etat]}</Badge>
              </span>
            ) : null}
            <Bouton variante="outline" taille="sm" onClick={() => naviguer(`/clients/${client.id}?onglet=restitution&poste=support&etape=restitution`)}>
              <Maximize {...I} data-icon="inline-start" />
              Ouvrir le support à projeter
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu>
          <Intro>
            {fenetre}
            {`${e.prochaine}.`}
          </Intro>
        </CarteContenu>
      </Carte>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChiffreCle titre="Circuits" indice="Les circuits vus avec lui : « c'est ça » ou « à corriger »." valeur={`${ou.circuits[0]}/${ou.circuits[1]}`} sous="vus" />
        <ChiffreCle titre="Problèmes" indice="Les problèmes confirmés ou à revoir, dans la grille gain et effort." valeur={`${ou.problemes[0]}/${ou.problemes[1]}`} sous="vus" />
        <ChiffreCle titre="Le plan" indice="Les lots qui ont un nom chez lui et une date." valeur={`${ou.lots[0]}/${ou.lots[1]}`} sous="avec un nom et une date" />
      </div>

      <Groupe libelle="Avant la réunion" icone={<Phone {...I} className="size-4" />} compte={2} dates="deux jours avant">
        <Ligne
          repere="Appel"
          etat={<Etat fait={e.appel} titre={e.appel ? 'Fait' : 'À faire'} />}
          titre="L'appel « pas de surprise » avec le dirigeant, seul"
          ouvrir={() => naviguer(preparer)}
          ouvrirLibelle="Ouvrir la préparation de l'appel"
          puces={<Puce icone={<Clock {...I} className="size-3" />}>20 min</Puce>}
          droite={<span className="text-muted-foreground text-xs">{e.appel ? 'fait' : 'à faire'}</span>}
        />
        <Ligne
          repere="Marche"
          etat={<Etat fait={marche.length >= 3} encours={marche.length > 0} titre={marche.length ? 'Noté' : 'À noter'} />}
          titre="Ce qui marche chez lui"
          ouvrir={() => naviguer(preparer)}
          ouvrirLibelle="Ouvrir ce qui marche chez lui"
          puces={marche.length ? <Puce titre={marche.join(' · ')}>{marche[0]}</Puce> : null}
          droite={<span className="text-muted-foreground text-xs tabular-nums">{`${Math.min(marche.length, 3)}/3`}</span>}
        />
      </Groupe>

      {s.circuits.length ? (
        <Groupe libelle="Ses circuits" icone={<RefreshCw {...I} className="size-4" />} compte={s.circuits.length} dates={`${ou.circuits[0]}/${ou.circuits[1]} vus`}>
          {s.circuits.map((c: any, i: number) => {
            const cle = CLE_RST.circuit(i);
            const a = objet(reponses[cle]);
            const ressaisies = c.etapes.filter((x: any) => x.ressaisie).length;
            return (
              <Ligne
                key={cle}
                repere={`C${i + 1}`}
                etat={<Etat fait={a.avis === 'oui'} encours={a.avis === 'corriger'} titre={a.avis === 'oui' ? "C'est ça" : a.avis === 'corriger' ? 'À corriger' : 'Pas encore vu'} />}
                titre={c.nom}
                puces={
                  <>
                    <Puce icone={<LayoutList {...I} className="size-3" />}>{pluriel(c.etapes.length, 'étape', 'étapes')}</Puce>
                    {ressaisies ? <Puce icone={<TriangleAlert {...I} className="size-3" />}>{pluriel(ressaisies, 'ressaisie', 'ressaisies')}</Puce> : null}
                  </>
                }
                droite={<Choix nom={`Avis sur le circuit ${c.nom}`} options={AVIS_CIRCUIT} valeur={a.avis} changer={(v) => noterObjet(cle, 'avis', v)} />}
                dessous={
                  a.avis === 'corriger' ? (
                    <Saisie value={a.correction || ''} placeholder="Ce qu'il corrige, avec ses mots" aria-label={`Correction du circuit ${c.nom}`} onChange={(ev) => noterObjet(cle, 'correction', ev.target.value)} />
                  ) : null
                }
              />
            );
          })}
        </Groupe>
      ) : null}

      {(CASES_GRILLE as any[]).map((g) => {
        const lignes = lignesGrille.filter((p) => p.case === g.cle);
        if (!lignes.length) return null;
        const vus = lignes.filter((p) => objet(reponses[CLE_RST.probleme(p.code)]).avis).length;
        const aide = g.cle === premiere ? " · cochez ce qu'il lance en premier" : '';
        return (
          <Groupe key={g.cle} libelle={g.titre} icone={g.cle === 'dabord' ? <Flag {...I} className="size-4" /> : undefined} compte={lignes.length} dates={`${g.aide} · ${vus}/${lignes.length} vus${aide}`}>
            {lignes.map((p) => {
              const cle = CLE_RST.probleme(p.code);
              const a = objet(reponses[cle]);
              const dansLot1 = choisis.includes(p.code);
              return (
                <Ligne
                  key={cle}
                  choisie={dansLot1}
                  avant={<Case coche={dansLot1} libelle={`Dans le lot 1 : ${p.titre}`} basculer={() => basculerLot1(p.code)} />}
                  repere={p.code}
                  etat={<Etat fait={a.avis === 'oui'} encours={a.avis === 'revoir'} titre={a.avis === 'oui' ? 'Confirmé' : a.avis === 'revoir' ? 'À revoir' : 'Pas encore vu'} />}
                  titre={p.titre}
                  bulle={p.titre}
                  puces={
                    <>
                      <Puce icone={<Clock {...I} className="size-3" />}>{parMois(p.heures)}</Puce>
                      {p.source ? (
                        <Puce icone={<Users {...I} className="size-3" />} titre={`Source : ${p.source}`}>
                          {p.source}
                        </Puce>
                      ) : null}
                    </>
                  }
                  droite={<Choix nom={`Avis sur ${p.code}`} options={AVIS_PROBLEME} valeur={a.avis} changer={(v) => noterObjet(cle, 'avis', v)} />}
                  dessous={
                    a.avis === 'revoir' ? (
                      <Saisie value={a.note || ''} placeholder="Ce qu'il en dit : le chiffre à revoir, ce qui manque" aria-label={`Note sur ${p.code}`} onChange={(ev) => noterObjet(cle, 'note', ev.target.value)} />
                    ) : null
                  }
                />
              );
            })}
          </Groupe>
        );
      })}

      <Groupe libelle="Le plan" icone={<FolderKanban {...I} className="size-4" />} compte={plan.length} dates={`${ou.lots[0]}/${ou.lots[1]} avec un nom et une date`}>
        {plan.map((l) => {
          const cle = CLE_RST.lot(l.numero);
          return (
            <Ligne
              key={cle}
              repere={`Lot ${l.numero}`}
              etat={<Etat fait={Boolean(l.qui_client && l.debut)} encours={Boolean(l.qui_client || l.debut)} titre={l.qui_client && l.debut ? 'Nom et date notés' : 'Nom ou date à noter'} />}
              titre={l.nom}
              bulle={l.problemes.map((p: any) => `${p.code} ${p.titre}`).join(' · ')}
              puces={
                <>
                  <Puce icone={<LayoutList {...I} className="size-3" />}>{l.problemes.map((p: any) => p.code).join(', ') || 'vide'}</Puce>
                  {l.heures != null ? <Puce icone={<Clock {...I} className="size-3" />}>{parMois(l.heures)}</Puce> : null}
                </>
              }
              droite={
                <>
                  <div className="w-32"><Saisie value={l.qui_client || ''} placeholder="Qui chez lui" aria-label={`Qui chez lui pour le lot ${l.numero}`} onChange={(ev) => noterObjet(cle, 'qui_client', ev.target.value)} /></div>
                  <div className="w-32"><Saisie type="date" value={l.debut || ''} aria-label={`Date du lot ${l.numero}`} onChange={(ev) => noterObjet(cle, 'debut', ev.target.value)} /></div>
                </>
              }
            />
          );
        })}
      </Groupe>

      <Groupe
        libelle="Sa décision"
        icone={<Signature {...I} className="size-4" />}
        compte={1}
        dates={decision.reponse ? (REPONSES_DECISION as any[]).find((x) => x.cle === decision.reponse)?.libelle : 'à noter en fin de réunion'}
      >
        <Ligne
          repere="Réponse"
          etat={<Etat fait={decision.reponse === 'oui'} encours={Boolean(decision.reponse)} />}
          titre="Sa réponse au plan"
          droite={<Choix nom="Sa réponse au plan" options={REPONSES_DECISION} valeur={decision.reponse} changer={(v) => noterObjet(CLE_RST.decision, 'reponse', v)} />}
        />
        {decision.reponse === 'reflechit' ? (
          <Ligne
            repere="Date"
            etat={<Etat fait={Boolean(decision.date_reponse)} />}
            titre="La date à laquelle il nous répond"
            droite={<div className="w-32"><Saisie type="date" value={decision.date_reponse || ''} aria-label="La date de sa réponse" onChange={(ev) => noterObjet(CLE_RST.decision, 'date_reponse', ev.target.value)} /></div>}
          />
        ) : null}
        <Ligne
          repere="Départ"
          etat={<Etat fait={Boolean(decision.demarrage)} />}
          titre="La date de démarrage du premier lot"
          droite={<div className="w-32"><Saisie type="date" value={decision.demarrage || ''} aria-label="La date de démarrage du premier lot" onChange={(ev) => noterObjet(CLE_RST.decision, 'demarrage', ev.target.value)} /></div>}
          dessous={<Saisie value={decision.remarques || ''} placeholder="Ce qu'il a dit, mot pour mot" aria-label="Ce qu'il a dit" onChange={(ev) => noterObjet(CLE_RST.decision, 'remarques', ev.target.value)} />}
        />
      </Groupe>

      <EnvoyerRecapitulatif client={client} s={s} fiche={fiche} decision={decision} recap={recap} signataire={signataire} />
      {recap.envoye_le || validation.le ? (
        <Envoi
          id="eq-rst-valide-titre"
          icone={validation.le ? <Check {...I} className="size-4" /> : <Signature {...I} className="size-4" />}
          titre={validation.le ? 'Plan validé par écrit' : 'Sa confirmation par écrit'}
          texte={
            validation.le
              ? `Noté le ${le(validation.le)}${validation.par ? ` par ${validation.par}` : ''}. Le client est à la Mise en place.`
              : "Quand il répond par mail que le plan lui convient, notez-le ici : le client passe à la Mise en place. S'il demande un changement, corrigez la salle et renvoyez le récapitulatif."
          }
          pied={
            validation.le ? (
              <Bouton variante="outline" taille="sm" onClick={retirerValidation}>
                Retirer la validation
              </Bouton>
            ) : (
              <Bouton taille="sm" onClick={validerPlan}>
                <Check {...I} data-icon="inline-start" />
                Plan validé
              </Bouton>
            )
          }
        />
      ) : null}
    </section>
  );
}

/** L'encart d'envoi du récapitulatif : il s'ouvre dans Mail, Teo le relit et l'envoie. */
function EnvoyerRecapitulatif({ client, s, fiche, decision, recap, signataire }: { client: any; s: any; fiche: any; decision: Note; recap: Note; signataire: string }) {
  const mail: any = R.mail({ client, synthese: s, fiche, signataire });
  const extrait = mail.texte.split('\n\n')[1] || '';
  const pret = Boolean(decision.reponse);
  return (
    <Envoi
      id="eq-rst-env-titre"
      icone={<Mail {...I} className="size-4" />}
      titre={recap.envoye_le ? 'Renvoyer le récapitulatif' : 'Envoyer le récapitulatif'}
      texte={
        recap.envoye_le
          ? `Envoyé le ${le(recap.envoye_le)}${recap.par ? ` par ${recap.par}` : ''}. S'il a fallu corriger le plan, le mail prêt reprend la salle telle qu'elle est.`
          : pret
            ? "Dans les 24 heures : ce qui a été décidé, le plan lot par lot avec les noms et les dates, un mot pour ses équipes, et la demande de confirmer par retour de mail. Il s'ouvre dans Mail : relisez, puis envoyez-le vous-même."
            : "Notez d'abord sa réponse au plan (« Sa décision ») : le récapitulatif part ensuite, même s'il réfléchit."
      }
      mail={{ a: client.email || "L'adresse mail du client, à taper dans Mail", objet: mail.objet, extrait }}
      pied={
        <>
          <Bouton taille="sm" disabled={!pret} onClick={() => naviguer(`/mail?rst=${client.id}`)}>
            <Send {...I} data-icon="inline-start" />
            Ouvrir le mail prêt
          </Bouton>
          <span className="text-muted-foreground text-xs">S&apos;ouvre dans Mail : relisez et envoyez de votre boîte.</span>
        </>
      }
    />
  );
}

const DEMANDE = ['Valider le plan, lot par lot.', 'Choisir par quoi commencer.', 'Nommer, pour chaque lot, la personne qui le suit chez vous.', 'Fixer la date de démarrage du premier lot.'];
const Texte = ({ children }: { children: React.ReactNode }) => <div className="flex flex-col gap-2 text-pretty text-sm">{children}</div>;

/** Le support à projeter : la page d'un devis, en cartes, avec ses propriétés à droite. */
function Support({ client, e }: { client: any; e: any }) {
  const s: any = e.synthese;
  const r = e.fiche.reponses || {};
  const cadre = useRef<HTMLDivElement>(null);
  const ess: any = essentiel(s, r);
  const plan: any[] = R.plan(s, r);
  const cases: any[] = R.grille(s);
  const marche: string[] = ceQuiMarche(e.fiche);
  const [plein, setPlein] = useState(false);
  useEffect(() => {
    const suivre = () => setPlein(document.fullscreenElement === cadre.current);
    document.addEventListener('fullscreenchange', suivre);
    return () => document.removeEventListener('fullscreenchange', suivre);
  }, []);
  const basculerPlein = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void cadre.current?.requestFullscreen?.().catch(() => dire("Le plein écran n'est pas disponible ici."));
  };
  const salle = `/clients/${client.id}?onglet=restitution&poste=reunion&etape=restitution`;
  const eurosAnLigne = (p: any) => (p.euros ? ` · ${eurosLisibles(p.euros)}/an` : '');
  const PRIORITE: Record<string, string> = { dabord: 'Haute', projets: 'Moyenne', petits: 'Moyenne', 'plus-tard': 'Basse', 'a-preciser': 'Sans' };

  return (
    <div ref={cadre} className={cx('flex min-w-0 flex-col gap-4', plein ? 'overflow-y-auto bg-background p-6' : null)} data-plein={plein ? '' : undefined}>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Bouton variante="outline" taille="sm" aria-label={plein ? 'Quitter le plein écran' : 'Plein écran'} onClick={basculerPlein}>
          <Maximize {...I} data-icon="inline-start" />
          {plein ? 'Quitter le plein écran' : 'Plein écran'}
        </Bouton>
        {!plein ? (
          <Bouton variante="outline" taille="sm" aria-label="La salle de la réunion" onClick={() => naviguer(salle)}>
            <LayoutList {...I} data-icon="inline-start" />
            La salle
          </Bouton>
        ) : null}
      </div>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <div className="flex flex-col gap-2">
            <h1 className="font-semibold text-2xl">Restitution de l&apos;audit</h1>
            <div className="flex flex-wrap gap-2">
              <Puce icone={<Users {...I} className="size-3" />}>{client.nom}</Puce>
              <Puce icone={<FolderKanban {...I} className="size-3" />}>{pluriel(plan.length, 'lot', 'lots')}</Puce>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3" aria-label="L'essentiel de l'audit">
            <ChiffreCle titre="Temps perdu" valeur={ess?.heures ? heuresLisibles(ess.heures) : '—'} sous="chaque mois" />
            {ess?.euros ? <ChiffreCle titre="Ce que ce temps coûte" valeur={eurosLisibles(ess.euros)} sous="par an, à votre coût horaire" /> : null}
            <ChiffreCle titre="Le plan" valeur={pluriel(plan.length, 'lot', 'lots')} sous="pour récupérer ce temps" />
          </div>
          <BlocPage titre="L'essentiel">
            <Texte>
              {ess?.causes.length ? (
                <>
                  <p>{ess.causes.length > 1 ? `Les ${ess.causes.length} problèmes qui coûtent le plus :` : 'Le problème qui coûte le plus :'}</p>
                  <Liste
                    numeros
                    items={ess.causes.map((c: any) => (
                      <span key={c.code}>
                        {c.titre}
                        <span className="text-muted-foreground">{` · ${parMois(c.heures)}`}</span>
                      </span>
                    ))}
                  />
                </>
              ) : null}
              {plan[0] ? <p>{`Le plan compte ${pluriel(plan.length, 'lot', 'lots')} et commence par ${plan[0].nom.charAt(0).toLowerCase()}${plan[0].nom.slice(1)}.`}</p> : null}
              <p>Ensemble, il nous reste à valider le plan, à choisir par quoi commencer et à fixer la date de démarrage.</p>
            </Texte>
          </BlocPage>
          <BlocPage titre="Ce qui fonctionne bien chez vous" compte={marche.length ? null : 'À noter dans la préparation'}>
            {marche.length ? (
              <Texte>
                <Liste items={marche} />
              </Texte>
            ) : null}
          </BlocPage>
          {s.circuits.map((c: any, i: number) => (
            <BlocPage key={i} titre={`Votre circuit : ${c.nom}`} compte={pluriel(c.etapes.length, 'étape', 'étapes')}>
              <Rangees>
                {c.etapes.map((x: any, j: number) => (
                  <Rangee
                    key={j}
                    icone={j + 1}
                    titre={
                      <>
                        {x.etape}
                        {x.qui || x.outil ? <span className="text-muted-foreground">{` · ${[x.qui, x.outil].filter(Boolean).join(' · ')}`}</span> : null}
                      </>
                    }
                    droite={x.ressaisie ? 'ressaisie' : null}
                    rouge
                  />
                ))}
              </Rangees>
            </BlocPage>
          ))}
          <BlocPage titre="Les problèmes, du plus coûteux au moins coûteux" compte={pluriel(s.problemes.length, 'problème', 'problèmes')}>
            <Rangees>
              {cases.map((p) => (
                <Rangee
                  key={p.code}
                  icone={<Clock {...I} className="size-4" />}
                  titre={
                    <>
                      {p.titre}
                      {p.source ? <span className="text-muted-foreground">{` · source : ${p.source}`}</span> : null}
                    </>
                  }
                  droite={`${parMois(p.heures)}${eurosAnLigne(p)}`}
                />
              ))}
            </Rangees>
          </BlocPage>
          <BlocPage titre="Par quoi commencer" compte={pluriel(cases.length, 'problème', 'problèmes')}>
            <Rangees>
              {(CASES_GRILLE as any[]).flatMap((g) =>
                cases
                  .filter((p) => p.case === g.cle)
                  .map((p) => (
                    <Rangee key={p.code} icone={<Flag {...I} className="size-4" aria-label={`Priorité ${PRIORITE[g.cle] || 'sans'}`} />} titre={<span title={g.cle === 'a-preciser' ? g.aide : g.titre}>{p.titre}</span>} droite={g.cle === 'a-preciser' ? 'À préciser ensemble' : g.aide} />
                  )),
              )}
            </Rangees>
          </BlocPage>
          <BlocPage titre="Le plan" compte={pluriel(plan.length, 'lot', 'lots')}>
            <Rangees>
              {plan.map((l) => (
                <Rangee key={l.numero} icone={<FolderKanban {...I} className="size-4" />} titre={`Lot ${l.numero} · ${l.nom}`} droite={[l.qui_client, l.debut ? `à partir du ${le(l.debut)}` : 'date à fixer'].filter(Boolean).join(' · ')}>
                  <ul className="flex flex-col gap-0.5 ps-6 text-muted-foreground text-xs">
                    {l.problemes.map((p: any) => (
                      <li key={p.code}>
                        {p.titre}
                        {p.recoit ? ` · ${p.recoit}` : ''}
                      </li>
                    ))}
                  </ul>
                </Rangee>
              ))}
            </Rangees>
          </BlocPage>
          <BlocPage titre="Ce que nous décidons ensemble">
            <Texte>
              <Liste items={DEMANDE} />
            </Texte>
          </BlocPage>
        </div>
        <Carte className="min-w-0" aria-label="Propriétés de la restitution">
          <CarteEntete>
            <CarteTitre>Propriétés</CarteTitre>
          </CarteEntete>
          <CarteContenu className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Puce icone={<Clock {...I} className="size-3" />}>{`${ess?.heures ? heuresLisibles(ess.heures) : '—'} perdues par mois`}</Puce>
              {ess?.euros ? <Puce icone={<Euro {...I} className="size-3" />}>{`${eurosLisibles(ess.euros)} par an`}</Puce> : null}
              <Puce icone={<TriangleAlert {...I} className="size-3" />}>{pluriel(s.problemes.length, 'problème', 'problèmes')}</Puce>
              <Puce icone={<FolderKanban {...I} className="size-3" />}>{pluriel(plan.length, 'lot', 'lots')}</Puce>
            </div>
            <p className="text-muted-foreground text-xs">Client</p>
            <div className="flex flex-wrap gap-2">
              <Puce icone={<Users {...I} className="size-3" />}>{client.nom}</Puce>
            </div>
          </CarteContenu>
        </Carte>
      </div>
    </div>
  );
}
