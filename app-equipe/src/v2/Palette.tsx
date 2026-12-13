// La palette de commandes d'espace2 (components/espace2/Palette.tsx) : ⌘K, une fenêtre haute, un champ, la liste
// filtrée à la frappe (flèches, Entrée, Échap), sur l'Autocomplete de react-aria-components. Elle remplace la
// recherche de l'ancienne coquille (src/coquille/Recherche.jsx) et en garde le contenu : les clients, les
// rendez-vous à venir, les pages, et les deux créations (client, rendez-vous).
import { ArrowRight, CalendarDays, CalendarPlus, CornerDownLeft, Search, UserPlus } from 'lucide-react';
import { Autocomplete, Dialog, Input, Menu, Modal, ModalOverlay, TextField, useFilter } from 'react-aria-components';
import { ItemMenu, Kbd, SectionMenu } from './espace2/ui';
import { naviguer } from './lien';
import { useInterface } from '../coquille/Communs.jsx';
import { useEtat, parDebut } from '../donnees/depot.js';
import { STATUTS } from '../lib/libelles.js';
import { heure, jourCourt } from '../lib/dates.js';
import { ETAPES_PARCOURS } from '../lib/parcours.js';

/* Les lignes de la base (useEtat) et ce que la coquille prête aux écrans (useInterface) arrivent de src/donnees et de
   src/coquille, écrits en JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que la palette lit, pas plus. */
type LigneClient = { id: string; nom: string; statut: string; contact?: string | null; email?: string | null; telephone?: string | null; secteur?: string | null };
type LigneRdv = { id: string; titre: string; debut: string; annule_le?: string | null };
type Interface = { ouvrirRdv: (rdv: LigneRdv) => void; nouveauClient: () => void; nouveauRdv: () => void };

const PAGES = [
  { libelle: "Vue d'ensemble", href: '/' },
  { libelle: 'Relances', href: '/relances' },
  { libelle: 'Agenda', href: '/agenda' },
  { libelle: 'Mail', href: '/mail' },
  { libelle: 'WhatsApp', href: '/whatsapp' },
  { libelle: 'Clients', href: '/clients' },
  { libelle: 'Groupes', href: '/groupes' },
  { libelle: 'Activité', href: '/activite' },
];

export default function Palette({ ouverte, changer }: { ouverte: boolean; changer: (v: boolean) => void }) {
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus de la palette (FournisseurInterface)
  const { contains } = useFilter({ sensitivity: 'base' });
  const maintenant = new Date();
  const rdv = etat.rdv.filter((r: LigneRdv) => !r.annule_le && new Date(r.debut) >= maintenant).sort(parDebut).slice(0, 8);
  const clients = [...etat.clients].sort((a: LigneClient, b: LigneClient) => a.nom.localeCompare(b.nom, 'fr'));

  const agir = (cle: React.Key) => {
    const c = String(cle);
    changer(false);
    if (c.startsWith('aller:')) naviguer(c.slice(6));
    else if (c.startsWith('rdv:')) {
      const r = etat.rdv.find((x: LigneRdv) => x.id === c.slice(4));
      if (r) ui.ouvrirRdv(r);
    } else if (c === 'nouveau-client') ui.nouveauClient();
    else if (c === 'nouveau-rdv') ui.nouveauRdv();
  };

  return (
    <ModalOverlay isOpen={ouverte} onOpenChange={changer} isDismissable className="v2-jetons v2-voile v2-voile--palette">
      <Modal className="v2-modale v2-palette">
        <Dialog className="v2-modale-dialogue" aria-label="Rechercher">
          <Autocomplete filter={contains}>
            <TextField aria-label="Rechercher un client, un rendez-vous ou une page" autoFocus className="v2-palette-champ">
              <Search width={18} height={18} aria-hidden="true" />
              <Input placeholder="Rechercher un client, un rendez-vous, une page…" />
              <Kbd>Échap</Kbd>
            </TextField>
            <Menu className="v2-menu" onAction={agir} aria-label="Résultats" renderEmptyState={() => <div className="v2-palette-vide">Aucun résultat.</div>}>
              <SectionMenu titre="Créer">
                <ItemMenu id="nouveau-client" textValue="Nouveau client" icone={<UserPlus width={16} height={16} aria-hidden="true" />}>
                  Nouveau client
                </ItemMenu>
                <ItemMenu id="nouveau-rdv" textValue="Nouveau rendez-vous" icone={<CalendarPlus width={16} height={16} aria-hidden="true" />}>
                  Nouveau rendez-vous
                </ItemMenu>
              </SectionMenu>
              <SectionMenu titre="Pages">
                {PAGES.map((p) => (
                  <ItemMenu key={p.href} id={`aller:${p.href}`} textValue={p.libelle} icone={<ArrowRight width={16} height={16} aria-hidden="true" />}>
                    {p.libelle}
                  </ItemMenu>
                ))}
                {ETAPES_PARCOURS.map((e) => (
                  <ItemMenu key={e.cle} id={`aller:/etapes/${e.cle}`} textValue={`${e.libelle} étape`} icone={<ArrowRight width={16} height={16} aria-hidden="true" />} suffixe={<span>{e.bloc === 'vendre' ? 'Vendre' : 'Livrer'}</span>}>
                    {e.libelle}
                  </ItemMenu>
                ))}
              </SectionMenu>
              <SectionMenu titre="Clients">
                {clients.map((c: LigneClient) => (
                  <ItemMenu
                    key={c.id}
                    id={`aller:/clients/${c.id}`}
                    textValue={[c.nom, c.contact, c.email, c.telephone, c.secteur].filter(Boolean).join(' ')}
                    icone={<span className="v2-pastille-ronde">{c.nom.charAt(0).toUpperCase()}</span>}
                    suffixe={<span>{(STATUTS as Record<string, string | undefined>)[c.statut] || c.statut}</span>}
                  >
                    {c.contact ? `${c.nom} · ${c.contact}` : c.nom}
                  </ItemMenu>
                ))}
              </SectionMenu>
              {rdv.length ? (
                <SectionMenu titre="Rendez-vous à venir">
                  {rdv.map((r: LigneRdv) => (
                    <ItemMenu key={r.id} id={`rdv:${r.id}`} textValue={`${r.titre} ${jourCourt(r.debut)}`} icone={<CalendarDays width={16} height={16} aria-hidden="true" />} suffixe={<span>{`${jourCourt(r.debut)}, ${heure(r.debut)}`}</span>}>
                      {r.titre}
                    </ItemMenu>
                  ))}
                </SectionMenu>
              ) : null}
            </Menu>
          </Autocomplete>
          <div className="v2-palette-pied" aria-hidden="true">
            <span>
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> parcourir
            </span>
            <span>
              <Kbd>
                <CornerDownLeft width={12} height={12} />
              </Kbd>{' '}
              ouvrir
            </span>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
