-- v7 (run once in Supabase > SQL Editor; safe to re-run). Needs supabase-mosaed-complete.sql already applied.
-- A manager/assistant leaves a clinic. Owners cannot leave. Nothing is deleted.
create or replace function public.leave_org(p_org uuid, p_unlink boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me org_members; o record;
begin
  if auth.uid() is null then raise exception 'not allowed'; end if;
  select * into me from org_members where org_id = p_org and user_id = auth.uid();
  if not found then raise exception 'not_member'; end if;
  if me.role = 'owner' then raise exception 'owner_cannot_leave'; end if;
  delete from org_members where org_id = p_org and user_id = auth.uid();
  if coalesce(p_unlink,false) then
    update employees set user_id = null, view_enabled = false where org_id = p_org and user_id = auth.uid();
  end if;
  insert into team_log(org_id,actor,target,action,detail)
    values (p_org,auth.uid(),auth.uid(),'leave',jsonb_build_object('unlink',coalesce(p_unlink,false)));
  for o in select user_id from org_members where org_id = p_org and role = 'owner' loop
    perform notify_user(o.user_id, p_org, 'team', 'غادر أحد أعضاء الإدارة',
      coalesce((select full_name from profiles where user_id = auth.uid()),'عضو') || ' غادر فريق الإدارة بنفسه', null);
  end loop;
  return jsonb_build_object('ok',true);
end $$;
revoke all on function public.leave_org(uuid,boolean) from public, anon;
grant execute on function public.leave_org(uuid,boolean) to authenticated;
