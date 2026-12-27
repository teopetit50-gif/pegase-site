import type { CSSProperties } from "react";
import { Calculator, FileText, Inbox, Landmark, Package, ReceiptText, ShoppingCart, type LucideIcon } from "lucide-react";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien, Vous } from "./Bloc";
import Tete from "./Tete";

/* ══════════════════════════════════════════════════════════════════════
   Toute la gestion (27/12/2026). Une vente enregistrée à gauche, et quatre
   écrans qui se mettent à jour à droite. Les totaux sont justes : 12 × 180 +
   3 × 380 = 3 300 € hors taxes, 660 € de TVA, 3 960 € toutes taxes.
   Dessous, les seize modules, rangés par ce qu'on veut faire.
   ══════════════════════════════════════════════════════════════════════ */

const FAMILLES: { nom: string; Icone: LucideIcon; texte: string; modules: string[] }[] = [
  { nom: "Vendre", Icone: ReceiptText, texte: "Du devis signé à la facture payée.", modules: ["Clients", "Ventes"] },
  { nom: "Acheter", Icone: ShoppingCart, texte: "Chaque facture fournisseur lue, contrôlée, prête à payer.", modules: ["Achats", "Paiements"] },
  { nom: "Stocker et produire", Icone: Package, texte: "Vous savez ce qu'il reste et quoi commander.", modules: ["Stock", "Production"] },
  { nom: "Encaisser", Icone: Landmark, texte: "Chaque paiement retrouve sa facture.", modules: ["Banque", "Trésorerie", "Encaissements", "Recouvrement"] },
  { nom: "Tenir les comptes", Icone: Calculator, texte: "TVA, écritures et clôture se préparent au fil des jours.", modules: ["Comptabilité", "Immobilisations"] },
  { nom: "S'organiser", Icone: Inbox, texte: "Vos mails triés, vos pièces au bon dossier.", modules: ["Boîte de réception", "Documents", "Reprise des données", "Journal d'activité"] },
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
        titre="Toute votre entreprise dans un seul logiciel."
        suite="Une vente saisie, et tout est à jour."
        chapo="Le stock baisse, la facture est prête, la comptabilité suit. Personne ne ressaisit rien."
      />
      <Reduit ecran={1080} marges={0} tablette>
        <div className="ac-scene ac-vente" data-ac-scene="vente" data-gutter-guide="bottom" aria-hidden="true">
          <div className="ac-fen ac-saisie">
            <div className="ac-barre">
              <strong>Nouvelle vente</strong>
              <span>10 h 42</span>
            </div>
            <div className="ac-client">
              <em>HP</em>
              <div>
                <strong>Hôtel des Palmes</strong>
                <span>Paiement à 30 jours</span>
              </div>
            </div>
            <ul>
              <li>
                <span>Chaise en teck</span>
                <span>12 × 180 €</span>
                <b>2 160 €</b>
              </li>
              <li>
                <span>Table de terrasse</span>
                <span>3 × 380 €</span>
                <b>1 140 €</b>
              </li>
            </ul>
            <dl>
              <div>
                <dt>Hors taxes</dt>
                <dd>3 300 €</dd>
              </div>
              <div>
                <dt>TVA 20 %</dt>
                <dd>660 €</dd>
              </div>
              <div>
                <dt>Total</dt>
                <dd>3 960 €</dd>
              </div>
            </dl>
            <span className="ac-noir">
              <u>Enregistrer la vente</u>
              <i>Vente enregistrée</i>
            </span>
            <Vous>Vous</Vous>
          </div>
          <div className="ac-suites">
            <div className="ac-fen" style={{ "--n": 0 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <Package size={16} strokeWidth={1.7} /> Stock
                </strong>
                <span>À jour</span>
              </div>
              <p>
                Chaise en teck <Passe de="48" a="36" />
              </p>
              <p>
                Table de terrasse <Passe de="9" a="6" />
              </p>
              <small>Table de terrasse : à recommander</small>
            </div>
            <div className="ac-fen" style={{ "--n": 1 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <FileText size={16} strokeWidth={1.7} /> Facture
                </strong>
                <span>Prête</span>
              </div>
              <p>
                F-2418 <b>3 960 €</b>
              </p>
              <p>
                Échéance <b>26 janvier</b>
              </p>
              <small>À envoyer à l&apos;Hôtel des Palmes</small>
            </div>
            <div className="ac-fen" style={{ "--n": 2 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <Calculator size={16} strokeWidth={1.7} /> Comptabilité
                </strong>
                <span>Écriture prête</span>
              </div>
              <p>
                Client <b>3 960 €</b>
              </p>
              <p>
                Ventes <b>3 300 €</b>
              </p>
              <p>
                TVA à reverser <b>660 €</b>
              </p>
            </div>
            <div className="ac-fen" style={{ "--n": 3 } as CSSProperties}>
              <div className="ac-barre">
                <strong>
                  <Landmark size={16} strokeWidth={1.7} /> Trésorerie
                </strong>
                <span>Prévue fin janvier</span>
              </div>
              <p className="ac-grand">
                <Passe de="18 240 €" a="22 200 €" />
              </p>
              <small>La vente de ce matin est déjà comptée</small>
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
          <span>Un ERP enregistre ce que vous faites.</span> Un ERX en fait une partie à votre place.
        </p>
        <Lien href="/offres#erx">Voir l&apos;ERX</Lien>
      </div>
    </Bloc>
  );
}
