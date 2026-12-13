/* eslint-disable @typescript-eslint/no-explicit-any -- les pièces et les fiches de poste n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Pièces » de la fiche client (#/clients/<id>?onglet=pieces),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Une carte d'en-tête (le résumé, « Ajouter des fichiers »), trois chiffres
   clés, puis deux colonnes : à gauche la carte « Par poste » (À recevoir,
   Toutes, un lien par poste de l'audit sur site, Sans poste), à droite la zone
   de dépôt, les fichiers à envoyer et la liste des pièces en tableau.
   Règles et gestes repris de src/ecrans/Pieces.jsx : 50 Mo au plus, case
   « sensible » réservée au droit, corbeille qui garde ligne et fichier.
   ══════════════════════════════════════════════════════════════════════ */
import { useMemo, useRef, useState, type DragEvent } from 'react';
import { ArrowUpRight, FilePlus2, FolderOpen, Pencil, RefreshCw, Trash2, X } from 'lucide-react';
import { dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { jourCourt } from '../../../lib/dates.js';
import { ouvrirFichier } from '../../../lib/natif.js';
import { enOrdre, nomPole, parPole, titrePoste } from '../../../lib/fiches-poste.js';
import { DIT_ORIGINE, DIT_TYPE, ETATS_PIECE, ORIGINES, PLAFOND, droitSensible, pastille, recentes, resumePieces, sensibleProbable, tailleLisible, titreDuFichier, typeDuFichier } from '../../../lib/pieces.js';
import { attendusDuClient, etatAttendus } from '../../../lib/lancement.js';
import { CLE_A_RECEVOIR, DocumentsAttendus } from '../livraison/DocumentsAttendus';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, TABLEAU_RANGEE, classesBouton, cx } from '../ui';
import { Champ, ChiffreCle, ENTREE, Fenetre, I, ListeNative, ZONE } from '../blocs';
import { typo } from './kit';

const SANS = 'sans';
const INTERROMPU = 10 * 60 * 1000; // une pièce « en envoi » depuis plus de 10 minutes : l'envoi a été coupé
const chemin = (clientId: string, poste?: string | null) => `/clients/${clientId}?onglet=pieces${poste ? `&poste=${poste}` : ''}`;
const court = (texte: string, n = 30) => (texte.length > n ? `${texte.slice(0, n - 1).trimEnd()}…` : texte);
const DIT_ETAT: Record<string, string> = { ...(ETATS_PIECE as any), interrompu: 'Envoi interrompu : remettez le fichier' };
const piecesDuClient = (pieces: any[], clientId: string) => pieces.filter((p) => p.client_id === clientId);

export function PiecesEfferd({ client, choisi }: { client: any; choisi?: string | null }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const ui: any = useInterface();
  const champ = useRef<HTMLInputElement>(null);
  const [brouillons, setBrouillons] = useState<any[]>([]);
  const [envoi, setEnvoi] = useState(false);
  const [survol, setSurvol] = useState(false);
  const [ouverture, setOuverture] = useState<string | null>(null);
  const [edition, setEdition] = useState<string | null>(null);

  const pieces: any[] = useMemo(() => recentes(piecesDuClient(etat.pieces, client.id)), [etat.pieces, client.id]);
  const fiches: any[] = useMemo(() => enOrdre(etat.fichesPoste.filter((f: any) => f.client_id === client.id)), [etat.fichesPoste, client.id]);
  const groupes: any[] = parPole(fiches);
  const droit = droitSensible(etat.membre, etat.acces, client.id);
  const ficheDe = (id: string | null | undefined) => fiches.find((f) => f.id === id) || null;
  const ficheChoisie = ficheDe(choisi);
  const filtre = choisi === SANS ? SANS : ficheChoisie ? ficheChoisie.id : null;
  const aRecevoir = choisi === CLE_A_RECEVOIR;
  const attendus: any = etatAttendus(attendusDuClient(etat.attendus, client.id));
  // Une pièce dont le poste a été mis à la corbeille compte « sans poste ».
  const sansPoste = pieces.filter((p) => !ficheDe(p.fiche_id));
  const vues = filtre === SANS ? sansPoste : filtre ? pieces.filter((p) => p.fiche_id === filtre) : pieces;
  const nomDuPoste = (f: any) => `${titrePoste(f)} (${nomPole(f)})`;
  const sensibles = pieces.filter((p) => p.sensible).length;

  const ajouter = (liste: FileList | File[] | null) => {
    const fichiers = [...(liste || [])];
    if (!fichiers.length) return;
    const trop = fichiers.filter((f) => f.size > PLAFOND);
    const vides = fichiers.filter((f) => f.size === 0);
    if (trop.length) dire(`${trop.map((f) => `« ${f.name} »`).join(', ')} : plus de 50 Mo, non ajouté${trop.length > 1 ? 's' : ''}.`, { erreur: true });
    else if (vides.length) dire(`${vides.map((f) => `« ${f.name} »`).join(', ')} : fichier vide ou dossier, non ajouté.`, { erreur: true });
    const fiche = ficheChoisie;
    const bons = fichiers.filter((f) => f.size > 0 && f.size <= PLAFOND);
    setBrouillons((avant) => [
      ...avant,
      ...bons.map((f) => {
        const probable = sensibleProbable(f.name, fiche);
        return { cle: crypto.randomUUID(), fichier: f, titre: titreDuFichier(f.name), fiche_id: fiche?.id || '', origine: 'sur_place', sensible: droit && probable, alerte: !droit && probable };
      }),
    ]);
  };
  const changer = (cle: string, champs: any) => setBrouillons((avant) => avant.map((b) => (b.cle === cle ? { ...b, ...champs } : b)));
  const changerPoste = (b: any, ficheId: string) => {
    const probable = sensibleProbable(b.fichier.name, ficheDe(ficheId));
    changer(b.cle, { fiche_id: ficheId, sensible: b.sensible || (droit && probable), alerte: !droit && probable });
  };

  const envoyer = async () => {
    setEnvoi(true);
    let rangees = 0;
    for (const b of brouillons) {
      try {
        const r = await depot.ajouterPiece(client.id, b.fichier, { titre: b.titre, fiche_id: b.fiche_id || null, sensible: b.sensible, origine: b.origine });
        setBrouillons((avant) => avant.filter((x) => x.cle !== b.cle));
        if (r?.erreur) dire(`« ${b.fichier.name} » n'est pas parti : ${r.erreur}. Il est dans la liste, prêt à renvoyer.`, { erreur: true });
        else rangees += 1;
      } catch (e: any) {
        dire(`« ${b.fichier.name} » n'a pas été rangé : ${e.message}`, { erreur: true });
      }
    }
    setEnvoi(false);
    if (rangees) dire(rangees > 1 ? `${rangees} pièces rangées` : 'Pièce rangée');
  };

  const ouvrir = async (p: any) => {
    setOuverture(p.id);
    try {
      const blob = await depot.lireFichierPiece(p);
      if ((await ouvrirFichier(p.nom_fichier, blob)) === 'telecharge') dire(`« ${p.nom_fichier} » est téléchargé`);
    } catch (e: any) {
      dire(`Impossible d'ouvrir « ${p.titre} » : ${e.message}`, { erreur: true });
    }
    setOuverture(null);
  };
  const jeter = (p: any) =>
    ui.confirmer({
      titre: 'Mettre cette pièce à la corbeille ?',
      texte: `« ${p.titre} » est retirée du dossier de ${client.nom}. La ligne et le fichier restent gardés dans la base.`,
      libelle: 'Mettre à la corbeille',
      faire: () => depot.supprimerPiece(p.id),
      fait: 'Pièce mise à la corbeille',
    });

  // Glisser des fichiers du Finder sur l'onglet : seuls les fichiers comptent, pas un texte ou un lien glissé.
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
      ajouter(e.dataTransfer.files);
    },
  };
  const choisir = () => champ.current?.click();
  const ici = filtre === SANS ? 'sans poste' : ficheChoisie ? `pour ${nomDuPoste(ficheChoisie)}` : null;

  const entree = (cle: string | null, libelle: string, n: number, actif: boolean) => (
    <a
      key={cle ?? 'toutes'}
      href={`#${chemin(client.id, cle)}`}
      aria-current={actif ? 'page' : undefined}
      className={classesBouton(actif ? 'secondary' : 'ghost', 'sm', 'w-full justify-start')}
    >
      <span className="min-w-0 flex-1 truncate text-left">{libelle}</span>
      {n > 0 ? <span className="text-muted-foreground text-xs tabular-nums">{n}</span> : null}
    </a>
  );

  return (
    <section aria-label="Pièces" className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            Pièces
            <Indice
              libelle="À propos : Pièces"
              texte="Les documents, exports, photos, captures et vocaux récoltés pour l'audit. Rangez chacun sous un poste de l'audit sur site ; cochez « sensible » pour la paie et ce qui touche aux personnes. La corbeille garde la ligne et le fichier."
            />
          </CarteTitre>
          <Bouton taille="sm" onClick={choisir}>
            <FilePlus2 {...I} data-icon="inline-start" />
            Ajouter des fichiers
          </Bouton>
          <input
            ref={champ}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              ajouter(e.target.files);
              e.target.value = '';
            }}
          />
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-0.5">
          <p className="font-medium">Pièces · {client.nom}</p>
          <p className="text-muted-foreground text-xs">{typo(resumePieces(pieces))}</p>
        </CarteContenu>
      </Carte>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ChiffreCle titre="Pièces" indice="Toutes les pièces du dossier, hors corbeille." valeur={String(pieces.length)} sous={sansPoste.length ? `${sansPoste.length} sans poste` : 'toutes rangées'} />
        <ChiffreCle titre="À recevoir" indice="Les documents demandés au lancement et pas encore reçus." valeur={String(attendus.manque.length)} sous="documents demandés" />
        <ChiffreCle titre="Sensibles" indice="Visibles seulement des comptes qui ont le droit « sensible » pour ce client." valeur={String(sensibles)} sous={droit ? 'vous avez le droit' : 'sans le droit sur ce client'} />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Carte className="min-w-0">
          <CarteEntete>
            <CarteTitre>Par poste</CarteTitre>
          </CarteEntete>
          <CarteContenu>
            <nav aria-label="Pièces par poste" className="flex flex-col gap-1">
              {entree(CLE_A_RECEVOIR, 'À recevoir', attendus.manque.length, aRecevoir)}
              {entree(null, 'Toutes les pièces', pieces.length, filtre === null && !aRecevoir)}
              {groupes.map((g, i) => (
                <div key={`${i}-${g.pole}`} className="flex flex-col gap-1 pt-2">
                  <p className="px-2.5 text-muted-foreground text-xs">{g.pole}</p>
                  {g.fiches.map((f: any) =>
                    entree(
                      f.id,
                      court(titrePoste(f)),
                      pieces.filter((p) => p.fiche_id === f.id).length,
                      filtre === f.id,
                    ),
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-1 pt-2">{entree(SANS, 'Sans poste', sansPoste.length, filtre === SANS)}</div>
              {fiches.length > 0 ? (
                <Bouton variante="link" taille="sm" className="justify-start" href={`/clients/${client.id}?onglet=sur-site`}>
                  Audit sur site
                  <ArrowUpRight {...I} data-icon="inline-end" />
                </Bouton>
              ) : (
                <p className="px-2.5 pt-2 text-muted-foreground text-xs">Les postes viennent des fiches de l&apos;audit sur site : créez-les pour y ranger les pièces.</p>
              )}
            </nav>
          </CarteContenu>
        </Carte>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          {aRecevoir ? (
            <DocumentsAttendus client={client} />
          ) : (
            <div className="flex min-w-0 flex-col gap-4" {...glisse}>
              <div className={cx('flex items-center gap-3 rounded-xl border border-dashed p-4 text-muted-foreground text-sm', survol ? 'border-primary bg-muted' : null)}>
                <FolderOpen {...I} className="size-5 shrink-0" />
                <span>
                  Glissez des fichiers ici ou{' '}
                  <Bouton variante="link" taille="xs" className="h-auto px-0" onClick={choisir}>
                    choisissez-les
                  </Bouton>
                  {ici ? ` : ils seront rangés ${ici}` : ''}. 50 Mo au plus par fichier.
                </span>
              </div>

              {brouillons.length > 0 ? (
                <Carte className="min-w-0" aria-label="Fichiers à envoyer">
                  <CarteEntete className="flex-wrap gap-y-2">
                    <CarteTitre>À envoyer · {brouillons.length}</CarteTitre>
                    <div className="flex flex-wrap gap-2">
                      <Bouton variante="outline" taille="sm" onClick={() => setBrouillons([])} disabled={envoi}>
                        Tout retirer
                      </Bouton>
                      <Bouton taille="sm" onClick={envoyer} disabled={envoi}>
                        {envoi ? 'Envoi…' : brouillons.length > 1 ? `Envoyer les ${brouillons.length} fichiers` : 'Envoyer le fichier'}
                      </Bouton>
                    </div>
                  </CarteEntete>
                  <CarteContenu>
                    <ul className="rounded-lg border bg-card">
                      {brouillons.map((b) => (
                        <li key={b.cle} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 p-3')}>
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-md border text-muted-foreground text-xs" aria-hidden="true">
                            {pastille({ nom_fichier: b.fichier.name, type: typeDuFichier(b.fichier.name, b.fichier.type) })}
                          </span>
                          <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
                            <input className={ENTREE} aria-label="Titre de la pièce" value={b.titre} maxLength={200} disabled={envoi} onChange={(e) => changer(b.cle, { titre: e.target.value })} />
                            <ChoixPoste valeur={b.fiche_id} groupes={groupes} disabled={envoi} changer={(id) => changerPoste(b, id)} />
                            <ListeNative aria-label="Origine" value={b.origine} disabled={envoi} onChange={(e) => changer(b.cle, { origine: e.target.value })}>
                              {(ORIGINES as [string, string][]).map(([cle, nom]) => (
                                <option key={cle} value={cle}>
                                  {nom}
                                </option>
                              ))}
                            </ListeNative>
                            <CaseSensible valeur={b.sensible} droit={droit} disabled={envoi} changer={(v) => changer(b.cle, { sensible: v })} />
                            <p className="text-muted-foreground text-xs sm:col-span-2">
                              {b.fichier.name} · {tailleLisible(b.fichier.size)}
                              {b.alerte ? ' · Ce fichier a l’air sensible : seul un compte qui a le droit « sensible » peut le marquer, demandez-le avant de l’envoyer.' : ''}
                            </p>
                          </div>
                          <Bouton variante="ghost" taille="icon-sm" aria-label={`Retirer ${b.fichier.name}`} disabled={envoi} onClick={() => setBrouillons((avant) => avant.filter((x) => x.cle !== b.cle))}>
                            <X {...I} />
                          </Bouton>
                        </li>
                      ))}
                    </ul>
                  </CarteContenu>
                </Carte>
              ) : null}

              <Carte className="min-w-0">
                <CarteEntete>
                  <CarteTitre>
                    {filtre === SANS ? 'Sans poste' : ficheChoisie ? titrePoste(ficheChoisie) : 'Toutes les pièces'}
                    <span className="text-muted-foreground tabular-nums">{vues.length}</span>
                  </CarteTitre>
                </CarteEntete>
                <CarteContenu>
                  {vues.length ? (
                    <ul aria-label="Pièces" className="rounded-lg border bg-card">
                      {vues.map((p) => {
                        const fiche = ficheDe(p.fiche_id);
                        return (
                          <LignePiece
                            key={p.id}
                            piece={p}
                            poste={fiche && fiche.id !== filtre ? nomDuPoste(fiche) : null}
                            ouverture={ouverture === p.id}
                            peutRenvoyer={depot.peutRenvoyer(p.id)}
                            ouvrir={() => ouvrir(p)}
                            renvoyer={() => tenter(() => depot.renvoyerPiece(p.id), 'Pièce envoyée')}
                            modifier={() => setEdition(p.id)}
                            jeter={() => jeter(p)}
                          />
                        );
                      })}
                    </ul>
                  ) : !brouillons.length ? (
                    <p className="text-muted-foreground text-sm">{pieces.length ? `Aucune pièce ${ici}.` : `Aucune pièce pour ${client.nom}.`}</p>
                  ) : null}
                </CarteContenu>
              </Carte>
            </div>
          )}
        </div>
      </div>

      {edition && pieces.some((p) => p.id === edition) ? <EditionPiece piece={pieces.find((p) => p.id === edition)} groupes={groupes} droit={droit} fermer={() => setEdition(null)} /> : null}
    </section>
  );
}
export default PiecesEfferd;

function LignePiece({ piece, poste, ouverture, peutRenvoyer, ouvrir, renvoyer, modifier, jeter }: { piece: any; poste: string | null; ouverture: boolean; peutRenvoyer: boolean; ouvrir: () => void; renvoyer: () => void; modifier: () => void; jeter: () => void }) {
  const [ouvertLe] = useState(() => Date.now());
  const vu = piece.etat === 'envoi' && !peutRenvoyer && ouvertLe - new Date(piece.cree_le).getTime() > INTERROMPU ? 'interrompu' : piece.etat;
  const quand = `${jourCourt(piece.cree_le)}${piece.auteur ? `, ${piece.auteur}` : ''}`;
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex flex-wrap items-center gap-3 px-3 py-3 sm:flex-nowrap')}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md border text-muted-foreground text-xs" aria-hidden="true">
        {pastille(piece)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate font-medium text-sm">{piece.titre}</span>
        <span className="text-muted-foreground text-xs">{[(DIT_TYPE as any)[piece.type], poste, tailleLisible(piece.taille), (DIT_ORIGINE as any)[piece.origine], quand].filter(Boolean).join(' · ')}</span>
        {piece.note ? <span className="text-muted-foreground text-xs italic">{piece.note}</span> : null}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
        {piece.sensible ? (
          <Badge couleur="ambre" titre="Visible seulement des comptes qui ont le droit « sensible » pour ce client">
            Sensible
          </Badge>
        ) : null}
        {vu !== 'recue' ? <Badge couleur={vu === 'echec' || vu === 'interrompu' ? 'rouge' : 'neutre'}>{DIT_ETAT[vu]}</Badge> : null}
        {piece.etat === 'recue' ? (
          <Bouton variante="ghost" taille="icon-sm" aria-label={ouverture ? 'Ouverture…' : 'Ouvrir'} title={ouverture ? 'Ouverture…' : 'Ouvrir'} disabled={ouverture} onClick={ouvrir}>
            <ArrowUpRight {...I} />
          </Bouton>
        ) : null}
        {piece.etat === 'echec' && peutRenvoyer ? (
          <Bouton variante="ghost" taille="icon-sm" aria-label="Renvoyer" title="Renvoyer" onClick={renvoyer}>
            <RefreshCw {...I} />
          </Bouton>
        ) : null}
        <Bouton variante="ghost" taille="icon-sm" aria-label="Modifier" title="Modifier" onClick={modifier}>
          <Pencil {...I} />
        </Bouton>
        <Bouton variante="ghost" taille="icon-sm" aria-label="Mettre à la corbeille" title="Mettre à la corbeille" onClick={jeter}>
          <Trash2 {...I} />
        </Bouton>
      </div>
    </li>
  );
}

function ChoixPoste({ valeur, groupes, disabled, changer, id }: { valeur: string; groupes: any[]; disabled?: boolean; changer: (id: string) => void; id?: string }) {
  return (
    <ListeNative id={id} aria-label="Poste" value={valeur || ''} disabled={disabled} onChange={(e) => changer(e.target.value)}>
      <option value="">Sans poste</option>
      {groupes.map((g, i) => (
        <optgroup key={`${i}-${g.pole}`} label={g.pole}>
          {g.fiches.map((f: any) => (
            <option key={f.id} value={f.id}>
              {titrePoste(f)}
            </option>
          ))}
        </optgroup>
      ))}
    </ListeNative>
  );
}

function CaseSensible({ valeur, droit, disabled, changer }: { valeur: boolean; droit: boolean; disabled?: boolean; changer: (v: boolean) => void }) {
  return (
    <label
      className={cx('flex items-center gap-2 text-sm', droit ? null : 'opacity-50')}
      title={droit ? 'Paie, salaires, identifiants des personnes : visible seulement des comptes qui ont le droit « sensible »' : 'Votre compte n’a pas le droit « sensible » pour ce client'}
    >
      <input type="checkbox" checked={Boolean(valeur)} disabled={disabled || !droit} onChange={(e) => changer(e.target.checked)} />
      Sensible
    </label>
  );
}

function EditionPiece({ piece, groupes, droit, fermer }: { piece: any; groupes: any[]; droit: boolean; fermer: () => void }) {
  const depot: any = useDepot();
  const [champs, setChamps] = useState({ titre: piece.titre, fiche_id: piece.fiche_id || '', origine: piece.origine, note: piece.note || '', sensible: piece.sensible });
  const [envoi, setEnvoi] = useState(false);
  const poser = (suite: any) => setChamps((avant) => ({ ...avant, ...suite }));
  const enregistrer = async () => {
    const titre = champs.titre.trim();
    if (!titre) return dire('Donnez un titre à la pièce.', { erreur: true });
    setEnvoi(true);
    const ok = await tenter(
      () => depot.modifierPiece(piece.id, { titre: titre.slice(0, 200), fiche_id: champs.fiche_id || null, origine: champs.origine, note: champs.note.trim() || null, sensible: Boolean(champs.sensible) }),
      'Pièce modifiée',
    );
    setEnvoi(false);
    if (ok) fermer();
  };
  return (
    <Fenetre
      ouverte
      fermer={fermer}
      titre="Modifier la pièce"
      description={`Fichier : ${piece.nom_fichier}${piece.taille != null ? ` · ${tailleLisible(piece.taille)}` : ''}`}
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
        <Champ libelle="Titre" pour="piece-titre">
          <input id="piece-titre" className={ENTREE} data-premier value={champs.titre} maxLength={200} onChange={(e) => poser({ titre: e.target.value })} />
        </Champ>
        <Champ libelle="Poste" pour="piece-poste">
          <ChoixPoste id="piece-poste" valeur={champs.fiche_id} groupes={groupes} changer={(id) => poser({ fiche_id: id })} />
        </Champ>
        <Champ libelle="Origine" pour="piece-origine">
          <ListeNative id="piece-origine" value={champs.origine} onChange={(e) => poser({ origine: e.target.value })}>
            {(ORIGINES as [string, string][]).map(([cle, nom]) => (
              <option key={cle} value={cle}>
                {nom}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Note" pour="piece-note">
          <textarea id="piece-note" className={ZONE} value={champs.note} maxLength={2000} onChange={(e) => poser({ note: e.target.value })} />
        </Champ>
        <CaseSensible valeur={champs.sensible} droit={droit} changer={(v) => poser({ sensible: v })} />
      </div>
    </Fenetre>
  );
}
