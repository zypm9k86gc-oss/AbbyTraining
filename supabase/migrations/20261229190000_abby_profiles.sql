alter table private.abby_group_invites add column recipient uuid references auth.users(id) on delete cascade,add column profile_id uuid not null default gen_random_uuid();
CREATE OR REPLACE FUNCTION private.abby_issue_invite_impl(p_display_name text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid := auth.uid(); current_owner uuid; token text; name_clean text;
begin
 if u is null or coalesce(auth.jwt()->>'is_anonymous','false')='true' then
   raise exception 'Anmeldung erforderlich';
 end if;
 name_clean := btrim(coalesce(p_display_name,''));
 if char_length(name_clean) not between 1 and 50 then
   raise exception 'Bitte einen Namen mit 1 bis 50 Zeichen eingeben';
 end if;
 select m.group_owner_id into current_owner
   from public.abby_group_members m where m.member_id=u for update;
 if current_owner is not null and current_owner <> u then
   raise exception 'Nur die erste Person kann Einladungen erstellen';
 end if;
 if current_owner is null then
   insert into public.abby_group_members(group_owner_id,member_id,role,display_name)
     values(u,u,'owner',name_clean);
 else
   update public.abby_group_members set display_name=name_clean where member_id=u;
 end if;
 if (select count(*) from public.abby_group_members where group_owner_id=u) >= 2 then
   raise exception 'Es sind bereits zwei Personen in der Trainingsgruppe';
 end if;
 token := replace(pg_catalog.gen_random_uuid()::text,'-','') ||
          replace(pg_catalog.gen_random_uuid()::text,'-','');
 insert into private.abby_group_invites(group_owner_id,secret_hash,expires_at)
 values (u,encode(pg_catalog.sha256(pg_catalog.convert_to(token,'UTF8')),'hex'),now()+interval '48 hours')
 on conflict(group_owner_id) do update
 set recipient=null, profile_id=gen_random_uuid(),secret_hash=excluded.secret_hash, expires_at=excluded.expires_at;
 return token;
end $function$
;
CREATE OR REPLACE FUNCTION private.abby_join_plan(p_token text, p_display_name text,p_sender uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid := auth.uid(); existing_owner uuid; group_owner uuid; clean_name text;
begin
 if u is null or coalesce(auth.jwt()->>'is_anonymous','false')='true' then
   raise exception 'Anmeldung erforderlich';
 end if;
 clean_name := btrim(coalesce(p_display_name,''));
 if char_length(clean_name) not between 1 and 50 then
   raise exception 'Bitte einen Namen mit 1 bis 50 Zeichen eingeben';
 end if;
 if p_sender is null then
 if char_length(btrim(coalesce(p_token,''))) <> 64
    or btrim(p_token) !~ '^[0-9a-fA-F]{64}$' then
   raise exception 'Ungültiger Einladungscode';
 end if;
 select i.group_owner_id into group_owner
   from private.abby_group_invites i
   where i.recipient is null and i.secret_hash = encode(pg_catalog.sha256(pg_catalog.convert_to(lower(btrim(p_token)),'UTF8')),'hex')
     and i.expires_at > now()
   for update;
 else
 select i.group_owner_id into group_owner from private.abby_group_invites i
 where i.group_owner_id=p_sender and i.recipient=u and i.expires_at>now() for update;
 end if;
 if group_owner is null then raise exception 'Code ungültig, abgelaufen oder bereits benutzt'; end if;
 if group_owner=u then raise exception 'Du gehörst bereits zur Trainingsgruppe'; end if;
 select m.group_owner_id into existing_owner
   from public.abby_group_members m where m.member_id=u for update;
 if existing_owner=u and not exists(select 1 from public.abby_group_members where group_owner_id=u and member_id<>u) then
   delete from private.abby_group_invites where group_owner_id=u;
   delete from public.abby_group_members where member_id=u and group_owner_id=u;
 elsif existing_owner is not null then
   raise exception 'Dein Konto gehört bereits zu einer Trainingsgruppe';
 end if;
 if not exists(select 1 from public.abby_group_members where member_id=group_owner and role='owner') then raise exception 'Gruppe nicht mehr verfügbar';end if;
 if (select count(*) from public.abby_group_members where group_owner_id=group_owner)>=2 then
   raise exception 'Die Trainingsgruppe ist bereits voll';
 end if;
 insert into public.abby_group_members(group_owner_id,member_id,role,display_name)
 values(group_owner,u,'member',clean_name);
 delete from private.abby_group_invites where group_owner_id=group_owner;
 return group_owner;
end $function$
;
create or replace function private.abby_accept_invite_impl(p_token text,p_display_name text) returns uuid language sql set search_path='' as $$select private.abby_join_plan(p_token,p_display_name,null)$$;
create function private.abby_invite_account(p_email text,p_name text) returns void language plpgsql security definer set search_path='' as $$
declare target uuid;
begin
 if length(trim(p_email))>254 or position('@' in p_email)<2 then raise exception 'E-Mail prüfen';end if;
 select id into target from auth.users where lower(email)=lower(trim(p_email)) and email_confirmed_at is not null and deleted_at is null;
 if target=auth.uid() then raise exception 'Bitte die Adresse der zweiten Person eingeben'; end if;
 perform private.abby_issue_invite_impl(p_name);
 if target is null then delete from private.abby_group_invites where group_owner_id=auth.uid();
 else update private.abby_group_invites set recipient=target where group_owner_id=auth.uid();end if;
end $$;
create function private.abby_inbox() returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('sender',m.member_id,'name',m.display_name)),'[]')
 from private.abby_group_invites i join public.abby_group_members m on m.member_id=i.group_owner_id
 where i.recipient=auth.uid() and i.expires_at>now() and m.role='owner'
$$;
create function public.abby_invite_account(p_email text,p_name text) returns void language sql set search_path='' as $$select private.abby_invite_account(p_email,p_name)$$;
create function public.abby_inbox() returns jsonb language sql stable set search_path='' as $$select private.abby_inbox()$$;
create function public.abby_join_account(p_sender uuid,p_name text) returns uuid language sql set search_path='' as $$select private.abby_join_plan(null,p_name,p_sender)$$;
create function private.abby_code_profile(p_token text) returns uuid language sql security definer set search_path='' as $$
 select profile_id from private.abby_group_invites where recipient is null and expires_at>now() and p_token ~ '^[0-9a-f]{64}$' and secret_hash=encode(pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8')),'hex')
$$;
create function public.abby_code_profile(p_token text) returns uuid language sql set search_path='' as $$select private.abby_code_profile(p_token)$$;
grant usage on schema private to service_role;
revoke all on function private.abby_join_plan(text,text,uuid) from public,anon,authenticated;
grant execute on function private.abby_join_plan(text,text,uuid) to authenticated;
revoke all on function private.abby_invite_account(text,text) from public,anon,authenticated;
grant execute on function private.abby_invite_account(text,text) to authenticated;
revoke all on function private.abby_inbox() from public,anon,authenticated;
grant execute on function private.abby_inbox() to authenticated;
revoke all on function public.abby_invite_account(text,text) from public,anon,authenticated;
grant execute on function public.abby_invite_account(text,text) to authenticated;
revoke all on function public.abby_inbox() from public,anon,authenticated;
grant execute on function public.abby_inbox() to authenticated;
revoke all on function public.abby_join_account(uuid,text) from public,anon,authenticated;
grant execute on function public.abby_join_account(uuid,text) to authenticated;
revoke all on function private.abby_code_profile(text) from public,anon,authenticated;
grant execute on function private.abby_code_profile(text) to service_role;
revoke all on function public.abby_code_profile(text) from public,anon,authenticated;
grant execute on function public.abby_code_profile(text) to service_role;
alter publication supabase_realtime add table public.abby_training_days,public.abby_settings,public.abby_exercise_events,public.abby_group_members;
