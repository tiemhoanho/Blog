-- Sổ bí mật: dán vào Supabase → SQL Editor → Run (chạy lại nhiều lần cũng không sao).
-- Cần chạy setup.sql trước (đã có bảng sotay, chu_so và hàm la_chu_so).

-- 1) Bảng sotay: dòng id=1 (sổ chính) ai cũng đọc được; các dòng khác (id=2 là sổ bí mật) chỉ chủ sổ đọc được
drop policy if exists "ai cung xem" on public.sotay;
create policy "ai cung xem" on public.sotay for select using (id = 1 or public.la_chu_so());

-- 2) Kho ảnh riêng tư "bimat": không có link công khai, chỉ chủ sổ xem / tải lên / xoá
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bimat', 'bimat', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false;

drop policy if exists "chu so xem anh bi mat" on storage.objects;
drop policy if exists "chu so tai anh bi mat" on storage.objects;
drop policy if exists "chu so xoa anh bi mat" on storage.objects;
create policy "chu so xem anh bi mat" on storage.objects for select to authenticated
  using (bucket_id = 'bimat' and public.la_chu_so());
create policy "chu so tai anh bi mat" on storage.objects for insert to authenticated
  with check (bucket_id = 'bimat' and public.la_chu_so());
create policy "chu so xoa anh bi mat" on storage.objects for delete to authenticated
  using (bucket_id = 'bimat' and public.la_chu_so());
