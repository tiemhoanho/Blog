/* Sổ của Mai — toàn bộ cách hoạt động của trang */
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
// ===== máy chủ Supabase: ai cũng xem được, chỉ chủ sổ (đăng nhập) mới lưu được =====
const SB_URL="https://ddeqwtgydwktdxlxrpwi.supabase.co", SB_KEY="sb_publishable_FYDO5vC8arg5DnBNqMZw7w_g1nNBBva", BUCKET="anh";
let sb=null; try{sb=window.supabase.createClient(SB_URL,SB_KEY)}catch(e){}
let state=structuredClone(DEFAULT_STATE), loadOk=false, saveT=null, saving=false, dirty=false;
// tải cuốn sổ từ máy chủ; true = tải được (kể cả khi chưa có gì, lúc đó dùng trang mẫu)
async function loadState(){
  if(!sb) return false;
  try{
    const {data,error}=await sb.from("sotay").select("data,updated_at").eq("id",1).maybeSingle();
    if(error) return false;
    if(data&&data.data&&Array.isArray(data.data.items)) state=data.data;
    syncMark(1,data);
    return true;
  }catch(e){return false}
}
function save(){ if(!editing&&!dirty) return; dirty=true; clearTimeout(saveT); saveT=setTimeout(flush,700) }
/* ---------- sửa trên 2 máy cùng lúc: không ghi đè mất của nhau ----------
   Mỗi cuốn nhớ "phiên bản" (updated_at) và bản gốc lần cuối khớp với máy chủ. Khi lưu, chỉ ghi nếu máy chủ
   vẫn đang ở đúng phiên bản đó. Nếu máy khác vừa lưu trước: tải bản của máy kia về, gộp từng món
   (món mình sửa giữ của mình, món máy kia sửa / thêm / xoá thì theo máy kia), rồi lưu lại. */
const SYNC={}; // rowId -> {ver, base}
function syncMark(row,rec){SYNC[row]={ver:rec?rec.updated_at:null,base:structuredClone(rec&&rec.data&&Array.isArray(rec.data.items)?rec.data:state)}}
function merge3(b,l,r){
  const map=a=>new Map(((a&&a.items)||[]).map(i=>[i.id,i])), B=map(b), L=map(l), R=map(r);
  const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y), out=[];
  for(const id of [...R.keys(),...[...L.keys()].filter(k=>!R.has(k))]){
    const bi=B.get(id), li=L.get(id), ri=R.get(id);
    if(li&&ri) out.push(bi&&same(li,bi)?ri:li);       // cả hai còn: máy này có sửa thì giữ của máy này
    else if(li) {if(!bi||!same(li,bi)) out.push(li)}   // máy kia đã xoá: chỉ giữ nếu máy này mới thêm / vừa sửa
    else if(ri) {if(!bi||!same(ri,bi)) out.push(ri)}   // máy này đã xoá: chỉ giữ nếu máy kia mới thêm / vừa sửa
  }
  return {...r,...l,pages:Math.max(l.pages||1,r.pages||1),items:out};
}
let forceNext=false; // khôi phục bản sao lưu / bản cũ: cố ý ghi đè, không gộp
async function flush(){
  clearTimeout(saveT);
  if(!sb||!dirty) return;
  if(saving){saveT=setTimeout(flush,400);return}
  saving=true; dirty=false; const row=rowId(), sent=structuredClone(state), now=new Date().toISOString(), sy=SYNC[row];
  let error, conflict=false;
  try{
    if(!sy||!sy.ver||forceNext){ // chưa có dòng trên máy chủ, hoặc cố ý ghi đè
      ({error}=await sb.from("sotay").upsert({id:row,data:sent,updated_at:now}));
      if(!error){forceNext=false;SYNC[row]={ver:null,base:sent};await syncRefreshVer(row)}
    }else{
      const res=await sb.from("sotay").update({data:sent,updated_at:now}).eq("id",row).eq("updated_at",sy.ver).select("updated_at");
      error=res.error;
      if(!error){ if(res.data&&res.data.length) SYNC[row]={ver:res.data[0].updated_at,base:sent}; else conflict=true }
    }
  }catch(e){error=e}
  if(conflict&&!error){
    let rem; try{rem=await sb.from("sotay").select("data,updated_at").eq("id",row).maybeSingle()}catch(e){rem={error:e}}
    if(rem.error||!rem.data){error=rem.error||new Error("không đọc được")}
    else if(rem.data.updated_at===sy.ver){conflict=false;error=new Error("không có quyền")} // máy chủ không đổi mà vẫn không ghi được: hết phiên đăng nhập
    else if(row===rowId()){
      const merged=merge3(SYNC[row].base,state,rem.data.data);
      if(row===2){try{await signSecret(merged)}catch(e){}}
      state=merged; SYNC[row]={ver:rem.data.updated_at,base:structuredClone(rem.data.data)};
      const keep=selected&&selected.dataset.id; render(); if(keep) select(pagesEl.querySelector(`[data-id="${keep}"]`));
      say("Sổ vừa được sửa ở máy khác — đã gộp chung ✿"); dirty=true;
    }
  }
  saving=false;
  if(error){dirty=true;say("Chưa lưu được lên mạng — thử lại sau nhé.")}
  else if(dirty) saveT=setTimeout(flush,conflict?50:700);
}
async function syncRefreshVer(row){
  try{const {data}=await sb.from("sotay").select("updated_at").eq("id",row).maybeSingle(); if(data&&SYNC[row]) SYNC[row].ver=data.updated_at}catch(e){}
}
// vào chế độ sửa: nếu máy khác đã lưu bản mới hơn mà máy này chưa sửa gì, tải bản mới về trước
async function syncPull(){
  const row=rowId(), sy=SYNC[row]; if(!sb||!sy||dirty||saving) return;
  try{
    const {data}=await sb.from("sotay").select("data,updated_at").eq("id",row).maybeSingle();
    if(!data||data.updated_at===sy.ver||dirty||row!==rowId()||!Array.isArray(data.data&&data.data.items)) return;
    if(row===2){try{await signSecret(data.data)}catch(e){}}
    state=data.data; syncMark(row,data); render(); say("Đã tải bản mới nhất của sổ");
  }catch(e){}
}
addEventListener("beforeunload",e=>{if(dirty||saving){e.preventDefault();e.returnValue=""}});

const $=id=>document.getElementById(id);
// hộp hỏi và thông báo ngay trong trang (trang trên web không được dùng confirm/alert)
function ask(msg){return new Promise(res=>{const a=$("ask");$("ask-q").textContent=msg;a.classList.add("open");$("ask-yes").focus();
  const done=v=>{a.classList.remove("open");$("ask-yes").onclick=$("ask-no").onclick=a.onclick=null;res(v)};
  // trên điện thoại, lần chạm vừa mở hộp còn gửi theo một cú "click" ngay sau đó: bỏ qua các cú bấm trong 450ms đầu
  // để hộp không tự đóng (hay tự đồng ý) khi chưa kịp đọc
  const t0=performance.now(), fresh=()=>performance.now()-t0<450;
  $("ask-yes").onclick=()=>{if(!fresh())done(true)};$("ask-no").onclick=()=>{if(!fresh())done(false)};a.onclick=e=>{if(e.target===a&&!fresh())done(false)}})}
// mỗi lớp mở ra (xem bài, ảnh, bảng vẽ, đăng nhập, sổ bí mật) thêm một bước vào lịch sử,
// nên vuốt / bấm "quay lại" trên điện thoại chỉ đóng lớp đó chứ không thoát trang
const OV=[];
function ovOpen(tag,close){OV.push({tag,close});try{history.pushState({ov:OV.length},"")}catch(e){}}
function ovClose(tag){if(OV.length&&(!tag||OV[OV.length-1].tag===tag)) history.back()}
const ovTop=()=>OV.length?OV[OV.length-1].tag:null;
addEventListener("popstate",()=>{const o=OV.pop(); if(o) o.close()});
// phóng to / thu nhỏ / kéo: hai ngón tay, con lăn chuột, nút + −
function makeZoom(area,el,opt={}){
  const max=opt.max||6, z={k:1,x:0,y:0}, pts=new Map(); let pinch=null, pan=null, tap=0, moved=false;
  const apply=()=>{el.style.transform=`translate(${z.x}px,${z.y}px) scale(${z.k})`;opt.onChange&&opt.onChange(z.k)};
  function clamp(){
    z.k=Math.min(max,Math.max(1,z.k));
    const A={width:area.clientWidth,height:area.clientHeight}, w=el.offsetWidth*z.k, h=el.offsetHeight*z.k, bx=el.offsetLeft, by=el.offsetTop;
    z.x=w>A.width?Math.min(-bx,Math.max(A.width-w-bx,z.x)):(A.width-w)/2-bx;
    z.y=h>A.height?Math.min(-by,Math.max(A.height-h-by,z.y)):(A.height-h)/2-by;
    apply();
  }
  function zoomAt(cx,cy,k){
    const A=area.getBoundingClientRect(), px=cx-A.left-el.offsetLeft, py=cy-A.top-el.offsetTop;
    const lx=(px-z.x)/z.k, ly=(py-z.y)/z.k; z.k=Math.min(max,Math.max(1,k)); z.x=px-lx*z.k; z.y=py-ly*z.k;
  }
  const mid=(a,b)=>({x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}), dist=(a,b)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1;
  area.addEventListener("pointerdown",e=>{
    pts.set(e.pointerId,e); moved=false;
    if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:dist(a,b),m:mid(a,b),k:z.k,x:z.x,y:z.y};pan=null;opt.onPinch&&opt.onPinch()}
    else if(pts.size===1&&z.k>1&&(!opt.oneFingerPan||opt.oneFingerPan())){pan={x:e.clientX,y:e.clientY,tx:z.x,ty:z.y};try{area.setPointerCapture(e.pointerId)}catch(x){}}
  });
  area.addEventListener("pointermove",e=>{
    if(!pts.has(e.pointerId)) return; pts.set(e.pointerId,e);
    if(pinch&&pts.size>=2){
      const [a,b]=[...pts.values()], m=mid(a,b);
      z.k=pinch.k;z.x=pinch.x;z.y=pinch.y; zoomAt(pinch.m.x,pinch.m.y,pinch.k*dist(a,b)/pinch.d);
      z.x+=m.x-pinch.m.x; z.y+=m.y-pinch.m.y; clamp(); moved=true;
    }else if(pan){const dx=e.clientX-pan.x,dy=e.clientY-pan.y; if(Math.abs(dx)+Math.abs(dy)>4)moved=true; z.x=pan.tx+dx;z.y=pan.ty+dy;clamp()}
  });
  const up=e=>{
    pts.delete(e.pointerId); if(pts.size<2) pinch=null; if(!pts.size) pan=null;
    if(opt.doubleTap&&!pts.size&&!moved){ // chạm hai lần: phóng to / về vừa màn hình
      const now=Date.now(); if(now-tap<320){zoomAt(e.clientX,e.clientY,z.k>1.2?1:2.5);clamp();tap=0} else tap=now;
    }
  };
  area.addEventListener("pointerup",up); area.addEventListener("pointercancel",up);
  area.addEventListener("wheel",e=>{if(opt.scrollAtMin&&z.k<=1.001&&e.deltaY>0) return; e.preventDefault();zoomAt(e.clientX,e.clientY,z.k*Math.exp(-e.deltaY*.0015));clamp()},{passive:false});
  return {
    reset(){z.k=1;z.x=0;z.y=0;apply()},
    by(f){const A=area.getBoundingClientRect();zoomAt(A.left+A.width/2,A.top+A.height/2,z.k*f);clamp()},
    busy:()=>!!pinch||pts.size>1,
    dragged:()=>moved
  };
}
let toastT;function say(msg){const t=$("toast");t.textContent=msg;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),3200)}
const stage=$("stage"),scene=$("scene"),book=$("book"),pagesEl=$("pages");
let S=1, editing=false, selected=null, idx=0, sheets=[];
const TAPES=["sun","leaf","rose","sky"];
const find=id=>state.items.find(i=>i.id===id);
const maxZ=()=>state.items.reduce((m,i)=>Math.max(m,i.z||0),0);
const contentPages=()=>Math.max(1,state.pages||1,...state.items.map(i=>(i.page||0)+1));

/* ---------- vẽ các món lên trang ---------- */
function field(tag,cls,f,text,ph){const e=document.createElement(tag);e.className=cls;e.dataset.f=f;e.dataset.ph=ph;e.textContent=text||"";return e}
function makeItem(it){
  const d=document.createElement("div");
  d.className="item "+it.kind+(it.kind==="note"?" "+it.color:"");
  d.dataset.id=it.id; d.dataset.type=it.type;
  if(it.kind==="photo"){
    const t=document.createElement("span");t.className="tape t-"+(it.tape||"sun");d.append(t);
    const pic=document.createElement("div");pic.className="pic";
    if(it.src){const im=new Image();im.src=srcOf(it.src);im.alt=it.caption||"";im.draggable=false;pic.append(im)}
    else pic.innerHTML=DRAW[it.art]||"";
    d.append(pic, field("span","cap","caption",it.caption,"Chú thích…"));
  }else{
    d.append(field("span","label","label",it.label,"Nhãn"), field("span","txt","text",it.text,"Viết gì đó…"), field("small","","date",it.date,"Ngày"));
  }
  for(const [c,s] of [["h-del","×"],["h-rot","⟳"],["h-size","⤡"],["h-w","↔"],["h-h","↕"]]){const h=document.createElement("span");h.className="h "+c;h.textContent=s;d.append(h)}
  if(it.kind==="photo"&&it.type==="ve"&&it.src){const h=document.createElement("span");h.className="h h-pen";h.textContent="✎";h.title="Vẽ tiếp";d.append(h)} // tranh vẽ: mở lại bảng vẽ để vẽ tiếp
  place(d,it);
  return d;
}
function place(d,it){
  d.style.left=it.x+"px";d.style.top=it.y+"px";d.style.width=it.w+"px";d.style.zIndex=it.z||1;
  d.style.setProperty("--rot",(it.rot||0)+"deg");
  // chiều cao riêng (it.h): ảnh = cao khung ảnh, giấy nhớ = cao tối thiểu của tờ giấy
  const pic=d.querySelector(".pic");
  if(pic){pic.style.height=it.h?it.h+"px":"";pic.classList.toggle("fh",!!it.h)}
  else d.style.minHeight=it.h?it.h+"px":"";
}
function mk(cls){const e=document.createElement("div");e.className=cls;return e}
const HEAD=$("head"), ABOUT=$("about"), SEC_HEAD=$("sec-head");
function render(){
  const n=contentPages(); sheets=[];
  for(let p=0;p<n;p++){
    const sh=document.createElement("section"); sh.className="sheet";
    if(p===0) sh.append(bookMode==="secret"?SEC_HEAD:HEAD);
    else sh.append(mk("pagehead"))
    const b=mk("board"); b.dataset.p=p;
    state.items.filter(i=>(i.page||0)===p).forEach(i=>b.append(makeItem(i)));
    sh.append(b);
    if(p===0&&bookMode!=="secret") sh.append(ABOUT);
    const ft=document.createElement("footer"), arrow=(t,to,lbl)=>{const b=document.createElement("button");b.className="pg";b.textContent=t;b.setAttribute("aria-label",lbl);
      if(to<0||to>=n) b.disabled=true; else b.onclick=()=>go(to); return b};
    const num=document.createElement("span"); num.textContent="Trang "+(p+1)+" / "+n;
    const nx=arrow("›",p+1,"Trang sau"); ft.append(arrow("‹",p-1,"Trang trước"),num,nx); sh.append(ft);
    // đang sửa: dời trang lên trước / ra sau, bỏ trang trống
    const tl=mk("pg-tools"), tb=(txt,lbl,fn,off)=>{const b=document.createElement("button");b.type="button";b.textContent=txt;b.title=lbl;
      b.setAttribute("aria-label",lbl);if(off)b.disabled=true;else b.onclick=fn;tl.append(b)};
    tb("‹ Dời lên trước","Đổi chỗ trang này với trang trước",()=>movePage(p,-1),p===0);
    if(n>1&&!state.items.some(i=>(i.page||0)===p)) tb("Bỏ trang trống","Bỏ trang trống này",()=>deletePage(p));
    tb("Dời ra sau ›","Đổi chỗ trang này với trang sau",()=>movePage(p,1),p===n-1);
    sh.append(tl);
    if(p<n-1){const c=mk("curl"); c.title="Sang trang"; c.onclick=()=>go(p+1); sh.append(c)}
    else { // trang cuối: khi đang sửa thì mũi tên › thành +, góc giấy gấp mở trang mới
      nx.classList.add("last");
      const ad=document.createElement("button"); ad.className="pg add"; ad.textContent="+"; ad.title="Thêm trang mới";
      ad.setAttribute("aria-label","Thêm trang mới"); ad.onclick=addPage; ft.append(ad);
      const np=document.createElement("button"); np.className="newp"; np.title="Thêm trang mới"; np.setAttribute("aria-label","Thêm trang mới");
      np.innerHTML="<span>Trang mới</span>"; np.onclick=addPage; sh.append(np);
    }
    sheets.push(sh);
  }
  pagesEl.replaceChildren(...sheets);
  idx=Math.min(idx,sheets.length-1); sheets[idx].classList.add("show");
  setEditable();
}
function setEditable(){pagesEl.querySelectorAll(".board [data-f]").forEach(e=>e.contentEditable=editing?"true":"false")}

/* ---------- tỉ lệ: cả cảnh luôn vừa khít màn hình (không cuộn) ---------- */
let P, lastLay="";
const zoomed=()=>!!(window.visualViewport&&window.visualViewport.scale>1.01); // người xem đang chụm hai ngón phóng to
function layout(){
  const vv=window.visualViewport;
  if(zoomed()&&lastLay) return; // đang phóng to: giữ nguyên bố cục, không tính lại / vẽ lại cả cuốn sổ mỗi khung hình
  // chiều cao thật sự nhìn thấy (trừ thanh địa chỉ / thanh điều hướng của điện thoại), không bị ảnh hưởng khi phóng to
  const vw=document.documentElement.clientWidth, mobile=vw<820;
  // trừ phần bị thanh điều hướng / thanh cử chỉ của điện thoại che ở đáy (safe area) và chừa thêm một chút cho chắc
  const inset=$("safe-b")?$("safe-b").offsetHeight:0;
  const vh=Math.min(innerHeight,document.documentElement.clientHeight,vv?vv.height*vv.scale:innerHeight)-(mobile?inset+12:0);
  document.body.classList.toggle("mobile",mobile);
  P=mobile?{l:14,r:14,t:200,b:24}:{l:285,r:285,t:70,b:60};
  const W=PAGE_W+P.l+P.r, H=PAGE_H+P.t+P.b;
  // điện thoại: vừa cả chiều rộng lẫn chiều cao (không cuộn); máy tính: vừa chiều rộng, cuộn dọc như cũ
  S=mobile?Math.min(1,vw/W,(vh-6)/H):Math.min(1,vw/W);
  const key=[mobile,vw,W,H,S.toFixed(4)].join("|");
  if(key===lastLay){ if(mobile&&(scrollY||scrollX)) scrollTo(0,0); return } // không đổi gì: khỏi ghi lại kiểu, tránh vẽ lại
  lastLay=key;
  document.documentElement.classList.toggle("fit",mobile);
  book.style.left=P.l+"px"; book.style.top=P.t+"px";
  scene.style.width=W+"px"; scene.style.height=H+"px";
  scene.style.transform=`scale(${S})`; scene.style.setProperty("--s",S);
  stage.style.width=W*S+"px"; stage.style.height=H*S+"px";
  if(mobile&&(scrollY||scrollX)) scrollTo(0,0); // trang luôn nằm yên ở đầu
}
addEventListener("resize",layout);
// điện thoại: trang không được trôi xuống (lỡ trôi thì đưa về đầu)
addEventListener("scroll",()=>{if(document.documentElement.classList.contains("fit")&&scrollY>0&&!zoomed()) scrollTo(0,0)},{passive:true});
window.visualViewport?.addEventListener("resize",layout);
// lớp chặn thứ hai cho trình duyệt không nghe viewport / touch-action: hai ngón ngoài ảnh và bảng vẽ thì không cho phóng trang
document.addEventListener("touchmove",e=>{if(e.touches.length>1&&!e.target.closest(".rc-view,.zm-area,.dr-area,.dr-cv")) e.preventDefault()},{passive:false});
["gesturestart","gesturechange"].forEach(t=>document.addEventListener(t,e=>{if(!e.target.closest||!e.target.closest(".rc-view,.zm-area,.dr-area")) e.preventDefault()},{passive:false})); // Safari iPhone
// đánh dấu "đang phóng to" để mở khoá kéo tự do (mặc định chỉ cho kéo xuống để làm mới trang)
{const mark=()=>{const z=zoomed(),h=document.documentElement; if(h.classList.contains("vzoom")!==z){h.classList.toggle("vzoom",z); if(!z) layout()}};
 window.visualViewport?.addEventListener("resize",mark); window.visualViewport?.addEventListener("scroll",mark); addEventListener("touchend",()=>setTimeout(mark,350),{passive:true})}

/* ---------- sang trang (không hiệu ứng) ---------- */
function go(n){
  if(n<0||n>=sheets.length||n===idx) return;
  select(null); document.activeElement?.blur?.();
  sheets[idx].classList.remove("show"); sheets[n].classList.add("show");
  idx=n;
}
addEventListener("keydown",e=>{
  if(R.classList.contains("open")||$("ask").classList.contains("open")||$("login").classList.contains("open")||$("draw").classList.contains("open")||$("zoom").classList.contains("open")||document.activeElement?.isContentEditable) return;
  if(e.key==="ArrowRight") go(idx+1);
  if(e.key==="ArrowLeft") go(idx-1);
});
// vuốt trái / phải trên trang giấy để sang trang
let sw=null, swiped=false;
pagesEl.addEventListener("pointerdown",e=>{if(!editing&&!zoomed()) sw={x:e.clientX,y:e.clientY}}); // đang phóng to: kéo là để xem chỗ khác, không sang trang
addEventListener("pointercancel",()=>{sw=null}); // trình duyệt nhận cử chỉ (vd. kéo xuống làm mới) thì bỏ vuốt
// kéo xuống ở đầu trang để làm mới: tự làm, vì vài trình duyệt (Opera…) không làm mới được trang không cuộn
{
  const ptr=$("ptr"), PULL=90; let p0=null, dy=0;
  const show=(d,anim)=>{ptr.style.transition=anim?"translate .25s,opacity .25s":"none";
    ptr.style.translate=`0 ${Math.min(d,PULL+30)-60}px`;ptr.style.rotate=(d*3)+"deg";ptr.style.opacity=Math.min(1,d/50)};
  addEventListener("touchstart",e=>{
    p0=null; if(editing||OV.length||zoomed()||e.touches.length!==1||scrollY>0||document.documentElement.scrollTop>0) return;
    if(e.target.closest(".draw,.zoom,.reader,.ask")) return;
    p0={x:e.touches[0].clientX,y:e.touches[0].clientY}; dy=0;
  },{passive:true});
  addEventListener("touchmove",e=>{
    if(!p0) return; if(e.touches.length!==1){p0=null;show(0,true);return}
    const dx=e.touches[0].clientX-p0.x; dy=(e.touches[0].clientY-p0.y)*.55;
    if(dy<=0||Math.abs(dx)>dy){if(dy>8||Math.abs(dx)>20){p0=null;show(0,true)}return} // vuốt ngang = sang trang
    show(dy,false); ptr.classList.toggle("ready",dy>=PULL);
  },{passive:true});
  addEventListener("touchend",()=>{
    if(!p0) return; p0=null;
    if(dy>=PULL){show(PULL,true);ptr.classList.add("go");setTimeout(()=>location.reload(),150)}
    else {ptr.classList.remove("ready");show(0,true)}
  });
  addEventListener("touchcancel",()=>{p0=null;ptr.classList.remove("ready");show(0,true)});
}
addEventListener("pointerup",e=>{
  if(!sw) return; const dx=e.clientX-sw.x, dy=e.clientY-sw.y; sw=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2){swiped=true;go(dx<0?idx+1:idx-1);setTimeout(()=>swiped=false,50)}
});

/* ---------- chế độ chỉnh sửa (bấm bút chì) ---------- */
function setEditing(on){
  editing=on; document.body.classList.toggle("editing",on);
  if(!on){select(null);document.activeElement?.blur?.();flush()}else syncPull()
  setEditable();
}
async function onPencil(){
  if(editing){setEditing(false);return}
  if(!sb||!loadOk){say("Chưa kết nối được máy chủ — tải lại trang rồi thử nhé.");return}
  let session=null; try{({data:{session}}=await sb.auth.getSession())}catch(e){}
  if(session) setEditing(true); else openLogin();
}
$("pencil").onclick=onPencil;
$("pencil").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onPencil()}};
const LG=$("login");
function showPass(on){ // bật / tắt hiện mật khẩu
  $("lg-pass").type=on?"text":"password"; $("lg-pass").parentNode.classList.toggle("show",on);
  const b=$("lg-eye"), l=on?"Ẩn mật khẩu":"Hiện mật khẩu"; b.setAttribute("aria-pressed",on); b.setAttribute("aria-label",l); b.title=l;
}
$("lg-eye").onclick=()=>{const p=$("lg-pass"), s=p.selectionStart, e=p.selectionEnd; showPass(p.type==="password"); p.focus(); try{p.setSelectionRange(s,e)}catch(x){}};
function openLogin(){$("lg-err").textContent="";showPass(false);LG.classList.add("open");$("lg-email").focus();ovOpen("login",()=>{LG.classList.remove("open");$("lg-pass").value="";showPass(false)})}
const closeLogin=()=>ovClose("login");
$("lg-no").onclick=closeLogin;
LG.onclick=e=>{if(e.target===LG)closeLogin()};
$("login-f").onsubmit=async e=>{
  e.preventDefault(); const btn=$("lg-yes"); btn.disabled=true; $("lg-err").textContent="";
  let error; try{({error}=await sb.auth.signInWithPassword({email:$("lg-email").value.trim(),password:$("lg-pass").value}))}catch(x){error=x}
  btn.disabled=false;
  if(error){$("lg-err").textContent="Sai email hoặc mật khẩu.";return}
  closeLogin(); setEditing(true); say("Chào chủ sổ ✿");
};

function select(d){
  pagesEl.querySelectorAll(".item.sel").forEach(x=>x.classList.remove("sel"));
  selected=d; if(d) d.classList.add("sel");
}
function removeItem(id){
  const it=find(id); state.items=state.items.filter(i=>i.id!==id); save(); render();
  // không xoá ảnh trên kho nữa: để bản sao lưu và các bản cũ trong lịch sử vẫn còn thấy ảnh
}

let drag=null;
pagesEl.addEventListener("pointerdown",e=>{
  if(!editing) return;
  const d=e.target.closest(".item"); if(!d){select(null);return}
  const it=find(d.dataset.id);
  if(e.target.classList.contains("h-del")){ask("Bỏ món này khỏi trang?").then(ok=>{if(ok)removeItem(it.id)});return}
  if(e.target.classList.contains("h-pen")){e.preventDefault();openDraw(it.id);return}
  const cl=e.target.classList, mode=cl.contains("h-rot")?"rot":cl.contains("h-size")?"size":cl.contains("h-w")?"w":cl.contains("h-h")?"h":"move";
  // món đã chọn + bấm vào chữ => sửa chữ, không kéo
  if(mode==="move"&&d.classList.contains("sel")&&e.target.closest("[data-f]")) return;
  e.preventDefault(); document.activeElement?.blur?.();
  select(d); it.z=maxZ()+1; d.style.zIndex=it.z;
  const r=d.getBoundingClientRect();
  const pic=d.querySelector(".pic"), h0=pic?pic.offsetHeight:d.offsetHeight;
  if((mode==="w"||mode==="h")&&!it.h) it.h=h0; // kéo riêng một chiều: giữ nguyên chiều kia
  drag={d,it,mode,x0:e.clientX,y0:e.clientY,ix:it.x,iy:it.y,w0:it.w,h0:it.h||h0,cx:r.left+r.width/2,cy:r.top+r.height/2,maxY:d.parentElement.clientHeight-60};
});
addEventListener("pointermove",e=>{
  if(!drag) return;
  const {d,it,mode}=drag, dx=(e.clientX-drag.x0)/S, dy=(e.clientY-drag.y0)/S;
  if(mode==="move"){it.x=Math.round(Math.min(BOARD_W-60,Math.max(-80,drag.ix+dx)));it.y=Math.round(Math.min(drag.maxY,Math.max(-40,drag.iy+dy)))}
  if(mode==="size"){it.w=Math.round(Math.min(840,Math.max(110,drag.w0+dx))); if(it.h) it.h=Math.round(Math.max(60,drag.h0*it.w/drag.w0))} // góc: phóng to / thu nhỏ giữ tỉ lệ
  if(mode==="w"){it.w=Math.round(Math.min(840,Math.max(110,drag.w0+dx)))}  // mép phải: chỉ đổi chiều rộng
  if(mode==="h"){it.h=Math.round(Math.min(1400,Math.max(60,drag.h0+dy)))}  // mép dưới: chỉ đổi chiều cao
  if(mode==="rot"){let a=Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx)*180/Math.PI+90;if(a>180)a-=360;it.rot=Math.abs(a)<3?0:Math.round(a)}
  place(d,it);
});
addEventListener("pointerup",()=>{if(drag){drag=null;save()}});

// sửa chữ trực tiếp trên giấy
pagesEl.addEventListener("input",e=>{
  const f=e.target.closest("[data-f]"), d=e.target.closest(".item"); if(!f||!d) return;
  find(d.dataset.id)[f.dataset.f]=f.innerText.replace(/\n$/,""); save();
});

// thêm món mới vào trang đang mở
function spot(w){
  const b=sheets[idx].querySelector(".board"), r=b.getBoundingClientRect();
  const x=(innerWidth/2-r.left)/S-w/2, y=(innerHeight/2-r.top)/S-160;
  return {page:idx,x:Math.round(Math.min(BOARD_W-w,Math.max(0,x))),y:Math.round(Math.min(b.clientHeight-300,Math.max(0,y)))};
}
function add(it){
  it.id="u"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  it.z=maxZ()+1; it.rot=Math.round(Math.random()*8-4);
  state.items.push(it); save(); render();
  select(pagesEl.querySelector(`[data-id="${it.id}"]`));
}
let addType="anh";
$("file").onchange=async e=>{
  for(const f of e.target.files){
    try{
      say("đang tải ảnh lên…"); const src=await upload(await shrink(f));
      add({kind:"photo",type:addType,src,caption:"",tape:TAPES[Math.floor(Math.random()*4)],w:260,...spot(260)});
    }catch(err){say("Không mở được ảnh "+f.name)}
  }
  e.target.value="";
};
// thu nhỏ ảnh để lưu được trong trình duyệt
async function shrink(file){
  const url=URL.createObjectURL(file), img=new Image(); img.src=url; await img.decode();
  const k=Math.min(1,1100/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement("canvas"); c.width=Math.round(img.naturalWidth*k); c.height=Math.round(img.naturalHeight*k);
  c.getContext("2d").drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(url);
  return await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error("toBlob")),"image/jpeg",.85));
}
async function upload(blob){
  const bk=bookMode==="secret"?"bimat":BUCKET, path=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8)+".jpg";
  const {error}=await sb.storage.from(bk).upload(path,blob,{contentType:"image/jpeg",cacheControl:"31536000"});
  if(error) throw error;
  if(bk==="bimat"){ // kho riêng tư: chỉ lấy được link tạm khi đã đăng nhập
    const {data,error:e2}=await sb.storage.from(bk).createSignedUrl(path,SIGN_TTL); if(e2) throw e2;
    SIGNED["bimat/"+path]=data.signedUrl; return "bimat/"+path;
  }
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
function movePage(p,dir){ // đổi chỗ trang p với trang bên cạnh (đồ trên trang đi theo trang)
  if(!editing) return; const q=p+dir, n=contentPages(); if(q<0||q>=n) return;
  state.items.forEach(i=>{const g=i.page||0; if(g===p) i.page=q; else if(g===q) i.page=p});
  state.pages=n; save(); idx=q; render(); say(`Đã dời thành trang ${q+1}`);
}
function deletePage(p){ // chỉ bỏ được trang không còn món nào
  if(!editing) return; const n=contentPages();
  if(n<2||state.items.some(i=>(i.page||0)===p)) return;
  state.items.forEach(i=>{if((i.page||0)>p) i.page=(i.page||0)-1});
  state.pages=n-1; save(); idx=Math.min(p,n-2); render(); say("Đã bỏ trang trống");
}
function addPage(){
  if(!editing) return;
  state.pages=contentPages()+1; save(); render(); setTimeout(()=>{go(state.pages-1);say("Đã thêm trang "+state.pages+" ✿")},30);
}
// cục tẩy trên bàn: chủ sổ bấm để đăng xuất
async function logout(){
  setEditing(false); await flush(); try{await sb.auth.signOut()}catch(e){} if(bookMode==="secret") await openBook("pub"); say("Đã đăng xuất");
}
function onEraser(){
  if(!document.body.classList.contains("owner")) return;
  ask("Đăng xuất khỏi sổ?").then(ok=>{if(ok) logout()});
}
$("edit-tag").onclick=()=>openBk(); // băng dính "Đang sửa": mở hộp xong / sao lưu / khôi phục
$("eraser").onclick=onEraser;
$("eraser").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onEraser()}};
addEventListener("keydown",e=>{
  if(!editing||$("ask").classList.contains("open")||$("draw").classList.contains("open")||$("bk").classList.contains("open")) return;
  if(e.key==="Escape"){document.activeElement?.isContentEditable?document.activeElement.blur():setEditing(false)}
  if((e.key==="Delete"||e.key==="Backspace")&&selected&&!document.activeElement?.isContentEditable) removeItem(selected.dataset.id);
});

/* ---------- sao lưu & khôi phục (bấm băng dính "Đang sửa") ---------- */
// tải về máy: một file .json chứa cả nội dung sổ lẫn ảnh (nhúng sẵn), mở lại được kể cả khi ảnh trên mạng đã mất
// lịch sử trên mạng: máy chủ tự cất bản cũ mỗi lần lưu (supabase/lich-su.sql), chọn một bản để quay lại
const BK=$("bk");
function bkMenu(){
  $("bk-q").textContent=bookMode==="secret"?"Đang sửa · sổ bí mật":"Đang sửa";
  $("bk-body").innerHTML=`<div class="bk-list">
    <button data-k="done" class="yes">Xong ✓</button>
    <button data-k="down">⤓ Tải bản sao lưu về máy<small>Một file chứa cả chữ lẫn ảnh</small></button>
    <button data-k="file">⤒ Mở bản sao lưu từ máy</button>
    <button data-k="hist">↺ Quay lại bản cũ<small>Máy chủ tự cất bản cũ mỗi lần sửa</small></button>
    <button data-k="pw">🔑 Đổi mật khẩu</button></div>`;
}
function showPw(){ // đổi mật khẩu của tài khoản đang đăng nhập
  $("bk-q").textContent="Đổi mật khẩu";
  $("bk-body").innerHTML=`<form id="pw-f" autocomplete="on">
    <input type="email" autocomplete="username" readonly tabindex="-1" aria-label="Tài khoản" placeholder="Tài khoản đang đăng nhập">
    <input type="password" id="pw-1" placeholder="Mật khẩu mới (ít nhất 8 ký tự)" autocomplete="new-password" minlength="8" required>
    <input type="password" id="pw-2" placeholder="Nhập lại mật khẩu mới" autocomplete="new-password" minlength="8" required>
    <div class="lg-err" id="pw-err"></div>
    <div class="bk-list"><button class="yes" type="submit" id="pw-ok">Đổi mật khẩu</button><button type="button" data-k="menu">‹ Quay lại</button></div></form>`;
  sb.auth.getUser().then(({data})=>{const u=data&&data.user; if(u) $("pw-f").querySelector("[type=email]").value=u.email||""}).catch(()=>{});
  $("pw-1").focus();
  $("pw-f").onsubmit=async e=>{
    e.preventDefault(); const a=$("pw-1").value, b=$("pw-2").value, err=$("pw-err");
    if(a.length<8){err.textContent="Mật khẩu cần ít nhất 8 ký tự.";return}
    if(a!==b){err.textContent="Hai lần nhập chưa giống nhau.";return}
    $("pw-ok").disabled=true; err.textContent="";
    let error; try{({error}=await sb.auth.updateUser({password:a}))}catch(x){error=x}
    $("pw-ok").disabled=false;
    if(error){err.textContent=/same|different/i.test(error.message||"")?"Mật khẩu mới phải khác mật khẩu cũ.":/weak|short|character/i.test(error.message||"")?"Mật khẩu yếu quá, thử dài hơn và có cả chữ lẫn số.":/reauth|nonce|recent/i.test(error.message||"")?"Cần đăng nhập lại rồi đổi ngay sau đó.":"Chưa đổi được — thử lại sau nhé.";return}
    closeBk(); say("Đã đổi mật khẩu ✓ Lần sau đăng nhập bằng mật khẩu mới");
  };
}
function openBk(){if(BK.classList.contains("open"))return; bkMenu(); BK.classList.add("open"); ovOpen("bk",()=>BK.classList.remove("open"))}
const closeBk=()=>ovClose("bk");
$("bk-x").onclick=closeBk; BK.onclick=e=>{if(e.target===BK)closeBk()};
const fmtTime=s=>{const d=new Date(s);return d.toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"})+" lúc "+d.toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})};
const sumOf=st=>`${st.items.length} món · ${Math.max(1,st.pages||1,...st.items.map(i=>(i.page||0)+1))} trang`;
const blobToData=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
const fileSrcs=st=>[...new Set(st.items.map(i=>i.src).filter(s=>typeof s==="string"&&s&&!s.startsWith("data:")&&s!=="images/hoa-len.png"))];
async function snapshotNow(){ // cất bản hiện tại vào lịch sử trước khi thay bằng bản khác
  try{await sb.from("sotay_lichsu").insert({sotay_id:rowId(),data:state})}catch(e){}
}
async function applyRestore(st){
  await flush(); await snapshotNow();
  if(bookMode==="secret"){try{await signSecret(st)}catch(e){}}
  state=st; idx=0; select(null); dirty=true; forceNext=true; save(); await flush(); render(); closeBk();
}
$("bk-body").onclick=async e=>{
  const b=e.target.closest("button[data-k]"); if(!b) return; const k=b.dataset.k;
  if(k==="done"){closeBk();setEditing(false)}
  else if(k==="menu") bkMenu();
  else if(k==="down") backupDownload(b);
  else if(k==="file") $("bk-file").click();
  else if(k==="hist") showHistory();
  else if(k==="pw") showPw();
  else if(k==="r") restoreVersion(+b.dataset.stt);
};
async function backupDownload(b){
  b.disabled=true; say("đang gói bản sao lưu…");
  const files={}; let miss=0;
  for(const s of fileSrcs(state)){
    try{const r=await fetch(srcOf(s)); if(!r.ok) throw 0; files[s]=await blobToData(await r.blob())}catch(x){miss++}
  }
  const out={app:"so-cua-mai",ver:1,book:bookMode,saved:new Date().toISOString(),state,files};
  const url=URL.createObjectURL(new Blob([JSON.stringify(out)],{type:"application/json"})), a=document.createElement("a"), d=new Date(), p=n=>String(n).padStart(2,"0");
  a.href=url; a.download=`so-cua-mai-${bookMode==="secret"?"bi-mat-":""}${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.json`;
  document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),10000);
  b.disabled=false; say(miss?`Đã tải bản sao lưu (thiếu ${miss} ảnh không lấy được)`:"Đã tải bản sao lưu về máy ✿");
}
async function reachable(src){
  try{
    if(src.startsWith("bimat/")){const {error}=await sb.storage.from("bimat").createSignedUrl(src.slice(6),60);return !error}
    const r=await fetch(src,{method:"HEAD"}); return r.ok;
  }catch(e){return false}
}
$("bk-file").onchange=async e=>{
  const f=e.target.files[0]; e.target.value=""; if(!f) return;
  let bkp=null; try{bkp=JSON.parse(await f.text())}catch(x){}
  if(!bkp||bkp.app!=="so-cua-mai"||!bkp.state||!Array.isArray(bkp.state.items)){say("File này không phải bản sao lưu của sổ.");return}
  if(bkp.book!==bookMode){say(bkp.book==="secret"?"Đây là bản sao lưu sổ bí mật — mở sổ bí mật rồi thử lại.":"Đây là bản sao lưu sổ chính — về sổ chính rồi thử lại.");return}
  if(!(await ask(`Thay cả cuốn sổ bằng bản sao lưu ${fmtTime(bkp.saved)} (${sumOf(bkp.state)})? Bản hiện tại vẫn được cất vào lịch sử.`))) return;
  say("đang khôi phục…");
  const st=structuredClone(bkp.state); let miss=0;
  for(const it of st.items){ // ảnh trên mạng đã mất thì tải lại từ file sao lưu
    if(!it.src||!bkp.files||!bkp.files[it.src]||await reachable(it.src)) continue;
    try{it.src=await upload(await (await fetch(bkp.files[it.src])).blob())}catch(x){miss++}
  }
  await applyRestore(st);
  say(miss?`Đã khôi phục (thiếu ${miss} ảnh)`:"Đã khôi phục bản sao lưu ✿");
};
let histCache=[];
async function showHistory(){
  $("bk-q").textContent="Quay lại bản cũ";
  $("bk-body").innerHTML='<p class="bk-note">đang tải…</p>';
  let res; try{res=await sb.from("sotay_lichsu").select("stt,saved_at,data").eq("sotay_id",rowId()).order("stt",{ascending:false}).limit(40)}catch(x){res={error:x}}
  const back='<button data-k="menu">‹ Quay lại</button>';
  if(res.error){$("bk-body").innerHTML=`<p class="bk-note">Máy chủ chưa bật lịch sử. Mở Supabase → SQL Editor, dán file <b>supabase/lich-su.sql</b> rồi bấm Run.</p><div class="bk-list">${back}</div>`;return}
  histCache=res.data||[];
  if(!histCache.length){$("bk-body").innerHTML=`<p class="bk-note">Chưa có bản cũ nào. Từ giờ mỗi lần sửa, máy chủ sẽ tự cất bản trước đó (cách nhau ít nhất 10 phút).</p><div class="bk-list">${back}</div>`;return}
  $("bk-body").innerHTML=`<p class="bk-note">Chọn một bản để quay lại. Bản hiện tại vẫn được cất lại, đổi ý thì quay về được.</p>
    <div class="bk-list bk-hist">${histCache.map(h=>`<button data-k="r" data-stt="${h.stt}">${fmtTime(h.saved_at)}<small>${h.data&&Array.isArray(h.data.items)?sumOf(h.data):""}</small></button>`).join("")}</div>
    <div class="bk-list">${back}</div>`;
}
async function restoreVersion(stt){
  const h=histCache.find(x=>x.stt===stt); if(!h||!h.data||!Array.isArray(h.data.items)) return;
  if(!(await ask(`Quay lại bản ${fmtTime(h.saved_at)} (${sumOf(h.data)})?`))) return;
  await applyRestore(structuredClone(h.data)); say("Đã quay lại bản cũ ✿");
}

/* ---------- sổ bí mật: chủ shop bấm máy ảnh khi đang chỉnh sửa ---------- */
// dữ liệu ở bảng sotay dòng id=2, ảnh ở kho riêng tư "bimat"; máy chủ chỉ trả cho tài khoản chủ sổ
const SECRET_DEFAULT={pages:1,items:[
 {id:"s1",page:0,kind:"note",type:"viet",color:"p",label:"bí mật",text:"Chỗ này chỉ mình em thấy thôi — ghi giá nhập hàng, mẫu hoa sắp làm, ý tưởng chưa muốn khoe…",date:"",x:40,y:20,w:320,rot:-2,z:1}
]};
const SIGN_TTL=60*60*6;
let bookMode="pub", pubState=null, opening=false;
function rowId(){return bookMode==="secret"?2:1}
async function signSecret(st){
  const paths=st.items.map(i=>i.src).filter(x=>typeof x==="string"&&x.startsWith("bimat/")).map(x=>x.slice(6));
  if(!paths.length) return;
  const {data}=await sb.storage.from("bimat").createSignedUrls(paths,SIGN_TTL);
  (data||[]).forEach(d=>{if(d.signedUrl) SIGNED["bimat/"+d.path]=d.signedUrl});
}
async function openBook(which,fromHistory){
  if(which==="pub"&&!fromHistory&&ovTop()==="secret"){ovClose("secret");return} // đi qua lịch sử
  if(opening||which===bookMode) return; opening=true;
  try{
    await flush();
    if(which==="secret"){
      say("đang mở sổ bí mật…");
      let res; try{res=await sb.from("sotay").select("data,updated_at").eq("id",2).maybeSingle()}catch(e){res={error:e}}
      if(res.error){say("Chưa mở được sổ bí mật — thử lại nhé.");return}
      const sec=res.data&&res.data.data&&Array.isArray(res.data.data.items)?res.data.data:structuredClone(SECRET_DEFAULT);
      try{await signSecret(sec)}catch(e){}
      syncMark(2,{data:sec,updated_at:res.data?res.data.updated_at:null});
      pubState=state; state=sec; ovOpen("secret",()=>openBook("pub",true));
    }else if(pubState) state=pubState;
    bookMode=which; document.body.classList.toggle("secret",which==="secret");
    idx=0; select(null); render(); scrollTo(0,0);
    say(which==="secret"?"Sổ bí mật":"Đã về sổ chính");
  }finally{opening=false}
}
// đã đăng nhập (chủ sổ) thì bấm máy ảnh là mở / đóng sổ bí mật, không cần vào chế độ chỉnh sửa
async function onCamera(){
  if(!sb) return;
  if(!editing){let ss=null; try{({data:{session:ss}}=await sb.auth.getSession())}catch(e){} if(!ss) return}
  openBook(bookMode==="secret"?"pub":"secret");
}
try{sb&&sb.auth.onAuthStateChange((ev,ss)=>{document.body.classList.toggle("owner",!!ss);
  ["camera","add-photo","add-paper","add-note","eraser"].forEach(id=>$(id).tabIndex=ss?0:-1)})}catch(e){}
// xấp ảnh / giấy trắng / giấy nhớ trên bàn: chủ sổ bấm để thêm (tự vào chế độ chỉnh sửa); khách bấm không có gì
function ownerAdd(fn){
  if(!document.body.classList.contains("owner")) return;
  if(!loadOk){say("Chưa kết nối được máy chủ — tải lại trang rồi thử nhé.");return}
  if(!editing) setEditing(true);
  fn();
}
let noteI=0; const NOTE_C=["y","g","p"]; // mỗi lần bấm tập giấy nhớ: vàng → xanh → hồng
const addActs={
  "add-photo":()=>{addType="anh";$("file").click()},
  "add-paper":()=>openDraw(),
  "add-note":()=>add({kind:"note",type:"viet",color:NOTE_C[noteI++%3],label:"",text:"",date:new Date().toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit"}),w:220,...spot(220)})
};
for(const [id,fn] of Object.entries(addActs)){
  $(id).onclick=()=>ownerAdd(fn);
  $(id).onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();ownerAdd(fn)}};
}
$("camera").onclick=onCamera;
$("camera").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onCamera()}};

/* ---------- bảng vẽ tay: vẽ bằng chuột / ngón tay, dán vào sổ hoặc lưu về máy ---------- */
const DR=$("draw"), cv=$("dr-cv"), cx=cv.getContext("2d",{willReadFrequently:true});
// mỗi thao tác là một bước: nét vẽ {t:"s"}, đổ màu {t:"f"}, xoá hết {t:"c"}; hoàn tác / làm lại theo danh sách này
let acts=[], redo=[], cur=null, pend=null, tool="brush", dColor="#3a2c20", dSize=6;
let snap=null; // ảnh chụp sẵn sau lần đổ màu / xoá gần nhất để vẽ lại nhanh: {n, c}
const under=document.createElement("canvas");
const PRESET=[["Nâu mực","#3a2c20"],["Xanh đêm","#2f3b5a"],["Đỏ gạch","#c0504d"],["Cam đất","#d9783a"],["Vàng đèn","#e8b23a"],["Xanh lá","#6f9a4a"],["Xanh trời","#4a78a8"],["Tím hoa","#8a6bb0"],["Hồng phấn","#e58fa0"],["Nâu gỗ","#8b5a3c"],["Trắng","#ffffff"]];
const hasInk=()=>acts.length>0;
let drTarget=null, base=null; // đang vẽ tiếp tranh nào trong sổ (id), và ảnh nền của tranh đó
function drStyle(st){
  cx.lineCap="round"; cx.lineJoin="round";
  cx.globalAlpha=st.tool==="highlighter"?.35:1;
  cx.strokeStyle=cx.fillStyle=st.tool==="eraser"?"#fff":st.color; cx.lineWidth=st.size;
}
function drPaint(st){
  const q=st.pts; drStyle(st); cx.beginPath();
  if(q.length===1){cx.arc(q[0][0],q[0][1],st.size/2,0,Math.PI*2);cx.fill();cx.globalAlpha=1;return}
  cx.moveTo(q[0][0],q[0][1]);
  for(let i=1;i<q.length-1;i++) cx.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);
  const l=q[q.length-1]; cx.lineTo(l[0],l[1]); cx.stroke(); cx.globalAlpha=1;
}
function drFill(x,y,hex){ // đổ màu vùng cùng màu quanh điểm chạm
  const W=cv.width,H=cv.height; x=Math.floor(x); y=Math.floor(y); if(x<0||y<0||x>=W||y>=H) return;
  const img=cx.getImageData(0,0,W,H), d=img.data, p0=(y*W+x)*4, s=[d[p0],d[p0+1],d[p0+2]];
  const n=parseInt(hex.slice(1),16), f=[n>>16&255,n>>8&255,n&255];
  if(Math.abs(s[0]-f[0])<5&&Math.abs(s[1]-f[1])<5&&Math.abs(s[2]-f[2])<5) return;
  const tol=32, seen=new Uint8Array(W*H), st=[y*W+x];
  while(st.length){
    const i=st.pop(); if(seen[i]) continue; seen[i]=1; const p=i*4;
    if(Math.abs(d[p]-s[0])>tol||Math.abs(d[p+1]-s[1])>tol||Math.abs(d[p+2]-s[2])>tol) continue;
    d[p]=f[0];d[p+1]=f[1];d[p+2]=f[2];d[p+3]=255;
    const cx_=i%W; if(cx_>0)st.push(i-1); if(cx_<W-1)st.push(i+1); if(i>=W)st.push(i-W); if(i<W*(H-1))st.push(i+W);
  }
  cx.putImageData(img,0,0);
}
function drApply(a){
  if(a.t==="s") drPaint(a);
  else if(a.t==="f") drFill(a.x,a.y,a.color);
  else {cx.globalAlpha=1;cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height)}
}
function drSnap(){const c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;c.getContext("2d").drawImage(cv,0,0);snap={n:acts.length,c}}
function drRedraw(){
  let from=0; cx.globalAlpha=1;
  if(snap&&snap.n<=acts.length&&snap.c.width===cv.width&&snap.c.height===cv.height){cx.drawImage(snap.c,0,0);from=snap.n}
  else {snap=null;cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);if(base)cx.drawImage(base,0,0)}
  for(let i=from;i<acts.length;i++){drApply(acts[i]); if(acts[i].t!=="s") drSnap()}
  drHist();
}
function drHist(){$("dr-undo").disabled=!acts.length;$("dr-redo").disabled=!redo.length}
function drPush(a){acts.push(a);redo=[];drHist()}
// giấy ngang trên máy tính, giấy dọc trên điện thoại cầm dọc; chỉ đổi khi giấy còn trắng
function drOrient(){
  if(acts.length||redo.length||cur||drTarget) return;
  const tall=innerWidth<640&&innerHeight>innerWidth, w=tall?900:1500, h=tall?1200:1000;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;snap=null;drRedraw()}
}
function drFit(){
  const a=$("dr-area"); if(!a.clientWidth) return; drOrient();
  const k=Math.min((a.clientWidth-16)/cv.width,(a.clientHeight-16)/cv.height);
  cv.style.width=Math.floor(cv.width*k)+"px"; cv.style.height=Math.floor(cv.height*k)+"px";
}
const drRO=new ResizeObserver(drFit); drRO.observe($("dr-area"));
function drReset(){acts=[];redo=[];snap=null;cur=null;pend=null;drTarget=null;base=null;cv.width=cv.width;drOrient();drRedraw()}
// mở bảng vẽ: không có target = giấy trắng; có target = id của tranh vẽ trong sổ để vẽ tiếp
async function openDraw(target){
  if(DR.classList.contains("open")) return;
  target=typeof target==="string"?target:null;
  if(target!==drTarget){
    if(acts.length&&!(await ask("Bản vẽ đang dở (chưa dán) sẽ bị bỏ. Vẫn mở?"))) return;
    drReset();
    if(target){
      const it=find(target); if(!it||!it.src) return;
      say("đang mở tranh…");
      try{
        const img=new Image(); img.crossOrigin="anonymous"; img.src=srcOf(it.src); await img.decode();
        const k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
        cv.width=Math.round(img.naturalWidth*k); cv.height=Math.round(img.naturalHeight*k);
        base=document.createElement("canvas"); base.width=cv.width; base.height=cv.height;
        const g=base.getContext("2d"); g.fillStyle="#fff"; g.fillRect(0,0,cv.width,cv.height); g.drawImage(img,0,0,cv.width,cv.height);
        g.getImageData(0,0,1,1); // thử đọc: ảnh không cho phép thì báo lỗi ngay ở đây
        drTarget=target; drRedraw();
      }catch(err){drReset();say("Chưa mở được tranh này để vẽ tiếp — thử lại nhé.");return}
    }
  }
  $("dr-paste").querySelector("span").textContent=drTarget?"Lưu vào tranh":"Dán vào sổ";
  lockZoom(true); // trang đang chụm phóng to thì đưa về mặc định: bảng vẽ luôn mở ở cỡ chuẩn (bảng vẽ có phóng to riêng)
  select(null); DR.classList.add("open"); ovOpen("draw",()=>{DR.classList.remove("open");cur=null;pend=null;$("dr-sheet").classList.remove("open");lockZoom(false)});
  drZoom.reset();
  drOrient(); drFit(); drHist();
  setTimeout(()=>{if(DR.classList.contains("open")){drZoom.reset();drFit()}},400); // đợi trình duyệt thu nhỏ trang xong rồi canh lại
}
// khoá phóng to của trình duyệt (điện thoại): đặt tạm maximum-scale=1 thì trang tự về cỡ mặc định
const VPM=document.querySelector('meta[name="viewport"]'), VP0=VPM?VPM.content:"";
function lockZoom(on){ if(VPM) VPM.content=on?VP0+", maximum-scale=1, user-scalable=no":VP0 }
const closeDraw=()=>ovClose("draw"); // đóng tạm: mở lại vẫn còn bản vẽ
let handMode=false;
const drZoom=makeZoom($("dr-area"),cv,{max:5,oneFingerPan:()=>handMode,
  onPinch:()=>{pend=null;if(cur){acts.splice(acts.indexOf(cur),1);cur=null;drRedraw()}}}); // 2 ngón = phóng to, bỏ nét vừa chạm
$("dr-zin").onclick=()=>drZoom.by(1.5); $("dr-zout").onclick=()=>drZoom.by(1/1.5);
$("dr-hand").onclick=()=>{handMode=!handMode;$("dr-hand").classList.toggle("on",handMode);$("dr-hand").setAttribute("aria-pressed",handMode);DR.classList.toggle("hand",handMode)};
const drPt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
// cỡ nét tính theo giấy đang hiện trên màn hình, để 6px trên thanh trượt trông như 6px khi vẽ
const drK=()=>cv.width/(parseFloat(cv.style.width)||cv.width);
cv.addEventListener("pointerdown",e=>{
  if(cur||pend||handMode||drZoom.busy()) return; e.preventDefault();
  if(tool==="fill"){pend={id:e.pointerId,p:drPt(e)};return} // đổ màu khi nhấc tay, để chụm 2 ngón không bị đổ nhầm
  cv.setPointerCapture(e.pointerId);
  const k=drK(), size=tool==="highlighter"?Math.max(dSize*1.6,12)*k:tool==="eraser"?dSize*1.5*k:dSize*k;
  cur={t:"s",tool,color:dColor,size,pts:[drPt(e)],id:e.pointerId};
  if(tool==="highlighter"){under.width=cv.width;under.height=cv.height;under.getContext("2d").drawImage(cv,0,0)}
  drPush(cur); drPaint(cur);
});
cv.addEventListener("pointermove",e=>{
  if(!cur||e.pointerId!==cur.id) return;
  const evs=(e.getCoalescedEvents&&e.getCoalescedEvents().length)?e.getCoalescedEvents():[e];
  let grew=false;
  for(const ev of evs){
    const p=drPt(ev), q=cur.pts, last=q[q.length-1];
    if(Math.hypot(p[0]-last[0],p[1]-last[1])<1.5) continue;
    q.push(p); grew=true;
    if(cur.tool==="highlighter") continue;
    const n=q.length, b=q[n-2], from=n>2?[(q[n-3][0]+b[0])/2,(q[n-3][1]+b[1])/2]:q[0];
    drStyle(cur); cx.beginPath(); cx.moveTo(from[0],from[1]);
    cx.quadraticCurveTo(b[0],b[1],(b[0]+p[0])/2,(b[1]+p[1])/2); cx.stroke();
  }
  if(grew&&cur.tool==="highlighter"){cx.drawImage(under,0,0);drPaint(cur)} // dạ quang: vẽ lại cả nét một lần cho màu đều
});
const drEnd=e=>{
  if(pend&&e.pointerId===pend.id){
    const ok=e.type==="pointerup"&&!drZoom.busy()&&!drZoom.dragged(), p=pend.p; pend=null;
    if(ok){const a={t:"f",x:p[0],y:p[1],color:dColor};drPush(a);drFill(a.x,a.y,a.color);drSnap()}
    return;
  }
  if(cur&&e.pointerId===cur.id){cur=null;drRedraw()}
};
cv.addEventListener("pointerup",drEnd); cv.addEventListener("pointercancel",drEnd);
// bảng màu, cỡ nét, công cụ
function drMark(){
  $("dr-sw").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.c.toLowerCase()===dColor.toLowerCase()));
  $("dr-now").style.background=dColor; $("dr-color").value=dColor;
  DR.querySelectorAll("[data-tool]").forEach(b=>{b.classList.toggle("on",b.dataset.tool===tool);b.setAttribute("aria-pressed",b.dataset.tool===tool)});
  DR.classList.toggle("filling",tool==="fill");
  const show=tool==="eraser"?"#d8c9ad":dColor, op=tool==="highlighter"?.45:1, s=$("dr-dot"), big=$("dr-prev-dot"), m=Math.min(Math.max(dSize*.5,4),24);
  s.style.width=s.style.height=m+"px"; s.style.background=show; s.style.opacity=op;
  big.style.width=big.style.height=dSize+"px"; big.style.background=tool==="eraser"?"#fff":dColor; big.style.opacity=op;
  $("dr-px").textContent=dSize+"px"; $("dr-prev-t").textContent=dSize+" px";
}
$("dr-sw").innerHTML=PRESET.map(([n,h])=>`<button data-c="${h}" style="background:${h}" aria-label="Màu ${n}"></button>`).join("");
const pickColor=h=>{dColor=h;if(tool==="eraser")tool="brush";drMark()};
$("dr-sw").querySelectorAll("button").forEach(b=>b.onclick=()=>pickColor(b.dataset.c));
$("dr-color").addEventListener("input",e=>pickColor(e.target.value));
DR.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{tool=b.dataset.tool;drMark()});
let prevT;
$("dr-size").addEventListener("input",e=>{dSize=+e.target.value;drMark();clearTimeout(prevT);$("dr-prev").classList.add("on")});
const hidePrev=()=>{clearTimeout(prevT);prevT=setTimeout(()=>$("dr-prev").classList.remove("on"),350)};
["change","pointerup","touchend"].forEach(t=>$("dr-size").addEventListener(t,hidePrev));
// hoàn tác / làm lại / xoá
const drUndo=()=>{if(cur||!acts.length)return;redo.push(acts.pop());drRedraw();say("Đã hoàn tác")};
const drRedo=()=>{if(cur||!redo.length)return;acts.push(redo.pop());drRedraw();say("Đã làm lại")};
$("dr-undo").onclick=drUndo; $("dr-redo").onclick=drRedo;
const sheetClose=()=>$("dr-sheet").classList.remove("open");
$("dr-clear").onclick=()=>{if(!hasInk()&&!base)return;$("dr-sheet").classList.add("open");$("dr-yes").focus()};
$("dr-no").onclick=sheetClose; $("dr-sheet").onclick=e=>{if(e.target===$("dr-sheet"))sheetClose()};
$("dr-yes").onclick=()=>{const a={t:"c"};drPush(a);drApply(a);drSnap();sheetClose();say("Đã xoá sạch trang vẽ")};
$("dr-theme").onclick=()=>{const d=DR.classList.toggle("dark");say(d?"Đã bật giao diện tối":"Đã bật giao diện sáng")};
$("dr-close").onclick=closeDraw; // đóng tạm: mở lại vẫn còn bản vẽ
const drBlob=type=>new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error("toBlob")),type,.9));
$("dr-save").onclick=async()=>{
  if(!hasInk()&&!drTarget){say("Vẽ gì đó trước đã nhé ✎");return}
  const url=URL.createObjectURL(await drBlob("image/png")), a=document.createElement("a");
  a.href=url; a.download="tranh-ve-"+new Date().toLocaleDateString("vi-VN").replace(/\//g,"-")+".png";
  document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),5000);
  say("Đang tải ảnh PNG về máy…");
};
$("dr-paste").onclick=async()=>{
  if(!hasInk()){say(drTarget?"Chưa vẽ thêm gì nhé ✎":"Vẽ gì đó trước đã nhé ✎");return}
  const b=$("dr-paste"); b.disabled=true; say(drTarget?"đang lưu tranh…":"đang dán vào sổ…");
  try{
    const src=await upload(await drBlob("image/jpeg")), w=cv.width>cv.height?320:250;
    const it=drTarget&&find(drTarget);
    closeDraw(); drReset();
    if(it){it.src=src; save(); render(); say("Đã lưu tranh vẽ tiếp ✿")} // giữ ảnh cũ trên kho cho lịch sử / bản sao lưu
    else {add({kind:"photo",type:"ve",src,caption:"",tape:TAPES[Math.floor(Math.random()*4)],w,...spot(w)}); say("Đã dán tranh vào sổ ✿")}
  }catch(err){say("Chưa dán được — thử lại nhé.")}
  b.disabled=false;
};
drMark();
addEventListener("keydown",e=>{
  if(!DR.classList.contains("open")||$("ask").classList.contains("open")) return;
  if(e.key==="Escape"&&$("dr-sheet").classList.contains("open")){e.preventDefault();e.stopImmediatePropagation();sheetClose();return}
  const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&(k==="y"||(k==="z"&&e.shiftKey))){e.preventDefault();drRedo()}
  else if((e.ctrlKey||e.metaKey)&&k==="z"){e.preventDefault();drUndo()}
});

/* ---------- xem bài ---------- */
const R=$("reader");
pagesEl.addEventListener("click",e=>{
  if(editing||swiped) return;
  const d=e.target.closest(".item"); if(!d) return;
  const it=find(d.dataset.id), p=posts[it.post];
  const art=it.kind==="photo"?(it.src?`<img src="${String(srcOf(it.src)).replace(/[&"<>]/g,c=>"&#"+c.charCodeAt(0)+";")}" alt="">`:DRAW[it.art]||""):"";
  $("rc").innerHTML=art?`<div class="rc-view" id="rc-view"><div class="rc-in" id="rc-in">${art}</div></div>`:""; $("rc").style.display=art?"":"none";
  if(art) bindCoverZoom();
  const first=(it.text||"").split("\n")[0];
  $("rt").textContent=p?p.t:(it.caption||it.label||first.slice(0,60)||"…");
  $("rd").textContent=p?p.d:(it.date||"");
  const body=p?p.b:(it.kind==="note"?[it.text]:[]);
  $("rb").replaceChildren(...body.map(t=>{const q=document.createElement("p");q.textContent=t;return q}));
  if(!R.classList.contains("open")){R.classList.add("open");ovOpen("reader",()=>R.classList.remove("open"))}
  $("pg-sc").scrollTop=0;
});
R.onclick=e=>{if(e.target===R||e.target.closest(".x"))ovClose("reader")};
// bấm ảnh trong bài để xem phóng to
const Z=$("zoom"), zmIn=$("zm-in"), zm=makeZoom($("zm-area"),zmIn,{max:8,doubleTap:true,onChange:()=>zmPlace()});
function zmPlace(){ // đặt dấu × lên góc trên bên phải của ảnh, không để ra ngoài màn hình
  if(!Z.classList.contains("open")) return;
  const r=zmIn.getBoundingClientRect(), x=$("zm-x"), vw=document.documentElement.clientWidth, vh=innerHeight;
  x.style.left=Math.max(8,Math.min(vw-52,r.right-26))+"px"; x.style.top=Math.max(8,Math.min(vh-52,r.top-18))+"px";
}
addEventListener("resize",zmPlace);
// trong khung xem bài: đưa chuột lên ảnh và cuộn để phóng to dần ngay tại chỗ, kéo để xem chỗ khác
let rcZoom=null;
function bindCoverZoom(){
  rcZoom=makeZoom($("rc-view"),$("rc-in"),{max:6,oneFingerPan:()=>true,
    onChange:k=>$("rc").classList.toggle("zoomed",k>1.001)});
  const im=$("rc-in").querySelector("img"); if(im&&!im.complete) im.onload=()=>rcZoom.reset();
}
$("rc").onclick=()=>{
  if(rcZoom&&rcZoom.dragged()) return; // vừa kéo ảnh thì không mở toàn màn hình
  zmIn.innerHTML=$("rc-in").innerHTML; Z.classList.add("open"); zm.reset();
  const im=zmIn.querySelector("img"); if(im&&!im.complete) im.onload=()=>zm.reset();
  ovOpen("zoom",()=>Z.classList.remove("open"));
};
$("zm-x").onclick=()=>ovClose("zoom");
// Esc: đóng lớp trên cùng (trừ khi đang hỏi "đồng ý / thôi")
addEventListener("keydown",e=>{
  if(e.key!=="Escape"||$("ask").classList.contains("open")) return;
  const t=ovTop(); if(t&&t!=="secret") ovClose(t);
});

layout();
let ready=false;
const start=()=>{if(ready)return;ready=true;render()};
loadState().then(ok=>{if(!ready){loadOk=ok;start()}});
setTimeout(start,6000); // mạng chậm quá thì hiện trang mẫu (không cho sửa để khỏi ghi đè)
// điện thoại đôi khi báo kích thước màn hình muộn: tính lại thêm vài lần
setTimeout(layout,300); setTimeout(layout,1000); addEventListener("orientationchange",()=>setTimeout(layout,300));
