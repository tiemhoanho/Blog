/* Sổ của Mai — Dữ liệu mẫu và hằng số: ảnh hoa len, chữ ký, bài viết mẫu, cuốn sổ mặc định, kích thước tờ giấy */
// ảnh hoa len (bản nhỏ) dùng cho món mẫu "images/hoa-len.png" và polaroid ký tên
const HOA="images/hoa-len.jpg";
const SIGNED={}; // link tạm cho ảnh trong sổ bí mật
const srcOf=s=>s==="images/hoa-len.png"?HOA:(SIGNED[s]||s);
document.querySelectorAll("img[data-hoa]").forEach(i=>i.src=HOA);

// Chữ ký trên bàn — đổi tên ở đây
const CHU_KY = "Oomaichua";
document.getElementById("chu-ky").textContent = CHU_KY;

// Tranh vẽ tạm (sẽ thay bằng tranh thật)
const DRAW = {
  cat:'<svg viewBox="0 0 300 240"><rect width="300" height="240" fill="#e9dcc0"/><rect x="40" y="30" width="110" height="130" rx="4" fill="#cfdbe6" stroke="#3b2f24" stroke-width="2"/><path d="M95 30V160M40 95H150" stroke="#3b2f24" stroke-width="2"/><circle cx="120" cy="58" r="12" fill="#fff6d6"/><rect x="20" y="160" width="260" height="14" fill="#a6714b"/><g stroke="#3b2f24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M190 160Q180 120 200 105L196 84 212 98Q222 94 232 98L246 84 244 106Q262 122 252 160Z" fill="#e7b075"/><path d="M252 150Q285 150 278 125M210 118q4 3 8 0M228 118q4 3 8 0M220 126l2 2 2-2" fill="none"/></g></svg>',
  sun:'<svg viewBox="0 0 300 260"><rect width="300" height="260" fill="#efe2c4"/><circle cx="215" cy="70" r="30" fill="#f2c45a" opacity=".85"/><path d="M0 190Q80 150 150 180T300 165V260H0Z" fill="#a9b98a"/><path d="M0 215Q90 190 170 212T300 205V260H0Z" fill="#7f9a5a"/><path d="M95 215Q92 165 100 120" stroke="#3b2f24" stroke-width="2.5" fill="none"/><g transform="translate(100 112)" fill="#e3a82b" stroke="#3b2f24" stroke-width="1.5"><ellipse rx="9" ry="20" transform="translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(45) translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(90) translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(135) translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(180) translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(225) translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(270) translate(0 -24)"/><ellipse rx="9" ry="20" transform="rotate(315) translate(0 -24)"/><circle r="16" fill="#6b4a2a"/></g></svg>',
  sea:'<svg viewBox="0 0 300 220"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c98b"/><stop offset="1" stop-color="#e98e6a"/></linearGradient></defs><rect width="300" height="220" fill="url(#sg)"/><circle cx="150" cy="140" r="38" fill="#fde3a7"/><path d="M0 150H300V220H0Z" fill="#6f7f8f"/></svg>'
};

// Bài viết đầy đủ cho các món mẫu
const posts={
 p1:{t:"Em móc một bông hướng dương cho cây đàn không ai chơi",d:"02.12.2026",
   b:["Cây đàn dựng ở góc phòng lâu lắm rồi. Tối nay đèn vàng hắt bóng lên tường, em cài lên đó bông hướng dương với mấy nhánh lá móc len hôm trước.","Điều em thích nhất là cái bóng in trên tường — như một khu vườn nhỏ mọc ra từ cây đàn."]},
 p2:{t:"Đồi hướng dương lúc chiều",d:"28.11.2026",b:["Màu nước, vẽ trong lúc đợi mưa tạnh. Ban đầu chỉ định vẽ một bông, rồi muốn có cả một ngọn đồi."]},
 p3:{t:"Một cốc trà và chút nắng",d:"25.11.2026",b:["Có những ngày chẳng làm được gì to tát, chỉ cần pha một cốc trà và ngồi nhìn nắng là đủ rồi.","Em đang tập không tự trách mình vì những ngày như vậy."]},
 p4:{t:"Mèo nhà bên ngủ trên bậu cửa",d:"20.11.2026",b:["Ngày thứ tư của thử thách vẽ mỗi ngày. Bút chì màu trên giấy kraft."]},
 p5:{t:"Hoàng hôn ở biển",d:"14.11.2026",b:["Cuộn film đầu tiên em tự rửa. Hơn nửa cuộn cháy sáng, nhưng tấm này thì giữ lại được."]},
 p6:{t:"Những điều nhỏ làm em vui tháng này",d:"10.11.2026",b:["Mùi len mới mở túi. Tiếng mưa đêm gõ lên mái tôn. Một bài hát cũ bất chợt phát ra từ quán cà phê ven đường.","Bông hoa móc len đầu tiên không bị lệch cánh."]}
};

// Các món dán mẫu: page = số trang (0 là trang đầu), x, y, w tính bằng px trên trang giấy thiết kế (rộng 848px), rot = độ nghiêng
const DEFAULT_STATE={pages:2,items:[ // trang 1 giữ nguyên như cũ, trang 2 là tờ giấy trắng để dán thêm
 {id:"i1",page:0,kind:"photo",type:"anh",src:"images/hoa-len.png",caption:"hướng dương cho cây đàn cũ",tape:"sun",x:0,y:14,w:370,rot:-3,z:1,post:"p1"},
 {id:"i2",page:0,kind:"note",type:"viet",color:"y",label:"mới nhất",text:"Tối nay em cài bông hướng dương móc len lên cây đàn không ai chơi. Cái bóng trên tường đẹp hơn em tưởng…",date:"02.12 — đọc tiếp →",x:400,y:40,w:215,rot:2,z:2,post:"p1"},
 {id:"i3",page:0,kind:"photo",type:"ve",art:"cat",caption:"mèo nhà bên",tape:"sky",x:630,y:12,w:245,rot:4,z:3,post:"p4"},
 {id:"i4",page:0,kind:"photo",type:"ve",art:"sun",caption:"đồi hướng dương · màu nước",tape:"leaf",x:80,y:470,w:285,rot:2.5,z:4,post:"p2"},
 {id:"i5",page:0,kind:"note",type:"viet",color:"p",label:"những điều nhỏ",text:"♡ mùi len mới\n♡ mưa đêm trên mái tôn\n♡ bài hát cũ ở quán cà phê\n♡ bông hoa không lệch cánh",date:"10.11",x:400,y:470,w:215,rot:-3,z:5,post:"p6"},
 {id:"i6",page:0,kind:"photo",type:"anh",art:"sea",caption:"biển, máy film",tape:"sky",x:640,y:500,w:215,rot:-2,z:6,post:"p5"},
 {id:"i7",page:0,kind:"note",type:"viet",color:"g",label:"",text:"“có những ngày chẳng làm được gì to tát, chỉ cần pha một cốc trà và ngồi nhìn nắng là đủ rồi.”",date:"25.11",x:230,y:860,w:420,rot:1,z:7,post:"p3"}
]};

const PAGE_W=1000, PAGE_H=1800, BOARD_W=848;
