/* eslint-disable @typescript-eslint/no-explicit-any -- le journal n'a pas de types, comme dans l'écran d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Le journal de l'audit sur site (boucles de la mission, mise en commun du
   lendemain), refait le 13/12/2026 sur les composants de la référence
   (efferd dashboard-12) : un composeur en carte (zone de texte, champs,
   bascules, bouton), puis les lignes en rangées de tableau.
   Règles et gestes repris de src/v2/daliro/JournalAudit.tsx.
   ══════════════════════════════════════════════════════════════════════ */
import { useRef, useState } from 'react';
import { ArrowUp, Copy, Pencil, Trash2, X } from 'lucide-react';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { copier, dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { DIT_SOCLE, SORTES_SOCLE, bouclesParJour, champsLigne, direJour, jourDe, journalPose, lignesDu, texteJournal } from '../../../lib/journal-audit.js';
import { constructeurDe, joursSurPlace, missionDuClient } from '../../../lib/missions-audit.js';
import { Avatar, Badge, Bouton, TABLEAU_RANGEE, cx } from '../ui';
import { Bascule, Bascules, ENTREE, I, ZONE } from '../blocs';

const MOIS_COURT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const jourMois = (jour: string) => {
  const d = new Date(`${String(jour).slice(0, 10)}T12:00:00`);
  return Number.isNaN(d.getTime()) ? '' : `${d.getDate()} ${MOIS_COURT[d.getMonth()]}`;
};
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;

type Mode = { cle: string; libelle: string; placeholder: string; aide: string; envoi: string };
type Case = { cle: string; placeholder: string; libelle: string };
type Brouillon = { texte: string; montre_a: string; reste: string; socle: string | null };
const VIDE: Brouillon = { texte: '', montre_a: '', reste: '', socle: null };

/** Le composeur : la zone de texte, les champs du mode, puis les usages, ce qui va se passer et l'envoi. */
function Composeur({
  modes,
  mode,
  choisir,
  cases,
  socle,
  depart = VIDE,
  envoyer,
  copie,
  annuler,
}: {
  modes: Mode[];
  mode: string;
  choisir?: (cle: string) => void;
  cases: Case[];
  socle?: boolean;
  depart?: Brouillon;
  envoyer: (b: Brouillon) => Promise<boolean>;
  copie?: { libelle: string; faire: () => void };
  annuler?: () => void;
}) {
  const [b, setB] = useState<Brouillon>(depart);
  const [envoi, setEnvoi] = useState(false);
  const champ = useRef<HTMLTextAreaElement>(null);
  const m = modes.find((x) => x.cle === mode) || modes[0];
  const pret = b.texte.trim().length >= 3 && !envoi;
  const partir = async () => {
    if (!pret) return;
    setEnvoi(true);
    const ok = await envoyer(b);
    setEnvoi(false);
    if (ok) setB(VIDE);
  };
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-3">
      <textarea
        ref={champ}
        rows={2}
        className={cx(ZONE, 'min-h-16')}
        aria-label={m.placeholder}
        placeholder={m.placeholder}
        value={b.texte}
        onChange={(e) => setB({ ...b, texte: e.target.value })}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            void partir();
          }
          if (e.key === 'Escape' && annuler) annuler();
        }}
      />
      {socle ? (
        <Bascules libelle="Bricolage ou brique">
          {[...(SORTES_SOCLE as [string, string][]), [null, 'À trancher'] as [null, string]].map(([cle, libelle]) => (
            <Bascule key={String(cle)} actif={b.socle === cle} libelle={libelle} onClick={() => setB({ ...b, socle: cle })}>
              {libelle}
            </Bascule>
          ))}
        </Bascules>
      ) : null}
      {cases.length ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {cases.map((c) => (
            <input
              key={c.cle}
              className={ENTREE}
              aria-label={c.libelle}
              placeholder={c.placeholder}
              value={(b as any)[c.cle]}
              onChange={(e) => setB({ ...b, [c.cle]: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void partir();
                }
              }}
            />
          ))}
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        {modes.length > 1 ? (
          <Bascules libelle="Ce que vous écrivez">
            {modes.map((x) => (
              <Bascule key={x.cle} actif={mode === x.cle} libelle={x.libelle} onClick={() => choisir?.(x.cle)}>
                {x.libelle}
              </Bascule>
            ))}
          </Bascules>
        ) : null}
        <span className="min-w-0 flex-1 text-muted-foreground text-xs">{m.aide}</span>
        {annuler ? (
          <Bouton variante="ghost" taille="icon-sm" aria-label="Annuler" title="Annuler (Échap)" onClick={annuler}>
            <X {...I} />
          </Bouton>
        ) : copie ? (
          <Bouton variante="ghost" taille="icon-sm" aria-label={copie.libelle} title={copie.libelle} onClick={copie.faire}>
            <Copy {...I} />
          </Bouton>
        ) : null}
        <Bouton taille="sm" disabled={!pret} onClick={() => void partir()} aria-label={m.envoi} title={`${m.envoi} (⌘ Entrée)`}>
          <ArrowUp {...I} data-icon="inline-start" />
          {m.envoi}
        </Bouton>
      </div>
    </div>
  );
}

/** Une ligne du journal : pastille, auteur, date, texte, détails, actions. */
function Ligne({ l, pastille, details, completer, retirer }: { l: any; pastille: string; details: string[]; completer: () => void; retirer: () => void }) {
  const auteur = l.par || 'Équipe';
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex gap-3 p-3')} aria-label={`${pastille} : ${l.texte}`}>
      <Avatar nom={auteur} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-sm">{auteur}</span>
          <span className="text-muted-foreground" title={direJour(l.le)}>
            {jourMois(l.le)}
          </span>
          <Badge couleur="contour">{pastille}</Badge>
        </p>
        <p className="text-pretty text-sm">{l.texte}</p>
        {details.length ? (
          <ul className="flex flex-col gap-0.5 text-muted-foreground text-xs">
            {details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="flex shrink-0 gap-1">
        <Bouton variante="ghost" taille="icon-sm" aria-label="Compléter cette ligne" title="Compléter cette ligne" onClick={completer}>
          <Pencil {...I} />
        </Bouton>
        <Bouton variante="ghost" taille="icon-sm" aria-label="Mettre cette ligne à la corbeille" title="Mettre cette ligne à la corbeille" onClick={retirer}>
          <Trash2 {...I} />
        </Bouton>
      </div>
    </li>
  );
}

/** Écrire, compléter, retirer : les gestes communs aux deux pages. */
function useJournal(client: any) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const ui: any = useInterface();
  const mission = missionDuClient(etat.missions, client.id);
  const par = etat.membre?.nom || '';
  const pose = journalPose(etat);
  const ecrire = async (brut: any, id?: string) => {
    const r: any = champsLigne(brut, { clientId: client.id, missionId: mission?.id || null, par });
    if (r.refus) {
      dire(r.refus, { erreur: true });
      return false;
    }
    let ok = false;
    await tenter(async () => {
      if (id) await depot.modifierDansLot('auditJournal', id, r.champs);
      else await depot.creerDansLot('auditJournal', r.champs);
      ok = true;
    });
    return ok;
  };
  const retirer = (l: any) =>
    ui.confirmer({
      titre: 'Mettre cette ligne à la corbeille ?',
      texte: `« ${l.texte.slice(0, 120)} » quitte le journal. La ligne est gardée en corbeille dans la base.`,
      libelle: 'Mettre à la corbeille',
      faire: () => depot.retirerDansLot('auditJournal', l.id),
      fait: 'Ligne mise à la corbeille',
    });
  return { etat, mission, pose, ecrire, retirer };
}

const SANS_TABLE = "Le journal de l'audit attend sa table (base/032_audit_journal.sql, à poser avec l'accord de Teo) : rien ne peut encore s'y écrire.";
const Aide = ({ children }: { children: React.ReactNode }) => <p className="text-muted-foreground text-sm">{children}</p>;
const Groupe = ({ titre, children }: { titre: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-2" aria-label={titre}>
    <h3 className="font-medium text-sm">{titre}</h3>
    <ul className="rounded-lg border bg-card">{children}</ul>
  </section>
);

/** Le journal des boucles : une vue de la mission (« Boucles »). */
export function JournalBouclesEfferd({ client }: { client: any }) {
  const { etat, mission, pose, ecrire, retirer } = useJournal(client);
  const jours = (mission ? (joursSurPlace(mission) as any[]).filter(Boolean) : []) as string[];
  const aujourdhui = jourDe() as string;
  const [jour, setJour] = useState<string>(jours.includes(aujourdhui) ? aujourdhui : jours[jours.length - 1] || aujourdhui);
  const [edite, setEdite] = useState<string | null>(null);
  const groupes: any[] = bouclesParJour(etat, client.id);
  const constructeur: any = mission ? constructeurDe(mission) : null;
  const total = groupes.reduce((n, g) => n + g.lignes.length, 0);
  const modes: Mode[] = (jours.length ? jours : [aujourdhui]).map((j, i) => ({
    cle: j,
    libelle: jours.length ? `Jour ${i + 1}` : (direJour(j) as string),
    placeholder: "Ce qui a été construit hier soir… (la relance des devis, l'export des remises)",
    aide: constructeur ? `Construit par ${constructeur.nom}, montré le matin` : 'Construit le soir, montré le matin',
    envoi: 'Noter la boucle',
  }));
  const cases: Case[] = [
    { cle: 'montre_a', libelle: 'Montré à qui, le matin', placeholder: 'Montré ce matin à… (Mme Duval, la comptable)' },
    { cle: 'reste', libelle: 'Ce qui reste à corriger', placeholder: 'Reste à corriger ce soir…' },
  ];
  const nomJour = (j: string) => {
    const n = jours.indexOf(j);
    return n >= 0 ? `Jour ${n + 1} · ${direJour(j)}` : (direJour(j) as string);
  };

  return (
    <div className="flex flex-col gap-4">
      <Aide>
        {`Chaque soir sur place, ${constructeur ? constructeur.nom : 'le constructeur du binôme'} construit ; chaque matin, il montre ce qu'il a fait, et on corrige le soir même. `}
        {total ? `${pluriel(total, 'boucle notée', 'boucles notées')} sur ${pluriel(groupes.length, 'jour', 'jours')}.` : "Aucune boucle notée pour l'instant."}
        {mission && !constructeur ? " Aucun constructeur n'est nommé dans la mission : à désigner dans Dates et équipe." : ''}
      </Aide>
      {pose ? (
        <Composeur
          modes={modes}
          mode={jour}
          choisir={setJour}
          cases={cases}
          envoyer={(b) => ecrire({ sorte: 'boucle', le: jour, ...b })}
          copie={{ libelle: 'Copier le journal', faire: () => void copier(texteJournal(etat, client.id)) }}
        />
      ) : (
        <Aide>{SANS_TABLE}</Aide>
      )}
      {groupes.map((g) => (
        <Groupe key={g.jour} titre={nomJour(g.jour)}>
          {g.lignes.map((l: any) =>
            edite === l.id ? (
              <li key={l.id} className={cx(TABLEAU_RANGEE, 'p-3')}>
                <Composeur
                  modes={[{ ...modes[0], libelle: '', aide: 'Compléter la boucle', envoi: 'Enregistrer' }]}
                  mode={modes[0].cle}
                  cases={cases}
                  depart={{ texte: l.texte, montre_a: l.montre_a, reste: l.reste, socle: null }}
                  envoyer={async (b) => {
                    const ok = await ecrire({ sorte: 'boucle', le: l.le, ...b }, l.id);
                    if (ok) setEdite(null);
                    return ok;
                  }}
                  annuler={() => setEdite(null)}
                />
              </li>
            ) : (
              <Ligne
                key={l.id}
                l={l}
                pastille={l.montre_a ? 'Montré' : 'Pas encore montré'}
                details={[l.montre_a && `Montré à ${l.montre_a}`, l.reste && `À corriger : ${l.reste}`].filter(Boolean) as string[]}
                completer={() => setEdite(l.id)}
                retirer={() => retirer(l)}
              />
            ),
          )}
        </Groupe>
      ))}
    </div>
  );
}

const MODES_COMMUN: Mode[] = [
  { cle: 'remontee', libelle: 'Remonte au socle', placeholder: 'Ce que le terrain a dû faire ou demander… (un export des remises depuis X3)', aide: 'Une ligne par demande : elle part au registre du socle', envoi: 'Noter la demande' },
  { cle: 'mal_marche', libelle: 'A mal marché', placeholder: "Ce qui a mal marché pendant l'audit… (deux entretiens annulés le jour 2)", aide: "Ce qu'on change la prochaine fois", envoi: 'Noter' },
];
const CASES_COMMUN: Record<string, Case[]> = {
  remontee: [{ cle: 'reste', libelle: 'Le détail', placeholder: "Le détail : ce qu'on a bricolé, pour qui, combien de temps…" }],
  mal_marche: [{ cle: 'reste', libelle: "Ce qu'on change la prochaine fois", placeholder: "Ce qu'on change la prochaine fois…" }],
};

/** À la mise en commun du lendemain : ce qui remonte au socle, ce qui a mal marché. */
export function MiseEnCommunSocleEfferd({ client }: { client: any }) {
  const { etat, pose, ecrire, retirer } = useJournal(client);
  const [mode, setMode] = useState('remontee');
  const [edite, setEdite] = useState<string | null>(null);
  const remontees: any[] = lignesDu(etat, client.id, 'remontee');
  const mal: any[] = lignesDu(etat, client.id, 'mal_marche');
  const rubriques = [
    { cle: 'remontee', titre: 'Ce qui remonte au socle', lignes: remontees },
    { cle: 'mal_marche', titre: 'Ce qui a mal marché', lignes: mal },
  ];
  const aTrancher = remontees.filter((l) => !l.socle).length;
  const DIT = DIT_SOCLE as Record<string, string>;

  return (
    <div className="flex flex-col gap-4">
      <Aide>
        {`À la mise en commun du lendemain de l'audit : une ligne par demande qui remonte au socle (bricolage signalé ou brique déjà prête), puis ce qui a mal marché. `}
        {remontees.length ? `${pluriel(remontees.length, 'demande', 'demandes')}${aTrancher ? `, dont ${aTrancher} à trancher` : ''}` : 'Aucune demande notée'}
        {` · ${mal.length ? pluriel(mal.length, 'chose qui a mal marché', 'choses qui ont mal marché') : 'rien noté sur ce qui a mal marché'}.`}
      </Aide>
      {pose ? (
        <Composeur
          modes={MODES_COMMUN}
          mode={mode}
          choisir={setMode}
          cases={CASES_COMMUN[mode]}
          socle={mode === 'remontee'}
          envoyer={(b) => ecrire({ sorte: mode, ...b })}
          copie={{ libelle: 'Copier la mise en commun', faire: () => void copier(texteJournal(etat, client.id)) }}
        />
      ) : (
        <Aide>{SANS_TABLE}</Aide>
      )}
      {rubriques.map((r) =>
        r.lignes.length ? (
          <Groupe key={r.cle} titre={`${r.titre}, ${r.lignes.length}`}>
            {r.lignes.map((l: any) =>
              edite === l.id ? (
                <li key={l.id} className={cx(TABLEAU_RANGEE, 'p-3')}>
                  <Composeur
                    modes={[{ ...MODES_COMMUN.find((x) => x.cle === r.cle)!, aide: 'Compléter la ligne', envoi: 'Enregistrer' }]}
                    mode={r.cle}
                    cases={CASES_COMMUN[r.cle]}
                    socle={r.cle === 'remontee'}
                    depart={{ texte: l.texte, montre_a: '', reste: l.reste, socle: l.socle }}
                    envoyer={async (b) => {
                      const ok = await ecrire({ sorte: r.cle, le: l.le, ...b }, l.id);
                      if (ok) setEdite(null);
                      return ok;
                    }}
                    annuler={() => setEdite(null)}
                  />
                </li>
              ) : (
                <Ligne
                  key={l.id}
                  l={l}
                  pastille={r.cle === 'remontee' ? (l.socle ? DIT[l.socle] : 'À trancher') : 'A mal marché'}
                  details={l.reste ? [r.cle === 'remontee' ? l.reste : `La prochaine fois : ${l.reste}`] : []}
                  completer={() => setEdite(l.id)}
                  retirer={() => retirer(l)}
                />
              ),
            )}
          </Groupe>
        ) : null,
      )}
    </div>
  );
}
