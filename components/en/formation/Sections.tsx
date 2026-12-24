"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Sections.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — quatre blocs de 21st.dev, un par section (22/12/2026)

   Teo, 22/12 : même charte et mêmes polices, mais des sections prises sur
   21st.dev, toutes différentes. Portés à la main, aux couleurs de la charte :
     01 PremierReflexe  clevision/shadcn-studio-bento-cards-72 (la facture
                        qui avance seule, d'une étape à l'autre)
     02 Programme       21st/mg-edu-curriculum (Videos.tsx)
     03 SixEtapes       shadcnspace/timeline-02 (la frise à grand numéro)
     04 Raisons         meschacirung/features-9 (Tailark : la grille à filets,
                        un morceau d'écran par case)
   Fond clair partout, et dans chaque section un écran du logiciel, jamais un
   dessin abstrait (Teo, 22/12 au soir). Morceaux communs : Ecrans.tsx.
   Aucune apparition au défilement (charte, décision 5) : ce qui bouge est
   dans l'écran montré, s'arrête hors de vue, au premier clic, et ne
   démarre pas avec « réduire les animations ».
   Une seule couleur, le bleu d'Omega (components/charte/couleur.css), à
   quatre endroits : le halo de la section 01, l'étape montrée, les barres
   d'avancement et les vidéos vues.
   Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import {
  BookOpen,
  Check,
  Clapperboard,
  Database,
  FileText,
  Landmark,
  Mail,
  MousePointer2,
  Play,
  Send,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Avatar, Curseur, Fenetre, geste, Identite, Vignette } from "@/components/en/formation/Ecrans";
import { ETAPES, POURQUOI, REFLEXE } from "@/components/en/formation/textes";
import { Reduit } from "@/components/ui/Reduit";

const T = { size: 16, strokeWidth: 1.6, "aria-hidden": true } as const;

/* Fait avancer un compteur tant que le bloc est à l'écran. `durees` : le
   temps passé sur chaque état, en millisecondes. Un choix du visiteur
   (`choisir`) arrête tout. */
function useDeroule(bloc: RefObject<HTMLElement | null>, durees: readonly number[], depart = 0) {
  const [etat, setEtat] = useState(depart);
  const [marche, setMarche] = useState(false);
  const [choisi, setChoisi] = useState(false);

  useEffect(() => {
    const el = bloc.current;
    if (!el || choisi || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const oeil = new IntersectionObserver(([vue]) => setMarche(vue.isIntersecting), { threshold: 0.35 });
    oeil.observe(el);
    return () => oeil.disconnect();
  }, [bloc, choisi]);

  useEffect(() => {
    if (!marche || choisi) return;
    const attente = window.setTimeout(() => setEtat((e) => (e + 1) % durees.length), durees[etat]);
    return () => window.clearTimeout(attente);
  }, [marche, choisi, etat, durees]);

  return {
    etat,
    marche: marche && !choisi,
    choisir: (e: number) => {
      setChoisi(true);
      setEtat(e);
    },
  };
}

/* ─── 01 · Omega prépare, vous décidez ──────────────────────────────── */
const TEMPS_FACTURE = [2600, 3800, 4200] as const;

export function PremierReflexe() {
  const bloc = useRef<HTMLDivElement>(null);
  const { etat, marche, choisir } = useDeroule(bloc, TEMPS_FACTURE, 1);
  const { facture, journal } = REFLEXE;
  const suivi = facture.etats[etat];

  return (
    <div className="fo-reflexe" ref={bloc} data-etat={etat} data-marche={marche || undefined}>
      <Reduit ecran={1296} marges={0}>
      <div className="fo-reflexe-scene" aria-hidden="true">
        <div className="fo-facture">
          <p className="fo-facture-tete">
            <FileText size={17} strokeWidth={1.7} />
            <b>{facture.nom}</b>
            <span>{facture.numero}</span>
            <em className="fo-etat" data-ton={["bleu", "ambre", "vert"][etat]}>{suivi.pastille}</em>
          </p>
          <div className="fo-facture-corps">
            <p className="fo-facture-client">
              <span>
                <b>{facture.client}</b>
                {facture.sous}
              </span>
              <span>{facture.echeance}</span>
            </p>
            <p className="fo-facture-total">{facture.total}</p>
            <ul>
              {facture.lignes.map((l) => (
                <li key={l.nom}>
                  <span>{l.nom}</span>
                  <span>{l.montant}</span>
                </li>
              ))}
            </ul>
            <ol className="fo-jalons">
              {facture.jalons.map((j, i) => (
                <li key={j} data-fait={i < etat || etat === 2 || undefined} data-cours={i === etat || undefined}>
                  <i>
                    <Check size={11} strokeWidth={3.4} />
                  </i>
                  {j}
                </li>
              ))}
            </ol>
          </div>
          <p className="fo-facture-pied">
            <span>{suivi.pied}</span>
            <span className="fo-facture-bouton">
              {etat === 2 ? <Check size={15} strokeWidth={2.4} /> : null}
              {etat === 2 ? facture.fait : facture.bouton}
              <MousePointer2 className="fo-curseur" size={24} strokeWidth={1.4} />
            </span>
          </p>
        </div>

        <div className="fo-journal">
          <p className="fo-journal-tete">
            {journal.titre}
            <span>{facture.exemple}</span>
          </p>
          <ul>
            <li data-vif="oui">
              <span>
                <b>
                  {facture.nom} {facture.numero}
                </b>
                {facture.client}
              </span>
              <em className="fo-etat" data-ton={["bleu", "ambre", "vert"][etat]}>{suivi.pastille}</em>
            </li>
            {journal.lignes.map((l) => (
              <li key={l.nom}>
                <span>
                  <b>{l.nom}</b>
                  {l.detail}
                </span>
                <em className="fo-etat" data-ton={l.ton}>{l.etat}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </Reduit>

      <ol className="fo-reflexe-pas">
        {REFLEXE.cartes.map((c, i) => (
          <li key={c.titre} data-actif={i === etat || undefined}>
            <h3>
              <button type="button" aria-pressed={i === etat} onClick={() => choisir(i)}>
                {c.titre}
              </button>
            </h3>
            <p>{c.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ─── 03 · les six étapes ───────────────────────────────────────────── */
const TEMPS_ETAPES = [5200, 5200, 5200, 5200, 5200, 5200] as const;

const SIGNES_DOSSIER = [Database, Landmark, SlidersHorizontal];

/* Ce que l'étape laisse à l'écran. */
function EcranEtape({ rang }: { rang: number }) {
  const { dossier, regles, videos, essai, envois, nouveaute } = ETAPES.ecrans;
  switch (rang) {
    case 0:
      return (
        <Fenetre icone={<FileText {...T} />} titre={dossier.titre} sous={dossier.sous}>
          <ul className="fo-lignes">
            {dossier.lignes.map((l, i) => {
              const Signe = SIGNES_DOSSIER[i];
              return (
                <li key={l.nom}>
                  <span className="fo-fen-icone">
                    <Signe {...T} />
                  </span>
                  <span className="fo-ligne-texte">
                    <b>{l.nom}</b>
                    {l.detail}
                  </span>
                  <em className="fo-etat" data-ton="vert">{dossier.etat}</em>
                </li>
              );
            })}
          </ul>
        </Fenetre>
      );
    case 1:
      return (
        <Fenetre icone={<UserCheck {...T} />} titre={regles.titre} outils={<Avatar qui="pg" />}>
          <ul className="fo-lignes fo-lignes--regles">
            {regles.lignes.map((l) => (
              <li key={l.nom}>
                <span className="fo-ligne-texte">
                  <b>{l.nom}</b>
                </span>
                <Identite qui={l.qui} />
              </li>
            ))}
          </ul>
        </Fenetre>
      );
    case 2:
      return (
        <Fenetre icone={<Clapperboard {...T} />} titre={videos.titre} outils={<Identite qui="am" />}>
          <ul className="fo-lignes">
            {["banque", "fournisseur", "relances"].map((id) => (
              <li key={id}>
                <Vignette id={id} />
                <span className="fo-ligne-texte">
                  <b>{geste(id)}</b>
                </span>
              </li>
            ))}
          </ul>
        </Fenetre>
      );
    case 3:
      return (
        <Fenetre icone={<Mail {...T} />} titre={essai.titre} sous={essai.client} outils={<Avatar qui="am" />}>
          <div className="fo-lettre">
            <p>{essai.message}</p>
            <p className="fo-piece">
              <FileText {...T} />
              {essai.piece}
              <b>{essai.montant}</b>
            </p>
          </div>
          <p className="fo-fen-pied">
            <em className="fo-etat">{essai.note}</em>
            <span className="fo-fiche-bouton">{essai.bouton}</span>
          </p>
        </Fenetre>
      );
    case 4:
      return (
        <Fenetre
          icone={<Send {...T} />}
          titre={envois.titre}
          outils={
            <>
              <em className="fo-etat" data-ton="vert">{envois.etat}</em>
              <span className="fo-bascule" />
            </>
          }
        >
          <ul className="fo-lignes">
            {envois.lignes.map((l) => (
              <li key={l.nom}>
                <Avatar qui={l.qui} taille={32} />
                <span className="fo-ligne-texte">
                  <b>{l.nom}</b>
                </span>
                <em className="fo-etat">{l.etat}</em>
              </li>
            ))}
          </ul>
        </Fenetre>
      );
    default:
      return (
        <Fenetre icone={<Sparkles {...T} />} titre={nouveaute.titre}>
          <div className="fo-nouveau">
            <Vignette id="situation" />
            <b>{geste("situation")}</b>
            <span className="fo-fiche-bouton">{nouveaute.bouton}</span>
          </div>
        </Fenetre>
      );
  }
}

export function SixEtapes() {
  const bloc = useRef<HTMLDivElement>(null);
  const { etat, marche, choisir } = useDeroule(bloc, TEMPS_ETAPES);

  return (
    <div className="fo-etapes" ref={bloc} data-marche={marche || undefined}>
      <div className="fo-etapes-corps">
        <ol className="fo-roue">
          {ETAPES.etapes.map((e, i) => (
            <li key={e.titre} data-passe={i < etat || undefined} data-actif={i === etat || undefined}>
              <button type="button" aria-current={i === etat ? "step" : undefined} onClick={() => choisir(i)}>
                <span>{i + 1}</span>
                <b>{e.titre}</b>
              </button>
            </li>
          ))}
        </ol>
        <div className="fo-etapes-vues">
          {ETAPES.etapes.map((e, i) => (
            <div key={e.titre} className="fo-etape" data-actif={i === etat || undefined} inert={i !== etat}>
              <div className="fo-etape-texte">
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
              <Reduit ecran={543}>
              <div className="fo-etape-ecran" aria-hidden="true">
                <EcranEtape rang={i} />
              </div>
              </Reduit>
            </div>
          ))}
        </div>
      </div>
      <p className="fo-etapes-but">{ETAPES.but}</p>
    </div>
  );
}

/* ─── 04 · les raisons, un écran pour chacune ───────────────────────── */
/* data-apparitions="bloc" : l'écran et la vidéo posée dessus arrivent ensemble
   (components/Apparitions.tsx laisse de côté ce qui est en position absolue). */
export function Raisons() {
  const { travail, geste: parGeste, arrivant, expert, vous } = POURQUOI;

  return (
    <ul className="fo-raisons">
      <li>
        <h3>{travail.titre}</h3>
        <Reduit ecran={694} marges={68}>
        <div className="fo-raison-ecran fo-raison-ecran--travail" data-apparitions="bloc" aria-hidden="true">
          <Fenetre icone={<FileText {...T} />} titre={travail.fenetre} sous={travail.client} outils={<Avatar qui="rl" />}>
            <table className="fo-table fo-table--situation">
              <thead>
                <tr>
                  {travail.colonnes.map((c) => (
                    <th key={c} scope="col">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {travail.lots.map((l) => (
                  <tr key={l.nom}>
                    <td>{l.nom}</td>
                    <td>
                      <span className="fo-part">
                        <i style={{ "--part": `${l.part}%` } as CSSProperties} />
                        {`${l.part}%`}
                      </span>
                    </td>
                    <td>{l.cumul}</td>
                    <td>{l.facture}</td>
                    <td>{l.mois}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>{travail.total.nom}</td>
                  <td />
                  <td>{travail.total.cumul}</td>
                  <td>{travail.total.facture}</td>
                  <td>{travail.total.mois}</td>
                </tr>
              </tfoot>
            </table>
          </Fenetre>
          <p className="fo-appoint">
            <Vignette id={travail.video} />
            <b>{geste(travail.video)}</b>
            <Curseur nom={vous} />
          </p>
        </div>
        </Reduit>
      </li>

      <li data-fonce="oui">
        <h3>{parGeste.titre}</h3>
        <Reduit ecran={453} marges={68}>
        <div className="fo-raison-ecran" data-apparitions="bloc" aria-hidden="true">
          <Fenetre icone={<Clapperboard {...T} />} titre={parGeste.fenetre} outils={<Identite qui="pg" />}>
            <ul className="fo-mur">
              {parGeste.videos.map((id) => (
                <li key={id}>
                  <Vignette id={id} />
                  {geste(id)}
                </li>
              ))}
            </ul>
          </Fenetre>
        </div>
        </Reduit>
      </li>

      <li data-fonce="oui">
        <h3>{arrivant.titre}</h3>
        <Reduit ecran={478} marges={68}>
        <div className="fo-raison-ecran" data-apparitions="bloc" aria-hidden="true">
          <div className="fo-fen">
            <p className="fo-fen-tete">
              <Identite qui="rl" />
              <span className="fo-fen-outils">
                <em className="fo-etat">{arrivant.arrive}</em>
              </span>
            </p>
            <ul className="fo-lignes fo-lignes--suivi">
              {arrivant.videos.map((v, i) => (
                <li key={v.id} data-cours={i === 2 || undefined}>
                  <span className="fo-suivi-signe" data-vue={i < 2 || undefined}>
                    {i < 2 ? <Check size={13} strokeWidth={2.6} /> : <Play size={11} fill="currentColor" strokeWidth={0} />}
                  </span>
                  <span className="fo-ligne-texte">
                    <b>{geste(v.id)}</b>
                  </span>
                  <em className="fo-etat" data-ton={i === 2 ? "vert" : undefined}>{v.etat}</em>
                  {i === 2 && <Curseur nom={arrivant.prenom} />}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Reduit>
      </li>

      <li>
        <h3>{expert.titre}</h3>
        <Reduit ecran={669} marges={68}>
        <div className="fo-raison-ecran" data-apparitions="bloc" aria-hidden="true">
          <Fenetre icone={<BookOpen {...T} />} titre={expert.fenetre} sous={expert.piece} outils={<Identite qui="gm" />}>
            <table className="fo-table fo-table--ecriture">
              <thead>
                <tr>
                  {expert.colonnes.map((c) => (
                    <th key={c} scope="col">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expert.lignes.map((l) => (
                  <tr key={l.compte}>
                    <td>{l.compte}</td>
                    <td>{l.nom}</td>
                    <td>{l.debit}</td>
                    <td>{l.credit}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td />
                  <td>{expert.total.nom}</td>
                  <td>{expert.total.debit}</td>
                  <td>{expert.total.credit}</td>
                </tr>
              </tfoot>
            </table>
            <ul className="fo-ses-videos">
              {expert.videos.map((id) => (
                <li key={id}>
                  <Vignette id={id} />
                  {geste(id)}
                </li>
              ))}
            </ul>
          </Fenetre>
        </div>
        </Reduit>
      </li>
    </ul>
  );
}
