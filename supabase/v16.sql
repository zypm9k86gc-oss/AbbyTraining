alter table public.abby_exercise_events drop constraint abby_exercise_events_exercise_id_check,
 add constraint abby_exercise_events_exercise_id_check check(exercise_id between 1 and 12);
alter table public.abby_settings add column revision uuid default gen_random_uuid() not null;
alter table public.abby_training_days add column revision uuid default gen_random_uuid() not null,
 add column actor_id uuid references auth.users(id) on delete set null,
 add column performed_at timestamptz, add column exercises integer[];
create index abby_days_actor_idx on public.abby_training_days(actor_id);
create function private.abby_stamp() returns trigger language plpgsql set search_path='' as $$
begin
 new.updated_at=clock_timestamp();
 if tg_op='UPDATE' and new.revision=old.revision then new.revision=gen_random_uuid();end if;
 if tg_table_name='abby_training_days' then
   new.actor_id=auth.uid();
   if not new.completed then new.performed_at=null;new.exercises=null;
   elsif new.performed_at is null then new.performed_at=now();end if;
 end if;
 return new;
end $$;
create trigger stamp_day before insert or update on public.abby_training_days for each row execute function private.abby_stamp();
create trigger stamp_plan before insert or update on public.abby_settings for each row execute function private.abby_stamp();

-- One transaction per plan. Retry IDs make lost responses harmless.
create function public.abby_sync(p_owner uuid,p_default date,p_changes jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare item jsonb; k text; failures text[]:='{}'; plan public.abby_settings; current_day public.abby_training_days;
begin
 if auth.uid() is null or not private.abby_can_access_owner(p_owner) then raise exception 'Kein Zugriff';end if;
 insert into public.abby_settings(user_id,start_date) values(p_owner,p_default) on conflict do nothing;
 select * into strict plan from public.abby_settings where user_id=p_owner for update;
 for k,item in select * from jsonb_each(p_changes) loop
   if k='start' then
     if plan.revision=(item->>'id')::uuid or plan.start_date=(item->>'value')::date then continue;end if;
     if plan.revision is distinct from (item->>'base')::uuid then failures=array_append(failures,k);continue;end if;
     update public.abby_settings set revision=(item->>'id')::uuid,start_date=(item->>'value')::date where user_id=p_owner returning * into plan;
   elsif k like 'event:%' then
     insert into public.abby_exercise_events(id,actor_id,group_owner_id,exercise_id,training_date,performed_at)
     values((item->>'id')::uuid,auth.uid(),p_owner,(item->>'value')::int,(item->>'date')::date,(item->>'time')::timestamptz) on conflict do nothing;
   else
     select * into current_day from public.abby_training_days where user_id=p_owner and training_date=k::date for update;
     if current_day.revision=(item->>'id')::uuid then continue;end if;
     if current_day.revision is distinct from (item->>'base')::uuid then
       if current_day.completed is distinct from (item->>'value')::boolean then failures=array_append(failures,k);end if;
       continue;
     end if;
     insert into public.abby_training_days(user_id,training_date,completed,revision,performed_at,exercises)
     values(p_owner,k::date,(item->>'value')::boolean,(item->>'id')::uuid,(item->>'time')::timestamptz,array(select jsonb_array_elements_text(item->'ids')::int))
     on conflict(user_id,training_date) do update set completed=excluded.completed,revision=excluded.revision,performed_at=excluded.performed_at,exercises=excluded.exercises;
   end if;
 end loop;
 return jsonb_build_object('plan',plan,'conflicts',failures,
 'days',coalesce((select jsonb_object_agg(training_date,d) from public.abby_training_days d where user_id=p_owner),'{}'),
 'members',coalesce((select jsonb_agg(m) from public.abby_group_members m where group_owner_id=p_owner),'[]'),
 'events',coalesce((select jsonb_agg(e order by performed_at desc) from public.abby_exercise_events e where group_owner_id=p_owner),'[]'));
end $$;
revoke all on function public.abby_sync(uuid,date,jsonb) from public,anon;
grant execute on function public.abby_sync(uuid,date,jsonb) to authenticated;
grant insert(id,performed_at) on public.abby_exercise_events to authenticated;
alter table public.abby_training_days add column imported boolean not null default false;
create or replace function private.abby_stamp() returns trigger language plpgsql set search_path='' as $$
begin
 new.updated_at=clock_timestamp();
 if tg_op='UPDATE' and new.revision=old.revision then new.revision=gen_random_uuid();end if;
 if tg_table_name='abby_training_days' then
   new.actor_id=auth.uid();
   new.imported=coalesce(new.performed_at='-infinity'::timestamptz,false);
   if new.imported or not new.completed then new.performed_at=null;new.exercises=null;
   elsif new.performed_at is null then new.performed_at=now();end if;
 end if;
 return new;
end $$;
create extension if not exists pg_cron;
create extension if not exists pg_net;
create table public.abby_push_config(
 id int primary key check(id=1), token uuid default gen_random_uuid() not null, keys jsonb, public_key text
);
alter table public.abby_push_config enable row level security;
revoke all on public.abby_push_config from public,anon,authenticated;
grant select,update on public.abby_push_config to service_role;
grant select(public_key) on public.abby_push_config to authenticated;
create policy read_key on public.abby_push_config for select to authenticated using(true);
insert into public.abby_push_config(id) values(1);
create table public.abby_reminders(
 endpoint text primary key check(length(endpoint)<2000), user_id uuid not null references auth.users(id) on delete cascade,
 times text[] not null check(cardinality(times) between 1 and 2),
 sent text
);
create index abby_reminder_user on public.abby_reminders(user_id);
alter table public.abby_reminders enable row level security;
revoke all on public.abby_reminders from public,anon,authenticated;
grant select,delete,insert(endpoint,user_id,times),update(endpoint,user_id,times) on public.abby_reminders to authenticated;
grant select,update,delete on public.abby_reminders to service_role;
create policy own_device on public.abby_reminders to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create function public.abby_due() returns table(endpoint text,slot text)
language sql security definer set search_path='' as $$
 with t as (select now() at time zone 'Europe/Berlin' as d)
 select r.endpoint,to_char(d,'YYYY-MM-DD HH24:MI')
 from public.abby_reminders r cross join t
 left join public.abby_group_members g on g.member_id=r.user_id
 join public.abby_settings s on s.user_id=coalesce(g.group_owner_id,r.user_id)
 where d::date>=s.start_date and (d::date-s.start_date)%7 in (0,2,4)
 and to_char(d,'HH24:MI')=any(r.times) and r.sent is distinct from to_char(d,'YYYY-MM-DD HH24:MI')
 and not exists(select from public.abby_training_days a where a.user_id=s.user_id and a.training_date=d::date and a.completed)
$$;
revoke all on function public.abby_due() from public,anon,authenticated;
grant execute on function public.abby_due() to service_role;
create function private.abby_dispatch() returns bigint language sql security definer set search_path='' as $$
 select net.http_post(url:='https://cvlcrsnbwsoywdcwipti.supabase.co/functions/v1/abby-reminders',
 headers:=jsonb_build_object('x-abby-token',token),body:='{}'::jsonb,timeout_milliseconds:=15000)
 from public.abby_push_config where keys is null or exists(select from public.abby_due())
$$;
revoke all on function private.abby_dispatch() from public,anon,authenticated;
select cron.schedule('abby-reminders','* * * * *','select private.abby_dispatch()');
select private.abby_dispatch();
create or replace function public.abby_sync(p_owner uuid,p_default date,p_changes jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare item jsonb; k text; failures text[]:='{}'; plan public.abby_settings; current_day public.abby_training_days;
begin
 if auth.uid() is null or not private.abby_can_access_owner(p_owner) then raise exception 'Kein Zugriff';end if;
 insert into public.abby_settings(user_id,start_date) values(p_owner,p_default) on conflict do nothing;
 select * into strict plan from public.abby_settings where user_id=p_owner for update;
 for k,item in select * from jsonb_each(p_changes) loop
   if k='start' then
     if plan.revision=(item->>'id')::uuid or plan.start_date=(item->>'value')::date then continue;end if;
     if plan.revision is distinct from (item->>'base')::uuid then failures=array_append(failures,k);continue;end if;
     update public.abby_settings set revision=(item->>'id')::uuid,start_date=(item->>'value')::date where user_id=p_owner returning * into plan;
   elsif k like 'event:%' then
     insert into public.abby_exercise_events(id,actor_id,group_owner_id,exercise_id,training_date,performed_at)
     values((item->>'id')::uuid,auth.uid(),p_owner,(item->>'value')::int,(item->>'date')::date,(item->>'time')::timestamptz) on conflict do nothing;
   else
     select * into current_day from public.abby_training_days where user_id=p_owner and training_date=k::date for update;
     if current_day.revision=(item->>'id')::uuid then continue;end if;
     if current_day.revision is distinct from (item->>'base')::uuid then
       if current_day.completed is distinct from (item->>'value')::boolean then failures=array_append(failures,k);end if;
       continue;
     end if;
     insert into public.abby_training_days(user_id,training_date,completed,revision,performed_at,exercises)
     values(p_owner,k::date,(item->>'value')::boolean,(item->>'id')::uuid,(item->>'time')::timestamptz,array(select jsonb_array_elements_text(item->'ids')::int))
     on conflict(user_id,training_date) do update set completed=excluded.completed,revision=excluded.revision,performed_at=case when excluded.imported then '-infinity'::timestamptz else excluded.performed_at end,exercises=excluded.exercises;
   end if;
 end loop;
 return jsonb_build_object('plan',plan,'conflicts',failures,
 'days',coalesce((select jsonb_object_agg(training_date,d) from public.abby_training_days d where user_id=p_owner),'{}'),
 'members',coalesce((select jsonb_agg(m) from public.abby_group_members m where group_owner_id=p_owner),'[]'),
 'events',coalesce((select jsonb_agg(e order by performed_at desc) from public.abby_exercise_events e where group_owner_id=p_owner),'[]'));
end $$;
revoke all on function public.abby_sync(uuid,date,jsonb) from public,anon;
grant execute on function public.abby_sync(uuid,date,jsonb) to authenticated;
