-- A single read-only snapshot of the caller's current plan, including membership.
create function public.abby_probe()
returns jsonb language sql stable security invoker set search_path='' as $$
 with me as (select auth.uid() as uid), ctx as (
   select coalesce(m.group_owner_id,me.uid) as owner_id,to_jsonb(m) as member
   from me left join public.abby_group_members m on m.member_id=me.uid
   where me.uid is not null
 )
 select jsonb_build_object('member',ctx.member,'stamp',jsonb_build_array(
   ctx.owner_id,
   (select revision from public.abby_settings where user_id=ctx.owner_id),
   (select jsonb_build_array(count(*),max(updated_at),bit_xor(hashtextextended(revision::text,0))::text)
      from public.abby_training_days where user_id=ctx.owner_id),
   (select jsonb_build_array(count(*),max(recorded_at),bit_xor(hashtextextended(id::text,0))::text)
      from public.abby_exercise_events where group_owner_id=ctx.owner_id),
   (select jsonb_agg(g order by g.member_id) from public.abby_group_members g where g.group_owner_id=ctx.owner_id)
 )) from ctx;
$$;
revoke all on function public.abby_probe() from public,anon,authenticated;
grant execute on function public.abby_probe() to authenticated;
