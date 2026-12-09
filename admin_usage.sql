-- لوحة مدير النظام: أرقام نشاط المنشآت
-- التعريف: المنشأة شغالة الآن لو فيه عضو منها آخر ظهور له خلال آخر 10 دقايق.
-- الرقم 10 في مكان واحد هنا (default في الدالة) وفي مكان واحد في app.js (USAGE_MIN).

-- 1) إشارة نشاط لكل عضو (آمنة لو العمود موجود)
alter table public.org_members add column if not exists last_seen_at timestamptz;

-- 2) العميل بيناديها مرة كل فتحة/كل 5 دقايق
create or replace function public.touch_member(p_org uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.org_members set last_seen_at = now()
  where org_id = p_org and user_id = auth.uid();
$$;

grant execute on function public.touch_member(uuid) to authenticated;

-- 3) الأرقام اللي بتقراها الكروت (منفصلة تمامًا عن admin_stats)
create or replace function public.admin_usage(p_minutes int default 10)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  act int := coalesce(nullif(p_minutes,0),10);
  win timestamptz := now() - (act || ' minutes')::interval;
  res jsonb;
begin
  if not public.is_platform_admin() then
    raise exception 'not allowed';
  end if;

  with o as (select distinct org_id as id from public.org_members),
       m as (select org_id, user_id, role, suspended, last_seen_at from public.org_members)
  select jsonb_build_object(
    'minutes', act,
    'active_orgs', (select count(*) from o where exists (select 1 from m where m.org_id = o.id and m.last_seen_at > win)),
    'idle_orgs',   (select count(*) from o where not exists (select 1 from m where m.org_id = o.id and m.last_seen_at > win)),
    'managers',    (select count(distinct user_id) from m where role = 'manager'   and coalesce(suspended,false) = false and last_seen_at > win),
    'assistants',  (select count(distinct user_id) from m where role = 'assistant' and coalesce(suspended,false) = false and last_seen_at > win)
  ) into res;

  return res;
end $$;

grant execute on function public.admin_usage(int) to authenticated;
