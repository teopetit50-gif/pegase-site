// La fiche d'audit en lignes déroulantes (Teo, 06/12/2026 : « la page d'audit tient sur une page », puis, en montrant
// la page Skills de Claude : « j'aime bien ce style-là, mais chaque phrase est un menu déroulant »).
// Le dessin n'est pas inventé : c'est celui de la page Skills de Claude (src/v2/lin/SkillsClaude.tsx), elle-même la
// liste des notes de Linear recopiée d'espace 2 (components/espace2/Notes.tsx), feuilles ../v2/lin/lin.css et
// ../v2/lin/linear-docs.css telles quelles :
//   Rubrique   un titre gris avec son nombre (« Pendant le rendez-vous 6 »), puis ses lignes ;
//   GroupeAudit une ligne de 36 : icône, titre, aperçu en gris, compte à droite. Un clic la déplie sur place ;
//              la fiche n'en garde qu'une d'ouverte, pour tenir sur un écran. L'étiquette orange quand il manque
//              quelque chose est celle de la liste groupée de Linear (../v2/lin/linear-cycle.css) ;
//   Pastille   les pastilles de la ligne « Essentiels », ici pour le chrono, Démarrer, Copier, Supprimer.
import { ChevronRight } from 'lucide-react';
import { IconeDocument } from '../v2/lin/icones';
import '../v2/lin/lin.css';
import '../v2/lin/linear-docs.css';
import '../v2/lin/linear-cycle.css';
import './groupe-audit.css';

export function Rubrique({ titre, compte, children }) {
  return (
    <section aria-label={titre}>
      <h3 className="lin-projet-h2">
        {titre}
        {compte != null ? <span className="ld-compte">{compte}</span> : null}
      </h3>
      <ul className="ld-lignes">{children}</ul>
    </section>
  );
}

export function GroupeAudit({ cle, titre, icone, apercu, compte, badge, tonBadge, ouvert, basculer, children }) {
  return (
    <>
      <li id={`audit-${cle}`} className="ld-ligne" data-ouvert={ouvert ? '' : undefined}>
        <button type="button" className="ld-ligne-ouvrir" aria-expanded={Boolean(ouvert)} aria-label={`${ouvert ? 'Replier' : 'Déplier'} : ${titre}`} onClick={() => basculer(cle)} />
        {icone || <IconeDocument />}
        <span className="ld-ligne-titre">{titre}</span>
        {apercu ? <span className="ld-ligne-apercu">{apercu}</span> : null}
        <span className="ld-ligne-meta">
          {badge ? <span className={`lcy-groupe-badge${tonBadge ? ` is-${tonBadge}` : ''}`}>{badge}</span> : null}
          {compte != null && compte !== '' ? <span>{compte}</span> : null}
          <ChevronRight className="eq-audit-fleche" aria-hidden="true" />
        </span>
      </li>
      {ouvert ? <li className="eq-audit-deplie">{children}</li> : null}
    </>
  );
}

export function Pastille({ icone, titre, onClick, actif, libelle }) {
  return (
    <span className="ld-pastille" data-ouvert={actif ? '' : undefined}>
      {onClick ? <button type="button" className="ld-pastille-ouvrir" aria-label={libelle || titre} onClick={onClick} /> : null}
      {icone}
      <span className="ld-pastille-titre">{titre}</span>
    </span>
  );
}

/** Un aperçu d'une ligne : quelques bouts de texte, sans gras ni guillemets, séparés par « · ». */
export const apercu = (bouts) =>
  bouts
    .filter((b) => typeof b === 'string' && b.trim())
    .map((b) => b.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim())
    .join(' · ');
