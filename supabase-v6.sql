-- v6 (run once in Supabase > SQL Editor; safe to re-run). Needs the main supabase-mosaed-complete.sql already applied.

-- 1) Edit my own display name
create or replace function public.set_my_name(p_name text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not allowed'; end if;
  p_name := btrim(p_name);
  if length(p_name) < 3 or length(p_name) > 80 then raise exception 'bad_name'; end if;
  update profiles set full_name = p_name where user_id = auth.uid();
  if not found then raise exception 'no profile'; end if;
end $$;
revoke all on function public.set_my_name(text) from public, anon;
grant execute on function public.set_my_name(text) to authenticated;

-- 2) Owner adds an assistant by the person's exact registered email (no user listing)
create or replace function public.team_add_by_email(p_org uuid, p_email text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid; nm text; ex org_members;
begin
  if not is_org_owner(p_org) or not org_active(p_org) then raise exception 'not allowed'; end if;
  p_email := lower(btrim(coalesce(p_email,'')));
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then return jsonb_build_object('status','bad_email'); end if;
  select id into uid from auth.users where lower(email) = p_email limit 1;
  if uid is null then return jsonb_build_object('status','not_found'); end if;
  if uid = auth.uid() then return jsonb_build_object('status','self'); end if;
  select * into ex from org_members where org_id = p_org and user_id = uid;
  if found then return jsonb_build_object('status','already','role',ex.role); end if;
  insert into org_members(org_id,user_id,role,perms) values (p_org,uid,'assistant','{}'::jsonb);
  insert into team_log(org_id,actor,target,action,detail) values (p_org,auth.uid(),uid,'add','{"by":"email"}'::jsonb);
  perform notify_user(uid, p_org, 'team', 'تم تعيينك مساعدا في إدارة المنشأة', 'الصلاحيات المفعّلة: لا شيء حتى الآن', null);
  select coalesce(full_name, p_email) into nm from profiles where user_id = uid;
  return jsonb_build_object('status','added','user_id',uid,'name',coalesce(nm,p_email));
end $$;
revoke all on function public.team_add_by_email(uuid,text) from public, anon;
grant execute on function public.team_add_by_email(uuid,text) to authenticated;
