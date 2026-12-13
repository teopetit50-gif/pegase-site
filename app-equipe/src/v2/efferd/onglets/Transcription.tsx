/* eslint-disable @typescript-eslint/no-explicit-any -- les transcriptions et les rendez-vous n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Transcription » de la fiche client (#/clients/<id>?onglet=transcription),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Une carte d'en-tête (le compte, « Ranger une transcription »), trois chiffres
   clés, puis deux colonnes : à gauche la carte « Transcriptions » (une entrée
   par texte rangé, puis « Ranger une transcription »), à droite le formulaire
   de rangement ou la transcription ouverte (ses propriétés, puis le texte,
   cherchable). Règles et gestes repris de src/ecrans/Transcription.jsx : le
   texte ne se réécrit jamais, l'empreinte SHA-256 de la base est montrée, un
   repère [12:34] du compte rendu amène la réplique visée au centre.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { Check, Copy, ExternalLink, FileText, Pencil, Plus, Trash2 } from 'lucide-react';
import { copier, dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller } from '../../../lib/route.js';
import { heure, jourCourt } from '../../../lib/dates.js';
import { LONGUEUR_MAX, SOURCES, chercher, lienDansLeTexte, lireTranscription, refusTexte, resumeLisible, titreParDefaut, transcriptionsDe } from '../../../lib/transcriptions.js';
import { Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, Recherche, TABLEAU_RANGEE, classesBouton, cx } from '../ui';
import { Champ, ChiffreCle, ENTREE, Fenetre, I, ListeNative, Proprietes, ZONE } from '../blocs';
import { typo } from './kit';

const NOUVELLE = 'nouvelle';
const FICHIER_MAX = 4 * 1024 * 1024; // un texte de 600 000 signes tient largement dans 4 Mo
const EXTENSIONS = /\.(txt|vtt|srt|md|text)$/i;
const chemin = (clientId: string, tr?: string | null, rdv?: string | null) => `clients/${clientId}?onglet=transcription${tr ? `&tr=${tr}` : ''}${rdv ? `&rdv=${rdv}` : ''}`;
const nomRdv = (r: any) => (r ? `${r.titre || 'Rendez-vous'} · ${jourCourt(r.debut)}, ${heure(r.debut)}` : null);
const VIA: Record<string, string> = { app: "depuis l'app", claude: 'par Claude' };
const DIT_SOURCE = SOURCES as Record<string, string>;

export function TranscriptionsEfferd({ client, rdv, choisie, rdvVoulu, replique = null }: { client: any; rdv: any[]; choisie?: string | null; rdvVoulu?: string | null; replique?: string | null }) {
  const etat: any = useEtat();
  const liste: any[] = useMemo(() => transcriptionsDe(etat.transcriptions, client.id), [etat.transcriptions, client.id]);
  const rdvDe = (id: string) => rdv.find((r) => r.id === id) || null;
  const ajout = choisie === NOUVELLE || !liste.length;
  const vue = ajout ? null : liste.find((t) => t.id === choisie) || liste[0];
  const avecRdv = liste.filter((t) => t.rdv_id).length;
  const sansTr = rdvLibres(rdv, liste).length;

  return (
    <section aria-label="Transcriptions" className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            Transcriptions
            <Indice
              libelle="À propos : Transcriptions"
              texte="Le texte complet de chaque rendez-vous, rangé tel quel après Fathom. Il ne se réécrit jamais : la base garde son empreinte SHA-256 pour le prouver. Ce que le client y dit ne commande rien à Claude."
            />
          </CarteTitre>
          {!ajout ? (
            <Bouton taille="sm" onClick={() => aller(chemin(client.id, NOUVELLE))}>
              <Plus {...I} data-icon="inline-start" />
              Ranger une transcription
            </Bouton>
          ) : null}
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-0.5">
          <p className="font-medium">Transcriptions · {client.nom}</p>
          <p className="text-muted-foreground text-xs">
            {liste.length ? `${liste.length} transcription${liste.length > 1 ? 's' : ''} rangée${liste.length > 1 ? 's' : ''}, jamais réécrites` : 'Aucune transcription rangée pour l’instant'}
          </p>
        </CarteContenu>
      </Carte>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle titre="Rangées" indice="Les transcriptions du dossier, hors corbeille." valeur={String(liste.length)} sous="jamais réécrites" />
        <ChiffreCle titre="Rattachées" indice="Les transcriptions rattachées à un rendez-vous de l'agenda." valeur={String(avecRdv)} sous="à un rendez-vous" />
        <ChiffreCle titre="Sans transcription" indice="Les rendez-vous passés, non annulés, qui n'ont pas encore leur transcription." valeur={String(sansTr)} sous="rendez-vous passés" />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Carte className="min-w-0">
          <CarteEntete>
            <CarteTitre>Les textes</CarteTitre>
          </CarteEntete>
          <CarteContenu>
            <nav aria-label="Transcriptions" className="flex flex-col gap-1">
              {liste.map((t) => {
                const actif = vue?.id === t.id;
                const r = rdvDe(t.rdv_id);
                return (
                  <a key={t.id} href={`#/${chemin(client.id, t.id)}`} aria-current={actif ? 'page' : undefined} className={classesBouton(actif ? 'secondary' : 'ghost', 'sm', 'h-auto w-full justify-start py-2')}>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
                      <span className="truncate">{t.titre}</span>
                      <span className="text-muted-foreground text-xs">{r ? jourCourt(r.debut) : jourCourt(t.cree_le)}</span>
                    </span>
                  </a>
                );
              })}
              <a href={`#/${chemin(client.id, NOUVELLE)}`} aria-current={ajout ? 'page' : undefined} className={classesBouton(ajout ? 'secondary' : 'ghost', 'sm', 'w-full justify-start')}>
                <Plus {...I} data-icon="inline-start" />
                Ranger une transcription
              </a>
            </nav>
          </CarteContenu>
        </Carte>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          {ajout ? (
            <Ajout key={rdvVoulu || 'libre'} client={client} rdv={rdv} liste={liste} rdvVoulu={rdvVoulu} />
          ) : (
            <Vue key={vue.id} client={client} transcription={vue} rdv={rdv} liste={liste} cible={replique != null && replique !== '' ? Number(replique) : null} />
          )}
        </div>
      </div>
    </section>
  );
}
export default TranscriptionsEfferd;

/** Les rendez-vous auxquels on peut rattacher une transcription : passés ou en cours, non annulés, sans transcription. */
function rdvLibres(rdv: any[], liste: any[], garder: string | null = null) {
  const maintenant = Date.now();
  const pris = new Set(liste.map((t) => t.rdv_id).filter(Boolean));
  return rdv
    .filter((r) => !r.annule_le && new Date(r.debut).getTime() <= maintenant && (!pris.has(r.id) || r.id === garder))
    .sort((a, b) => new Date(b.debut).getTime() - new Date(a.debut).getTime());
}

function Ajout({ client, rdv, liste, rdvVoulu }: { client: any; rdv: any[]; liste: any[]; rdvVoulu?: string | null }) {
  const depot: any = useDepot();
  const champ = useRef<HTMLInputElement>(null);
  const libres = rdvLibres(rdv, liste);
  const depart = libres.find((r) => r.id === rdvVoulu) || libres[0] || null;
  const [rdvId, setRdvId] = useState<string>(depart?.id || '');
  const [titre, setTitre] = useState<string>(titreParDefaut(depart, depart ? jourCourt(depart.debut) : null));
  const [titreTouche, setTitreTouche] = useState(false);
  const [texte, setTexte] = useState('');
  const [lien, setLien] = useState('');
  const [origine, setOrigine] = useState('fathom');
  const [fichier, setFichier] = useState<string | null>(null);
  const [survol, setSurvol] = useState(false);
  const [envoi, setEnvoi] = useState(false);

  const refus = texte.trim() ? refusTexte(texte) : null;
  const lienTrouve = lienDansLeTexte(texte);
  const repliques: any[] = useMemo(() => (texte.trim() ? lireTranscription(texte) : []), [texte]);
  const voix = [...new Set(repliques.map((r) => r.qui).filter(Boolean))];
  const lienFinal = (lien.trim() || lienTrouve || '').trim();
  const lienRefus = lienFinal && !/^https:\/\//i.test(lienFinal) ? 'Le lien doit commencer par https://' : null;

  const choisirRdv = (id: string) => {
    setRdvId(id);
    const r = rdv.find((x) => x.id === id);
    if (!titreTouche) setTitre(titreParDefaut(r, r ? jourCourt(r.debut) : null));
  };

  const lireFichier = async (f?: File | null) => {
    if (!f) return;
    if (!EXTENSIONS.test(f.name)) return dire(`« ${f.name} » : déposez un fichier texte (.txt, .vtt, .srt ou .md), ou collez le texte.`, { erreur: true });
    if (f.size > FICHIER_MAX) return dire(`« ${f.name} » dépasse 4 Mo : ce n'est pas une transcription seule.`, { erreur: true });
    try {
      setTexte(await f.text());
      setFichier(f.name);
    } catch (e: any) {
      dire(`Impossible de lire « ${f.name} » : ${e.message}`, { erreur: true });
    }
  };
  const avecFichiers = (e: DragEvent) => Array.from(e.dataTransfer?.types || []).includes('Files');
  const glisse = {
    onDragOver: (e: DragEvent) => {
      if (!avecFichiers(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      setSurvol(true);
    },
    onDragLeave: (e: DragEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSurvol(false);
    },
    onDrop: (e: DragEvent) => {
      if (!avecFichiers(e)) return;
      e.preventDefault();
      setSurvol(false);
      lireFichier(e.dataTransfer.files?.[0]);
    },
  };

  const ranger = async () => {
    const t = texte.trim();
    const probleme = refusTexte(t) || lienRefus || (!titre.trim() && 'Donnez un titre à la transcription.');
    if (probleme) return dire(probleme, { erreur: true });
    if (rdvId && liste.some((x) => x.rdv_id === rdvId)) return dire('Ce rendez-vous a déjà sa transcription : ouvrez-la, ou mettez-la à la corbeille avant d’en ranger une autre.', { erreur: true });
    setEnvoi(true);
    const ligne: any = await tenter(() => depot.ajouterTranscription(client.id, { titre: titre.trim(), texte: t, lien: lienFinal || null, rdv_id: rdvId || null, origine }), 'Transcription rangée');
    setEnvoi(false);
    if (ligne?.id) aller(chemin(client.id, ligne.id));
  };

  return (
    <Carte className="min-w-0" aria-label="Ranger une transcription" {...glisse}>
      <CarteEntete>
        <CarteTitre>Ranger la transcription d’un rendez-vous</CarteTitre>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-4">
        <p className="text-muted-foreground text-sm">
          Dans Fathom, ouvrez l’enregistrement, copiez la transcription complète et collez-la ici, ou déposez le fichier exporté. Le texte est gardé tel quel : une fois rangé, il ne se modifie plus.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Champ libelle="Rendez-vous" pour="tr-rdv" aide={libres.length ? null : 'Aucun rendez-vous passé sans transcription : elle sera rangée sans rendez-vous.'}>
            <ListeNative id="tr-rdv" value={rdvId} disabled={envoi} onChange={(e) => choisirRdv(e.target.value)}>
              <option value="">Sans rendez-vous</option>
              {libres.map((r) => (
                <option key={r.id} value={r.id}>
                  {nomRdv(r)}
                </option>
              ))}
            </ListeNative>
          </Champ>
          <Champ libelle="Source" pour="tr-source">
            <ListeNative id="tr-source" value={origine} disabled={envoi} onChange={(e) => setOrigine(e.target.value)}>
              {Object.entries(DIT_SOURCE).map(([cle, nom]) => (
                <option key={cle} value={cle}>
                  {nom}
                </option>
              ))}
            </ListeNative>
          </Champ>
          <Champ libelle="Titre" pour="tr-titre" className="sm:col-span-2">
            <input
              id="tr-titre"
              className={ENTREE}
              value={titre}
              maxLength={200}
              disabled={envoi}
              onChange={(e) => {
                setTitre(e.target.value);
                setTitreTouche(true);
              }}
            />
          </Champ>
          <Champ libelle="Lien de l’enregistrement" pour="tr-lien" className="sm:col-span-2" aide={!lien.trim() && lienTrouve ? `Trouvé dans le texte : ${lienTrouve}` : lienRefus}>
            <input id="tr-lien" className={ENTREE} type="url" inputMode="url" placeholder={lienTrouve || 'https://fathom.video/…'} value={lien} maxLength={500} disabled={envoi} onChange={(e) => setLien(e.target.value)} />
          </Champ>
        </div>

        <div className={cx('flex items-center gap-3 rounded-xl border border-dashed p-4 text-muted-foreground text-sm', survol ? 'border-primary bg-muted' : null)}>
          <FileText {...I} className="size-5 shrink-0" />
          <span>
            {fichier ? `Fichier lu : ${fichier}. ` : ''}Collez le texte ci-dessous, glissez un fichier ici ou{' '}
            <Bouton variante="link" taille="xs" className="h-auto px-0" onClick={() => champ.current?.click()} disabled={envoi}>
              choisissez-le
            </Bouton>{' '}
            (.txt, .vtt, .srt, .md).
          </span>
          <input
            ref={champ}
            type="file"
            accept=".txt,.vtt,.srt,.md,text/plain,text/vtt"
            hidden
            onChange={(e) => {
              lireFichier(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>

        <Champ libelle="Transcription complète" pour="tr-texte">
          <textarea
            id="tr-texte"
            className={cx(ZONE, 'min-h-48 font-mono text-xs')}
            value={texte}
            maxLength={LONGUEUR_MAX + 1000}
            disabled={envoi}
            spellCheck={false}
            placeholder={'0:15 - Prénom Nom\n  Bonjour, merci de nous recevoir…'}
            onChange={(e) => {
              setTexte(e.target.value);
              setFichier(null);
            }}
          />
        </Champ>

        {texte.trim() ? (
          <div className={cx('flex flex-col gap-2 rounded-lg border p-3 text-sm', refus ? 'text-destructive' : null)}>
            {refus ? (
              <p>{refus}</p>
            ) : (
              <>
                <p>
                  <span className="font-medium">Lu :</span> {resumeLisible(texte)}, {repliques.length} réplique{repliques.length > 1 ? 's' : ''}
                  {voix.length ? ` · ${voix.slice(0, 6).join(', ')}${voix.length > 6 ? '…' : ''}` : ' · aucun nom reconnu : le texte sera gardé tel quel'}
                </p>
                {repliques.slice(0, 3).map((r) => (
                  <p key={r.i} className="text-muted-foreground text-xs">
                    {r.heure ? <span className="mr-2 font-mono tabular-nums">{r.heure}</span> : null}
                    {r.qui ? <span className="mr-2 font-medium text-foreground">{r.qui}</span> : null}
                    {r.texte.length > 160 ? `${r.texte.slice(0, 159)}…` : r.texte}
                  </p>
                ))}
              </>
            )}
          </div>
        ) : null}

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-xs">Une fois rangée, la transcription ne se réécrit plus : seuls le titre, le lien et le rendez-vous pourront changer. La base garde son empreinte pour le prouver.</p>
          <Bouton onClick={ranger} disabled={envoi || !texte.trim() || Boolean(refus)}>
            <Check {...I} data-icon="inline-start" />
            {envoi ? 'Rangement…' : 'Ranger la transcription'}
          </Bouton>
        </div>
      </CarteContenu>
    </Carte>
  );
}

function Vue({ client, transcription: t, rdv, liste, cible = null }: { client: any; transcription: any; rdv: any[]; liste: any[]; cible?: number | null }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const etat: any = useEtat();
  const [recherche, setRecherche] = useState('');
  const [edition, setEdition] = useState(false);
  const repliques: any[] = useMemo(() => lireTranscription(t.texte), [t.texte]);
  const vues: any[] = useMemo(() => chercher(repliques, recherche), [repliques, recherche]);
  const r = rdv.find((x) => x.id === t.rdv_id) || null;
  const cr = t.rdv_id ? etat.comptesRendus.find((x: any) => x.rdv_id === t.rdv_id && x.client_id === client.id && !x.supprime_le) : null;
  // Ouverte depuis un repère [12:34] du compte rendu : la réplique visée vient au centre, surlignée.
  useEffect(() => {
    if (cible == null || Number.isNaN(cible)) return;
    requestAnimationFrame(() => {
      setRecherche('');
      requestAnimationFrame(() => document.getElementById(`replique-${cible}`)?.scrollIntoView({ block: 'center' }));
    });
  }, [cible]);

  const jeter = () =>
    ui.confirmer({
      titre: 'Mettre cette transcription à la corbeille ?',
      texte: `« ${t.titre} » est retirée du dossier de ${client.nom}. Le texte reste gardé dans la base, avec son empreinte.`,
      libelle: 'Mettre à la corbeille',
      faire: async () => {
        await depot.supprimerTranscription(t.id);
        aller(chemin(client.id));
      },
      fait: 'Transcription mise à la corbeille',
    });

  const proprietes: [string, React.ReactNode][] = [
    ['Rendez-vous', r ? nomRdv(r) : 'Sans rendez-vous'],
    ['Contenu', `${resumeLisible(t.texte)}, ${repliques.length} réplique${repliques.length > 1 ? 's' : ''}`],
    ['Rangée', `${jourCourt(t.cree_le)}, ${heure(t.cree_le)}${t.auteur ? `, par ${t.auteur}` : ''} ${VIA[t.via] ? `(${VIA[t.via]})` : ''} · ${DIT_SOURCE[t.source] || t.source}`],
  ];
  if (t.lien)
    proprietes.push([
      'Enregistrement',
      <a key="lien" className={classesBouton('link', 'xs', 'h-auto px-0')} href={t.lien} target="_blank" rel="noreferrer noopener">
        Ouvrir dans {t.source === 'fathom' ? 'Fathom' : 'le navigateur'}
        <ExternalLink {...I} data-icon="inline-end" />
      </a>,
    ]);
  proprietes.push([
    'Empreinte',
    t.empreinte ? (
      <span key="emp" className="flex flex-wrap items-center gap-2">
        <code className="font-mono text-xs" title={t.empreinte}>
          {t.empreinte.slice(0, 16)}…
        </code>
        <Bouton variante="link" taille="xs" className="h-auto px-0" onClick={() => copier(t.empreinte)}>
          copier
        </Bouton>
        <span className="text-muted-foreground text-xs">SHA-256 du texte, calculée par la base au dépôt.</span>
      </span>
    ) : (
      <span key="emp" className="text-muted-foreground text-xs">
        Calculée par la base au dépôt.
      </span>
    ),
  ]);
  if (r)
    proprietes.push([
      'Compte rendu',
      cr ? (
        <Bouton key="cr" variante="link" taille="xs" className="h-auto px-0" href={`/clients/${client.id}?onglet=compte-rendu&cr=${cr.id}`}>
          {cr.titre || 'Ouvrir le compte rendu'}
        </Bouton>
      ) : (
        'Pas encore écrit pour ce rendez-vous'
      ),
    ]);

  return (
    <>
      <Carte className="min-w-0" aria-label="La transcription">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>{typo(t.titre)}</CarteTitre>
          <div className="flex shrink-0 items-center gap-1">
            <Bouton variante="ghost" taille="icon-sm" aria-label="Copier le texte complet" title="Copier le texte complet" onClick={() => copier(t.texte)}>
              <Copy {...I} />
            </Bouton>
            <Bouton variante="ghost" taille="icon-sm" aria-label="Modifier le titre, le lien ou le rendez-vous" title="Modifier le titre, le lien ou le rendez-vous" onClick={() => setEdition(true)}>
              <Pencil {...I} />
            </Bouton>
            <Bouton variante="ghost" taille="icon-sm" aria-label="Mettre à la corbeille" title="Mettre à la corbeille" onClick={jeter}>
              <Trash2 {...I} />
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu>
          <Proprietes lignes={proprietes} />
        </CarteContenu>
      </Carte>

      <Carte className="min-w-0" aria-label="Le texte">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            Le texte
            <span className="text-muted-foreground tabular-nums">{recherche.trim() ? `${vues.length} sur ${repliques.length}` : `${repliques.length} répliques`}</span>
          </CarteTitre>
          <Recherche valeur={recherche} changer={setRecherche} libelle="Chercher dans la transcription" indication="Chercher un mot, un chiffre, un nom…" className="w-full sm:w-56" />
        </CarteEntete>
        <CarteContenu>
          {vues.length ? (
            <ol className="rounded-lg border bg-card">
              {vues.map((x) => (
                <li key={x.i} id={`replique-${x.i}`} className={cx(TABLEAU_RANGEE, 'flex gap-3 px-3 py-3 text-sm', x.i === cible ? 'bg-muted' : null)}>
                  <span className="w-12 shrink-0 font-mono text-muted-foreground text-xs tabular-nums">{x.heure || ''}</span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    {x.qui ? <span className="font-medium">{x.qui}</span> : null}
                    <p className="text-pretty">{x.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-muted-foreground text-sm">{recherche.trim() ? 'Rien ne correspond à cette recherche.' : 'Le texte n’a pas de réplique lisible.'}</p>
          )}
        </CarteContenu>
      </Carte>

      {edition ? <Edition transcription={t} rdv={rdv} liste={liste} fermer={() => setEdition(false)} /> : null}
    </>
  );
}

function Edition({ transcription: t, rdv, liste, fermer }: { transcription: any; rdv: any[]; liste: any[]; fermer: () => void }) {
  const depot: any = useDepot();
  const libres = rdvLibres(rdv, liste, t.rdv_id);
  const [titre, setTitre] = useState<string>(t.titre);
  const [lien, setLien] = useState<string>(t.lien || '');
  const [rdvId, setRdvId] = useState<string>(t.rdv_id || '');
  const [envoi, setEnvoi] = useState(false);
  const enregistrer = async () => {
    if (!titre.trim()) return dire('Donnez un titre à la transcription.', { erreur: true });
    if (lien.trim() && !/^https:\/\//i.test(lien.trim())) return dire('Le lien doit commencer par https://', { erreur: true });
    setEnvoi(true);
    const ok = await tenter(() => depot.modifierTranscription(t.id, { titre: titre.trim().slice(0, 200), lien: lien.trim() || null, rdv_id: rdvId || null }), 'Transcription modifiée');
    setEnvoi(false);
    if (ok) fermer();
  };
  return (
    <Fenetre
      ouverte
      fermer={fermer}
      titre="Modifier la transcription"
      description="Le texte, lui, ne se modifie pas : il est gardé tel qu’il a été rangé."
      pied={
        <>
          <Bouton variante="outline" onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton onClick={enregistrer} disabled={envoi}>
            {envoi ? 'Enregistrement…' : 'Enregistrer'}
          </Bouton>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Champ libelle="Titre" pour="tr-e-titre">
          <input id="tr-e-titre" className={ENTREE} data-premier value={titre} maxLength={200} onChange={(e) => setTitre(e.target.value)} />
        </Champ>
        <Champ libelle="Rendez-vous" pour="tr-e-rdv">
          <ListeNative id="tr-e-rdv" value={rdvId} onChange={(e) => setRdvId(e.target.value)}>
            <option value="">Sans rendez-vous</option>
            {libres.map((r) => (
              <option key={r.id} value={r.id}>
                {nomRdv(r)}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Lien de l’enregistrement" pour="tr-e-lien">
          <input id="tr-e-lien" className={ENTREE} type="url" value={lien} maxLength={500} onChange={(e) => setLien(e.target.value)} />
        </Champ>
      </div>
    </Fenetre>
  );
}
