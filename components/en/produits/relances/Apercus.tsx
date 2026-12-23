/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/produits/relances/Apercus.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   LES APERÇUS DE LA PAGE RELANCES (22/11/2026)

   Teo, 22/11, après l'accueil : « fais pareil pour les autres pages ».
   Les cinq captures de l'espace client (un héros et quatre écrans) sont
   remplacées par cinq visuels dessinés en code. Le héros montrait la même
   capture que le premier écran : il a maintenant sa propre vue d'ensemble.

   Les chiffres se tiennent entre eux d'un visuel à l'autre : 39 293,12 €
   d'encours, dont 21 960,00 € échus chez 5 débiteurs, répartis par
   ancienneté dans la balance âgée. Ce sont des exemples, comme l'était le
   jeu de démonstration des captures.
   ══════════════════════════════════════════════════════════════════════ */
import { CARTE, Chiffre, ENCRE, FILET, Jauge, Ligne, Pastille, SOURD } from "@/components/vignettes/briques";

const FOND = "flex w-full flex-col gap-2 bg-[#fafafa] p-3 md:gap-3 md:p-4";

/* ── héros : la vue d'ensemble ── */
const PRETES: [string, string, string][] = [
  ["Transports Morel", "€8,589.60", "Formal notice"],
  ["Lemaire SAS", "€2,150.00", "Reminder 2"],
  ["Garnier Services", "€940.00", "Reminder"],
  ["Sté Alpha", "€6,420.00", "Reminder 1"],
];
const AGES: [string, string, number][] = [
  ["Not yet due", "€17,333.12", 100],
  ["1 to 30 days", "€9,450.00", 55],
  ["31 to 60 days", "€6,090.00", 35],
  ["61 to 90 days", "€4,270.00", 25],
  ["Over 90 days", "€2,150.00", 12],
];

function Vue() {
  return (
    <div className={FOND}>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        <Chiffre libelle="You're owed" valeur="€39,293.12" sous="14 invoices" />
        <Chiffre libelle="Of which overdue" valeur="€21,960.00" sous="from 5 debtors" />
        <Chiffre libelle="Reminders ready" valeur="6" sous="to approve this morning" />
        <Chiffre libelle="Payment time" valeur="47 days" sous="on average" />
      </div>
      <div className="grid gap-2 md:grid-cols-[1.15fr_0.85fr] md:gap-3">
        <div className={`${CARTE} flex flex-col gap-2 p-3`}>
          <div className="flex items-center justify-between gap-2">
            <span className={`text-xs font-medium ${ENCRE}`}>Reminders written overnight</span>
            <span className="shrink-0 whitespace-nowrap rounded-md bg-[#0a0a0a] px-2 py-1 text-[10px] font-medium text-[#fff]">Approve all</span>
          </div>
          {PRETES.map(([qui, montant, palier]) => (
            <div key={qui} className={`pt-2 ${FILET}`}>
              <Ligne g={qui} d={montant} etat={palier} />
            </div>
          ))}
          <p className={`rounded-md bg-black/[0.04] px-2 py-1.5 text-[11px] italic leading-snug ${SOURD}`}>
             “Hello, unless we are mistaken, invoice F-2031 for €2,150.00 is still outstanding…” </p>
        </div>
        <div className={`${CARTE} flex flex-col gap-2 p-3`}>
          <span className={`text-xs font-medium ${ENCRE}`}>Outstanding by age</span>
          {AGES.map(([tranche, montant, niveau]) => (
            <div key={tranche} className="flex flex-col gap-1">
              <Ligne g={tranche} d={montant} />
              <Jauge niveau={niveau} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── écran 1 : Débiteurs, une ligne par client ── */
const DEBITEURS: [string, string, string, string, boolean][] = [
  ["Transports Morel", "Overdue", "Formal notice ready", "€8,589.60", true],
  ["Sté Alpha", "Overdue", "Reminder 1 ready", "€6,420.00", true],
  ["Roux Conseil", "Paused", "Dispute in progress", "€3,860.40", false],
  ["Lemaire SAS", "Overdue", "Reminder 2 ready", "€2,150.00", true],
  ["Garnier Services", "Overdue", "Reminder ready", "€940.00", true],
  ["Durand SARL", "Do not contact", "File handed over", "€1,280.00", false],
  ["Bertin & Cie", "Up to date", "No reminder", "€0.00", false],
];

function Debiteurs() {
  return (
    <div className={FOND}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${ENCRE}`}>Debtors</span>
        <span className={`text-[11px] ${SOURD}`}>7 customers · 5 overdue</span>
      </div>
      <div className={`${CARTE} flex flex-col p-1`}>
        <div className={`hidden grid-cols-[1.3fr_0.9fr_1.2fr_0.8fr] gap-2 px-2 py-1.5 text-[10px] font-medium md:grid ${SOURD}`}>
          <span>Customer</span>
          <span>Status</span>
          <span>Where the reminder stands</span>
          <span className="text-right">Amount due</span>
        </div>
        {DEBITEURS.map(([client, etat, relance, du, retard], k) => (
          <div
            key={client}
            className={`grid grid-cols-[1fr_auto] items-center gap-2 px-2 py-1.5 text-[11px] md:grid-cols-[1.3fr_0.9fr_1.2fr_0.8fr] ${k ? FILET : ""}`}
          >
            <span className={`truncate font-medium ${ENCRE}`}>{client}</span>
            <span className="hidden md:block">
              <Pastille pleine={retard}>{etat}</Pastille>
            </span>
            <span className={`hidden truncate md:block ${SOURD}`}>{relance}</span>
            <span className={`whitespace-nowrap text-right tabular-nums ${ENCRE}`}>{du}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── écran 2 : Relances, les créances rangées par état ── */
const COLONNES: [string, [string, string][]][] = [
  ["Just fell due", [["F-2052 · Bertin & Cie", "€1,240.00"], ["F-2050 · Durand SARL", "€680.00"]]],
  ["Reminder sent", [["F-2041 · Garnier Services", "€940.00"], ["F-2039 · Sté Alpha", "€2,140.00"]]],
  ["Reminder to approve", [["F-2031 · Lemaire SAS", "€2,150.00"], ["F-2027 · Sté Alpha", "€4,280.00"]]],
  ["Formal notice", [["F-1988 · Transports Morel", "€8,589.60"]]],
];

function Relances() {
  return (
    <div className={FOND}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${ENCRE}`}>Follow-ups</span>
        <span className={`text-[11px] ${SOURD}`}>7 receivables tracked</span>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {COLONNES.map(([etat, cartes], c) => (
          <div key={etat} className="flex min-w-0 flex-col gap-2 rounded-xl bg-black/[0.04] p-2">
            <div className="flex items-center justify-between gap-1">
              <span className={`truncate text-[11px] font-medium ${ENCRE}`}>{etat}</span>
              <span className={`text-[10px] tabular-nums ${SOURD}`}>{cartes.length}</span>
            </div>
            {cartes.map(([facture, montant], k) => (
              <div key={facture} className={`${CARTE} flex flex-col gap-1 p-2`}>
                <span className={`truncate text-[11px] ${ENCRE}`}>{facture}</span>
                <span className={`text-[11px] tabular-nums ${SOURD}`}>{montant}</span>
                {c === 2 && k === 0 ? (
                  <span className="mt-0.5 rounded-md bg-[#0a0a0a] py-1 text-center text-[10px] font-medium text-[#fff]">
                     Approve </span>
                ) : null}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── écran 3 : Envois, le journal de ce qui est parti ── */
const ENVOIS: [string, string, string, string, string][] = [
  ["08 h 02", "Lemaire SAS", "Reminder · invoice F-2031", "Email", "Sent"],
  ["08 h 02", "Garnier Services", "Reminder · invoice F-2041", "Email", "Read"],
  ["Yesterday, 5:40 pm", "Sté Alpha", "Reminder · invoice F-2027", "Email", "Replied"],
  ["Yesterday, 5:40 pm", "Transports Morel", "Formal notice · F-1988", "Letter", "Sent"],
  ["Monday, 9:15 am", "Durand SARL", "Reminder · invoice F-2019", "Email", "Read"],
  ["Monday, 9:15 am", "Roux Conseil", "Reminder · invoice F-2011", "Email", "Replied"],
];

function Envois() {
  return (
    <div className={FOND}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${ENCRE}`}>Sent</span>
        <span className={`text-[11px] ${SOURD}`}>6 reminders sent this week</span>
      </div>
      <div className={`${CARTE} flex flex-col p-1`}>
        {ENVOIS.map(([quand, qui, objet, canal, statut], k) => (
          <div key={qui + objet} className={`flex items-center gap-2 px-2 py-1.5 text-[11px] ${k ? FILET : ""}`}>
            <span className={`hidden w-24 shrink-0 tabular-nums md:block ${SOURD}`}>{quand}</span>
            <span className="flex min-w-0 flex-1 flex-col md:flex-row md:gap-2">
              <span className={`truncate font-medium ${ENCRE}`}>{qui}</span>
              <span className={`truncate ${SOURD}`}>{objet}</span>
            </span>
            <span className="hidden md:block">
              <Pastille>{canal}</Pastille>
            </span>
            <Pastille pleine={statut === "Replied"}>{statut}</Pastille>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── écran 4 : Trésorerie, la balance âgée ── */
const COLONNES_AGE: [string, string, number][] = [
  ["Not yet due", "17 333", 100],
  ["1-30 j", "9 450", 55],
  ["31-60 j", "6 090", 35],
  ["61-90 j", "4 270", 25],
  ["+ 90 d", "2 150", 12],
];

function Tresorerie() {
  return (
    <div className={FOND}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${ENCRE}`}>Cash flow</span>
        <span className={`text-[11px] ${SOURD}`}>aged balance as of November 22</span>
      </div>
      <div className="grid gap-2 md:grid-cols-[1.3fr_0.7fr] md:gap-3">
        <div className={`${CARTE} flex items-end gap-2 p-3 md:gap-4`}>
          {COLONNES_AGE.map(([tranche, montant, niveau], k) => (
            <div key={tranche} className="flex min-w-0 flex-1 flex-col items-center gap-1">
              <span className={`text-[10px] tabular-nums ${ENCRE}`}>{montant} €</span>
              <span className="flex h-24 w-full items-end md:h-32" aria-hidden="true">
                <span
                  className={`block w-full rounded-t-md ${k === 0 ? "bg-black/15" : "bg-[var(--omega-bleu)]"}`}
                  style={{ height: `${niveau}%` }}
                />
              </span>
              <span className={`truncate text-[10px] ${SOURD}`}>{tranche}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">
          <Chiffre libelle="Average payment time" valeur="47 days" sous="3 days less than in October" />
          <Chiffre libelle="Collected this month" valeur="€18,240.00" sous="9 invoices paid" />
        </div>
      </div>
    </div>
  );
}

/* la clé de l'écran → son aperçu ; « vue » est celui du héros */
export function ApercuRelances({ cle }: { cle: string }) {
  if (cle === "encours") return <Debiteurs />;
  if (cle === "brouillon") return <Relances />;
  if (cle === "journal") return <Envois />;
  if (cle === "suivi") return <Tresorerie />;
  return <Vue />;
}
