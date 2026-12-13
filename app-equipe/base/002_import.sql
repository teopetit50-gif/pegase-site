-- ══════════════════════════════════════════════════════════════════════
-- APP ÉQUIPE OMEGA — l'import depuis le tableau des associés (02/12/2026)
--
-- Une copie, faite une fois, de public.prospects, public.rendez_vous et
-- public.documents_prospect vers les tables equipe_*. Les tables du
-- tableau ne sont pas modifiées. origine_id garde l'identifiant de la
-- ligne d'origine : rejouer ce fichier n'ajoute pas de doublon.
--
-- Écartées, avec l'accord de Teo : la fiche de test et la fiche marquée
-- « DOUBLON ». Le rendez-vous de test, rattaché à la fiche de test, est
-- écarté avec elle : 54 rendez-vous repris sur 55.
--
-- Rien n'est inventé : un champ vide reste vide. Les seules retouches
-- sont les espaces en trop et le prénom « Timothee », écrit « Timothée ».
--
-- Aucun nom de client dans ce fichier : les données restent en base.
-- ══════════════════════════════════════════════════════════════════════

-- ——— l'accès : les deux comptes de Teo sur ce projet ———
insert into public.equipe_membres (user_id, nom) values
  ('1eefa89e-f06d-4e00-b120-abea62b9c23a', 'Teo'),
  ('a45c94a4-629d-41f8-a9fe-892f1c5923c8', 'Teo')
on conflict (user_id) do nothing;

-- ——— les fiches ———
insert into public.equipe_clients (
  origine_id, nom, contact, secteur, territoire, email, telephone, source, statut, etape,
  prochaine_action, prochaine_action_le, notes, suivi_par,
  voie, probleme, probleme_chiffre, priorites_dirigeant, porteur, proposition, couleur, cree_le, maj_le
)
select
  p.id, trim(p.nom), nullif(trim(p.contact), ''), nullif(trim(p.secteur), ''), nullif(trim(p.territoire), ''),
  nullif(trim(p.email), ''), nullif(trim(p.telephone), ''), nullif(trim(p.source), ''), p.statut, nullif(trim(p.etape), ''),
  nullif(trim(p.prochaine_action), ''), p.prochaine_action_le, nullif(trim(p.notes), ''),
  case when p.proprietaire ilike 'timoth%' then 'Timothée' else nullif(trim(p.proprietaire), '') end,
  nullif(trim(p.voie), ''), nullif(trim(p.probleme), ''), nullif(trim(p.probleme_chiffre), ''),
  nullif(trim(p.priorites_dirigeant), ''), nullif(trim(p.porteur), ''), p.proposition, nullif(trim(p.couleur), ''),
  p.cree_le, p.maj_le
from public.prospects p
where p.nom not ilike 'TEST Claude%' and p.nom not ilike 'DOUBLON%'
on conflict (origine_id) do nothing;

-- ——— les rendez-vous ———
insert into public.equipe_rendez_vous (
  origine_id, client_id, titre, debut, fin, duree_min, type, lieu, notes, preparation, lien_visio,
  associe, avec_teo, invite_nom, invite_email, invite_telephone, fait, fait_le, annule_le, source, cree_le
)
select
  r.id, c.id, r.titre, r.debut, r.fin, r.duree, coalesce(r.type, 'rdv'),
  nullif(trim(r.lieu), ''), nullif(trim(r.notes), ''), nullif(trim(r.preparation), ''), nullif(trim(r.lien_visio), ''),
  case when r.associe ilike 'timoth%' then 'Timothée' else nullif(trim(r.associe), '') end,
  coalesce(r.avec_teo, true),
  nullif(trim(r.invite_nom), ''), nullif(trim(r.invite_email), ''), nullif(trim(r.invite_telephone), ''),
  coalesce(r.fait, false), r.fait_le, r.annule_le, 'import', r.cree_le
from public.rendez_vous r
left join public.equipe_clients c on c.origine_id = r.prospect_id
-- un rendez-vous d'une fiche écartée (le rendez-vous de test) n'est pas repris
where not exists (
  select 1 from public.prospects p
  where p.id = r.prospect_id and (p.nom ilike 'TEST Claude%' or p.nom ilike 'DOUBLON%')
)
on conflict (origine_id) do nothing;

-- ——— les pages rattachées ———
insert into public.equipe_documents (origine_id, client_id, type, titre, url, notes, cree_le)
select d.id, c.id, d.type, d.titre, d.url, d.notes, d.cree_le
from public.documents_prospect d
join public.equipe_clients c on c.origine_id = d.prospect_id
on conflict (origine_id) do nothing;
