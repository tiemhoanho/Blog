-- Dán toàn bộ file này vào Supabase → SQL Editor → Run (chạy lại nhiều lần cũng không sao).
-- Ai cũng xem được cuốn sổ; chỉ tài khoản có trong bảng chu_so mới sửa được và tải ảnh lên.

-- 1) Cuốn sổ: một dòng duy nhất (id = 1) chứa toàn bộ trang và các món dán
create table if not exists public.sotay (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2) Danh sách chủ sổ (người được sửa)
create table if not exists public.chu_so (
  user_id uuid primary key references auth.users on delete cascade
);

-- Hỏi "người đang đăng nhập có phải chủ sổ không"
create or replace function public.la_chu_so() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.chu_so where user_id = auth.uid()) $$;

alter table public.sotay  enable row level security;
alter table public.chu_so enable row level security;   -- không có luật nào => không ai đọc/sửa được qua web

drop policy if exists "ai cung xem" on public.sotay;
drop policy if exists "chu so them" on public.sotay;
drop policy if exists "chu so sua"  on public.sotay;
create policy "ai cung xem" on public.sotay for select using (id = 1 or public.la_chu_so()); -- id=2 là sổ bí mật (xem so-bi-mat.sql)
create policy "chu so them" on public.sotay for insert to authenticated with check (public.la_chu_so());
create policy "chu so sua"  on public.sotay for update to authenticated using (public.la_chu_so()) with check (public.la_chu_so());

grant select on public.sotay to anon, authenticated;
grant insert, update on public.sotay to authenticated;
grant execute on function public.la_chu_so() to anon, authenticated;

-- 3) Kho ảnh "anh": ai cũng xem được ảnh, chỉ chủ sổ tải lên / xoá
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('anh', 'anh', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "chu so tai anh" on storage.objects;
drop policy if exists "chu so xoa anh" on storage.objects;
create policy "chu so tai anh" on storage.objects for insert to authenticated
  with check (bucket_id = 'anh' and public.la_chu_so());
create policy "chu so xoa anh" on storage.objects for delete to authenticated
  using (bucket_id = 'anh' and public.la_chu_so());

-- 4) Ghi tên chủ sổ: tạo tài khoản ở Authentication → Users trước,
--    rồi thay email bên dưới bằng email của tài khoản đó và chạy dòng này.
insert into public.chu_so (user_id)
select id from auth.users where email = 'EMAIL_CHU_SO@example.com'
on conflict do nothing;
