-- Mosaed: سياسة تخزين ملفات الموظفين على البكت الخاص private-files
-- المسار: empfiles/<org_id>/<emp_id>/<file_id>.<ext>
-- الشرط: أي عضو في المنشأة (org_members) يقدر يقرأ ويكتب ملفات منشأته بس.
-- ملاحظة: لو org_members.org_id نوعه text مش uuid، شيل ::text من المقارنة.

drop policy if exists "empfiles_select" on storage.objects;
drop policy if exists "empfiles_insert" on storage.objects;
drop policy if exists "empfiles_update" on storage.objects;
drop policy if exists "empfiles_delete" on storage.objects;

create policy "empfiles_select" on storage.objects
for select to authenticated
using (
  bucket_id = 'private-files'
  and (storage.foldername(name))[1] = 'empfiles'
  and exists (
    select 1 from public.org_members m
    where m.user_id = auth.uid()
      and m.org_id::text = (storage.foldername(name))[2]
  )
);

create policy "empfiles_insert" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'private-files'
  and (storage.foldername(name))[1] = 'empfiles'
  and exists (
    select 1 from public.org_members m
    where m.user_id = auth.uid()
      and m.org_id::text = (storage.foldername(name))[2]
  )
);

create policy "empfiles_update" on storage.objects
for update to authenticated
using (
  bucket_id = 'private-files'
  and (storage.foldername(name))[1] = 'empfiles'
  and exists (
    select 1 from public.org_members m
    where m.user_id = auth.uid()
      and m.org_id::text = (storage.foldername(name))[2]
  )
)
with check (
  bucket_id = 'private-files'
  and (storage.foldername(name))[1] = 'empfiles'
  and exists (
    select 1 from public.org_members m
    where m.user_id = auth.uid()
      and m.org_id::text = (storage.foldername(name))[2]
  )
);

create policy "empfiles_delete" on storage.objects
for delete to authenticated
using (
  bucket_id = 'private-files'
  and (storage.foldername(name))[1] = 'empfiles'
  and exists (
    select 1 from public.org_members m
    where m.user_id = auth.uid()
      and m.org_id::text = (storage.foldername(name))[2]
      and m.role in ('owner','admin')
  )
);
