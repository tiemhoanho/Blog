# Prompt để tiếp tục làm blog

Dán đoạn dưới đây vào Claude (mở trong thư mục chứa các file này) để làm tiếp:

---

Mình đang làm demo một trang blog cá nhân cho một bạn nữ. Bạn ấy muốn: **kiểu blog, đăng tranh bạn ấy vẽ, đăng ảnh bạn ấy thích, và viết bài trên đó**. Phong cách lấy cảm hứng từ tấm ảnh `images/hoa-len.png` (hoa hướng dương + hoa trắng móc len cài trên đầu đàn guitar, đèn vàng, bóng đổ trên tường, ảnh nhiễu hạt như film).

Các file trong thư mục:
- `phuong-an-1.html` — phương án 1: nền kem sáng, polaroid bài nổi bật, lưới bài kiểu Pinterest, nút lọc (tất cả / tranh em vẽ / ảnh em thích / em viết).
- `phuong-an-2.html` — **PHƯƠNG ÁN ĐÃ CHỌN**: cuốn sổ tay gáy lò xo, giấy kẻ dòng, đặt trên mặt bàn gỗ có ánh đèn vàng; tranh/ảnh dán kiểu polaroid có băng dính washi; bài viết là giấy note màu; tab giấy màu ở mép sổ để lọc; bấm bài mở trang đọc.
- `phuong-an-3.html` — phương án 3: tạp chí nền tối "đèn vàng", ảnh phim kéo ngang.
- `images/hoa-len.png` — ảnh thật duy nhất; các tranh/ảnh khác đang là SVG vẽ tạm, nội dung bài viết là văn mẫu.

Trạng thái hiện tại của **phương án 2** (cập nhật 05.12.2026, lần 3):
- **Tờ giấy cố định 1000 × 1800** (`PAGE_W`, `PAGE_H`). Trang 1 giữ nguyên nội dung như cũ (tiêu đề, nút lọc, 7 món dán, phần "xin chào", "— hết trang —"). Lật trang sẽ ra một tờ giấy khác **cùng kích thước** (mặc định trang 2 để trống cho bạn ấy dán thêm). Mỗi món có thuộc tính `page`. KHÔNG chia nội dung cũ ra nhiều trang.
- **Điện thoại:** cả tờ giấy vừa khít màn hình, không cuộn (`html.fit`, overflow hidden). **Máy tính:** vừa chiều rộng, cuộn dọc bình thường.
- **Sang trang KHÔNG có hiệu ứng lật** (người dùng đã yêu cầu bỏ): vuốt trái/phải là đổi trang ngay (hàm `go()`). Ngoài ra có nút "‹ trang trước / trang sau ›" dưới sổ, góc giấy gấp ở góc dưới phải, phím ← →.
- Trong chế độ chỉnh sửa có thêm nút "+ trang mới". Dữ liệu lưu ở khoá localStorage `sotay-cua-em-v3` dạng `{pages, items}`.
- Điện thoại: bỏ polaroid chữ ký, chữ trên giấy to hơn; dải bàn phía trên thấp lại để tờ giấy nằm cao hơn; chiều cao lấy theo phần màn hình nhìn thấy thật (`visualViewport`).
- Ảnh hoa len được nhúng thẳng vào file (biến `HOA`, JPEG 900px) nên mở riêng file HTML trên điện thoại vẫn thấy ảnh.
- **Tỉ lệ cố định:** cả cảnh (sổ rộng 1000px thiết kế + mặt bàn hai bên) được thu nhỏ theo màn hình bằng `transform: scale` (hàm `layout()`), nên điện thoại thấy trang giấy giống hệt máy tính, chỉ nhỏ hơn.
- **Đồ vật trên bàn** (`.props` trong `.book`):
  - Máy tính: trái = máy ảnh film + polaroid ký tên (ảnh hoa len + chữ ký "Oomaichua", đổi ở biến `CHU_KY`); phải = bút chì + cục tẩy; hoa len trắng ở góc trên phải của sổ.
  - Điện thoại (class `body.mobile`): dải bàn phía trên sổ — máy ảnh bên trái, bút chì + tẩy bên phải; không có polaroid ký tên.
- **Bấm bút chì = chế độ chỉnh sửa:** thêm tranh vẽ / ảnh (chọn file, tự thu nhỏ), thêm giấy nhớ vàng/xanh/hồng, kéo để đặt tự do, nút ⟳ xoay, ⤡ đổi cỡ, × xoá, bấm lần nữa vào chữ để sửa chữ; "khôi phục mẫu" về trang ban đầu; "xong ✓" để thoát.
- Các món trên trang là `state.items` (toạ độ page, x, y, w, rot, z), mẫu ban đầu ở `DEFAULT_STATE`; thay đổi **chỉ lưu trong localStorage của trình duyệt đang dùng** (khoá `sotay-cua-em-v3`) — chưa có máy chủ, người khác mở link sẽ không thấy.
- Đã bỏ: tách trà, kẹp giấy, hộp phim, thanh chọn bố cục A/B/C.
- **Bản web (05.12.2026):** `index.html` (trang chủ) là bản sao của `phuong-an-2.html` để đưa lên mạng: tiêu đề "sổ tay của em", và hộp hỏi/thông báo nằm ngay trong trang thay cho `confirm`/`alert` (trang trên web chặn hai hộp thoại này). Đã đăng tại https://claude.ai/artifact/4dcUqWkHnA525qwvH6B1Xo, hiện chỉ chủ tài khoản xem được, muốn gửi người khác thì bấm Share trên trang đó. Sửa `phuong-an-2.html` xong thì nhớ chép thay đổi sang `index.html` rồi đăng lại.
- **Lưu lên máy chủ (05.12.2026):** `index.html` giờ là bản chính, dùng Supabase (project `ddeqwtgydwktdxlxrpwi`). Ai cũng xem được; bấm bút chì sẽ hiện ô đăng nhập, chỉ tài khoản có trong bảng `chu_so` mới sửa được. Dữ liệu sổ nằm ở bảng `sotay` (dòng id=1), ảnh ở kho `anh`. Lệnh tạo bảng và luật khoá ở `supabase/setup.sql`. `phuong-an-2.html` là bản cũ, chỉ lưu trong trình duyệt. Link Claude (artifact) không gọi được Supabase, nên bản dùng thật là GitHub Pages.
- **Vẽ tay (05.12.2026):** trong chế độ chỉnh sửa có nút "+ vẽ tay" mở bảng trắng (6 màu, 3 cỡ nét, tẩy, hoàn tác, xoá hết). "dán vào sổ" tải tranh lên kho `anh` thành một món tranh vẽ; "lưu về máy" tải file PNG.
- **Sổ bí mật (06.12.2026):** đã đăng nhập thì bấm máy ảnh là mở sổ bí mật (giấy xanh nhạt), không cần bấm bút chì; bấm máy ảnh lần nữa hoặc đăng xuất để về sổ chính. Dữ liệu ở bảng `sotay` dòng id=2, ảnh ở kho riêng tư `bimat` (link tạm 6 giờ). Máy chủ chỉ trả cho chủ sổ, lệnh ở `supabase/so-bi-mat.sql`.
- **Sao lưu (06.12.2026):** khi đang sửa, bấm băng dính "Đang sửa" mở hộp: Xong ✓ / tải bản sao lưu về máy (file .json chứa cả nội dung lẫn ảnh) / mở bản sao lưu từ máy (ảnh đã mất trên mạng thì tự tải lại từ file) / quay lại bản cũ (bảng `sotay_lichsu`, máy chủ tự cất bản cũ mỗi lần lưu, tối đa 1 bản / 10 phút, giữ 40 bản; lệnh ở `supabase/lich-su.sql`). Xoá món hay vẽ tiếp tranh **không còn xoá ảnh trên kho** để bản cũ vẫn thấy ảnh.
- **Dọn mã nguồn (06.12.2026):** trang giờ gồm `index.html` (khung HTML), `css/so.css` (giao diện), `js/so.js` (cách hoạt động); ảnh hoa len mẫu là `images/hoa-len.jpg` thay vì nhúng base64. Đã bỏ `phuong-an-1/2/3.html` và file `index` thừa (vẫn còn trong lịch sử git). Ghi chú cũ phía trên nhắc tới `phuong-an-2.html` là chuyện trước đây.
- **Trang (06.12.2026):** đang sửa thì dưới số trang có nút "‹ dời lên trước" / "dời ra sau ›" (đổi chỗ với trang bên cạnh, đồ trên trang đi theo) và "bỏ trang trống" (chỉ hiện ở trang không còn món nào).
- **Chia sẻ link (06.12.2026):** thẻ og/twitter trong `index.html` dùng `images/og.jpg` (chụp từ trang, 1200×630); biểu tượng tab `images/favicon.svg`, `images/apple-touch-icon.png`. Đổi ảnh xem trước thì thay file og.jpg; Facebook giữ bản cũ một thời gian, dùng công cụ Sharing Debugger để làm mới.
- **Sửa CSS/JS thì tăng số `?v=` ở hai dòng `css/so.css?v=…` và `js/so.js?v=…` trong `index.html`**, để trình duyệt tải bản mới ngay thay vì giữ bản cũ tới 10 phút.

Việc có thể làm tiếp:
1. Thay tranh/ảnh tạm bằng tranh vẽ và ảnh thật của bạn ấy (sẽ gửi file).
2. Đổi tên chữ ký, tên blog, phần giới thiệu, nội dung bài.
3. ~~Lưu lên máy chủ + đăng nhập chủ sổ~~ (đã làm bằng Supabase).

- **Tách mã + mô tả ảnh (14.12.2026):** `js/so.js` đã tách thành 10 file theo chức năng (xem bảng trong HUONG-DAN.md mục 10; thứ tự `<script>` trong index.html phải giữ nguyên, `khoi-dong.js` cuối cùng). Bỏ 3 tranh vẽ tạm (mèo, đồi hướng dương, biển), 5 bài mẫu không dùng và `images/hoa-len.png` (dữ liệu vẫn ghi đường dẫn .png, `srcOf` đổi sang .jpg). Ảnh có thêm trường `alt` (mô tả cho người khiếm thị): nút **i** trên ảnh khi đang sửa, thêm ảnh mới thì tự hỏi; `altOf()` lấy mô tả → chú thích → "Ảnh"/"Tranh vẽ". `ask(câu, {value…})` giờ có kiểu ô nhập chữ. PDF hướng dẫn nút chưa có nút **i**.

- **Mở lại phóng to trên điện thoại (14.12.2026):** bỏ `maximum-scale=1, user-scalable=no`; chụm hai ngón phóng cả trang, chạm đúp không phóng (`touch-action:manipulation`). Đã lưu ý các lỗi cũ khi phóng: (1) **chạy chữ / lệch dòng** — trình duyệt tự phóng chữ (Opera, Chrome Android) bị chặn bằng `text-size-adjust:100%` + `max-height:999999px` cho các khối chữ, đoạn cuối trang dựng nửa cỡ rồi `scale(2)`; (2) **sai bố cục / giật** — đang phóng (`visualViewport.scale>1.01`, lớp `html.vzoom`) thì `layout()` không tính lại, không ép cuộn về đầu, không vuốt sang trang, không kéo-làm-mới; thu nhỏ về mới canh lại; máy cảm ứng bỏ lớp hạt nhiễu và bớt bóng; (3) chụm trên ảnh đang xem / bảng vẽ chỉ phóng ảnh đó; mở bảng vẽ thì tạm khoá phóng trang (`lockZoom`) cho bảng vẽ luôn đúng cỡ.

- **Kiểm tra tự động + tự đăng (14.12.2026):** `kiem-tra/kiem-tra.py` (Playwright, 18 bài, sổ Supabase giả trong file, không ghi gì lên sổ thật). `.github/workflows/dang-trang.yml`: push main → kiểm tra → đạt thì đổi `?v=` theo SHA và đăng lên Pages (Pages phải để Source = GitHub Actions). Hộp hỏi bỏ qua bấm trong 450ms đầu: bài kiểm tra phải chờ (`HOP_HOI`). Vuốt trong bài kiểm tra dùng chạm CDP, không dùng chuột.
- **Ảnh + lời giới thiệu cuối trang đầu sửa được:** lưu ở `state.about` `{src,alt,cap,text}` (mặc định `ABOUT_MAC` trong du-lieu.js), `drawAbout()` trong trang-so.js; merge3 gộp `about` (máy này không sửa thì theo máy kia); sao lưu có ảnh giới thiệu.
- **Tải nhanh hơn:** bỏ phông Lora không dùng; Great Vibes chỉ tải các chữ của tên ký (`text=Oomaichua`); ảnh các món `loading=lazy` (trang 2 trở đi chỉ tải khi mở tới).

Yêu cầu tiếp theo của mình là: …

---

Ghi chú: mở `phuong-an-2.html` bằng trình duyệt để xem (cần mạng để tải font chữ).
