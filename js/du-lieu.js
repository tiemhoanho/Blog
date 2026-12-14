/* Sổ của Mai — Dữ liệu mẫu và hằng số: ảnh hoa len, chữ ký, bài viết mẫu, cuốn sổ mặc định, kích thước tờ giấy */
// ảnh hoa len dùng cho món mẫu và polaroid ký tên.
// Dữ liệu trên máy chủ (và bản sao lưu / bản cũ) vẫn ghi "images/hoa-len.png": giữ cách đổi tên này dù file .png đã bỏ
const HOA="images/hoa-len.jpg";
const SIGNED={}; // link tạm cho ảnh trong sổ bí mật
const srcOf=s=>s==="images/hoa-len.png"?HOA:(SIGNED[s]||s);
document.querySelectorAll("img[data-hoa]").forEach(i=>i.src=HOA);

// Chữ ký trên bàn — đổi tên ở đây (và đổi cả chữ sau "text=" ở dòng phông Great Vibes trong index.html)
const CHU_KY = "Oomaichua";
document.getElementById("chu-ky").textContent = CHU_KY;

// Bài viết đầy đủ của món mẫu "hướng dương" (món này đang có trên sổ thật, trỏ tới bài p1)
const posts={
 p1:{t:"Em móc một bông hướng dương cho cây đàn không ai chơi",d:"02.12.2026",
   b:["Cây đàn dựng ở góc phòng lâu lắm rồi. Tối nay đèn vàng hắt bóng lên tường, em cài lên đó bông hướng dương với mấy nhánh lá móc len hôm trước.","Điều em thích nhất là cái bóng in trên tường — như một khu vườn nhỏ mọc ra từ cây đàn."]}
};

// Cuốn sổ mặc định: chỉ hiện khi máy chủ chưa có gì hoặc mạng chậm quá 6 giây
// page = số trang (0 là trang đầu), x, y, w tính bằng px trên trang giấy thiết kế (rộng 848px), rot = độ nghiêng
const DEFAULT_STATE={pages:2,items:[
 {id:"i1",page:0,kind:"photo",type:"anh",src:"images/hoa-len.png",caption:"hướng dương cho cây đàn cũ",alt:"Hoa hướng dương móc len cài trên đầu đàn guitar",tape:"sun",x:0,y:14,w:370,rot:-3,z:1,post:"p1"},
 {id:"i2",page:0,kind:"note",type:"viet",color:"y",label:"mới nhất",text:"Tối nay em cài bông hướng dương móc len lên cây đàn không ai chơi. Cái bóng trên tường đẹp hơn em tưởng…",date:"02.12 — đọc tiếp →",x:400,y:40,w:215,rot:2,z:2,post:"p1"}
]};

// Ảnh và lời giới thiệu ở cuối trang đầu (sửa được khi bấm bút chì; bản đã sửa lưu trong state.about)
const ABOUT_MAC={src:"images/hoa-len.png",alt:"Hoa hướng dương móc len cài trên đầu đàn guitar",cap:"em ✿",
  text:"Xin chào! Em thích vẽ, móc len và chụp mấy thứ nhỏ xíu quanh mình. Cuốn sổ này là chỗ em dán hết mọi thứ vào — lộn xộn một chút nhưng là của em."};

const PAGE_W=1000, PAGE_H=1800, BOARD_W=848;
