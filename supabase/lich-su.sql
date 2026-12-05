-- Lịch sử cuốn sổ: dán vào Supabase → SQL Editor → Run (chạy lại nhiều lần cũng không sao).
-- Cần chạy setup.sql trước (đã có bảng sotay, chu_so và hàm la_chu_so).
-- Mỗi lần sổ được lưu, máy chủ tự cất bản CŨ vào bảng sotay_lichsu
-- (tối đa 1 bản mỗi 10 phút cho mỗi cuốn, giữ 40 bản gần nhất). Chỉ chủ sổ xem / thêm được.

create table if not exists public.sotay_lichsu (
  stt      bigserial primary key,
  sotay_id int not null,
  data     jsonb not null,
  saved_at timestamptz not null default now()
);
create index if not exists sotay_lichsu_sotay on public.sotay_lichsu (sotay_id, stt desc);

alter table public.sotay_lichsu enable row level security;
drop policy if exists "chu so xem lich su" on public.sotay_lichsu;
drop policy if exists "chu so them lich su" on public.sotay_lichsu;
create policy "chu so xem lich su" on public.sotay_lichsu for select to authenticated using (public.la_chu_so());
create policy "chu so them lich su" on public.sotay_lichsu for insert to authenticated with check (public.la_chu_so());
grant select, insert on public.sotay_lichsu to authenticated;
grant usage on sequence public.sotay_lichsu_stt_seq to authenticated;

-- cắt bớt: mỗi cuốn chỉ giữ 40 bản mới nhất
create or replace function public.cat_lich_su(p_id int) returns void
language sql security definer set search_path = ''
as $$
  delete from public.sotay_lichsu
  where sotay_id = p_id
    and stt not in (select stt from public.sotay_lichsu where sotay_id = p_id order by stt desc limit 40);
$$;

-- trước mỗi lần sửa dòng sotay: cất bản cũ (nếu 10 phút qua chưa cất bản nào)
create or replace function public.ghi_lich_su() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if old.data is distinct from new.data and not exists (
    select 1 from public.sotay_lichsu where sotay_id = old.id and saved_at > now() - interval '10 minutes'
  ) then
    insert into public.sotay_lichsu (sotay_id, data) values (old.id, old.data);
    perform public.cat_lich_su(old.id);
  end if;
  return new;
end $$;

drop trigger if exists ghi_lich_su on public.sotay;
create trigger ghi_lich_su before update on public.sotay
  for each row execute function public.ghi_lich_su();

-- hàm cắt bớt chỉ để trigger dùng: không cho khách hay tài khoản đăng nhập gọi thẳng qua web
revoke execute on function public.cat_lich_su(int) from public, anon, authenticated;
revoke execute on function public.ghi_lich_su() from public, anon, authenticated;
