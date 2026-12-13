-- 042 : l'espace privé où le Mac de Teo envoie chaque semaine ses documents, ses notes et les réglages de Mistral.
-- Demande de Teo, 28/12/2026 : « je veux que du gratuit » puis « Oui, envoie-les ».
-- Posé par apply_migration (connecteur Supabase). Le programme d'envoi : ~/Documents/BACKUPS-OMEGA/envoyer-supabase.mjs
--
-- Chacun n'ouvre que le dossier à son nom de compte. Rien ne se modifie, et rien ne s'efface avant 45 jours :
-- même un programme en panne sur le Mac ne peut pas détruire les copies récentes.

insert into storage.buckets (id, name, public, file_size_limit)
values ('copies-du-mac', 'copies-du-mac', false, 50 * 1024 * 1024)
on conflict (id) do nothing;

create policy "copies-du-mac : envoyer" on storage.objects for insert to authenticated
  with check (bucket_id = 'copies-du-mac' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.equipe_voit_tout()));
create policy "copies-du-mac : lire" on storage.objects for select to authenticated
  using (bucket_id = 'copies-du-mac' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "copies-du-mac : effacer les anciennes" on storage.objects for delete to authenticated
  using (bucket_id = 'copies-du-mac' and (storage.foldername(name))[1] = (select auth.uid())::text and created_at < now() - interval '45 days');

-- Le Mac peut tomber en panne sans rien dire (c'est arrivé du 18/10 au 28/12). Supabase vérifie donc lui-même, chaque
-- matin, qu'une copie complète est arrivée depuis moins de neuf jours. « _liste.json » est envoyée en dernier : elle prouve que tout y est.
create or replace function sauvegardes.surveiller_mac() returns text
language plpgsql set search_path = ''
as $$
declare
  v_derniere timestamptz;
  v_poids bigint;
  v_souci text;
begin
  select max(o.created_at) filter (where o.name like '%/_liste.json'), coalesce(sum((o.metadata->>'size')::bigint), 0)
    into v_derniere, v_poids from storage.objects o where o.bucket_id = 'copies-du-mac';
  if v_derniere is null then v_souci := 'Aucune copie complète du Mac n''est arrivée.';
  elsif v_derniere < now() - interval '9 days' then
    v_souci := 'La dernière copie complète du Mac date du ' || to_char(v_derniere at time zone 'America/Guadeloupe', 'DD/MM/YYYY') || '.';
  elsif v_poids > 850 * 1024 * 1024 then v_souci := 'Les copies du Mac approchent de la limite gratuite de 1 Go.';
  end if;
  if v_souci is not null and not exists (
    select 1 from public.equipe_taches t where t.sujet = 'Sauvegarde du Mac' and t.source = 'claude' and t.fait_le is null and t.supprime_le is null
  ) then
    insert into public.equipe_taches (genre, titre, details, sujet, qui, echeance, auteur, source)
    values ('tache', 'La copie de tes documents est à vérifier', v_souci, 'Sauvegarde du Mac', 'Teo', (now() at time zone 'America/Guadeloupe')::date, 'Sauvegarde automatique', 'claude');
  end if;
  return coalesce(v_souci, 'tout va bien');
end;
$$;
revoke all on function sauvegardes.surveiller_mac() from public, anon, authenticated, service_role;

select cron.schedule('omega-surveiller-mac', '15 7 * * *', $$select sauvegardes.surveiller_mac()$$);
