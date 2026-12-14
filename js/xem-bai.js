/* Sổ của Mai — Xem bài, xem ảnh phóng to */
/* ---------- xem bài ---------- */
const R=$("reader");
pagesEl.addEventListener("click",e=>{
  if(editing||swiped) return;
  const d=e.target.closest(".item"); if(!d) return;
  const it=find(d.dataset.id), p=posts[it.post];
  const art=it.kind==="photo"?(it.src?`<img src="${String(srcOf(it.src)).replace(/[&"<>]/g,c=>"&#"+c.charCodeAt(0)+";")}" alt="${altOf(it).replace(/[&"<>]/g,c=>"&#"+c.charCodeAt(0)+";")}">`:""):"";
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
