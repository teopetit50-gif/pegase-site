/* eslint-disable @typescript-eslint/no-explicit-any -- le compte rendu, son contrôle et son plan n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Compte rendu » de la fiche client (#/clients/<id>?onglet=compte-rendu),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   La page : une carte d'en-tête (le compte rendu, son verdict, « Relu » ou
   « À relire », ce qui bloque, le compte à rebours, et ses gestes : changer
   de compte rendu, Marquer relu ou Rouvrir, Copier, Supprimer), quatre
   chiffres clés (le contrôle, les chiffres confirmés, le plan d'action, le
   mail de suivi), puis deux colonnes de rubriques à lignes dépliables (une
   seule ouverte à la fois) : « Vérifier » (les sources du rendez-vous, puis
   chaque point du contrôle avant « Relu ») ; « Le compte rendu » (une ligne
   par carte du texte, le tableau des problèmes avec « Confirmé par lui ») et
   « Boucler » (le plan d'action, le mail de suivi).

   Tout vient de l'onglet d'avant (src/ecrans/CompteRendu.jsx), règles et
   gestes compris : les repères [12:34] qui ouvrent la transcription, le
   contrôle qui empêche « Relu » (promesse oubliée, problème sans « patron
   ou facile » ni « par an », « Qui décide » incomplet), les confirmations à
   la main avec le nom et le jour, le plan tiré de « La suite » dont une
   ligne devient la prochaine action de la fiche, le mail qui s'ouvre dans la
   page Mail (rien ne part tout seul), « Marquer envoyé », le mail parti figé
   avec son empreinte, et la réponse du client cherchée dans le fil.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check, ChevronDown, Circle, CircleAlert, CircleCheck, CircleX, Clock, Copy, FileText, Flag, Inbox, Info, ListChecks, Mail, Plus, RefreshCw, RotateCcw, Target, Trash2, Video, X } from 'lucide-react';
import { copier, dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { useGoogle } from '../../../google/lien.js';
import { lireFil } from '../../../google/mail.js';
import { aller } from '../../../lib/route.js';
import { echeance as libelleEcheance, heure, jourBref, jourCourt } from '../../../lib/dates.js';
import { lireFiche, sansGras } from '../../../lib/audit.js';
import {
  ETAPES_CR,
  chiffresAConfirmer,
  comptesRendusAFaire,
  controleCompteRendu,
  defautsDuMail,
  ligneDePlan,
  mailDuCompteRendu,
  marquerChiffre,
  planDepuisSuite,
  preparer,
  reperesDeLigne,
  verifierRepere,
} from '../../../lib/compte-rendu.js';
import { lireNumero } from '../../../lib/reponses.js';
import { liste as listeSalle, CLE as CLE_SALLE } from '../../../lib/salle.js';
import { lireTranscription, resumeLisible } from '../../../lib/transcriptions.js';
import { ContexteReperes, etatAudit } from '../../../ecrans/Audit.jsx';
import { transcriptionDuRdv } from '../../../ecrans/Transcription.jsx';
import { VERDICTS } from '../../../ecrans/CompteRendu.jsx';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Case, Indice, TABLEAU, TABLEAU_RANGEE, cx, type TeinteBadge } from '../ui';
import { Bascule, Bascules, ChiffreCle, ENTREE, I, Vide } from '../blocs';
import { Deroulant } from '../menus';
import { Points, ic } from '../pages/Fiche';
import { BoutonRepere, CaseTexte, Elements, LigneDepliable, Rubrique, TableauTexte, apercu, typo } from './kit';

/* un champ court (qui, la date) : l'entrée de la référence sans sa pleine largeur */
const ENTREE_COURTE = ENTREE.replace('w-full ', '');
const relu = (cr: any) => (cr.relu_le ? `Relu${cr.relu_par ? ` par ${cr.relu_par}` : ''} le ${jourCourt(cr.relu_le).toLowerCase()}` : 'À relire');
const TEINTE_VERDICT: Record<string, TeinteBadge> = { chaud: 'emeraude', tiede: 'ambre', froid: 'neutre' };
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;

/** Le texte tel qu'on le colle ailleurs : sans les marques de mise en forme. */
const propre = (texte: string) =>
  sansGras(texte)
    .replace(/^##\s+(.+)$/gm, (_: string, titre: string) => titre.toUpperCase())
    .replace(/^###\s+/gm, '')
    .trim();

export function CompteRenduEfferd({ client, comptesRendus, audits, choisi }: { client: any; comptesRendus: any[]; audits: any[]; choisi?: string | null }) {
  if (!comptesRendus.length) {
    return (
      <Vide
        icone={<FileText {...I} />}
        titre="Pas encore de compte rendu"
        action={
          <Bouton variante="outline" taille="sm" href={`/clients/${client.id}?onglet=transcription`}>
            <Video {...I} data-icon="inline-start" />
            Transcription
          </Bouton>
        }
      >
        Après le rendez-vous, rangez d&apos;abord la transcription Fathom dans l&apos;onglet Transcription, puis demandez le compte rendu à Claude : «&nbsp;fais le compte rendu de {client.nom}&nbsp;». Il arrive ici, avec le brouillon du mail de suivi, à relire.
      </Vide>
    );
  }
  const cr = comptesRendus.find((x) => x.id === choisi) || comptesRendus[0];
  // La fiche d'audit du compte rendu : celle qu'il nomme, sinon celle de son rendez-vous (la salle y est notée).
  const audit = audits.find((a) => a.id === cr.audit_id) || (cr.rdv_id ? audits.find((a) => a.rdv_id === cr.rdv_id) : null);
  return <PageCompteRendu key={cr.id} client={client} cr={cr} tous={comptesRendus} audit={audit} />;
}
export default CompteRenduEfferd;

/* le contexte des repères est créé en JS (createContext(null)) : on le reprend sans son type */
const Reperes: any = ContexteReperes;

const ICONES_ETAT: Record<string, typeof Circle> = { ok: CircleCheck, alerte: CircleAlert, bloque: CircleX, neutre: Circle };
function IconeEtat({ etat }: { etat: string }) {
  const C = ICONES_ETAT[etat] || Circle;
  return <C {...I} />;
}

function PageCompteRendu({ client, cr, tous, audit }: { client: any; cr: any; tous: any[]; audit: any }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const etat: any = useEtat();
  const cartes = useMemo(() => lireFiche(cr.contenu, { lecture: true }), [cr.contenu]);
  const rdvId = cr.rdv_id || audit?.rdv_id || null;
  const tr = transcriptionDuRdv(etat.transcriptions, rdvId);
  const preparees = useMemo(() => (tr ? preparer(lireTranscription(tr.texte)) : null), [tr]);
  const controle = useMemo(() => controleCompteRendu({ cr, audit, preparees }), [cr, audit, preparees]);
  // Ses chiffres, et ceux qu'il a confirmés (méthode, point 100) : la marque se coche dans le tableau des problèmes.
  const chiffres = useMemo(() => chiffresAConfirmer(cr), [cr]);
  const aFaire = comptesRendusAFaire(etat).find((x: any) => x.cr?.id === cr.id) || null;
  const ouvrirTranscription = (i: number | null) =>
    aller(tr ? `clients/${client.id}?onglet=transcription&tr=${tr.id}${i != null ? `&replique=${i}` : ''}` : `clients/${client.id}?onglet=transcription&tr=nouvelle${rdvId ? `&rdv=${rdvId}` : ''}`);
  // Les repères [12:34] du texte : vérifiés une fois par ligne, ouverts dans la transcription.
  const reperes = useMemo(() => {
    const deja = new Map();
    return {
      verifier: (texte: string) => {
        if (!deja.has(texte)) deja.set(texte, reperesDeLigne(texte).map((r: any) => verifierRepere(r, preparees || [])));
        return deja.get(texte);
      },
      ouvrir: (v: any) => ouvrirTranscription(v.i),
    };
    // ouvrirTranscription ne dépend que du client et de la transcription
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preparees, tr?.id, client.id]);
  // Une seule ligne ouverte à la fois, comme avant : la page tient sur un écran.
  const [ouvert, setOuvert] = useState<string | null>(null);
  const basculer = (cle: string) => setOuvert((o) => (o === cle ? null : cle));
  const ouvrir = (cle: string) => {
    setOuvert(cle);
    requestAnimationFrame(() => document.getElementById(`audit-${cle}`)?.scrollIntoView({ block: 'nearest' }));
  };
  const mail = useMemo(() => mailDuCompteRendu(cr.contenu), [cr.contenu]);
  const verdict = (VERDICTS as any)[cr.verdict];
  const bloque = !cr.relu_le && controle.bloquant;
  const relire = () => {
    if (bloque) {
      const premier = controle.points.find((p: any) => p.etat === 'bloque');
      if (premier) ouvrir(`point-${premier.cle}`);
      return dire(
        premier?.cle === 'promesses'
          ? 'Une promesse du rendez-vous n’est reprise nulle part : ajoutez-la au plan ou confirmez qu’elle y est sous d’autres mots.'
          : `${premier?.titre} : ${premier?.detail} Faites corriger le compte rendu par Claude, puis marquez-le relu.`,
        { erreur: true },
      );
    }
    return tenter(() => depot.relireCompteRendu(cr.id, !cr.relu_le), cr.relu_le ? 'Compte rendu rouvert' : 'Compte rendu marqué relu');
  };
  const copierTout = () => copier([`${cr.titre} · ${client.nom}`, cr.quand, '', propre(cr.contenu)].filter((l) => l != null).join('\n'));
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer ce compte rendu ?',
      texte: `« ${cr.titre} » : il est retiré de la fiche du client et gardé en corbeille dans la base.`,
      faire: () => depot.supprimerCompteRendu(cr.id),
      fait: 'Compte rendu mis à la corbeille',
    });
  // Trois temps : vérifier, lire le texte, boucler (le plan d'action, puis le mail de suivi).
  const numerotees = cartes.map((c: any, i: number) => ({ c, n: i + 1 }));
  const texte = numerotees.filter(({ c }: any) => !c.mail);
  const mails = numerotees.filter(({ c }: any) => c.mail);
  const bloques = controle.points.filter((p: any) => p.etat === 'bloque').length;
  const enOrdre = controle.points.filter((p: any) => p.etat === 'ok' || p.etat === 'neutre').length;
  const premierBloque = controle.points.find((p: any) => p.etat === 'bloque') || controle.points.find((p: any) => p.etat === 'alerte');
  const resume = bloques ? `${bloques} point${bloques > 1 ? 's bloquent' : ' bloque'} « Relu »` : controle.alertes ? `${controle.alertes} point${controle.alertes > 1 ? 's' : ''} à regarder` : 'Tout est en ordre';

  const plan = Array.isArray(cr.plan) ? cr.plan : [];
  const faites = plan.filter((l: any) => l.fait_le).length;
  const promesses = listeSalle(audit?.reponses?.[CLE_SALLE.promesses]);
  const reponse = cr.mail_reponse;
  const premierMail = mails[0]?.c?.id;

  return (
    <Reperes.Provider value={reperes}>
      <section aria-label="Compte rendu" className="flex min-w-0 flex-col gap-4">
        <Carte className="min-w-0">
          <CarteEntete className="flex-wrap gap-y-2">
            <CarteTitre>
              Compte rendu
              <Indice
                libelle="À propos : Compte rendu"
                texte="Ce qui s'est dit au rendez-vous, écrit après coup, à relire. Rien ne part tout seul : le mail de suivi s'ouvre dans la page Mail et part quand une personne clique sur Envoyer."
              />
            </CarteTitre>
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
              {tous.length > 1 ? (
                <Deroulant
                  libelle="Changer de compte rendu"
                  titre="Changer de compte rendu"
                  variante="outline"
                  taille="sm"
                  declencheur={
                    <>
                      <FileText {...I} data-icon="inline-start" />
                      {`${jourCourt(cr.cree_le).toLowerCase()} · ${heure(cr.cree_le)}`}
                      <ChevronDown {...I} data-icon="inline-end" />
                    </>
                  }
                  sections={[
                    {
                      id: 'cr',
                      titre: 'Comptes rendus',
                      choix: 'unique',
                      coches: [cr.id],
                      elements: tous.map((x) => ({ id: x.id, texte: `${jourCourt(x.cree_le).toLowerCase()} · ${heure(x.cree_le)}`, faire: () => aller(`clients/${client.id}?onglet=compte-rendu&cr=${x.id}`) })),
                    },
                  ]}
                />
              ) : null}
              <Bouton variante={cr.relu_le ? 'outline' : 'default'} taille="sm" aria-label={bloque ? 'Marquer relu : un point du contrôle bloque, il s’ouvre' : undefined} onClick={relire}>
                {cr.relu_le ? <RotateCcw {...I} data-icon="inline-start" /> : <Check {...I} data-icon="inline-start" />}
                {cr.relu_le ? 'Rouvrir' : 'Marquer relu'}
              </Bouton>
              <Points
                libelle="Actions du compte rendu"
                elements={[
                  { id: 'copier', texte: 'Copier le compte rendu', icone: ic(Copy), faire: copierTout },
                  'sep',
                  { id: 'supprimer', texte: 'Supprimer ce compte rendu…', icone: ic(Trash2), faire: supprimer },
                ]}
              />
            </div>
          </CarteEntete>
          <CarteContenu className="flex flex-col gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="font-medium">{cr.titre}</p>
              {cr.quand ? <p className="text-muted-foreground text-xs">{typo(cr.quand)}</p> : null}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {verdict ? (
                <Badge couleur={TEINTE_VERDICT[cr.verdict] ?? 'neutre'} titre="Verdict du rendez-vous">
                  {verdict[0]}
                </Badge>
              ) : null}
              <span role="status">
                <Badge couleur={cr.relu_le ? 'emeraude' : 'ambre'}>{relu(cr)}</Badge>
              </span>
              {bloques > 0 && !cr.relu_le ? <Badge couleur="rouge">{`${bloques} bloque${bloques > 1 ? 'nt' : ''}`}</Badge> : null}
              {aFaire ? (
                <Badge couleur={aFaire.retard ? 'rouge' : 'contour'} titre={`À boucler avant ${jourCourt(aFaire.echeance).toLowerCase()} à ${heure(aFaire.echeance)} : écrit, relu, mail parti`}>
                  <Clock {...I} />
                  {`${(ETAPES_CR as any)[aFaire.etape]} · ${aFaire.texte}`}
                </Badge>
              ) : null}
            </div>
          </CarteContenu>
        </Carte>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ChiffreCle
            titre="Contrôle avant « Relu »"
            indice="Une promesse oubliée, et après une R1 un problème sans « patron ou facile » ni « par an », ou « Qui décide » sans les trois noms et le budget, empêchent de marquer « Relu »."
            valeur={`${enOrdre}/${controle.points.length}`}
            sous={resume}
            action={premierBloque ? <Points serre libelle="Le contrôle" elements={[{ id: 'ouvrir', texte: `Ouvrir : ${premierBloque.titre}`, icone: ic(CircleAlert), faire: () => ouvrir(`point-${premierBloque.cle}`) }]} /> : undefined}
          />
          <ChiffreCle
            titre="Chiffres confirmés"
            indice="Le mail de suivi lui renvoie ses chiffres ; une ligne se coche quand il l'a confirmée par écrit."
            valeur={chiffres.total ? `${chiffres.confirmes}/${chiffres.total}` : '—'}
            sous={
              !chiffres.total
                ? 'aucun chiffre à confirmer'
                : reponse?.le
                  ? `sa réponse du ${jourCourt(reponse.le).toLowerCase()}`
                  : cr.mail_envoye_le
                    ? 'pas encore de réponse'
                    : 'mail de suivi pas encore parti'
            }
          />
          <ChiffreCle
            titre="Plan d’action"
            indice="Les lignes de « La suite » : qui, quoi, pour quand, chez nous ou chez lui."
            valeur={plan.length ? `${faites}/${plan.length}` : '—'}
            sous={plan.length ? `action${faites > 1 ? 's' : ''} faite${faites > 1 ? 's' : ''}` : 'à tirer de « La suite »'}
            action={<Points serre libelle="Le plan d’action" elements={[{ id: 'ouvrir', texte: 'Ouvrir le plan d’action', icone: ic(Target), faire: () => ouvrir('plan') }]} />}
          />
          <ChiffreCle
            titre="Mail de suivi"
            indice="Il s'ouvre dans la page Mail, à relire ; il part quand une personne clique sur Envoyer, et le texte parti est gardé tel quel."
            valeur={cr.mail_envoye_le ? jourBref(cr.mail_envoye_le) : mail ? 'À envoyer' : '—'}
            sous={cr.mail_envoye_le ? `parti, par ${cr.mail_envoye_par || 'l’équipe'}` : mail?.objet ? `objet : ${mail.objet}` : 'pas de brouillon dans le compte rendu'}
            action={premierMail ? <Points serre libelle="Le mail de suivi" elements={[{ id: 'ouvrir', texte: 'Ouvrir le mail de suivi', icone: ic(Mail), faire: () => ouvrir(premierMail) }]} /> : undefined}
          />
        </div>

        {texte.length > 0 ? (
          <Rubrique titre="Le compte rendu" compte={texte.length} indice="Une ligne par carte du texte. Les repères [12:34] ouvrent la transcription à cette réplique.">
            {texte.map(({ c }: any) => {
              const bouts = c.elements
                .flatMap((e: any) => (e.type === 'memo' ? e.contenu || [] : [e]))
                .map((e: any) => e.texte)
                .filter(Boolean);
              // Le tableau des problèmes porte la marque « confirmé par lui » ; les autres tableaux gardent leur dessin.
              const aConfirmer = chiffres.total > 0 && /probl[eè]me/i.test(c.titre);
              return (
                <LigneDepliable
                  key={c.id}
                  cle={c.id}
                  titre={typo(c.titre)}
                  apercu={apercu(bouts.slice(0, 3))}
                  compte={aConfirmer ? `${chiffres.confirmes}/${chiffres.total} confirmé${chiffres.confirmes > 1 ? 's' : ''}` : undefined}
                  ouvert={ouvert === c.id}
                  basculer={basculer}
                >
                  <Elements
                    carte={c}
                    elements={c.elements}
                    reponses={{}}
                    noter={() => {}}
                    tableau={aConfirmer ? (e: any, i: number) => (e.lignes[0]?.length && e.lignes.slice(1).some((l: any) => lireNumero(l[0])) ? <ChiffresConfirmes key={i} cr={cr} element={e} chiffres={chiffres} /> : null) : null}
                  />
                </LigneDepliable>
              );
            })}
          </Rubrique>
        ) : null}

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <Rubrique titre="Vérifier" compte={1 + controle.points.length} indice="Les sources du rendez-vous, puis chaque point du contrôle avant « Relu ».">
            <LigneDepliable
              cle="sources"
              titre="Les sources"
              icone={<Video {...I} />}
              apercu={apercu([tr ? resumeLisible(tr.texte) : 'Pas encore de transcription rangée', promesses.length ? `${pluriel(promesses.length, 'promesse notée', 'promesses notées')}` : ''])}
              ouvert={ouvert === 'sources'}
              basculer={basculer}
            >
              <Sources client={client} rdvId={rdvId} audit={audit} />
              {cr.sources || audit ? (
                <p className="text-muted-foreground text-xs">
                  {cr.sources ? typo(`Écrit d’après : ${cr.sources.replace(/\.\s*$/, '')}.`) : null}
                  {cr.sources && audit ? ' ' : null}
                  {audit ? (
                    <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/clients/${client.id}?onglet=audit&fiche=${audit.id}`}>
                      Fiche d&apos;audit ({etatAudit(audit)})
                    </Bouton>
                  ) : null}
                </p>
              ) : null}
            </LigneDepliable>
            {controle.points.map((p: any) => (
              <LigneDepliable
                key={p.cle}
                cle={`point-${p.cle}`}
                titre={typo(p.titre)}
                icone={<IconeEtat etat={p.etat} />}
                apercu={apercu([p.detail])}
                badge={p.etat === 'bloque' ? 'bloque' : p.etat === 'alerte' ? 'à regarder' : null}
                teinte={p.etat === 'bloque' ? 'rouge' : 'ambre'}
                ouvert={ouvert === `point-${p.cle}`}
                basculer={basculer}
              >
                <PointControle cr={cr} p={p} tr={tr} ouvrirTranscription={ouvrirTranscription} />
              </LigneDepliable>
            ))}
          </Rubrique>
          <Rubrique titre="Boucler" compte={1 + mails.length} indice="Le plan d'action, puis le mail de suivi.">
            <LigneDepliable
              cle="plan"
              titre="Plan d’action"
              icone={<Target {...I} />}
              apercu={plan.length ? apercu(plan.map((l: any) => l.quoi)) : 'À tirer de « La suite »'}
              compte={plan.length ? `${faites}/${plan.length}` : null}
              ouvert={ouvert === 'plan'}
              basculer={basculer}
            >
              <PlanAction cr={cr} client={client} />
            </LigneDepliable>
            {mails.map(({ c }: any) => (
              <LigneDepliable
                key={c.id}
                cle={c.id}
                titre={typo(c.titre)}
                icone={<Mail {...I} />}
                apercu={cr.mail_envoye_le ? `Parti le ${jourCourt(cr.mail_envoye_le).toLowerCase()}` : mail?.objet ? `Objet : ${mail.objet}` : ''}
                badge={cr.mail_envoye_le ? 'Parti' : null}
                teinte="emeraude"
                ouvert={ouvert === c.id}
                basculer={basculer}
              >
                <MailDeSuivi cr={cr} client={client} />
              </LigneDepliable>
            ))}
          </Rubrique>
        </div>
      </section>
    </Reperes.Provider>
  );
}

/**
 * Le tableau des problèmes, avec une colonne de plus : « Confirmé par lui » (méthode, point 100). Le mail de suivi lui
 * renvoie ses chiffres ; quand il a répondu qu'ils sont justes, un associé coche la ligne, avec son nom et le jour.
 * Une ligne sans chiffre n'a rien à confirmer. Une marque déjà écrite dans le texte se lit telle quelle.
 */
function ChiffresConfirmes({ cr, element, chiffres }: { cr: any; element: any; chiffres: any }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const moi = etat.membre?.nom || 'Équipe';
  const r = cr.mail_reponse;
  const marquer = (numero: string, oui: boolean) =>
    tenter(
      () => depot.noterControle(cr.id, marquerChiffre(cr.controle, numero, oui, { par: moi, ditLe: r?.le || null })),
      oui ? `${numero} : chiffre confirmé par lui, noté avec votre nom` : `${numero} : marque retirée`,
    );
  return (
    <>
      <TableauTexte
        lignes={element.lignes}
        libelle="Les problèmes"
        colonnes={['Confirmé par lui']}
        cellules={(ligne) => {
          const numero = lireNumero(ligne[0]);
          const l = numero ? chiffres.lignes.find((x: any) => x.numero === numero) : null;
          const c = l?.confirme || null;
          if (!l || !l.chiffre)
            return [
              <span key="c" className="text-muted-foreground" title="Pas de chiffre sur cette ligne : rien à lui faire confirmer.">
                —
              </span>,
            ];
          return [
            <CaseTexte
              key="c"
              coche={Boolean(c)}
              desactive={Boolean(c?.ecrit)}
              libelle={`${numero} : chiffre confirmé par lui`}
              titre={c && !c.ecrit ? `Coché par ${c.par || 'l’équipe'} le ${jourCourt(c.le).toLowerCase()}${c.dit_le ? ` ; sa réponse au mail de suivi date du ${jourCourt(c.dit_le).toLowerCase()}` : ''}` : undefined}
              surChange={(v) => marquer(numero as string, v)}
            >
              {!c ? 'À confirmer' : c.ecrit ? 'Écrit dans le texte' : `${c.par || 'Équipe'} · ${jourCourt(c.le).toLowerCase()}`}
            </CaseTexte>,
          ];
        }}
      />
      <p className="text-muted-foreground text-xs">
        {typo(
          `Le mail de suivi lui renvoie ses chiffres avec « Ces chiffres sont-ils justes ? ». Cochez une ligne quand il l’a confirmée par écrit : la proposition peut alors écrire « d’après vos chiffres, confirmés le … », et ce chiffre ne se rediscute plus au moment du prix. ${
            r?.le ? `Il a répondu le ${jourCourt(r.le).toLowerCase()} : sa réponse est sous le mail parti.` : cr.mail_envoye_le ? 'Pas encore de réponse trouvée à ce mail.' : 'Le mail de suivi n’est pas encore parti.'
          }`,
        )}
      </p>
    </>
  );
}

const ETATS_PREUVE: Record<string, string> = { ailleurs: 'à une autre minute', introuvable: 'introuvable', sans_repere: 'sans repère' };

/** Une rangée d'un point du contrôle. */
function RangeePoint({ etat, children, gestes }: { etat?: 'ok' | 'bloque' | 'alerte'; children: ReactNode; gestes?: ReactNode }) {
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 px-3 py-2.5 text-sm')}>
      <span className="flex min-w-0 items-start gap-2">
        {etat === 'ok' ? <CircleCheck {...I} className="mt-0.5 size-4 shrink-0 text-emerald-500" /> : etat === 'bloque' ? <CircleX {...I} className="mt-0.5 size-4 shrink-0 text-red-500" /> : etat === 'alerte' ? <CircleAlert {...I} className="mt-0.5 size-4 shrink-0 text-amber-500" /> : null}
        <span className="min-w-0 text-pretty">{children}</span>
      </span>
      {gestes ? <span className="flex flex-wrap gap-2 ps-6">{gestes}</span> : null}
    </li>
  );
}

/**
 * Le détail d'un point du contrôle avant « Relu ». Une promesse oubliée bloque : on l'ajoute au plan, ou on confirme
 * qu'elle y est sous d'autres mots (qui et quand sont gardés). Les problèmes et « Qui décide » se corrigent dans le texte.
 */
function PointControle({ cr, p, tr, ouvrirTranscription }: { cr: any; p: any; tr: any; ouvrirTranscription: (i: number | null) => void }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const moi = etat.membre?.nom || 'Équipe';
  const confirmer = (sorte: string, id: string, oui: boolean) => {
    const avant = cr.controle && typeof cr.controle === 'object' ? cr.controle : {};
    const groupe = { ...(avant[sorte] || {}) };
    if (oui) groupe[id] = { par: moi, le: new Date().toISOString() };
    else delete groupe[id];
    return tenter(() => depot.noterControle(cr.id, { ...avant, [sorte]: groupe }), oui ? 'Noté : confirmé à la main, avec votre nom' : 'Confirmation retirée');
  };
  const ajouterAuPlan = (x: any) => tenter(() => depot.modifierPlan(cr.id, [...(cr.plan || []), ligneDePlan({ cote: 'omega', qui: x.par || moi, quoi: x.texte })]), 'Promesse ajoutée au plan d’action');
  return (
    <div className="flex flex-col gap-3">
      <p className="text-pretty text-sm">{typo(p.detail)}</p>

      {p.cle === 'promesses' && p.elements.length > 0 ? (
        <ul aria-label="Les promesses" className={cx(TABLEAU, 'rounded-lg border')}>
          {p.elements.map((x: any) => (
            <RangeePoint
              key={x.id}
              etat={x.reprise ? 'ok' : 'bloque'}
              gestes={
                !x.reprise ? (
                  <>
                    <Bouton variante="outline" taille="xs" onClick={() => ajouterAuPlan(x)}>
                      <Plus {...I} data-icon="inline-start" />
                      L’ajouter au plan
                    </Bouton>
                    <Bouton variante="ghost" taille="xs" onClick={() => confirmer('promesses', x.id, true)}>
                      Elle y est sous d’autres mots
                    </Bouton>
                  </>
                ) : undefined
              }
            >
              {x.minute != null ? <span className="text-muted-foreground tabular-nums">{x.minute} min · </span> : null}
              {typo(x.texte)}
              {x.confirmee ? (
                <span className="text-muted-foreground text-xs">
                  {' '}
                  · confirmée par {x.confirmee.par}{' '}
                  <Bouton variante="link" taille="xs" className="h-auto px-0" onClick={() => confirmer('promesses', x.id, false)}>
                    annuler
                  </Bouton>
                </span>
              ) : null}
            </RangeePoint>
          ))}
        </ul>
      ) : null}

      {p.cle === 'inconnus' && p.elements.length > 0 ? (
        <ul aria-label="Les points inconnus" className={cx(TABLEAU, 'rounded-lg border')}>
          {p.elements.map((x: any) => (
            <RangeePoint
              key={x.id}
              etat="alerte"
              gestes={
                <Bouton variante="outline" taille="xs" onClick={() => confirmer('axes', x.id, true)}>
                  C’est dit ailleurs dans le compte rendu
                </Bouton>
              }
            >
              <span title={x.question}>{typo(x.texte)}</span>
            </RangeePoint>
          ))}
        </ul>
      ) : null}

      {(p.cle === 'problemes' || p.cle === 'decideurs') && p.elements.length > 0 ? (
        <ul aria-label={p.cle === 'problemes' ? 'Les problèmes' : 'Qui décide'} className={cx(TABLEAU, 'rounded-lg border')}>
          {p.elements.map((x: any) => (
            <RangeePoint key={x.id} etat={p.etat === 'bloque' ? 'bloque' : 'alerte'}>
              {typo(x.texte)}
              {x.manque ? <span className="font-medium">{` · il manque : ${x.manque.join(', ')}`}</span> : null}
            </RangeePoint>
          ))}
        </ul>
      ) : null}

      {p.cle === 'chiffres' && p.elements.length > 0 ? (
        <ul aria-label="Les chiffres" className={cx(TABLEAU, 'rounded-lg border')}>
          {p.elements.map((x: any, k: number) => (
            <RangeePoint key={k} etat="alerte">
              <span className="font-medium">{x.sorte === 'sans_source' ? 'Sans source · ' : `Noté dans la salle${x.minute != null ? ` à ${x.minute} min` : ''}, absent · `}</span>
              {typo(sansGras(x.texte))}
            </RangeePoint>
          ))}
        </ul>
      ) : null}

      {p.cle === 'preuves' && !tr ? (
        <Bouton variante="outline" taille="sm" className="self-start" onClick={() => ouvrirTranscription(null)}>
          <Video {...I} data-icon="inline-start" />
          Ranger la transcription Fathom
        </Bouton>
      ) : null}
      {p.cle === 'preuves' && p.elements.length > 0 ? (
        <ul aria-label="Les repères" className={cx(TABLEAU, 'rounded-lg border')}>
          {p.elements.slice(0, 12).map((x: any, k: number) => (
            <RangeePoint key={k}>
              {x.heure ? <BoutonRepere heure={x.heure} etat={x.etat} titre="Ouvrir la transcription ici" ouvrir={() => ouvrirTranscription(x.i)} /> : null}{' '}
              <span className="font-medium">
                {ETATS_PREUVE[x.etat]}
                {x.etat === 'ailleurs' && x.juste ? `, plutôt à ${x.juste}` : ''} ·{' '}
              </span>
              {x.citation ? typo(`« ${x.citation} »`) : typo(sansGras(x.avant || x.ligne || ''))}
              <span className="text-muted-foreground text-xs"> · {typo(x.carte || '')}</span>
            </RangeePoint>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** Le texte d'une ligne du plan quand elle devient la prochaine action de la fiche. */
const texteAction = (l: any, client: any) => (l.cote === 'client' ? `Côté ${client.nom} : ${l.quoi}` : `${l.qui ? `${l.qui} : ` : ''}${l.quoi}`).slice(0, 300);

/** Le plan d'action : les lignes de « La suite », qui, quoi, pour quand, chez nous ou chez lui. */
function PlanAction({ cr, client }: { cr: any; client: any }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const ui: any = useInterface();
  const moi = etat.membre?.nom || null;
  const plan: any[] = Array.isArray(cr.plan) ? cr.plan : [];
  const enregistrer = (suite: any[], message?: string) => tenter(() => depot.modifierPlan(cr.id, suite.map(ligneDePlan)), message);
  const changer = (id: string, champs: any, message?: string) => enregistrer(plan.map((l) => (l.id === id ? { ...l, ...champs } : l)), message);
  const tirer = () => {
    const lignes = planDepuisSuite(cr.contenu, { reference: new Date(cr.cree_le || Date.now()), contacts: [client.contact].filter(Boolean) as any });
    if (!lignes.length) return dire('La carte « La suite » n’a pas de ligne à reprendre : ajoutez les actions à la main.', { erreur: true });
    return enregistrer(lignes, `${lignes.length} action${lignes.length > 1 ? 's tirées' : ' tirée'} de « La suite » : vérifiez les dates`);
  };
  const ajouter = () => enregistrer([...plan, ligneDePlan({ cote: 'omega', qui: moi || '', quoi: '' })]);
  const retirer = (l: any) =>
    ui.confirmer({
      titre: 'Retirer cette action du plan ?',
      texte: `« ${l.quoi || 'Action sans texte'} » sort du plan d’action de ce compte rendu.`,
      libelle: 'Retirer',
      faire: () => depot.modifierPlan(cr.id, plan.filter((x) => x.id !== l.id).map(ligneDePlan)),
      fait: 'Action retirée du plan',
    });
  const prochaine = (l: any) => {
    if (!l.quoi.trim()) return dire('Écrivez d’abord ce qu’il faut faire.', { erreur: true });
    return tenter(() => depot.ajouterSuivi(client.id, { type: 'action', contenu: texteAction(l, client), echeance: l.echeance }), 'Prochaine action de la fiche, notée dans le suivi');
  };
  if (plan.length) {
    return (
      <div className="flex flex-col gap-3">
        <ul aria-label="Plan d’action" className={cx(TABLEAU, 'rounded-lg border')}>
          {plan.map((l) => (
            <LignePlan key={l.id} ligne={l} moi={moi} changer={changer} retirer={retirer} prochaine={prochaine} estProchaine={client.prochaine_action === texteAction(l, client)} />
          ))}
        </ul>
        <Bouton variante="outline" taille="sm" className="self-start" onClick={ajouter}>
          <Plus {...I} data-icon="inline-start" />
          Ajouter une action
        </Bouton>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-sm">
        Les lignes de « La suite » deviennent des actions : qui, quoi, pour quand, chez nous ou chez lui. Une ligne de chez nous peut devenir la prochaine action de la fiche, et ce qu’il doit faire se demande dans le mail.
      </p>
      <div className="flex flex-wrap gap-2">
        <Bouton taille="sm" onClick={tirer}>
          <ListChecks {...I} data-icon="inline-start" />
          Tirer le plan de « La suite »
        </Bouton>
        <Bouton variante="outline" taille="sm" onClick={ajouter}>
          <Plus {...I} data-icon="inline-start" />
          Ajouter une action
        </Bouton>
      </div>
    </div>
  );
}

function LignePlan({
  ligne: l,
  moi,
  changer,
  retirer,
  prochaine,
  estProchaine,
}: {
  ligne: any;
  moi: string | null;
  changer: (id: string, champs: any, message?: string) => void;
  retirer: (l: any) => void;
  prochaine: (l: any) => void;
  estProchaine: boolean;
}) {
  const [qui, setQui] = useState(l.qui);
  const [quoi, setQuoi] = useState(l.quoi);
  // La ligne a changé ailleurs (une autre session, Claude) : les champs la suivent, pendant le rendu et sans effet.
  const [vue, setVue] = useState({ qui: l.qui, quoi: l.quoi });
  if (vue.qui !== l.qui || vue.quoi !== l.quoi) {
    setVue({ qui: l.qui, quoi: l.quoi });
    setQui(l.qui);
    setQuoi(l.quoi);
  }
  const fait = Boolean(l.fait_le);
  const garder = () => {
    if (qui.trim() !== l.qui || quoi.trim() !== l.quoi) changer(l.id, { qui: qui.trim(), quoi: quoi.trim() });
  };
  const entree = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
  };
  const quand = l.echeance && !fait ? libelleEcheance(l.echeance) : null;
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 px-3 py-3')}>
      <div className="flex flex-wrap items-center gap-2">
        <Case
          coche={fait}
          libelle={fait ? 'Rouvrir cette action' : 'Marquer cette action faite'}
          basculer={() => changer(l.id, fait ? { fait_le: null, fait_par: null } : { fait_le: new Date().toISOString(), fait_par: moi }, fait ? 'Action rouverte' : 'Action faite')}
        />
        <Bascules libelle="De quel côté">
          <Bascule actif={l.cote === 'omega'} libelle="Nous" onClick={() => l.cote !== 'omega' && changer(l.id, { cote: 'omega' })}>
            Nous
          </Bascule>
          <Bascule actif={l.cote === 'client'} libelle="Lui" onClick={() => l.cote !== 'client' && changer(l.id, { cote: 'client' })}>
            Lui
          </Bascule>
        </Bascules>
        <input className={cx(ENTREE_COURTE, 'w-32')} value={qui} maxLength={80} placeholder="Qui" aria-label="Qui" onChange={(e) => setQui(e.target.value)} onBlur={garder} onKeyDown={entree} />
      </div>
      <input className={cx(ENTREE, fait && 'text-muted-foreground line-through')} value={quoi} maxLength={500} placeholder="Ce qu’il faut faire" aria-label="Quoi" onChange={(e) => setQuoi(e.target.value)} onBlur={garder} onKeyDown={entree} />
      <div className="flex flex-wrap items-center gap-2">
        <input className={cx(ENTREE_COURTE, 'w-44')} type="date" value={l.echeance || ''} aria-label="Pour quand" onChange={(e) => changer(l.id, { echeance: e.target.value || null })} />
        {quand ? <span className={cx('text-xs', quand.startsWith('En retard') ? 'text-red-500' : 'text-muted-foreground')}>{quand}</span> : null}
        {fait ? (
          <span className="text-muted-foreground text-xs">
            fait{l.fait_par ? ` par ${l.fait_par}` : ''} le {jourCourt(l.fait_le).toLowerCase()}
          </span>
        ) : null}
        <span className="ms-auto flex items-center gap-1">
          {!fait && l.cote === 'omega' ? (
            estProchaine ? (
              <Badge couleur="contour">Prochaine action de la fiche</Badge>
            ) : (
              <Bouton variante="ghost" taille="icon-sm" aria-label="En faire la prochaine action de la fiche" title="En faire la prochaine action de la fiche" onClick={() => prochaine(l)}>
                <Flag {...I} />
              </Bouton>
            )
          ) : null}
          <Bouton variante="ghost" taille="icon-sm" aria-label="Retirer cette action du plan" title="Retirer cette action du plan" onClick={() => retirer(l)}>
            <X {...I} />
          </Bouton>
        </span>
      </div>
    </li>
  );
}

/** Le mail de suivi pas encore parti : à ouvrir dans la page Mail, à copier, ou à marquer envoyé s'il est parti d'ailleurs. */
function MailDeSuivi({ cr, client }: { cr: any; client: any }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const lien: any = useGoogle();
  const mail = useMemo(() => mailDuCompteRendu(cr.contenu), [cr.contenu]);
  const defauts: string[] = useMemo(() => defautsDuMail(mail), [mail]);
  if (cr.mail_envoye_le) return <MailParti cr={cr} />;
  if (!mail) return null;
  const peutEnvoyer = Boolean(lien.relie && lien.envoi);
  const marquer = () =>
    ui.confirmer({
      titre: 'Marquer ce mail comme envoyé ?',
      texte: 'Seulement s’il est déjà parti d’ailleurs (votre boîte, votre téléphone). Le texte affiché est gardé tel quel, avec la date et votre nom, et ne se modifiera plus.',
      libelle: 'Marquer envoyé',
      faire: () => depot.marquerMailEnvoye(cr.id, { objet: mail.objet, a: client.email || null, texte: mail.texte, via: 'ailleurs' }),
      fait: 'Mail de suivi marqué envoyé',
    });
  return (
    <div className="flex flex-col gap-3">
      {mail.objet ? (
        <p className="text-sm">
          <span className="text-muted-foreground text-xs">Objet · </span>
          {typo(mail.objet)}
        </p>
      ) : null}
      <div className="whitespace-pre-line rounded-md border bg-card p-3 text-sm shadow-xs">{typo(mail.texte)}</div>
      {defauts.length > 0 ? (
        <ul className="flex flex-col gap-1.5 text-muted-foreground text-xs">
          {defauts.map((d) => (
            <li key={d} className="flex items-start gap-2">
              <Info {...I} className="mt-px size-3.5 shrink-0" />
              {typo(d)}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Bouton
          taille="sm"
          disabled={!peutEnvoyer}
          title={peutEnvoyer ? 'Le mail s’ouvre dans la page Mail, à relire ; il part quand vous cliquez sur Envoyer' : 'Reliez Google avec l’envoi de mails (Réglages) pour l’ouvrir dans la page Mail'}
          onClick={() => aller(`mail?cr=${cr.id}`)}
        >
          <Mail {...I} data-icon="inline-start" />
          Ouvrir dans Mail
        </Bouton>
        <Bouton variante="outline" taille="sm" onClick={() => copier(mail.objet ? `Objet : ${mail.objet}\n\n${mail.texte}` : mail.texte)}>
          <Copy {...I} data-icon="inline-start" />
          Copier
        </Bouton>
        <Bouton variante="outline" taille="sm" onClick={marquer}>
          <Check {...I} data-icon="inline-start" />
          Marquer envoyé
        </Bouton>
      </div>
      <p className="text-muted-foreground text-xs">
        Rien ne part tout seul : « Ouvrir dans Mail » prépare le message{client.email ? ` pour ${client.email}` : ''} dans la page Mail ; il part quand vous cliquez sur Envoyer, et le compte rendu garde alors le texte parti.
      </p>
    </div>
  );
}

/** Ce qu'une réponse cite de notre message (« Le … a écrit : », lignes « > ») ne compte pas : seul ce qu'il a écrit reste. */
const sansCitation = (texte: string) =>
  String(texte || '')
    .split(/\n>|\n?Le [^\n]{5,160}a écrit ?:|\n?On [^\n]{5,160}wrote:|\n-{2,} ?Message d'origine/)[0]
    .trim()
    .slice(0, 1500);

/** Le mail parti : figé, avec sa date, son auteur, son empreinte, et la réponse du client quand elle arrive dans le fil. */
function MailParti({ cr }: { cr: any }) {
  const depot: any = useDepot();
  const lien: any = useGoogle();
  const [cherche, setCherche] = useState(false);
  const lisible = Boolean(cr.mail_fil && lien.relie && lien.mail);
  /** Lit le fil du mail parti et garde sa réponse si elle y est : rend vrai quand elle est trouvée. */
  const trouverReponse = async (force: boolean) => {
    const fil: any = await lireFil(cr.mail_fil, { force });
    const depuis = new Date(cr.mail_envoye_le).getTime() - 60000;
    const rep = fil.messages.find((m: any) => !m.envoye && m.date && new Date(m.date).getTime() > depuis);
    if (!rep) return false;
    await depot.noterReponseMail(cr.id, { le: rep.date, de: rep.de?.nom || rep.de?.email || '', email: rep.de?.email || '', extrait: sansCitation(rep.texte), message_id: rep.id });
    return true;
  };
  const chercherReponse = async () => {
    if (!lisible) return;
    setCherche(true);
    try {
      dire((await trouverReponse(true)) ? 'Sa réponse est gardée dans le compte rendu' : 'Pas encore de réponse dans cet échange.');
    } catch (e: any) {
      dire(e.message, { erreur: true });
    }
    setCherche(false);
  };
  useEffect(() => {
    // Une fois par compte rendu affiché, sans bruit : ni message ni attente à l'écran. Le bouton reste là pour relancer.
    if (lisible && !cr.mail_reponse) trouverReponse(false).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cr.id, lisible]);
  const r = cr.mail_reponse;
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-start gap-2 text-sm">
        <CircleCheck {...I} className="mt-0.5 size-4 shrink-0 text-emerald-500" />
        <span>
          Parti le {jourCourt(cr.mail_envoye_le).toLowerCase()} à {heure(cr.mail_envoye_le)}, par {cr.mail_envoye_par}
          {cr.mail_via === 'app' ? ', depuis la page Mail' : ', marqué envoyé à la main'}
          {cr.mail_a ? ` · à ${cr.mail_a}` : ''}.
        </span>
      </p>
      {cr.mail_objet ? (
        <p className="text-sm">
          <span className="text-muted-foreground text-xs">Objet · </span>
          {typo(cr.mail_objet)}
        </p>
      ) : null}
      <div className="whitespace-pre-line rounded-md border bg-card p-3 text-sm shadow-xs">{cr.mail_texte}</div>
      {cr.mail_empreinte ? (
        <p className="flex flex-wrap items-center gap-2 text-muted-foreground text-xs">
          Empreinte du texte parti <code className="font-mono">{cr.mail_empreinte.slice(0, 16)}…</code>
          <Bouton variante="ghost" taille="icon-xs" aria-label="Copier l’empreinte complète" title="Copier l’empreinte complète" onClick={() => copier(cr.mail_empreinte)}>
            <Copy {...I} />
          </Bouton>
          <span>Le texte parti ne se modifie plus.</span>
        </p>
      ) : null}
      {r ? (
        <div className="flex flex-col gap-2">
          <span className="font-medium text-sm">
            Sa réponse{r.de ? `, de ${r.de}` : ''}
            {r.le ? `, le ${jourCourt(r.le).toLowerCase()} à ${heure(r.le)}` : ''}
          </span>
          <blockquote className="whitespace-pre-line border-l-2 ps-3 text-muted-foreground text-sm">{r.extrait || '(message sans texte)'}</blockquote>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {cr.mail_fil ? (
          <Bouton variante="outline" taille="sm" onClick={() => aller(`mail/${cr.mail_fil}?boite=envoyes`)}>
            <Inbox {...I} data-icon="inline-start" />
            Voir l’échange
          </Bouton>
        ) : null}
        {lisible && !r ? (
          <Bouton variante="outline" taille="sm" disabled={cherche} onClick={() => chercherReponse()}>
            <RefreshCw {...I} data-icon="inline-start" />
            {cherche ? 'Lecture…' : 'Chercher sa réponse'}
          </Bouton>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Les sources du rendez-vous : sa transcription (ou de quoi la ranger) et les promesses notées pendant le rendez-vous.
 * Rien n'est recopié dans le compte rendu : on montre d'où il vient, et ce qu'il doit reprendre.
 */
function Sources({ client, rdvId, audit }: { client: any; rdvId: string | null; audit: any }) {
  const etat: any = useEtat();
  const tr = transcriptionDuRdv(etat.transcriptions, rdvId);
  const promesses = listeSalle(audit?.reponses?.[CLE_SALLE.promesses]);
  if (!rdvId && !promesses.length) return null;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Video {...I} className="size-4 shrink-0 text-muted-foreground" />
        {tr ? (
          <>
            <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/clients/${client.id}?onglet=transcription&tr=${tr.id}`}>
              Transcription du rendez-vous
            </Bouton>
            <span className="text-muted-foreground text-xs">{resumeLisible(tr.texte)}</span>
          </>
        ) : (
          <>
            <span>Pas encore de transcription rangée pour ce rendez-vous.</span>
            <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/clients/${client.id}?onglet=transcription&tr=nouvelle${rdvId ? `&rdv=${rdvId}` : ''}`}>
              Ranger celle de Fathom
            </Bouton>
          </>
        )}
      </div>
      {promesses.length > 0 ? (
        <div className="flex flex-col gap-2">
          <span className="font-medium text-sm">Promis pendant le rendez-vous, à confirmer ou corriger par écrit :</span>
          <ul className="list-disc space-y-1 ps-5 text-sm marker:text-muted-foreground/70">
            {promesses.map((x: any) => (
              <li key={x.id}>
                {x.minute != null ? <span className="text-muted-foreground tabular-nums">{x.minute} min · </span> : null}
                {typo(x.texte)}
                {x.par ? ` (${x.par})` : ''}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
