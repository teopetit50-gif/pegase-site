/* eslint-disable @typescript-eslint/no-explicit-any -- le jeu de réponses et les choix n'ont pas de types, comme dans l'onglet d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Réponses » de la fiche client (#/clients/<id>?onglet=reponses),
   refait le 13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Une carte d'en-tête (le jeu, l'état de l'enregistrement, les versions,
   Copier la liste, Supprimer), quatre chiffres clés, puis deux rubriques à
   lignes dépliables : « Les problèmes » (la case « Pour la R2 » et une carte
   par réponse possible, à retenir) et « La démo » (son adresse, une ligne par
   problème coché, à construire, puis les sources). Règles et gestes repris de
   src/ecrans/Reponses.jsx : enregistrement 0,7 s après le dernier clic, une
   réponse construite verrouillée, cliquer la réponse retenue la libère.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { ChevronDown, Circle, CircleAlert, CircleCheck, CircleDot, Copy, ExternalLink, FileText, Link2, ListChecks, Trash2 } from 'lucide-react';
import { copier, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller } from '../../../lib/route.js';
import { heure, jourCourt } from '../../../lib/dates.js';
import { SORTES_PROBLEME, SORTES_REPONSE, avancement, avecSorteEtParAn, choixDe, construction, ditConstruit, libelleGain, libelleJours, libelleSorte, reperes, resume, retenue, texteConstruction } from '../../../lib/reponses.js';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, TABLEAU_RANGEE, classesBouton, cx } from '../ui';
import { ChiffreCle, ENTREE, I, Vide } from '../blocs';
import { Deroulant } from '../menus';
import { Points, ic } from '../pages/Fiche';
import { CaseTexte, LigneDepliable, Rubrique, apercu, typo } from './kit';

const ATTENTE = 700; // ms sans clic avant d'enregistrer
const NOUVEL_ESSAI = 5000;
const ADRESSE = /^https:\/\/\S+$/;
/** Ce que la liste de construction rappelle de la réponse retenue : d'abord ce qui est à faire. */
const DANS_LA_LISTE: [string, string][] = [
  ['construit', 'À construire'],
  ['fournit', 'Il nous fournit'],
  ['montre', 'En R2, on lui montre'],
];

export function ReponsesEfferd({ client, jeux, comptesRendus, choisi }: { client: any; jeux: any[]; comptesRendus: any[]; choisi?: string | null }) {
  if (!jeux.length) {
    return (
      <Vide icone={<ListChecks {...I} />} titre="Pas encore de réponses">
        Une fois le compte rendu rangé, demandez-les à Claude : «&nbsp;propose les réponses pour {client.nom}&nbsp;». Elles arrivent ici : vous cochez les problèmes à construire pour la R2 et vous retenez une réponse pour chacun.
      </Vide>
    );
  }
  const jeu = jeux.find((x) => x.id === choisi) || jeux[0];
  // La clé remet l'écran à neuf quand on passe d'un jeu à l'autre : chacun a ses choix.
  return <Page key={jeu.id} client={client} jeu={jeu} tous={jeux} compteRendu={comptesRendus.find((x) => x.id === jeu.compte_rendu_id)} />;
}
export default ReponsesEfferd;

/** L'enregistrement des choix : 0,7 s après le dernier clic, une écriture à la fois, le dernier choix gagne ; l'écran s'y abonne. */
function creerEnregistreur(ecrireEnBase: (x: any) => Promise<any>, dire: (e: string) => void, depart: any) {
  let derniere = depart;
  let aEcrire = false;
  const abonnes = new Set<() => void>();
  const prevenir = () => abonnes.forEach((f) => f());
  let minuterie: any = null;
  let file: Promise<any> = Promise.resolve();
  const partir = (): Promise<any> => {
    clearTimeout(minuterie);
    minuterie = null;
    if (!aEcrire) return file;
    aEcrire = false;
    const instantane = derniere;
    file = file.then(async () => {
      try {
        await ecrireEnBase(instantane);
        if (!aEcrire) dire('ecrit');
      } catch {
        aEcrire = true;
        dire('erreur');
        clearTimeout(minuterie);
        minuterie = setTimeout(partir, NOUVEL_ESSAI);
      }
    });
    return file;
  };
  return {
    lire: () => derniere,
    abonner(f: () => void) {
      abonnes.add(f);
      return () => {
        abonnes.delete(f);
      };
    },
    partir,
    noter(suite: any) {
      derniere = suite;
      aEcrire = true;
      dire('attente');
      clearTimeout(minuterie);
      minuterie = setTimeout(partir, ATTENTE);
      prevenir();
    },
    /** Les choix relus depuis la base remplacent ceux de l'écran, sauf si un choix d'ici attend encore de partir. */
    recevoir(recus: any) {
      if (aEcrire || JSON.stringify(recus) === JSON.stringify(derniere)) return;
      derniere = recus;
      prevenir();
    },
  };
}

const ICONES_PROBLEME: Record<string, typeof Circle> = { ok: CircleCheck, retenue: CircleDot, alerte: CircleAlert, neutre: Circle };
function IconeProbleme({ etat }: { etat: string }) {
  const C = ICONES_PROBLEME[etat] || Circle;
  return <C {...I} />;
}

function Page({ client, jeu, tous, compteRendu }: { client: any; jeu: any; tous: any[]; compteRendu: any }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const membre = (useEtat() as any).membre;
  const [etat, setEtat] = useState('repos'); // repos | attente | ecrit | erreur
  const [enregistreur] = useState(() => creerEnregistreur((instantane) => depot.noterChoixReponses(jeu.id, instantane), setEtat, jeu.choix || {}));
  const choix = useSyncExternalStore(enregistreur.abonner, enregistreur.lire);

  // Un autre membre a choisi, puis « Actualiser » : ses choix arrivent par la base.
  useEffect(() => {
    enregistreur.recevoir(jeu.choix || {});
  }, [jeu.choix, enregistreur]);
  // On quitte l'onglet, la fiche ou l'app : ce qui n'est pas encore parti part tout de suite.
  useEffect(() => {
    const partir = () => enregistreur.partir();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, [enregistreur]);

  /** Change le choix d'un problème ; un champ remis à rien disparaît, un choix vide ne laisse pas de trace. */
  const changer = (numero: string, champs: any) => {
    const courant: any = { ...choixDe(enregistreur.lire(), numero), ...champs };
    for (const cle of Object.keys(courant)) if (courant[cle] == null || courant[cle] === false) delete courant[cle];
    const suite = { ...enregistreur.lire() };
    if (Object.keys(courant).length) suite[numero] = courant;
    else delete suite[numero];
    enregistreur.noter(suite);
  };
  const SANS_CONSTRUCTION = { construit: null, construit_par: null, construit_le: null };
  const cocher = (numero: string, oui: boolean) => changer(numero, { coche: oui });
  // Retenir une réponse coche le problème ; cliquer de nouveau sur la réponse retenue la libère.
  const retenir = (numero: string, lettre: string) =>
    changer(numero, choixDe(enregistreur.lire(), numero).reponse === lettre ? { reponse: null, par: null, ...SANS_CONSTRUCTION } : { reponse: lettre, par: membre?.nom ?? null, coche: true, ...SANS_CONSTRUCTION });
  const construire = (numero: string, oui: boolean) => changer(numero, oui ? { construit: true, construit_par: membre?.nom ?? null, construit_le: new Date().toISOString() } : SANS_CONSTRUCTION);

  // Patron ou facile, et le chiffre par an : du jeu, ou du compte rendu pour un jeu rangé avant le 06/12/2026.
  const problemes: any[] = useMemo(() => avecSorteEtParAn(jeu.problemes, compteRendu?.contenu), [jeu.problemes, compteRendu?.contenu]);
  const ou = avancement(jeu.problemes, choix);
  const lignes: any[] = construction(jeu.problemes, choix);
  const retenues = problemes.filter((p) => choixDe(choix, p.numero).coche === true && retenue(p, choix)).length;
  // Une seule ligne ouverte à la fois, comme la fiche d'audit : la page tient sur un écran.
  const [ouvert, setOuvert] = useState<string | null>(null);
  const basculer = (cle: string) => setOuvert((o) => (o === cle ? null : cle));
  const copierListe = () => copier(texteConstruction(jeu.problemes, choix, [`À construire dans la démo de ${client.nom}`, jeu.demo_url]));
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer ces réponses ?',
      texte: `« ${jeu.titre} » : elles sont retirées de la fiche du client, avec les choix de l'équipe, et gardées en corbeille dans la base.`,
      faire: () => depot.supprimerReponses(jeu.id),
      fait: 'Réponses mises à la corbeille',
    });
  const DIT: Record<string, string> = {
    repos: jeu.choix_maj_le ? `Choisi le ${jourCourt(jeu.choix_maj_le).toLowerCase()}${jeu.choix_par ? ` par ${jeu.choix_par}` : ''}` : 'Rien de choisi',
    attente: 'Enregistrement…',
    ecrit: 'Enregistré',
    erreur: 'Non enregistré, nouvel essai…',
  };

  return (
    <section aria-label="Réponses" className="flex min-w-0 flex-col gap-4">
      <Carte className="min-w-0">
        <CarteEntete className="flex-wrap gap-y-2">
          <CarteTitre>
            Réponses
            <Indice
              libelle="À propos : Réponses"
              texte="Claude propose deux ou trois réponses par problème du compte rendu. Cochez les problèmes qu'on construit pour la R2 et retenez une réponse pour chacun : vos choix s'enregistrent seuls, et la liste de construction de la démo en sort."
            />
          </CarteTitre>
          <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
            {tous.length > 1 ? (
              <Deroulant
                libelle="Changer de jeu de réponses"
                titre="Changer de jeu de réponses"
                variante="outline"
                taille="sm"
                declencheur={
                  <>
                    <FileText {...I} data-icon="inline-start" />
                    {`${jourCourt(jeu.cree_le).toLowerCase()} · ${heure(jeu.cree_le)}`}
                    <ChevronDown {...I} data-icon="inline-end" />
                  </>
                }
                sections={[
                  {
                    id: 'jeux',
                    titre: 'Jeux de réponses',
                    choix: 'unique',
                    coches: [jeu.id],
                    elements: tous.map((x) => ({ id: x.id, texte: `${jourCourt(x.cree_le).toLowerCase()} · ${heure(x.cree_le)}`, faire: () => aller(`clients/${client.id}?onglet=reponses&rep=${x.id}`) })),
                  },
                ]}
              />
            ) : null}
            <Bouton variante="outline" taille="sm" aria-label="Copier la liste à construire" disabled={!ou.coches} onClick={copierListe}>
              <Copy {...I} data-icon="inline-start" />
              Copier la liste
            </Bouton>
            <Points libelle="Actions des réponses" elements={[{ id: 'supprimer', texte: 'Supprimer ces réponses…', icone: ic(Trash2), faire: supprimer }]} />
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-medium">{jeu.titre}</p>
            <p className="text-muted-foreground text-xs">{typo(resume(jeu.problemes, choix))}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {ou.coches > 0 ? (
              <Badge couleur="contour" titre="Problèmes cochés pour la R2 déjà construits dans sa démo">
                {`${ou.construits}/${ou.coches} construites`}
              </Badge>
            ) : null}
            <span role="status">
              <Badge couleur={etat === 'erreur' ? 'rouge' : etat === 'ecrit' ? 'emeraude' : 'neutre'}>{DIT[etat]}</Badge>
            </span>
          </div>
        </CarteContenu>
      </Carte>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ChiffreCle titre="Pour la R2" indice="Les problèmes du compte rendu cochés pour être construits dans sa démo." valeur={`${ou.coches}/${problemes.length}`} sous="problèmes cochés" />
        <ChiffreCle titre="Réponses retenues" indice="Une réponse retenue par problème coché." valeur={ou.coches ? `${retenues}/${ou.coches}` : '—'} sous={ou.coches && retenues < ou.coches ? 'il en reste à retenir' : 'une par problème coché'} />
        <ChiffreCle titre="Construites" indice="Les lignes de la liste de construction cochées « construit » dans sa démo." valeur={ou.coches ? `${ou.construits}/${ou.coches}` : '—'} sous="dans sa démo" />
        <ChiffreCle titre="La démo" indice="Son adresse, si elle est en ligne." valeur={jeu.demo_url ? 'Oui' : 'Non'} sous={jeu.demo_url ? 'en ligne' : 'pas encore en ligne'} />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <Rubrique titre="Les problèmes" compte={problemes.length} indice="Une ligne par problème : la case « Pour la R2 », puis les réponses possibles.">
          {problemes.map((p) => {
            const c = choixDe(choix, p.numero);
            const r = retenue(p, choix);
            const coche = c.coche === true;
            const etatP = coche && r && c.construit === true ? 'ok' : coche && r ? 'retenue' : coche ? 'alerte' : 'neutre';
            return (
              <LigneDepliable
                key={p.numero}
                cle={`p-${p.numero}`}
                titre={`${p.numero} · ${typo(p.probleme)}`}
                icone={<IconeProbleme etat={etatP} />}
                apercu={apercu([p.cout, p.par_an && `par an : ${p.par_an}`])}
                badge={p.patron ? (SORTES_PROBLEME as any)[p.patron] : null}
                teinte="neutre"
                compte={coche ? (r ? `${r.lettre} retenue` : 'à retenir') : null}
                ouvert={ouvert === `p-${p.numero}`}
                basculer={basculer}
              >
                <Probleme jeu={jeu} probleme={p} choix={c} cocher={cocher} retenir={retenir} />
              </LigneDepliable>
            );
          })}
        </Rubrique>

        <Rubrique titre="La démo" compte={ou.coches ? `${ou.construits}/${ou.coches}` : null} indice="L'adresse de sa démo, puis une ligne par problème coché, à construire.">
          <LigneDepliable cle="adresse" titre="L’adresse de la démo" icone={<Link2 {...I} />} apercu={jeu.demo_url || 'Pas encore en ligne'} ouvert={ouvert === 'adresse'} basculer={basculer}>
            <AdresseDemo jeu={jeu} />
          </LigneDepliable>
          {lignes.length === 0 ? <li className={cx(TABLEAU_RANGEE, 'px-3 py-3 text-muted-foreground text-sm')}>Aucun problème coché pour l&apos;instant : la liste se remplit avec vos choix.</li> : null}
          {lignes.map((l) => (
            <LigneDepliable
              key={l.numero}
              cle={`l-${l.numero}`}
              titre={l.reponse ? `${l.numero} · ${l.reponse.lettre} · ${typo(l.reponse.titre)}` : `${l.numero} · ${typo(l.probleme)}`}
              icone={<IconeProbleme etat={l.reponse ? (l.construit ? 'ok' : 'retenue') : 'alerte'} />}
              apercu={l.reponse ? (l.construit ? ditConstruit(l) : apercu([l.reponse.construit])) : 'Réponse à retenir, dans la ligne du problème'}
              compte={l.reponse ? (l.construit ? 'construite' : 'à construire') : null}
              ouvert={ouvert === `l-${l.numero}`}
              basculer={basculer}
            >
              <LigneConstruction ligne={l} construire={construire} />
            </LigneDepliable>
          ))}
          {jeu.sources || compteRendu ? (
            <LigneDepliable cle="sources" titre="Les sources" icone={<FileText {...I} />} apercu={apercu([jeu.sources, compteRendu?.titre])} ouvert={ouvert === 'sources'} basculer={basculer}>
              <p className="text-muted-foreground text-sm">
                {jeu.sources ? typo(`Proposées d’après : ${jeu.sources.replace(/\.\s*$/, '')}.`) : null}
                {jeu.sources && compteRendu ? ' ' : null}
                {compteRendu ? (
                  <Bouton variante="link" taille="xs" className="h-auto px-0" href={`/clients/${client.id}?onglet=compte-rendu&cr=${compteRendu.id}`}>
                    {compteRendu.titre}
                  </Bouton>
                ) : null}
              </p>
            </LigneDepliable>
          ) : null}
        </Rubrique>
      </div>
    </section>
  );
}

/** Un problème du compte rendu, déplié : la case « Pour la R2 », puis une carte par réponse possible ; un clic la retient. */
function Probleme({ jeu, probleme: p, choix: c, cocher, retenir }: { jeu: any; probleme: any; choix: any; cocher: (n: string, oui: boolean) => void; retenir: (n: string, l: string) => void }) {
  const coche = c.coche === true;
  // Une réponse construite ne se change pas d'un clic : on décoche d'abord « construit », dans la liste.
  const verrou = c.construit === true && Boolean(c.reponse);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <CaseTexte coche={coche} surChange={(v) => cocher(p.numero, v)} libelle={`${p.numero} : pour la R2`}>
          <span className="font-medium">Pour la R2</span>
        </CaseTexte>
        <p className="text-muted-foreground text-xs">Cochez s&apos;il se construit pour la R2, puis retenez une réponse : vos choix s&apos;enregistrent seuls.</p>
      </div>
      {p.cout || p.par_an ? <p className="text-sm">{typo([p.cout && `Ce que ça lui coûte : ${p.cout}`, p.par_an && `par an : ${p.par_an}`].filter(Boolean).join(' · '))}</p> : null}
      <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label={`Réponses possibles au problème ${p.numero}`}>
        {p.reponses.map((r: any) => {
          const prise = c.reponse === r.lettre;
          const x: any = reperes(r);
          const meta = [x.sorte ? (SORTES_REPONSE as any)[x.sorte] : 'sorte non dite', libelleGain(x.gain) ? `gain ${libelleGain(x.gain)}` : 'gain non dit', libelleJours(x.jours) || 'jours non dits'].join(' · ');
          const champs = [
            ['Ce qu’il reçoit', r.recoit],
            ['En R2, on lui montre', r.montre],
            ['À construire', x.construit],
            ['Il nous fournit', r.fournit],
            x.sorte === 'a_creer' && x.vue_chez?.length ? ['Vue chez', x.vue_chez.join(' et ')] : null,
          ].filter(Boolean) as [string, string][];
          return (
            <label
              key={r.lettre}
              className={cx('flex flex-col gap-2 rounded-lg border p-3 text-sm', prise ? 'border-primary bg-muted' : 'bg-card', verrou && !prise ? 'opacity-50' : 'cursor-pointer')}
              title={verrou ? 'Déjà construite : décochez « construit » dans la liste pour changer de réponse.' : undefined}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`rep-${jeu.id}-${p.numero}`}
                  checked={prise}
                  disabled={verrou}
                  onChange={() => retenir(p.numero, r.lettre)}
                  onClick={() => prise && retenir(p.numero, r.lettre)}
                  aria-label={`Réponse ${r.lettre} : ${r.titre}`}
                />
                <span className="min-w-0 flex-1 font-medium">
                  {r.lettre} · {typo(r.titre)}
                </span>
                {r.conseillee ? <Badge couleur="emeraude">conseillée</Badge> : null}
              </span>
              <span className="text-muted-foreground text-xs">{meta}</span>
              <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {champs.map(([titre, valeur]) => (
                  <div key={titre} className="flex flex-col gap-0.5">
                    <dt className="text-muted-foreground text-xs">{titre}</dt>
                    <dd>{valeur ? typo(valeur) : 'non dit'}</dd>
                  </div>
                ))}
              </dl>
            </label>
          );
        })}
      </div>
    </div>
  );
}

/** L'adresse de la démo du client, si elle est en ligne : enregistrée quand on quitte le champ. */
function AdresseDemo({ jeu }: { jeu: any }) {
  const depot: any = useDepot();
  const [adresse, setAdresse] = useState(jeu.demo_url || '');
  const saisie = adresse.trim();
  const valide = saisie === '' || ADRESSE.test(saisie);
  const ranger = () => {
    if (!valide || saisie === (jeu.demo_url || '')) return;
    tenter(() => depot.modifierReponses(jeu.id, { demo_url: saisie || null }), saisie ? 'Adresse de la démo enregistrée' : 'Adresse de la démo retirée');
  };
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`demo-${jeu.id}`} className="font-medium text-sm">
        Adresse de la démo, si elle est en ligne
      </label>
      <input
        id={`demo-${jeu.id}`}
        className={ENTREE}
        type="url"
        inputMode="url"
        placeholder="https://…"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
        onBlur={ranger}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        aria-invalid={!valide}
      />
      {!valide ? <span className="text-red-500 text-xs">L&apos;adresse commence par https://</span> : null}
      {jeu.demo_url && ADRESSE.test(jeu.demo_url) ? (
        <a className={classesBouton('outline', 'sm', 'self-start')} href={jeu.demo_url} target="_blank" rel="noreferrer noopener">
          <ExternalLink {...I} data-icon="inline-start" />
          Ouvrir la démo
        </a>
      ) : null}
    </div>
  );
}

/** Une ligne de la liste de construction, dépliée : la case « construit », puis ce qu'il faut faire, fournir et montrer. */
function LigneConstruction({ ligne: l, construire }: { ligne: any; construire: (n: string, oui: boolean) => void }) {
  if (!l.reponse) {
    return (
      <p className="text-muted-foreground text-sm">
        <span className="font-medium text-foreground">{l.numero}</span> · {typo(l.probleme)} : réponse à retenir, dans la ligne du problème.
      </p>
    );
  }
  const x: any = reperes(l.reponse);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <CaseTexte coche={Boolean(l.construit)} surChange={(v) => construire(l.numero, v)} libelle={`${l.numero} construit`}>
          <span className="font-medium">Construit dans sa démo</span>
        </CaseTexte>
        <span className="text-muted-foreground text-xs">{l.construit ? ditConstruit(l) : 'À construire'}</span>
      </div>
      <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div className="flex flex-col gap-0.5">
          <dt className="text-muted-foreground text-xs">Sorte · gain · jours</dt>
          <dd>{[libelleSorte(x), libelleGain(x.gain), libelleJours(x.jours)].filter(Boolean).join(' · ') || 'non dits'}</dd>
        </div>
        {DANS_LA_LISTE.map(([cle, libelle]) => (
          <div key={cle} className="flex flex-col gap-0.5">
            <dt className="text-muted-foreground text-xs">{libelle}</dt>
            <dd>{typo(cle === 'construit' ? x.construit : l.reponse[cle])}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
