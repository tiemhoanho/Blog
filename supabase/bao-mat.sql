-- Vá bảo mật 06.12.2026: dán vào Supabase → SQL Editor → Run (chạy lại nhiều lần cũng không sao).
-- Hàm cat_lich_su (xoá bớt lịch sử) đang cho cả khách gọi thẳng qua web. Chỉ trigger của máy chủ cần dùng nó.
revoke execute on function public.cat_lich_su(int) from public, anon, authenticated;
revoke execute on function public.ghi_lich_su() from public, anon, authenticated;
