"""Kiểm tra tự động cho Sổ của Mai.

Chạy:  python kiem-tra/kiem-tra.py
Cần:   pip install playwright && python -m playwright install chromium

Trang được mở trong trình duyệt thật (Chromium), cỡ máy tính và cỡ điện thoại.
Dữ liệu máy chủ Supabase được thay bằng một cuốn sổ mẫu ngay trong file này, nên bài kiểm tra
không đọc và không ghi gì lên sổ thật. Lỗi nào cũng in ra rồi thoát với mã 1, để GitHub dừng việc đăng trang.
"""
import functools
import http.server
import json
import os
import re
import sys
import threading
import traceback

from playwright.sync_api import sync_playwright

GOC = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))

ABOUT_THU = {"src": "images/og.jpg", "alt": "", "cap": "chú thích thử", "text": "Lời giới thiệu để kiểm tra"}
SO_MAU = {
    "data": {
        "pages": 2,
        "items": [
            {"id": "i1", "page": 0, "kind": "photo", "type": "anh", "src": "images/hoa-len.png", "caption": "hướng dương cho cây đàn cũ",
             "tape": "sun", "x": 0, "y": 14, "w": 370, "rot": -3, "z": 1, "post": "p1"},
            {"id": "i2", "page": 0, "kind": "note", "type": "viet", "color": "y", "label": "mới nhất", "text": "ghi chú thử",
             "date": "02.12", "x": 400, "y": 40, "w": 215, "rot": 2, "z": 2, "post": "p1"},
            {"id": "u1", "page": 0, "kind": "photo", "type": "anh", "src": "images/og.jpg", "caption": "", "alt": "",
             "tape": "sky", "x": 420, "y": 420, "w": 260, "rot": 2, "z": 3},
            {"id": "u2", "page": 1, "kind": "photo", "type": "ve", "src": "images/og.jpg", "caption": "tranh trang hai",
             "tape": "leaf", "x": 100, "y": 100, "w": 260, "rot": -2, "z": 4},
        ],
        "about": ABOUT_THU,
    },
    "updated_at": "2026-12-14T00:00:00+00:00",
}

MAY_TINH = dict(viewport={"width": 1440, "height": 860})
DIEN_THOAI = dict(viewport={"width": 390, "height": 760}, is_mobile=True, has_touch=True, device_scale_factor=3)

# hộp hỏi cố ý bỏ qua cú bấm trong 450ms đầu (điện thoại hay gửi thừa một cú bấm khi vừa mở): chờ qua rồi mới bấm nút
HOP_HOI = 550

ket_qua = []


def bai(ten):
    """Đánh dấu một bài kiểm tra: lỗi trong bài được ghi lại, các bài sau vẫn chạy."""
    def boc(fn):
        @functools.wraps(fn)
        def chay(*a, **k):
            try:
                fn(*a, **k)
                ket_qua.append((ten, None))
                print(f"  ✓ {ten}")
            except Exception as e:  # noqa: BLE001
                ket_qua.append((ten, e))
                print(f"  ✗ {ten}: {e}")
                if not isinstance(e, AssertionError):
                    traceback.print_exc()
        return chay
    return boc


def mo_may_chu():
    class Im(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Im, directory=GOC)
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, f"http://127.0.0.1:{s.server_address[1]}/"


class Trang:
    """Một tab trình duyệt đã mở sổ, với máy chủ Supabase giả."""

    def __init__(self, trinh, url, co, mat_mang=False):
        self.ctx = trinh.new_context(**co)
        self.pg = self.ctx.new_page()
        self.loi, self.ghi, self.hong = [], [], []
        self.pg.on("pageerror", lambda e: self.loi.append(str(e)))
        self.pg.on("console", lambda m: m.type == "error" and self.loi.append("console: " + m.text))
        self.pg.on("response", lambda r: r.url.startswith(url) and r.status >= 400 and self.hong.append(f"{r.status} {r.url}"))

        def supabase(route):
            rq = route.request
            if mat_mang:
                return route.abort()
            if rq.method != "GET":
                self.ghi.append(rq.method + " " + rq.url)
                return route.fulfill(status=401, json={"message": "kiểm tra: không ghi"})
            if "/rest/v1/sotay" in rq.url:
                return route.fulfill(status=200, json=SO_MAU, headers={"content-range": "0-0/1"})
            return route.fulfill(status=200, json=[])
        self.pg.route("https://ddeqwtgydwktdxlxrpwi.supabase.co/**", supabase)
        self.pg.goto(url, wait_until="load")
        if mat_mang:
            self.pg.wait_for_timeout(6800)  # trang tự hiện sổ mẫu sau 6 giây
        else:
            self.pg.wait_for_function("document.querySelectorAll('.item').length>0", timeout=15000)
        self.pg.wait_for_timeout(500)

    def js(self, code):
        return self.pg.evaluate(code)

    def vuot(self, tu, den):
        """Vuốt ngang bằng chạm thật (không dùng chuột: chuột giả làm chạm hay bị huỷ giữa chừng)."""
        cdp = self.ctx.new_cdp_session(self.pg)
        b = self.pg.locator(".sheet.show .board").bounding_box()
        y = b["y"] + 120
        cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": tu, "y": y}]})
        for i in range(1, 6):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": tu + (den - tu) * i / 5, "y": y}]})
            self.pg.wait_for_timeout(16)
        cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
        self.pg.wait_for_timeout(300)

    def khong_loi(self):
        assert not self.loi, "trang báo lỗi: " + " | ".join(self.loi[:3])
        assert not self.hong, "thiếu file: " + " | ".join(self.hong[:3])
        assert not self.ghi, "trang định ghi lên máy chủ khi chưa đăng nhập: " + " | ".join(self.ghi[:3])

    def dong(self):
        self.ctx.close()


@bai("index.html nạp đủ file js, đúng thứ tự, khoi-dong.js cuối cùng")
def kiem_tra_file():
    html = open(os.path.join(GOC, "index.html"), encoding="utf-8").read()
    the = re.findall(r'<script src="js/([^"?]+)', html)
    co = sorted(f for f in os.listdir(os.path.join(GOC, "js")) if f.endswith(".js"))
    assert sorted(the) == co, f"index.html nạp {sorted(the)} nhưng thư mục js có {co}"
    assert len(set(the)) == len(the), "có file js bị nạp hai lần"
    assert the[0] == "du-lieu.js" and the[-1] == "khoi-dong.js", f"thứ tự sai: {the}"
    for m in re.findall(r'(?:src|href)="((?:css|js|images)/[^"?]+)', html):
        assert os.path.exists(os.path.join(GOC, m)), f"index.html trỏ tới file không có: {m}"


def kiem_tra_so(t, ten_may):
    @bai(f"{ten_may}: mở sổ, đủ món, không lỗi")
    def mo():
        assert t.js("document.title") == "Sổ của Mai"
        so_mon = t.js("state.items.length")
        assert so_mon == 4, f"state có {so_mon} món"
        assert t.js("document.querySelectorAll('.item').length") == 4
        assert t.js("sheets.length") == 2, "phải có 2 trang"
        t.khong_loi()
    mo()

    @bai(f"{ten_may}: ảnh có mô tả (alt) đúng thứ tự ưu tiên")
    def mo_ta():
        alts = t.js("[...document.querySelectorAll('.item.photo img')].map(i=>i.alt)")
        assert alts == ["hướng dương cho cây đàn cũ", "Ảnh", "tranh trang hai"], alts

    mo_ta()

    @bai(f"{ten_may}: ảnh + lời giới thiệu cuối trang lấy từ dữ liệu")
    def gioi_thieu():
        assert t.js("document.getElementById('ab-text').textContent") == ABOUT_THU["text"]
        assert t.js("document.getElementById('ab-cap').textContent") == ABOUT_THU["cap"]
        assert t.js("document.getElementById('ab-img').getAttribute('src')") == "images/og.jpg"
        assert t.js("document.getElementById('ab-img').alt") == ABOUT_THU["cap"]
        assert not t.pg.is_visible("#ab-pic"), "nút đổi ảnh hiện khi chưa sửa"
    gioi_thieu()

    @bai(f"{ten_may}: bấm món mở bài viết, đóng lại được")
    def doc_bai():
        t.pg.locator(".item.note").first.click()
        t.pg.wait_for_timeout(400)
        assert t.js("document.getElementById('reader').classList.contains('open')"), "khung đọc bài không mở"
        assert "hướng dương" in t.js("document.querySelector('#reader h2').textContent")
        t.pg.keyboard.press("Escape")
        t.pg.wait_for_timeout(300)
        assert not t.js("document.getElementById('reader').classList.contains('open')"), "Esc không đóng khung đọc"
    doc_bai()


@bai("máy tính: nút sang trang chạy, trang cuối không đi tiếp")
def sang_trang_may_tinh(t):
    t.js("go(1)")
    assert t.js("idx") == 1
    t.js("go(5)")
    assert t.js("idx") == 1, "đi quá trang cuối"
    t.js("go(0)")
    assert t.js("idx") == 0


@bai("điện thoại: vừa màn hình, không cuộn được")
def khong_cuon(t):
    assert t.js("document.documentElement.classList.contains('fit')"), "thiếu lớp fit"
    t.js("scrollTo(0,500)")
    t.pg.wait_for_timeout(200)
    assert t.js("scrollY") == 0, "trang vẫn cuộn xuống được"
    w = t.js("document.querySelector('.scene').getBoundingClientRect().width")
    assert w <= 391, f"cuốn sổ rộng hơn màn hình ({w}px)"


@bai("điện thoại: vuốt trái / phải sang trang")
def vuot(t):
    t.vuot(320, 80)
    assert t.js("idx") == 1, "vuốt trái không sang trang sau"
    t.vuot(80, 320)
    assert t.js("idx") == 0, "vuốt phải không về trang trước"


@bai("điện thoại: đang phóng to thì giữ bố cục và không sang trang khi kéo")
def phong_to(t):
    truoc = t.js("lastLay")
    t.js("window.__z=2.5;Object.defineProperty(visualViewport,'scale',{configurable:true,get:()=>window.__z});"
         "visualViewport.dispatchEvent(new Event('resize'))")
    t.pg.wait_for_timeout(150)
    assert t.js("document.documentElement.classList.contains('vzoom')"), "không nhận ra đang phóng to"
    t.js("dispatchEvent(new Event('resize'))")
    assert t.js("lastLay") == truoc, "bố cục bị tính lại khi đang phóng to"
    t.vuot(320, 80)
    assert t.js("idx") == 0, "đang phóng to mà kéo lại sang trang"
    t.js("window.__z=1;visualViewport.dispatchEvent(new Event('resize'))")
    t.pg.wait_for_timeout(150)
    assert not t.js("document.documentElement.classList.contains('vzoom')")
    t.vuot(320, 80)
    assert t.js("idx") == 1, "thu nhỏ về rồi vẫn không vuốt sang trang được"
    t.js("go(0)")


@bai("chế độ sửa: mô tả ảnh, sửa lời giới thiệu, hộp hỏi xoá")
def che_do_sua(t):
    t.js("window.__luu=0; window.flush=async()=>{window.__luu++}; setEditing(true)")
    assert t.pg.is_visible("#ab-pic"), "không thấy nút đổi ảnh giới thiệu"
    # mô tả ảnh của một món
    t.pg.locator(".item.photo").nth(1).click()
    t.pg.locator(".item.photo.sel .h-alt").click()
    t.pg.wait_for_selector("#ask-in", state="visible")
    t.pg.fill("#ask-in", "Bức ảnh thử")
    t.pg.keyboard.press("Enter")
    t.pg.wait_for_timeout(200)
    assert t.js("find('u1').alt") == "Bức ảnh thử"
    assert t.js("document.querySelectorAll('.item.photo img')[1].alt") == "Bức ảnh thử"
    # hộp hỏi xoá: không có ô nhập, bấm Thôi thì giữ món
    t.pg.locator(".item.photo.sel .h-del").click()
    t.pg.wait_for_timeout(HOP_HOI)
    assert not t.pg.is_visible("#ask-in"), "hộp hỏi xoá lại hiện ô nhập chữ"
    t.pg.click("#ask-no")
    t.pg.wait_for_timeout(200)
    assert t.js("state.items.length") == 4, "bấm Thôi mà món vẫn bị xoá"
    # sửa lời giới thiệu
    t.pg.click("#ab-text")
    t.pg.keyboard.press("End")
    t.pg.keyboard.type(" thêm")
    t.pg.wait_for_timeout(200)
    assert t.js("state.about.text") == ABOUT_THU["text"] + " thêm", t.js("state.about.text")
    # mô tả ảnh giới thiệu
    t.pg.click("#ab-alt")
    t.pg.wait_for_selector("#ask-in", state="visible")
    t.pg.fill("#ask-in", "Ảnh giới thiệu")
    t.pg.wait_for_timeout(HOP_HOI)
    t.pg.click("#ask-yes")
    t.pg.wait_for_timeout(200)
    assert t.js("state.about.alt") == "Ảnh giới thiệu"
    assert t.js("document.getElementById('ab-img').alt") == "Ảnh giới thiệu"
    t.js("setEditing(false)")
    t.pg.wait_for_timeout(900)
    assert t.js("window.__luu") >= 1, "thoát sửa mà không lưu"
    assert not t.pg.is_visible("#ab-pic")
    assert t.js("document.getElementById('ab-text').contentEditable") == "false"


@bai("gộp khi sửa trên 2 máy (merge3)")
def gop(t):
    r = t.js("""(()=>{
      const A={id:'a',x:1}, B={id:'b',x:1}, ab={text:'cũ'};
      const base={pages:1,items:[A,B],about:ab};
      const out=[];
      // máy này sửa a, máy kia sửa b -> giữ cả hai
      let m=merge3(base,{pages:1,items:[{id:'a',x:2},B],about:ab},{pages:1,items:[A,{id:'b',x:3}],about:ab});
      out.push(JSON.stringify(m.items)==JSON.stringify([{id:'a',x:2},{id:'b',x:3}]));
      // máy kia xoá b, máy này không đụng -> b mất
      m=merge3(base,{pages:1,items:[A,B]},{pages:1,items:[A]}); out.push(m.items.length===1);
      // lời giới thiệu: máy này không sửa -> theo máy kia; máy này sửa -> giữ của máy này
      m=merge3(base,{pages:1,items:[A,B],about:ab},{pages:1,items:[A,B],about:{text:'máy kia'}}); out.push(m.about.text==='máy kia');
      m=merge3(base,{pages:1,items:[A,B],about:{text:'máy này'}},{pages:1,items:[A,B],about:{text:'máy kia'}}); out.push(m.about.text==='máy này');
      // số trang lấy nhiều hơn
      m=merge3(base,{pages:3,items:[]},{pages:2,items:[]}); out.push(m.pages===3);
      return out})()""")
    assert all(r), f"kết quả gộp sai: {r}"


@bai("mất mạng: sau 6 giây hiện sổ mẫu, không cho sửa")
def mat_mang(trinh, url):
    t = Trang(trinh, url, DIEN_THOAI, mat_mang=True)
    try:
        assert t.js("document.querySelectorAll('.item').length") == 2, "không hiện sổ mẫu"
        assert t.js("loadOk") is False
        assert t.js("document.getElementById('ab-text').textContent").startswith("Xin chào!")
        assert not t.ghi
    finally:
        t.dong()


def main():
    print(f"Kiểm tra {GOC}")
    may, url = mo_may_chu()
    kiem_tra_file()
    with sync_playwright() as p:
        trinh = p.chromium.launch()
        for ten, co in (("máy tính", MAY_TINH), ("điện thoại", DIEN_THOAI)):
            t = Trang(trinh, url, co)
            kiem_tra_so(t, ten)
            if ten == "máy tính":
                sang_trang_may_tinh(t)
                gop(t)
            else:
                khong_cuon(t)
                vuot(t)
                phong_to(t)
                che_do_sua(t)

            @bai(f"{ten}: không có lỗi nào trong suốt bài kiểm tra")
            def cuoi():
                t.khong_loi()
            cuoi()
            t.dong()
        mat_mang(trinh, url)
        trinh.close()
    may.shutdown()
    hong = [k for k in ket_qua if k[1]]
    print(f"\n{len(ket_qua) - len(hong)}/{len(ket_qua)} bài đạt")
    sys.exit(1 if hong else 0)


if __name__ == "__main__":
    main()
