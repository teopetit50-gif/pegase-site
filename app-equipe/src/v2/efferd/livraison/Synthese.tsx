/* eslint-disable @typescript-eslint/no-explicit-any -- les lignes de la base n'ont pas de types, comme dans l'écran d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   La synthèse et le plan d'un audit sur site (vues « mise-en-commun »,
   « circuits », « reponses-audit », « plan », « document » de l'onglet
   Audit sur site), refaits le 13/12/2026 sur les composants de la
   référence (efferd dashboard-12) : chiffres clés, cartes par groupe à
   rangées, fenêtre au centre pour le détail, page à cartes et propriétés à
   droite pour le compte rendu.
   Données et gestes repris tels quels de src/v2/daliro/SyntheseEquipe.tsx et
   BriqueSocle.tsx : retenir une réponse, noter « revenu », le coût d'une
   heure, Valider, Rouvrir, noter l'envoi, la brique laissée au socle.
   ══════════════════════════════════════════════════════════════════════ */
import { useId, useMemo, useState, type ReactNode } from 'react';
import { ArrowRight, Box, Briefcase, CircleCheck, CircleDashed, Clock, Copy, Euro, FileText, FolderKanban, Inbox, Keyboard, Layers, Link2, Mail, Play, Send, Timer, TriangleAlert, UserRound, Users, Zap } from 'lucide-react';
import { naviguer } from '../../lien';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { copier, dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { sansGras } from '../../../lib/audit.js';
import { jourCourt } from '../../../lib/dates.js';
import { DIT_EFFORT, DIT_TYPE, cartesDocument, chiffrage, codesDesFiches, controleSynthese, etatSynthese, eurosLisibles, gainLot, gainRapide, heuresLisibles, lireSynthese, retenueDe, texteClientDocument } from '../../../lib/synthese-audit.js';
import { CLE_SOCLE_MISSIONS, DIT_DECISION, briqueDeSynthese, champsMission, jjmm, missionsPosees, registre } from '../../../lib/socle.js';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, TABLEAU_RANGEE, cx } from '../ui';
import { ChiffreCle, ENTREE, Fenetre, I, ListeNative, Proprietes, Vide } from '../blocs';
import { MiseEnCommunSocleEfferd } from '../onglets/Journal';
import { BlocPage, Envoi, Etat, Groupe, Intro, LienTexte, Ligne, Liste, Puce, Rangee, Rangees } from './kit';

type Props = { client: any; fiches: any[]; synthese: any; r1: { numero: string; probleme: string }[]; vue: string };
const etatS = etatSynthese as (s: any, o?: { fiches?: any[]; r1?: any[] }) => any;
const controleS = controleSynthese as (s: any, o?: { fiches?: any[]; r1?: any[] }) => any;
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const jourMois = (iso: string | null) => (iso ? `${Number(iso.slice(8, 10))} ${MOIS[Number(iso.slice(5, 7)) - 1]}` : '');
const le = (v: string | null) => (v ? jourCourt(v).toLowerCase() : '');
const parMois = (h: number | null) => (h == null ? '—' : `${heuresLisibles(h)}/mois`);
const lienVue = (clientId: string, vue: string) => `/clients/${clientId}?onglet=sur-site&poste=${vue}`;
const P = { ...I, className: 'size-3' };

/* ═════════ la page, selon la vue ═════════ */
export function SyntheseEfferd({ client, fiches, synthese, r1, vue }: Props) {
  const s = lireSynthese(synthese);
  if (vue === 'circuits') return <Circuits client={client} s={s} />;
  if (!s)
    return (
      <div className="flex min-w-0 flex-col gap-4">
        <Attendre client={client} fiches={fiches} />
        {vue === 'mise-en-commun' ? <MiseEnCommunSocleEfferd client={client} /> : null}
      </div>
    );
  if (vue === 'reponses-audit') return <Reponses client={client} s={s} />;
  if (vue === 'plan') return <Plan s={s} />;
  if (vue === 'document') return <Document client={client} fiches={fiches} s={s} r1={r1} />;
  return <Problemes client={client} fiches={fiches} s={s} r1={r1} />;
}
export default SyntheseEfferd;

function Attendre({ client, fiches }: { client: any; fiches: any[] }) {
  const faites = fiches.filter((f) => f.statut === 'faite').length;
  const releves = codesDesFiches(fiches).size;
  return (
    <Vide
      icone={<FileText {...I} />}
      titre="Pas encore de synthèse"
      action={
        <Bouton variante="outline" taille="sm" href={`/clients/${client.id}?onglet=sur-site&poste=problemes`}>
          Voir les problèmes relevés
        </Bouton>
      }
    >
      {fiches.length ? `${faites}/${fiches.length} fiches poste faites, ${pluriel(releves, 'problème relevé', 'problèmes relevés')} pour l'instant. ` : "Aucune fiche poste pour l'instant. "}
      {`Quand l'audit est fait, demandez à Claude : « fais la synthèse de l'audit de ${client.nom} ».`}
    </Vide>
  );
}

/* Une fenêtre de détail avec « précédent / suivant », comme la carte centrale d'avant. */
type Nav = { position: number; total: number; precedente?: () => void; suivante?: () => void } | null;
function PiedNav({ nav, children }: { nav: Nav; children?: ReactNode }) {
  return (
    <>
      {nav ? (
        <div className="flex flex-1 items-center gap-2">
          <Bouton variante="outline" taille="sm" disabled={!nav.precedente} onClick={nav.precedente}>
            Précédent
          </Bouton>
          <Bouton variante="outline" taille="sm" disabled={!nav.suivante} onClick={nav.suivante}>
            Suivant
          </Bouton>
          <span className="text-muted-foreground text-xs tabular-nums">{`${nav.position}/${nav.total}`}</span>
        </div>
      ) : null}
      {children}
    </>
  );
}

/* ═════════ Problèmes et chiffrage ═════════ */
type LigneP = { genre: 'probleme'; cle: string; p: any; heures: number | null; rang: number } | { genre: 'redemander'; cle: string; x: any; recu: boolean } | { genre: 'manquant'; cle: string; code: string; f: any };

function Problemes({ client, fiches, s, r1 }: { client: any; fiches: any[]; s: any; r1: any[] }) {
  const depot: any = useDepot();
  const ch = chiffrage(s);
  const e = etatS(s, { fiches, r1 });
  const duTerrain = codesDesFiches(fiches);
  const [ouverte, setOuverte] = useState<string | null>(null);
  const [cout, setCout] = useState(false);
  const tete = new Set(ch.tete.map((p: any) => p.code));
  const groupes = useMemo(() => {
    const poles = new Map<string, LigneP[]>();
    ch.lignes.forEach((p: any, i: number) => {
      const pole = p.pole || 'Sans pôle';
      if (!poles.has(pole)) poles.set(pole, []);
      poles.get(pole)!.push({ genre: 'probleme', cle: p.code, p, heures: p.heures, rang: i });
    });
    const liste: { cle: string; libelle: string; icone?: ReactNode; lignes: LigneP[]; dates?: string }[] = [...poles].map(([pole, lignes]) => {
      const h = lignes.map((l: any) => l.heures).filter((x: any) => x != null);
      return { cle: `pole:${pole}`, libelle: pole, lignes, dates: h.length ? parMois(h.reduce((n: number, x: number) => n + x, 0)) : undefined };
    });
    if (e.miseEnCommun.manquants.length)
      liste.push({ cle: 'manquants', libelle: 'Pas encore repris', icone: <TriangleAlert {...I} className="size-4" />, lignes: e.miseEnCommun.manquants.map((code: string) => ({ genre: 'manquant', cle: `m:${code}`, code, f: duTerrain.get(code) })) });
    if (s.a_redemander.length)
      liste.push({ cle: 'redemander', libelle: 'À redemander au client', icone: <Inbox {...I} className="size-4" />, lignes: s.a_redemander.map((x: any) => ({ genre: 'redemander', cle: `r:${x.id}`, x, recu: Boolean(s.recus[x.id]) })), dates: `${e.redemander.recus}/${e.redemander.total} revenus` });
    return liste;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s, fiches]);
  const ordre = groupes.flatMap((g) => g.lignes);
  const rang = ordre.findIndex((l) => l.cle === ouverte);
  const ligne = rang >= 0 ? ordre[rang] : null;
  const nav: Nav = rang < 0 ? null : { position: rang + 1, total: ordre.length, precedente: rang > 0 ? () => setOuverte(ordre[rang - 1].cle) : undefined, suivante: rang < ordre.length - 1 ? () => setOuverte(ordre[rang + 1].cle) : undefined };
  const etatDe = (l: LigneP) =>
    l.genre === 'probleme' ? <Etat fait={l.heures != null} titre={l.heures != null ? 'Chiffré' : 'À chiffrer'} /> : l.genre === 'redemander' ? <Etat fait={l.recu} titre={l.recu ? 'Revenu' : 'À redemander'} /> : <Etat fait={false} encours titre="Pas repris" />;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle titre="Problèmes" indice="Après la mise en commun des fiches poste : les doublons sont fusionnés." valeur={s.problemes.length} sous={`${pluriel(e.miseEnCommun.total, 'relevé', 'relevés')}`} />
        <ChiffreCle titre="Temps perdu" indice="La somme des problèmes chiffrés : minutes à chaque fois × fois par mois." valeur={ch.total ? heuresLisibles(ch.total) : '—'} sous="par mois" />
        <ChiffreCle
          titre="Ce que ce temps coûte"
          indice="Au coût d'une heure chez le client, charges comprises."
          valeur={ch.euros ? eurosLisibles(ch.euros) : '—'}
          sous="par an"
          action={<LienTexte onClick={() => setCout(true)}>{s.cout_horaire ? `Coût d'une heure chez le client : ${s.cout_horaire} €` : "Donner le coût d'une heure"}</LienTexte>}
        />
      </div>
      <Intro>
        {`${pluriel(s.problemes.length, 'problème', 'problèmes')} après la mise en commun (${pluriel(e.miseEnCommun.total, 'relevé', 'relevés')} dans les fiches poste${e.miseEnCommun.fusionnes ? `, ${e.miseEnCommun.fusionnes} fusionné${e.miseEnCommun.fusionnes > 1 ? 's' : ''}` : ''}). `}
        {ch.total ? `${heuresLisibles(ch.total)} perdues par mois${ch.euros ? `, soit ${eurosLisibles(ch.euros)} par an` : ''}` : "Aucun problème chiffré pour l'instant"}
        {ch.sans.length ? ` ; sans chiffre : ${ch.sans.join(', ')}, à redemander, jamais à deviner.` : '.'}
        {e.r1.seuls.length ? ` Problèmes du R1 reliés à aucun problème de l'audit : ${e.r1.seuls.join(', ')}.` : ''}
      </Intro>
      {groupes.map((g) => (
        <Groupe key={g.cle} libelle={g.libelle} icone={g.icone} compte={g.lignes.length} dates={g.dates}>
          {g.lignes.map((l) => {
            const titre = l.genre === 'probleme' ? l.p.titre : l.genre === 'redemander' ? l.x.quoi : l.f?.texte || l.code;
            return (
              <Ligne
                key={l.cle}
                choisie={ouverte === l.cle}
                repere={l.genre === 'probleme' ? l.p.code : l.genre === 'manquant' ? l.code : l.x.code || ''}
                etat={etatDe(l)}
                titre={titre}
                bulle={titre}
                ouvrir={() => setOuverte(l.cle)}
                ouvrirLibelle={titre}
                puces={
                  <>
                    {l.genre === 'probleme' && tete.has(l.p.code) ? <Badge couleur="ambre">Parmi ce qui coûte le plus</Badge> : null}
                    {l.genre === 'probleme' && l.p.fusionnes.length ? (
                      <Puce icone={<Layers {...P} />} titre="Problèmes fusionnés dans celui-ci">
                        {l.p.fusionnes.join(', ')}
                      </Puce>
                    ) : null}
                    {l.genre === 'probleme' && l.p.r1 ? (
                      <Puce icone={<Link2 {...P} />} titre={r1.find((x: any) => x.numero === l.p.r1)?.probleme || 'Problème du compte rendu du R1'}>
                        {`R1 · ${l.p.r1}`}
                      </Puce>
                    ) : null}
                    {l.genre === 'probleme' && l.p.minutes && l.p.fois_mois ? <Puce icone={<Timer {...P} />}>{`${l.p.minutes} min × ${l.p.fois_mois} fois`}</Puce> : null}
                    {l.genre === 'redemander' && l.x.a_qui ? <Puce icone={<Users {...P} />}>{l.x.a_qui}</Puce> : null}
                    {l.genre === 'manquant' && l.f ? <Puce icone={<Briefcase {...P} />}>{l.f.poste}</Puce> : null}
                  </>
                }
                droite={<span className="text-muted-foreground text-xs tabular-nums">{l.genre === 'probleme' ? parMois(l.heures) : l.genre === 'redemander' ? (l.recu ? 'revenu' : '') : ''}</span>}
              />
            );
          })}
        </Groupe>
      ))}
      <MiseEnCommunSocleEfferd client={client} />
      {ligne ? <CarteProbleme key={ligne.cle} client={client} s={s} r1={r1} ligne={ligne} nav={nav} fermer={() => setOuverte(null)} depot={depot} /> : null}
      <CoutHoraire key={String(cout)} ouvert={cout} fermer={() => setCout(false)} s={s} depot={depot} />
    </div>
  );
}

function CarteProbleme({ client, s, r1, ligne: l, nav, fermer, depot }: { client: any; s: any; r1: any[]; ligne: LigneP; nav: Nav; fermer: () => void; depot: any }) {
  const fermerBtn = (
    <Bouton variante="outline" onClick={fermer}>
      Fermer
    </Bouton>
  );
  if (l.genre === 'redemander') {
    return (
      <Fenetre
        ouverte
        fermer={fermer}
        large
        titre={l.x.quoi}
        description={`Audit · À redemander · ${l.recu ? 'Revenu' : 'À redemander'}`}
        pied={
          <PiedNav nav={nav}>
            {fermerBtn}
            <Bouton variante={l.recu ? 'outline' : 'default'} onClick={() => void tenter(() => depot.cocherRecuSynthese(s.id, l.x.id, !l.recu), l.recu ? 'Remis à redemander' : 'Noté revenu')}>
              {l.recu ? 'Remettre à redemander' : 'Noter revenu'}
            </Bouton>
          </PiedNav>
        }
      >
        <div className="flex flex-col gap-4 text-sm">
          {l.recu ? <p className="text-muted-foreground">{`Revenu le ${le(s.recus[l.x.id]?.le)}${s.recus[l.x.id]?.par ? ` (noté par ${s.recus[l.x.id].par})` : ''}. Demandez à Claude de reprendre le chiffre.`}</p> : null}
          <Proprietes lignes={[['À qui', l.x.a_qui || '—'], ...(l.x.code ? ([['Problème', l.x.code]] as [ReactNode, ReactNode][]) : []), ['Client', client.nom]]} />
        </div>
      </Fenetre>
    );
  }
  if (l.genre === 'manquant') {
    return (
      <Fenetre ouverte fermer={fermer} large titre={`${l.code} · ${l.f?.texte || ''}`} description="Audit · Pas encore repris" pied={<PiedNav nav={nav}>{fermerBtn}</PiedNav>}>
        <div className="flex flex-col gap-4 text-sm">
          <p className="text-muted-foreground">Ce problème est noté dans une fiche poste, mais la synthèse ne le reprend pas et ne l&apos;a fusionné dans aucun autre. Demandez à Claude de le reprendre.</p>
          <Proprietes lignes={[['Pôle', l.f?.pole || '—'], ['Poste', l.f?.poste || '—'], ...(l.f?.temps ? ([['Temps noté', l.f.temps]] as [ReactNode, ReactNode][]) : [])]} />
        </div>
      </Fenetre>
    );
  }
  const p = l.p;
  const euros = s.cout_horaire && l.heures != null ? eurosLisibles(l.heures * 12 * s.cout_horaire) : null;
  const du1 = p.r1 ? r1.find((x: any) => x.numero === p.r1) : null;
  const r = retenueDe(s, p.code);
  return (
    <Fenetre ouverte fermer={fermer} large titre={`${p.code} · ${p.titre}`} description={`Audit · ${p.pole || 'Problème'} · ${l.heures != null ? `Chiffré, ${parMois(l.heures)}` : 'À chiffrer'}`} pied={<PiedNav nav={nav}>{fermerBtn}</PiedNav>}>
      <div className="flex flex-col gap-4 text-sm">
        <div className="flex flex-col gap-1 rounded-lg border bg-card p-3">
          <p className="font-medium">Le chiffre</p>
          <p className="text-pretty text-muted-foreground">
            {p.minutes && p.fois_mois
              ? `${p.minutes} min à chaque fois × ${p.fois_mois} fois par mois${euros ? `, soit ${euros} par an à ${s.cout_horaire} € de l'heure` : ''}.`
              : 'Pas encore chiffré : la durée ou le nombre de fois manque. À redemander au client, jamais à deviner.'}
          </p>
          {p.source ? <p className="text-muted-foreground">Source : {p.source}</p> : null}
        </div>
        <Proprietes
          lignes={[
            ['Pôle', p.pole || '—'],
            ...(p.fusionnes.length ? ([['Fusionnés', p.fusionnes.join(', ')]] as [ReactNode, ReactNode][]) : []),
            ['Problème du R1', du1 ? `${du1.numero} · ${du1.probleme}` : p.r1 || 'Aucun'],
            ['Réponses', p.reponses.length ? `${p.reponses.length} proposées${r ? `, ${r.lettre} retenue` : ''}` : 'Pas encore proposées'],
          ]}
        />
      </div>
    </Fenetre>
  );
}

function CoutHoraire({ ouvert, fermer, s, depot }: { ouvert: boolean; fermer: () => void; s: any; depot: any }) {
  const champ = useId();
  const [valeur, setValeur] = useState(s.cout_horaire ? String(s.cout_horaire) : '');
  const [envoi, setEnvoi] = useState(false);
  const nombre = valeur.trim() === '' ? null : Number(valeur.replace(',', '.'));
  const bon = nombre === null || (Number.isFinite(nombre) && nombre > 0 && nombre < 1000);
  const enregistrer = async () => {
    if (!bon || envoi) return;
    setEnvoi(true);
    const ok = await tenter(() => depot.modifierSynthese(s.id, { cout_horaire: nombre }), nombre === null ? "Coût d'une heure retiré : tout se dit en heures" : "Coût d'une heure enregistré");
    setEnvoi(false);
    if (ok !== false) fermer();
  };
  return (
    <Fenetre
      ouverte={ouvert}
      fermer={fermer}
      fermable={!envoi}
      titre="Le coût d'une heure chez le client"
      description="Donné par le client au lancement, charges comprises. Sans lui, tout se dit en heures ; avec lui, chaque problème a aussi son coût par an."
      pied={
        <>
          <Bouton variante="outline" onClick={fermer} disabled={envoi}>
            Annuler
          </Bouton>
          <Bouton disabled={!bon || envoi} onClick={() => void enregistrer()}>
            {envoi ? 'Enregistrement…' : 'Enregistrer'}
          </Bouton>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <label htmlFor={champ} className="sr-only">
          Coût d&apos;une heure, en euros
        </label>
        <input id={champ} className={ENTREE} inputMode="decimal" value={valeur} placeholder="Par exemple 32" onChange={(e) => setValeur(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && void enregistrer()} />
        {bon ? null : (
          <p role="alert" className="text-destructive text-sm">
            Un montant en euros, entre 1 et 999.
          </p>
        )}
      </div>
    </Fenetre>
  );
}

/* ═════════ Réponses ═════════ */
function Reponses({ client, s }: { client: any; s: any }) {
  const depot: any = useDepot();
  const ch = chiffrage(s);
  const heures = new Map<string, number | null>(ch.lignes.map((p: any) => [p.code, p.heures]));
  const groupes = [
    { cle: 'choisir', libelle: 'À choisir', liste: s.problemes.filter((p: any) => p.reponses.length && !retenueDe(s, p.code)) },
    { cle: 'retenues', libelle: 'Retenues', liste: s.problemes.filter((p: any) => retenueDe(s, p.code)) },
    { cle: 'sans', libelle: 'Sans réponse proposée', liste: s.problemes.filter((p: any) => !p.reponses.length) },
  ];
  const premier = groupes.find((g) => g.liste.length)?.liste[0]?.code ?? null;
  const [choix, setChoix] = useState<string | null>(premier);
  const p = s.problemes.find((x: any) => x.code === choix) ?? null;
  const retenue = p ? retenueDe(s, p.code) : null;
  const retenir = (lettre: string | null) => void tenter(() => depot.choisirReponseSynthese(s.id, p.code, lettre), lettre ? `Réponse ${lettre} retenue pour ${p.code}` : `${p.code} : plus de réponse retenue`);
  const nbRetenues = s.problemes.filter((x: any) => retenueDe(s, x.code)).length;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Intro>
        {`${nbRetenues} sur ${s.problemes.length} avec une réponse retenue. `}
        Claude propose deux ou trois réponses par problème ; l&apos;équipe en retient une. Ce qui part chez le client dit « ce que vous recevez », jamais ce qui existe déjà ou ce qui se construit.
        {s.validee_le ? ' Le compte rendu est validé : les réponses retenues sont figées. « Rouvrir » dans le compte rendu pour en changer.' : ''}
      </Intro>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4">
          {groupes.map((g) =>
            g.liste.length ? (
              <Carte key={g.cle} className="min-w-0" aria-label={g.libelle}>
                <CarteEntete>
                  <CarteTitre>
                    {g.libelle}
                    <span className="text-muted-foreground tabular-nums">{g.liste.length}</span>
                  </CarteTitre>
                </CarteEntete>
                <CarteContenu>
                  <ul className="rounded-lg border bg-card">
                    {g.liste.map((x: any) => {
                      const r = retenueDe(s, x.code);
                      return (
                        <li key={x.code} className={cx(TABLEAU_RANGEE, choix === x.code ? 'bg-muted' : null)} aria-current={choix === x.code ? 'true' : undefined}>
                          <button type="button" className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm" onClick={() => setChoix(x.code)}>
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                              <span className="truncate font-medium">{`${x.code} · ${x.titre}`}</span>
                              <span className="text-muted-foreground text-xs">{r ? `Retenue : ${r.lettre}` : `${pluriel(x.reponses.length, 'réponse', 'réponses')} · ${parMois(heures.get(x.code) ?? null)}`}</span>
                            </span>
                            <ArrowRight {...I} className="size-4 shrink-0 text-muted-foreground" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </CarteContenu>
              </Carte>
            ) : null,
          )}
        </div>
        <Carte className="min-w-0 lg:col-span-2" aria-label="Réponses proposées">
          <CarteEntete className="flex-wrap gap-y-2">
            <CarteTitre>Réponses proposées</CarteTitre>
            <Bouton variante="outline" taille="sm" href={lienVue(client.id, 'plan')}>
              Plan de mise en place
              <ArrowRight {...I} data-icon="inline-end" />
            </Bouton>
          </CarteEntete>
          <CarteContenu className="flex flex-col gap-4">
            {p ? (
              <>
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-sm">{`${p.code} · ${p.titre}`}</p>
                  <p className="text-muted-foreground text-xs">{[p.pole, parMois(heures.get(p.code) ?? null)].filter(Boolean).join(' · ')}</p>
                </div>
                {p.reponses.length ? (
                  <Rangees>
                    {p.reponses.map((r: any) => (
                      <Rangee
                        key={r.lettre}
                        icone={retenue?.lettre === r.lettre ? <CircleCheck {...I} className="size-4 text-foreground" /> : <CircleDashed {...I} className="size-4" />}
                        titre={
                          <span className="flex flex-col gap-0.5">
                            <span className="font-medium">{`${r.lettre} · ${r.titre}`}</span>
                            <span className="text-muted-foreground text-xs">{[r.recoit, r.effort ? `Effort ${DIT_EFFORT[r.effort].toLowerCase()}` : null, r.type ? `Interne : ${DIT_TYPE[r.type]}` : null].filter(Boolean).join(' · ')}</span>
                          </span>
                        }
                        droite={
                          s.validee_le ? null : retenue?.lettre === r.lettre ? (
                            <Bouton variante="secondary" taille="xs" onClick={() => retenir(null)}>
                              Ne plus retenir {r.lettre}
                            </Bouton>
                          ) : (
                            <Bouton variante="outline" taille="xs" onClick={() => retenir(r.lettre)}>
                              Retenir {r.lettre}
                            </Bouton>
                          )
                        }
                      />
                    ))}
                  </Rangees>
                ) : (
                  <p className="text-muted-foreground text-sm">Pas encore de réponse proposée : demandez à Claude de les proposer.</p>
                )}
              </>
            ) : (
              <p className="text-muted-foreground text-sm">Choisissez un problème pour voir ses réponses.</p>
            )}
          </CarteContenu>
        </Carte>
      </div>
    </div>
  );
}

/* ═════════ Plan de mise en place ═════════ */
function Plan({ s }: { s: any }) {
  const [ouvert, setOuvert] = useState<number | null>(null);
  const e = etatS(s);
  const lignes = s.lots.map((l: any) => {
    const ps = l.problemes.map((c: string) => s.problemes.find((p: any) => p.code === c)).filter(Boolean);
    const sansReponse = ps.filter((p: any) => !retenueDe(s, p.code));
    const sante: 'on' | 'risk' | 'off' = !l.qui_client || !l.debut ? 'off' : sansReponse.length ? 'risk' : 'on';
    const santeTexte = sante === 'off' ? 'Sans date ou sans personne côté client' : sansReponse.length ? `Réponse pas encore retenue : ${sansReponse.map((p: any) => p.code).join(', ')}` : 'Chaque problème a sa réponse retenue';
    const rapide = ps.some((p: any) => gainRapide(s, p));
    return { l, ps, sante, santeTexte, rapide, gain: gainLot(s, l) };
  });
  const lot = ouvert === null ? null : lignes[ouvert];
  const nav: Nav = ouvert === null ? null : { position: ouvert + 1, total: lignes.length, precedente: ouvert > 0 ? () => setOuvert(ouvert - 1) : undefined, suivante: ouvert < lignes.length - 1 ? () => setOuvert(ouvert + 1) : undefined };
  const SANTE = { on: 'emeraude', risk: 'ambre', off: 'rouge' } as const;
  const DIT_SANTE = { on: 'Prêt', risk: 'À risque', off: 'Incomplet' };

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Intro>
        {s.lots.length ? `${pluriel(s.lots.length, 'lot', 'lots')}, dans l'ordre où on les livre. Un clic ouvre le lot.` : "Pas encore de plan : quand les réponses sont retenues, demandez à Claude d'écrire le plan de mise en place."}
        {e.plan.horsLot.length ? ` Retenus mais dans aucun lot : ${e.plan.horsLot.join(', ')}.` : ''}
      </Intro>
      {s.lots.length ? (
        <Groupe libelle="Lots du plan de mise en place" icone={<FolderKanban {...I} className="size-4" />} compte={s.lots.length}>
          {lignes.map((x: any, i: number) => (
            <Ligne
              key={x.l.numero}
              repere={`Lot ${x.l.numero}`}
              etat={<Etat fait={x.sante === 'on'} encours={x.sante === 'risk'} titre={x.santeTexte} />}
              titre={x.l.nom}
              ouvrir={() => setOuvert(i)}
              ouvrirLibelle={`Lot ${x.l.numero} · ${x.l.nom}`}
              puces={
                <>
                  <Badge couleur={SANTE[x.sante as 'on']} titre={x.santeTexte}>
                    {DIT_SANTE[x.sante as 'on']}
                  </Badge>
                  {x.rapide ? <Badge couleur="contour" titre="Gain rapide : coûte plus que la moyenne, peu d'effort">Gain rapide</Badge> : null}
                  <Puce icone={<Layers {...P} />}>{pluriel(x.ps.length, 'problème', 'problèmes')}</Puce>
                  <Puce icone={<Clock {...P} />} titre={x.l.debut ? `Du ${jourMois(x.l.debut)} au ${jourMois(x.l.fin)}` : 'Pas encore daté'}>
                    {x.l.fin ? jourMois(x.l.fin) : 'Pas encore daté'}
                  </Puce>
                </>
              }
              droite={
                <>
                  {x.l.qui_omega ? <Avatar nom={x.l.qui_omega} titre={`Chez nous : ${x.l.qui_omega}`} /> : <span className="text-muted-foreground text-xs">Chez nous : à désigner</span>}
                  <span className="text-muted-foreground text-xs tabular-nums">{parMois(x.gain.heures)}</span>
                </>
              }
            />
          ))}
        </Groupe>
      ) : null}
      {s.volumes.length ? (
        <BlocPage titre="Volumes relevés" compte="Interne : pour le prix à la pièce que Teo fixe lui-même, ils ne partent pas chez le client">
          <Rangees>
            {s.volumes.map((v: any, i: number) => (
              <Rangee key={i} icone={<Box {...I} className="size-4" />} titre={<span title={v.source}>{`${v.quoi}${v.source ? ` · ${v.source}` : ''}`}</span>} droite={`${v.par_mois ?? '—'} par mois`} />
            ))}
          </Rangees>
        </BlocPage>
      ) : null}
      {lot ? (
        <Fenetre
          ouverte
          fermer={() => setOuvert(null)}
          large
          titre={`Lot ${lot.l.numero} : ${lot.l.nom}`}
          description={`${lot.santeTexte}${lot.gain.heures != null ? ` · ${parMois(lot.gain.heures)}` : ''} · ${lot.l.debut ? `Du ${jourMois(lot.l.debut)} au ${jourMois(lot.l.fin)}` : 'Pas encore daté'}`}
          pied={
            <PiedNav nav={nav}>
              <Bouton variante="outline" onClick={() => setOuvert(null)}>
                Fermer
              </Bouton>
            </PiedNav>
          }
        >
          <div className="flex flex-col gap-4 text-sm">
            {lot.l.livre ? (
              <div className="flex flex-col gap-1 rounded-lg border bg-card p-3">
                <p className="font-medium">Ce que le client reçoit</p>
                <p className="text-pretty text-muted-foreground">{lot.l.livre}</p>
              </div>
            ) : null}
            <Proprietes
              lignes={[
                ['Côté client', lot.l.qui_client || 'À désigner'],
                ['Chez nous', lot.l.qui_omega || 'À désigner'],
                ...(lot.l.charge_jours ? ([['Charge', pluriel(lot.l.charge_jours, 'jour', 'jours')]] as [ReactNode, ReactNode][]) : []),
                ...(lot.gain.euros ? ([['Gain par an', eurosLisibles(lot.gain.euros)]] as [ReactNode, ReactNode][]) : []),
              ]}
            />
            <p className="font-medium">{pluriel(lot.ps.length, 'problème', 'problèmes')}</p>
            <Rangees>
              {lot.ps.map((p: any) => {
                const r = retenueDe(s, p.code);
                return (
                  <Rangee
                    key={p.code}
                    titre={
                      <span className="flex flex-col gap-0.5">
                        <span className="font-medium">{`${p.code} · ${p.titre}`}</span>
                        <span className="text-muted-foreground text-xs">
                          {r ? `Réponse ${r.lettre} : ${r.titre}` : 'Réponse pas encore retenue'}
                          {gainRapide(s, p) ? ' · gain rapide' : ''}
                        </span>
                      </span>
                    }
                  />
                );
              })}
            </Rangees>
          </div>
        </Fenetre>
      ) : null}
    </div>
  );
}

/* ═════════ Circuits : une carte par circuit, une étape par bloc, le détail à droite ═════════ */
function Circuits({ client, s }: { client: any; s: any }) {
  const [bloc, setBloc] = useState<string | null>(null);
  const circuits: any[] = s?.circuits ?? [];
  const [ci, ej] = bloc ? (bloc.match(/^c(\d+)(?:e(\d+))?$/)?.slice(1) ?? []) : [];
  const circuit = ci != null ? circuits[Number(ci)] : null;
  const etape = circuit && ej != null ? circuit.etapes[Number(ej)] : null;
  const ressaisies = circuits.reduce((n: number, c: any) => n + c.etapes.filter((e: any) => e.ressaisie).length, 0);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            {`Circuits · ${client.nom}`}
            <Badge couleur={circuits.length ? (ressaisies ? 'ambre' : 'emeraude') : 'neutre'}>{circuits.length ? pluriel(ressaisies, 'ressaisie', 'ressaisies') : 'Aucun circuit'}</Badge>
          </CarteTitre>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Bouton variante="outline" taille="sm" href={lienVue(client.id, 'mise-en-commun')}>
              Problèmes et chiffrage
            </Bouton>
            <Bouton taille="sm" href={lienVue(client.id, 'plan')}>
              Plan de mise en place
            </Bouton>
          </div>
        </CarteEntete>
      </Carte>
      {!circuits.length ? (
        <Vide icone={<Play {...I} />} titre={s ? 'Aucun circuit' : 'Pas encore de synthèse'}>
          {s ? 'Claude dessine les circuits avec la synthèse : une commande, une facture, étape par étape.' : `Quand l'audit est fait, demandez à Claude : « fais la synthèse de l'audit de ${client.nom} ».`}
        </Vide>
      ) : (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            {circuits.map((c: any, i: number) => (
              <Carte key={i} className="min-w-0" aria-label={`Circuit : ${c.nom}`}>
                <CarteEntete>
                  <CarteTitre>
                    <button type="button" className="flex items-center gap-2 underline-offset-4 hover:underline" aria-pressed={bloc === `c${i}`} onClick={() => setBloc(`c${i}`)}>
                      <Play {...I} className="size-4" />
                      {c.nom}
                    </button>
                    <span className="font-normal text-muted-foreground text-xs">{pluriel(c.etapes.length, 'étape', 'étapes')}</span>
                  </CarteTitre>
                </CarteEntete>
                <CarteContenu>
                  <ol className="flex flex-col gap-2 sm:flex-row flex-wrap">
                    {c.etapes.map((e: any, j: number) => {
                      const id = `c${i}e${j}`;
                      return (
                        <li key={j} className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label={`${c.nom}, étape ${j + 1} : ${e.etape}`}
                            aria-pressed={bloc === id}
                            onClick={() => setBloc(id)}
                            className={cx('flex w-full flex-col gap-1 rounded-lg border bg-card p-3 text-left text-sm sm:w-56', bloc === id ? 'ring-2 ring-ring' : null)}
                          >
                            <span className="flex items-center gap-2 text-muted-foreground text-xs">
                              {e.ressaisie ? <Keyboard {...I} className="size-3" /> : <Zap {...I} className="size-3" />}
                              {e.ressaisie ? 'Ressaisie' : 'Étape'}
                              <span className="tabular-nums">{j + 1}</span>
                            </span>
                            <span className="font-medium">{e.etape}</span>
                            {e.qui ? (
                              <span className="flex items-center gap-1 text-muted-foreground text-xs">
                                <UserRound {...P} />
                                {e.qui}
                              </span>
                            ) : null}
                            {e.outil ? (
                              <span className="flex items-center gap-1 text-muted-foreground text-xs">
                                <Layers {...P} />
                                {e.outil}
                              </span>
                            ) : null}
                            {e.problemes.length ? (
                              <span className="flex items-center gap-1 text-muted-foreground text-xs">
                                <FileText {...P} />
                                {e.problemes.join(', ')}
                              </span>
                            ) : null}
                          </button>
                          {j < c.etapes.length - 1 ? <ArrowRight {...I} className="hidden size-4 shrink-0 text-muted-foreground sm:block" /> : null}
                        </li>
                      );
                    })}
                  </ol>
                </CarteContenu>
              </Carte>
            ))}
          </div>
          <Carte className="min-w-0" aria-label={etape ? 'Une étape' : circuit ? 'Un circuit' : 'Étapes'}>
            <CarteEntete className="flex-wrap gap-y-2">
              <CarteTitre>{etape ? (etape.ressaisie ? 'Une ressaisie' : 'Une étape') : circuit ? 'Un circuit' : 'Étapes'}</CarteTitre>
              {bloc ? (
                <Bouton variante="ghost" taille="xs" onClick={() => setBloc(null)}>
                  Retour
                </Bouton>
              ) : null}
            </CarteEntete>
            <CarteContenu className="text-sm">
              {etape ? (
                <Proprietes
                  lignes={[
                    ['Circuit', circuit.nom],
                    ['Étape', `${Number(ej) + 1} sur ${circuit.etapes.length} · ${etape.etape}`],
                    ['Qui', etape.qui || '—'],
                    ['Outil', etape.outil || '—'],
                    ['Ressaisie', etape.ressaisie ? 'Oui : la même information est retapée ici' : 'Non'],
                    ['Problèmes', etape.problemes.length ? etape.problemes.join(', ') : 'Aucun'],
                  ]}
                />
              ) : circuit ? (
                <Proprietes
                  lignes={[
                    ['Circuit', circuit.nom],
                    ['Étapes', String(circuit.etapes.length)],
                    ['Ressaisies', String(circuit.etapes.filter((e: any) => e.ressaisie).length)],
                  ]}
                />
              ) : (
                <div className="flex flex-col gap-4">
                  {circuits.map((c: any, i: number) => (
                    <div key={i} className="flex flex-col gap-2">
                      <p className="font-medium">{c.nom}</p>
                      <ul className="rounded-lg border bg-card">
                        {c.etapes.map((e: any, j: number) => (
                          <li key={j} className={TABLEAU_RANGEE}>
                            <button type="button" className="flex w-full items-start gap-2 px-3 py-2 text-left" onClick={() => setBloc(`c${i}e${j}`)}>
                              {e.ressaisie ? <Keyboard {...I} className="mt-0.5 size-4 shrink-0 text-muted-foreground" /> : <Zap {...I} className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}
                              <span className="flex min-w-0 flex-col">
                                <span>{e.etape}</span>
                                <span className="text-muted-foreground text-xs">{[e.qui, e.outil, e.ressaisie ? 'ressaisie' : null].filter(Boolean).join(' · ')}</span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </CarteContenu>
          </Carte>
        </div>
      )}
    </div>
  );
}

/* ═════════ Compte rendu et plan : la page d'un devis, en cartes, les propriétés à droite ═════════ */
function TexteBrut({ brut }: { brut: string }) {
  const blocs = sansGras(brut || '')
    .split(/\n\s*\n/)
    .map((b: string) => b.trim())
    .filter(Boolean);
  return (
    <div className="flex flex-col gap-2 text-pretty text-sm">
      {blocs.map((b: string, i: number) => {
        const lignes = b.split('\n');
        if (lignes.every((l) => /^\s*[-•*]\s+/.test(l))) return <Liste key={i} items={lignes.map((l) => l.replace(/^\s*[-•*]\s+/, ''))} />;
        return <p key={i}>{lignes.join(' ')}</p>;
      })}
    </div>
  );
}

function Document({ client, fiches, s, r1 }: { client: any; fiches: any[]; s: any; r1: any[] }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const cartes = cartesDocument(s.document);
  const controle = controleS(s, { fiches, r1 });
  const libelleEtat = s.envoyee_le ? 'Envoyé' : s.validee_le ? 'Validé' : s.document ? 'À valider' : 'À écrire';
  const couleurEtat = s.envoyee_le ? 'emeraude' : s.validee_le ? 'contour' : s.document ? 'ambre' : 'neutre';
  const ch = chiffrage(s);
  const valider = (oui: boolean) => void tenter(() => depot.validerSynthese(s.id, oui), oui ? "Compte rendu d'audit validé" : 'Rouvert : Claude peut de nouveau le corriger');
  const noterEnvoi = (oui: boolean) =>
    oui
      ? ui.confirmer({
          titre: "Noter l'envoi ?",
          libelle: "Noter l'envoi",
          texte: `Vous avez envoyé vous-même le compte rendu d'audit et le plan à ${client.nom}. L'app le note ; rien ne part d'ici.`,
          faire: () => depot.noterEnvoiSynthese(s.id, true),
          fait: 'Envoi noté',
        })
      : void tenter(() => depot.noterEnvoiSynthese(s.id, false), 'Envoi retiré');
  const copierClient = async () => {
    await copier(sansGras(texteClientDocument(s.document)));
    dire('Compte rendu copié, sans la carte interne.');
  };
  const journal = [
    { quand: s.cree_le, qui: s.source === 'claude' ? 'Claude' : s.auteur || 'Omega', quoi: 'a écrit la synthèse' },
    s.maj_le && s.maj_le !== s.cree_le ? { quand: s.maj_le, qui: '', quoi: 'Dernière modification' } : null,
    s.validee_le ? { quand: s.validee_le, qui: s.validee_par || '', quoi: 'a validé' } : null,
    s.envoyee_le ? { quand: s.envoyee_le, qui: s.envoyee_par || '', quoi: "a noté l'envoi" } : null,
  ].filter(Boolean) as { quand: string; qui: string; quoi: string }[];
  const points: any[] = controle.points;

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <div className="flex flex-col gap-2">
          <h1 className="font-semibold text-2xl">Compte rendu d&apos;audit et plan</h1>
          <div className="flex flex-wrap gap-2">
            <Badge couleur={couleurEtat}>{libelleEtat}</Badge>
            <Puce icone={<Users {...P} />}>{client.nom}</Puce>
          </div>
          <p className="text-pretty text-muted-foreground text-sm">
            {s.envoyee_le
              ? `Envoyé le ${le(s.envoyee_le)}${s.envoyee_par ? ` par ${s.envoyee_par}` : ''}. Étape suivante : le présenter au client et lui faire valider le plan par écrit.`
              : s.validee_le
                ? `Validé le ${le(s.validee_le)}${s.validee_par ? ` par ${s.validee_par}` : ''}. Ouvrez le mail prêt plus bas, envoyez-le vous-même, puis notez l'envoi.`
                : s.document
                  ? 'Écrit par Claude à partir des fiches poste, des circuits, des réponses retenues et du plan. Relisez, regardez le contrôle, puis validez. Rien ne part d’ici.'
                  : `Pas encore écrit. Quand le plan est prêt, demandez à Claude : « écris le compte rendu d'audit de ${client.nom} ».`}
          </p>
          {!s.validee_le && controle.alertes ? <p className="text-destructive text-sm">{`${pluriel(controle.alertes, 'point à regarder', 'points à regarder')} avant de valider.`}</p> : null}
        </div>
        {!s.validee_le ? (
          <BlocPage titre="Avant de valider" compte={`${points.filter((x) => x.etat === 'ok').length}/${points.length}`}>
            <Rangees>
              {points.map((x) => (
                <Rangee
                  key={x.cle}
                  icone={x.etat === 'alerte' ? <TriangleAlert {...I} className="size-4 text-destructive" /> : <Etat fait={x.etat === 'ok'} />}
                  titre={
                    <>
                      {x.titre} <span className="text-muted-foreground">· {x.detail}</span>
                    </>
                  }
                />
              ))}
            </Rangees>
          </BlocPage>
        ) : null}
        {cartes.map((c: any, i: number) => (
          <BlocPage key={c.id ?? i} titre={c.titre} compte={c.interne ? 'Interne : ne part pas chez le client' : null}>
            <TexteBrut brut={c.brut} />
          </BlocPage>
        ))}
        <BriqueSocle s={s} />
        <Carte className="min-w-0" aria-label="Activité">
          <CarteEntete>
            <CarteTitre>Activité</CarteTitre>
          </CarteEntete>
          <CarteContenu>
            <ul className="flex flex-col gap-2 text-sm">
              {journal.map((x, i) => (
                <li key={i} className="flex flex-wrap items-center gap-2">
                  {x.qui ? <Avatar nom={x.qui} /> : null}
                  {x.qui ? <span className="font-medium">{x.qui}</span> : null}
                  <span>{x.quoi}</span>
                  <span className="text-muted-foreground" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-muted-foreground">{le(x.quand)}</span>
                </li>
              ))}
            </ul>
          </CarteContenu>
        </Carte>
        {s.document ? <EnvoyerSynthese client={client} s={s} /> : null}
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        {s.document ? (
          <Carte className="min-w-0" aria-label="Actions du compte rendu">
            <CarteEntete>
              <CarteTitre>Actions</CarteTitre>
            </CarteEntete>
            <CarteContenu className="flex flex-wrap gap-2">
              {s.envoyee_le ? (
                <Bouton variante="outline" taille="sm" aria-label="Retirer l'envoi" onClick={() => noterEnvoi(false)}>
                  <Send {...I} data-icon="inline-start" />
                  Retirer l&apos;envoi
                </Bouton>
              ) : s.validee_le ? (
                <>
                  <Bouton taille="sm" aria-label="Noter l'envoi" onClick={() => noterEnvoi(true)}>
                    <Send {...I} data-icon="inline-start" />
                    Noter l&apos;envoi
                  </Bouton>
                  <Bouton variante="outline" taille="sm" aria-label="Rouvrir" onClick={() => valider(false)}>
                    Rouvrir
                  </Bouton>
                </>
              ) : (
                <Bouton taille="sm" aria-label="Valider" onClick={() => valider(true)}>
                  <CircleCheck {...I} data-icon="inline-start" />
                  Valider
                </Bouton>
              )}
              <Bouton variante="outline" taille="sm" aria-label="Copier pour le client" title="Copier pour le client (sans la carte interne)" onClick={() => void copierClient()}>
                <Copy {...I} data-icon="inline-start" />
                Copier pour le client
              </Bouton>
            </CarteContenu>
          </Carte>
        ) : null}
        <Carte className="min-w-0" aria-label="Propriétés du compte rendu">
          <CarteEntete>
            <CarteTitre>Propriétés</CarteTitre>
          </CarteEntete>
          <CarteContenu className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge couleur={couleurEtat}>{libelleEtat}</Badge>
              <Puce icone={<Clock {...P} />}>{`${ch.total ? heuresLisibles(ch.total) : '—'} perdues par mois`}</Puce>
              {ch.euros ? <Puce icone={<Euro {...P} />}>{`${eurosLisibles(ch.euros)} par an`}</Puce> : null}
              <Puce icone={<FolderKanban {...P} />}>{pluriel(s.lots.length, 'lot', 'lots')}</Puce>
              {s.sources ? <Puce icone={<FileText {...P} />}>{s.sources}</Puce> : null}
            </div>
            <p className="text-muted-foreground text-xs">Client</p>
            <div className="flex flex-wrap gap-2">
              <Puce icone={<Users {...P} />}>{client.nom}</Puce>
              {client.email ? <Puce icone={<Mail {...P} />}>{client.email}</Puce> : null}
            </div>
          </CarteContenu>
        </Carte>
      </div>
    </div>
  );
}

function EnvoyerSynthese({ client, s }: { client: any; s: any }) {
  const texte = sansGras(texteClientDocument(s.document));
  const extrait = texte
    .split('\n')
    .map((l: string) => l.replace(/^#+\s*/, '').trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(' ');
  const pret = Boolean(s.validee_le);
  return (
    <Envoi
      id="dal-env-titre"
      icone={<Mail {...I} className="size-4" />}
      titre={s.envoyee_le ? 'Renvoyer le compte rendu au client' : 'Envoyer le compte rendu au client'}
      texte={pret ? "Le mail est prêt, sans la carte interne. Il s'ouvre dans Mail : relisez, puis envoyez-le vous-même." : "Le mail est écrit, mais le compte rendu n'est pas encore validé : validez-le, puis envoyez."}
      mail={{ a: client.email || "L'adresse mail du client, à taper dans Mail", objet: `Compte rendu d'audit et plan de mise en place — ${client.nom}`, extrait }}
      pied={
        <>
          <Bouton taille="sm" disabled={!pret} onClick={() => naviguer(`/mail?syn=${s.id}`)}>
            <Send {...I} data-icon="inline-start" />
            Ouvrir le mail prêt
          </Bouton>
          <span className="text-muted-foreground text-xs">S&apos;ouvre dans Mail : relisez, envoyez, puis notez l&apos;envoi ici.</span>
        </>
      }
    />
  );
}

/* ═════════ La brique laissée au socle (repris de daliro/BriqueSocle.tsx) ═════════ */
const AUCUNE = 'aucune';
function BriqueSocle({ s }: { s: any }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const [carte, setCarte] = useState(false);
  const b: any = briqueDeSynthese(etat, s.id);
  const pose = missionsPosees(etat);
  const titre = b ? (b.reponse === 'brique' ? `Brique : ${b.brique?.nom || 'retirée du registre'}` : 'Aucune brique : cette mission reste du conseil') : 'Pas encore répondu';
  const sous = b ? [b.par ? `par ${b.par}` : null, b.le ? `le ${jjmm(b.le)}` : null, b.note].filter(Boolean).join(' · ') : "Une mission qui ne laisse rien au socle, c'est du conseil.";
  return (
    <BlocPage titre="La brique laissée au socle" compte="Interne : ne part pas chez le client">
      <Rangees>
        <Rangee
          icone={<Etat fait={Boolean(b)} />}
          titre={
            <>
              {titre} {sous ? <span className="text-muted-foreground">· {sous}</span> : null}
            </>
          }
        />
        <Rangee
          titre={
            <span className="flex flex-wrap items-center gap-2">
              {pose ? (
                <LienTexte onClick={() => setCarte(true)}>{b ? 'Changer la réponse' : 'Répondre'}</LienTexte>
              ) : (
                <span className="text-muted-foreground">La table du socle n&apos;est pas encore posée (base/033_socle.sql attend Teo) : la réponse se notera ensuite.</span>
              )}
              {b?.brique ? (
                <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/socle?id=${b.brique.id}`}>
                  Ouvrir au registre
                </Bouton>
              ) : null}
            </span>
          }
        />
      </Rangees>
      {carte ? <Repondre s={s} b={b} etat={etat} depot={depot} fermer={() => setCarte(false)} /> : null}
    </BlocPage>
  );
}

function Repondre({ s, b, etat, depot, fermer }: { s: any; b: any; etat: any; depot: any; fermer: () => void }) {
  const liste = useId();
  const champ = useId();
  const lignes: any[] = registre(etat);
  const [valeur, setValeur] = useState<string>(b ? (b.reponse === 'brique' ? b.brique?.id || '' : AUCUNE) : '');
  const [note, setNote] = useState<string>(b?.note || '');
  const [envoi, setEnvoi] = useState(false);
  const enregistrer = async () => {
    if (!valeur || envoi) return;
    const r: any = champsMission({ synthese: s, reponse: valeur === AUCUNE ? 'aucune' : 'brique', brique_id: valeur === AUCUNE ? null : valeur, note, par: etat.membre?.nom || '' });
    if (r.refus) return void dire(r.refus, { erreur: true });
    setEnvoi(true);
    const ok = await tenter(() => (b ? depot.modifierDansLot(CLE_SOCLE_MISSIONS, b.id, r.champs) : depot.creerDansLot(CLE_SOCLE_MISSIONS, r.champs)), valeur === AUCUNE ? 'Noté : aucune brique laissée au socle' : 'Brique laissée au socle notée');
    setEnvoi(false);
    if (ok !== false) fermer();
  };
  return (
    <Fenetre
      ouverte
      fermer={fermer}
      fermable={!envoi}
      titre="La brique laissée au socle"
      description="Laquelle cette mission laisse-t-elle pour les clients suivants : un lecteur d'export, un modèle de document, une procédure ? Ou aucune : la mission reste alors du conseil."
      pied={
        <>
          <Bouton variante="outline" onClick={fermer} disabled={envoi}>
            Annuler
          </Bouton>
          <Bouton disabled={!valeur || envoi} onClick={() => void enregistrer()}>
            {envoi ? 'Enregistrement…' : 'Enregistrer'}
          </Bouton>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <label htmlFor={liste} className="sr-only">
          La brique, prise dans le registre du socle
        </label>
        <ListeNative id={liste} value={valeur} onChange={(e) => setValeur(e.target.value)}>
          <option value="">Choisir…</option>
          {lignes.map((l) => (
            <option key={l.id} value={l.id}>
              {`${l.nom}${l.decision ? ` · ${DIT_DECISION[l.decision].toLowerCase()}` : ' · à trancher'}`}
            </option>
          ))}
          <option value={AUCUNE}>Aucune brique</option>
        </ListeNative>
        {!lignes.length ? <p className="text-muted-foreground text-sm">Le registre est vide : ajoutez d&apos;abord la demande au registre du socle, ou répondez « Aucune brique ».</p> : null}
        <label htmlFor={champ} className="sr-only">
          Une note
        </label>
        <input id={champ} className={ENTREE} value={note} placeholder="Une note (facultatif)" onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && void enregistrer()} />
      </div>
    </Fenetre>
  );
}
