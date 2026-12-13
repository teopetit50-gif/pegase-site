-- Omega Équipe : le compte rendu suivi jusqu'au bout (plan d'action, contrôle, mail tracé).
-- Posé par execute_sql (connecteur Supabase), sans ligne dans schema_migrations, comme 014_transcriptions.sql.
-- Étape « Compte rendu » du parcours (Teo, 04/12/2026) : chaque compte rendu a un plan d'action daté,
-- un contrôle avant « Relu », et un mail de suivi dont on garde la trace une fois parti.
--
-- plan : les lignes de « La suite », une par action :
--   [{ id, cote: 'omega' | 'client', qui, quoi, echeance (AAAA-MM-JJ ou null), fait_le, fait_par }].
-- controle : ce que la personne a confirmé à la main pendant le contrôle, par exemple
--   { promesses: { "<id de la promesse>": { par, le } } } quand une promesse est reprise sous d'autres mots.
-- mail_* : le mail de suivi tel qu'il est parti.
--   mail_via : 'app' (envoyé depuis la page Mail de l'app, mail_fil = le fil Gmail) ou 'ailleurs' (marqué à la main).
--   mail_empreinte : le SHA-256 du texte parti, calculé par la base (public.equipe_empreinte, posée par 014).
--   Une fois mail_envoye_le posé, la base refuse toute modification de l'objet, des destinataires, du texte,
--   de la date, de l'auteur et du canal : le texte parti ne bouge plus. mail_fil peut seulement être posé s'il était vide.
-- mail_reponse : la réponse du client trouvée dans le fil { le, de, extrait, message_id }, posée par l'app.
-- Comme les autres tables : lire, ajouter, modifier, jamais effacer.

alter table public.equipe_comptes_rendus
  add column if not exists plan jsonb not null default '[]'::jsonb,
  add column if not exists controle jsonb not null default '{}'::jsonb,
  add column if not exists mail_objet text,
  add column if not exists mail_a text,
  add column if not exists mail_texte text,
  add column if not exists mail_envoye_le timestamptz,
  add column if not exists mail_envoye_par text,
  add column if not exists mail_via text,
  add column if not exists mail_fil text,
  add column if not exists mail_reponse jsonb;

alter table public.equipe_comptes_rendus
  add column if not exists mail_empreinte text generated always as (public.equipe_empreinte(mail_texte)) stored;

alter table public.equipe_comptes_rendus drop constraint if exists equipe_comptes_rendus_plan_check;
alter table public.equipe_comptes_rendus add constraint equipe_comptes_rendus_plan_check
  check (jsonb_typeof(plan) = 'array' and jsonb_array_length(plan) <= 40);
alter table public.equipe_comptes_rendus drop constraint if exists equipe_comptes_rendus_controle_check;
alter table public.equipe_comptes_rendus add constraint equipe_comptes_rendus_controle_check
  check (jsonb_typeof(controle) = 'object');
alter table public.equipe_comptes_rendus drop constraint if exists equipe_comptes_rendus_mail_via_check;
alter table public.equipe_comptes_rendus add constraint equipe_comptes_rendus_mail_via_check
  check (mail_via is null or mail_via in ('app', 'ailleurs'));
-- Un mail marqué parti a un texte, une date, un auteur et un canal.
alter table public.equipe_comptes_rendus drop constraint if exists equipe_comptes_rendus_mail_parti_check;
alter table public.equipe_comptes_rendus add constraint equipe_comptes_rendus_mail_parti_check
  check (mail_envoye_le is null or (mail_texte is not null and length(mail_texte) between 20 and 20000 and mail_envoye_par is not null and mail_via is not null));

comment on column public.equipe_comptes_rendus.plan is 'Plan d''action tiré de « La suite » : [{ id, cote, qui, quoi, echeance, fait_le, fait_par }].';
comment on column public.equipe_comptes_rendus.controle is 'Confirmations faites à la main pendant le contrôle avant « Relu ».';
comment on column public.equipe_comptes_rendus.mail_texte is 'Le texte du mail de suivi tel qu''il est parti ; figé dès que mail_envoye_le est posé.';
comment on column public.equipe_comptes_rendus.mail_empreinte is 'SHA-256 du texte parti, calculé par la base.';

-- Le mail parti ne bouge plus.
create or replace function public.equipe_compte_rendu_mail_fige() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.mail_envoye_le is not null and (
    new.mail_envoye_le is distinct from old.mail_envoye_le
    or new.mail_texte is distinct from old.mail_texte
    or new.mail_objet is distinct from old.mail_objet
    or new.mail_a is distinct from old.mail_a
    or new.mail_envoye_par is distinct from old.mail_envoye_par
    or new.mail_via is distinct from old.mail_via
    or (old.mail_fil is not null and new.mail_fil is distinct from old.mail_fil)
  ) then
    raise exception 'Le mail de suivi de ce compte rendu est parti le % : son texte ne se modifie plus.', old.mail_envoye_le
      using errcode = 'check_violation';
  end if;
  return new;
end $$;
revoke all on function public.equipe_compte_rendu_mail_fige() from public, anon, authenticated;

drop trigger if exists equipe_comptes_rendus_mail_fige on public.equipe_comptes_rendus;
create trigger equipe_comptes_rendus_mail_fige before update on public.equipe_comptes_rendus
  for each row execute function public.equipe_compte_rendu_mail_fige();
