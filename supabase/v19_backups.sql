-- Historical copies separate from the live sync tables.
create table private.abby_backups (
 owner_id uuid not null references auth.users(id) on delete cascade,
 saved_at timestamptz not null default clock_timestamp(),
 id uuid primary key default gen_random_uuid(),
 payload jsonb not null
);
create index abby_backups_by_owner on private.abby_backups(owner_id,saved_at desc);
alter table private.abby_backups enable row level security;
revoke all on private.abby_backups from public,anon,authenticated;
grant select on private.abby_backups to authenticated;
create policy read_plan_backups on private.abby_backups for select to authenticated
 using (private.abby_can_access_owner(owner_id));

create function private.abby_capture(p_owner uuid)
returns void language plpgsql security invoker set search_path='' as $$
declare doc jsonb;
begin
 perform 1 from public.abby_settings where user_id=p_owner for update;
 if not found then raise exception 'Trainingsplan noch nicht synchronisiert'; end if;
 select jsonb_build_object('version',1,'start',s.start_date,
  'done',coalesce((select jsonb_object_agg(d.training_date,true) from public.abby_training_days d where d.user_id=p_owner and d.completed),'{}'),
  'records',coalesce((select jsonb_object_agg(d.training_date,d) from public.abby_training_days d where d.user_id=p_owner),'{}'),
  'history',coalesce((select jsonb_agg(e order by e.performed_at desc,e.id) from public.abby_exercise_events e where e.group_owner_id=p_owner),'[]')
 ) into doc from public.abby_settings s where s.user_id=p_owner;
 if doc is distinct from (select payload from private.abby_backups where owner_id=p_owner order by saved_at desc limit 1) then
   insert into private.abby_backups(owner_id,payload) values(p_owner,doc);
   delete from private.abby_backups where id in
    (select id from private.abby_backups where owner_id=p_owner order by saved_at desc offset 30);
 end if;
end $$;
revoke all on function private.abby_capture(uuid) from public,anon,authenticated;

create function private.abby_save_authorized(p_owner uuid)
returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or private.abby_can_access_owner(p_owner) is not true then raise exception 'Kein Zugriff';end if;
 perform private.abby_capture(p_owner);
end $$;
revoke all on function private.abby_save_authorized(uuid) from public,anon,authenticated;
grant execute on function private.abby_save_authorized(uuid) to authenticated;

create function public.abby_backups(p_owner uuid,p_save boolean default false,p_id uuid default null)
returns jsonb language plpgsql security invoker set search_path='' as $$
begin
 if auth.uid() is null or private.abby_can_access_owner(p_owner) is not true then raise exception 'Kein Zugriff';end if;
 if p_save then perform private.abby_save_authorized(p_owner);end if;
 if p_id is not null then
   return (select payload from private.abby_backups where owner_id=p_owner and id=p_id);
 end if;
 return (select coalesce(jsonb_agg(jsonb_build_object('id',id,'saved_at',saved_at) order by saved_at desc),'[]')
         from private.abby_backups where owner_id=p_owner);
end $$;
revoke all on function public.abby_backups(uuid,boolean,uuid) from public,anon,authenticated;
grant execute on function public.abby_backups(uuid,boolean,uuid) to authenticated;

select private.abby_capture(user_id) from public.abby_settings order by user_id;
select cron.schedule('abby_training_backups','*/15 * * * *',
 'select private.abby_capture(user_id) from public.abby_settings order by user_id');
