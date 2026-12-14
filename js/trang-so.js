/* Sổ của Mai — Vẽ cuốn sổ: các món, trang, tỉ lệ vừa màn hình, sang trang, vuốt, kéo xuống làm mới */
/* ---------- vẽ các món lên trang ---------- */
// mô tả ảnh cho người dùng trình đọc màn hình (alt): mô tả riêng → chú thích → loại ảnh
const altOf=it=>(it.alt||"").trim()||(it.caption||"").trim()||(it.type==="ve"?"Tranh vẽ":"Ảnh");
function field(tag,cls,f,text,ph){const e=document.createElement(tag);e.className=cls;e.dataset.f=f;e.dataset.ph=ph;e.textContent=text||"";return e}
function makeItem(it){
  const d=document.createElement("div");
  d.className="item "+it.kind+(it.kind==="note"?" "+it.color:"");
  d.dataset.id=it.id; d.dataset.type=it.type;
  if(it.kind==="photo"){
    const t=document.createElement("span");t.className="tape t-"+(it.tape||"sun");d.append(t);
    const pic=document.createElement("div");pic.className="pic";
    if(it.src){const im=new Image();im.loading="lazy";im.decoding="async";im.src=srcOf(it.src);im.alt=altOf(it);im.draggable=false;pic.append(im)}
    d.append(pic, field("span","cap","caption",it.caption,"Chú thích…"));
  }else{
    d.append(field("span","label","label",it.label,"Nhãn"), field("span","txt","text",it.text,"Viết gì đó…"), field("small","","date",it.date,"Ngày"));
  }
  for(const [c,s] of [["h-del","×"],["h-rot","⟳"],["h-size","⤡"],["h-w","↔"],["h-h","↕"]]){const h=document.createElement("span");h.className="h "+c;h.textContent=s;d.append(h)}
  if(it.kind==="photo"){const h=document.createElement("span");h.className="h h-alt";h.textContent="i";h.title="Mô tả ảnh";d.append(h)} // mô tả ảnh (alt)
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
    if(p===0&&bookMode!=="secret"){drawAbout();sh.append(ABOUT)}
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
function setEditable(){pagesEl.querySelectorAll(".board [data-f], .about [data-a]").forEach(e=>e.contentEditable=editing?"true":"false")}
// ảnh + lời giới thiệu cuối trang đầu
const aboutOf=()=>({...ABOUT_MAC,...(state.about||{})});
function drawAbout(){
  const a=aboutOf(), im=$("ab-img"), src=srcOf(a.src);
  if(im.getAttribute("src")!==src) im.src=src;
  im.alt=(a.alt||"").trim()||(a.cap||"").trim()||"Ảnh";
  for(const k of ["cap","text"]){const e=ABOUT.querySelector(`[data-a="${k}"]`); if(document.activeElement!==e&&e.textContent!==a[k]) e.textContent=a[k]}
}

/* ---------- tỉ lệ: cả cảnh luôn vừa khít màn hình (không cuộn) ---------- */
let P, lastLay="";
const zoomed=()=>!!(window.visualViewport&&window.visualViewport.scale>1.01); // người xem đang chụm hai ngón phóng to
function layout(){
  const vv=window.visualViewport;
  if(zoomed()&&lastLay) return; // đang phóng to: giữ nguyên bố cục, không tính lại / vẽ lại cả cuốn sổ mỗi khung hình (chống giật)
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
// chụm hai ngón trên ảnh đang xem / bảng vẽ: chỉ phóng ảnh đó, không phóng cả trang (lớp chặn cho trình duyệt không nghe touch-action)
document.addEventListener("touchmove",e=>{if(e.touches.length>1&&e.target.closest&&e.target.closest(".rc-view,.zm-area,.dr-area,.dr-cv")) e.preventDefault()},{passive:false});
["gesturestart","gesturechange"].forEach(t=>document.addEventListener(t,e=>{if(e.target.closest&&e.target.closest(".rc-view,.zm-area,.dr-area")) e.preventDefault()},{passive:false})); // Safari iPhone
// đánh dấu "đang phóng to" để mở khoá kéo tự do (mặc định chỉ cho kéo xuống để làm mới trang); thu nhỏ về như cũ thì canh lại bố cục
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
