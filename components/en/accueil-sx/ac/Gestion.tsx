/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Gestion.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties } from "react";
import { Calculator, FileText, Inbox, Landmark, Package, ReceiptText, ShoppingCart, type LucideIcon } from "lucide-react";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien, Vous } from "@/components/accueil-sx/ac/Bloc";
import Tete from "@/components/accueil-sx/ac/Tete";

/* ══════════════════════════════════════════════════════════════════════
   Toute la gestion (27/12/2026). Une vente enregistrée à gauche, et quatre
   écrans qui se mettent à jour à droite. Les totaux sont justes : 12 × 180 +
   3 × 380 = 3 300 € hors taxes, 660 € de TVA, 3 960 € toutes taxes.
   Dessous, les seize modules, rangés par ce qu'on veut faire.
   ══════════════════════════════════════════════════════════════════════ */

const FAMILLES: { nom: string; Icone: LucideIcon; texte: string; modules: string[] }[] = [
  { nom: "Sell", Icone: ReceiptText, texte: "From signed quote to paid invoice.", modules: ["Customers", "Sales"] },
  { nom: "Buy", Icone: ShoppingCart, texte: "Every supplier invoice read, checked, ready to pay.", modules: ["Purchasing", "Payments"] },
  { nom: "Stock and produce", Icone: Package, texte: "You know what's left and what to order.", modules: ["Inventory", "Production"] },
  { nom: "Collect", Icone: Landmark, texte: "Every payment finds its invoice.", modules: ["Banking", "Cash flow", "Receipts", "Collections"] },
  { nom: "Keep the books", Icone: Calculator, texte: "VAT, entries and closing get ready day by day.", modules: ["Accounting", "Fixed assets"] },
  { nom: "Get organized", Icone: Inbox, texte: "Your email sorted, your documents in the right folder.", modules: ["Inbox", "Documents", "Data migration", "Activity log"] },
];

/** un nombre qui passe d'une valeur à l'autre quand la vente est enregistrée */
function Passe({ de, a }: { de: string; a: string }) {
  return (
    <b className="ac-passe">
      <s aria-hidden="true">{de}</s>
      <i>{a}</i>
    </b>
  );
}

export default function Gestion() {
  return (
    <Bloc id="gestion" nom="gestion">
      <Tete
        pastille="ERX"
        titre="Your whole business in one piece of software."
        suite="Enter a sale, and everything is up to date."
        chapo="Stock goes down, the invoice is ready, the books follow. Nobody types anything twice."
      />
      <Reduit ecran={1080} marges={0} tablette>
        <div className="ac-scene ac-vente" data-ac-scene="vente" data-gutter-guide="bottom" aria-hidden="true">
          <div className="ac-fen ac-saisie">
            <div className="ac-barre">
              <strong>New sale</strong>
              <span>10:42 am</span>
            </div>
            <div className="ac-client">
              <em>HP</em>
              <div>
                <strong>Hôtel des Palmes</strong>
                <span>Payment in 30 days</span>
              </div>
            </div>
            <ul>
              <li>
                <span>Teak chair</span>
                <span>12 × €180</span>
                <b>€2,160</b>
              </li>
              <li>
                <span>Patio table</span>
                <span>3 × €380</span>
                <b>€1,140</b>
              </li>
            </ul>
            <dl>
              <div>
                <dt>Excl. VAT</dt>
                <dd>€3,300</dd>
              </div>
              <div>
                <dt>VAT 20%</dt>
                <dd>€660</dd>
              </div>
              <div>
                <dt>Total</dt>
                <dd>€3,960</dd>
              </div>
            </dl>
            <span className="ac-noir">
              <u>Save the sale</u>
              <i>Sale saved</i>
            </span>
            <Vous>You</Vous>
          </div>
          <div className="ac-suites">
            <div className="ac-fen" style={{ "--n": 0 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <Package size={16} strokeWidth={1.7} />  Inventory </strong>
                <span>Up to date</span>
              </div>
              <p>
                 Teak chair <Passe de="48" a="36" />
              </p>
              <p>
                 Patio table <Passe de="9" a="6" />
              </p>
              <small>Patio table: reorder</small>
            </div>
            <div className="ac-fen" style={{ "--n": 1 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <FileText size={16} strokeWidth={1.7} />  Invoice </strong>
                <span>Ready</span>
              </div>
              <p>
                F-2418 <b>€3,960</b>
              </p>
              <p>
                 Due date <b>January 26</b>
              </p>
              <small>Ready to send to Hôtel des Palmes</small>
            </div>
            <div className="ac-fen" style={{ "--n": 2 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <Calculator size={16} strokeWidth={1.7} />  Accounting </strong>
                <span>Entry ready</span>
              </div>
              <p>
                 Customer <b>€3,960</b>
              </p>
              <p>
                 Sales <b>€3,300</b>
              </p>
              <p>
                 VAT payable <b>€660</b>
              </p>
            </div>
            <div className="ac-fen" style={{ "--n": 3 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <Landmark size={16} strokeWidth={1.7} />  Cash flow </strong>
                <span>Forecast for end of January</span>
              </div>
              <p className="ac-grand">
                <Passe de="€18,240" a="€22,200" />
              </p>
              <small>This morning&apos;s sale is already counted</small>
            </div>
          </div>
        </div>
      </Reduit>
      <ul className="ac-familles">
        {FAMILLES.map(({ Icone, ...f }) => (
          <li key={f.nom} data-gutter-guide="bottom">
            <Icone size={22} strokeWidth={1.5} aria-hidden="true" />
            <h3>{f.nom}</h3>
            <p>{f.texte}</p>
            <small>{f.modules.join(", ")}</small>
          </li>
        ))}
      </ul>
      <div className="ac-erx">
        <p>
          <span>An ERP records what you do.</span>  An ERX does part of it for you. </p>
        <Lien href="/en/offres#erx">See the ERX</Lien>
      </div>
    </Bloc>
  );
}
