/* Sổ của Mai — Dùng chung: hộp hỏi, lớp nổi + nút quay lại, phóng to / kéo, thông báo, biến trạng thái */
const $=id=>document.getElementById(id);
// hộp hỏi và thông báo ngay trong trang (trang trên web không được dùng confirm/alert)
// ask(câu hỏi) → true / false.  ask(câu hỏi, {value, placeholder, yes, no}) → hiện ô nhập chữ, trả về chữ đã gõ (bấm nút "không" thì null)
function ask(msg,opt){return new Promise(res=>{const a=$("ask"), inp=$("ask-in"), text=!!opt;$("ask-q").textContent=msg;
  inp.hidden=!text; if(text){inp.value=opt.value||"";inp.placeholder=opt.placeholder||""}
  $("ask-yes").textContent=text&&opt.yes||"Đồng ý"; $("ask-no").textContent=text&&opt.no||"Thôi";
  a.classList.add("open"); (text?inp:$("ask-yes")).focus();
  const done=v=>{a.classList.remove("open");$("ask-yes").onclick=$("ask-no").onclick=a.onclick=inp.onkeydown=null;res(text?(v?inp.value.trim():null):v)};
  inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();done(true)}};
  // trên điện thoại, lần chạm vừa mở hộp còn gửi theo một cú "click" ngay sau đó: bỏ qua các cú bấm trong 450ms đầu
  // để hộp không tự đóng (hay tự đồng ý) khi chưa kịp đọc
  const t0=performance.now(), fresh=()=>performance.now()-t0<450;
  $("ask-yes").onclick=()=>{if(!fresh())done(true)};$("ask-no").onclick=()=>{if(!fresh())done(false)};a.onclick=e=>{if(e.target===a&&!fresh())done(false)}})}
// mỗi lớp mở ra (xem bài, ảnh, bảng vẽ, đăng nhập, sổ bí mật) thêm một bước vào lịch sử,
// nên vuốt / bấm "quay lại" trên điện thoại chỉ đóng lớp đó chứ không thoát trang
const OV=[];
// đang mở lớp nổi (xem bài, xem ảnh, bảng vẽ, hộp hỏi…): khoá trang web phía sau, kéo trong lớp nổi không kéo theo trang
const ovMark=()=>document.documentElement.classList.toggle("ov",OV.some(o=>o.tag!=="secret")); // sổ bí mật là một trang, không phải lớp nổi: không khoá cuộn
function ovOpen(tag,close){OV.push({tag,close});ovMark();try{history.pushState({ov:OV.length},"")}catch(e){}}
function ovClose(tag){if(OV.length&&(!tag||OV[OV.length-1].tag===tag)) history.back()}
const ovTop=()=>OV.length?OV[OV.length-1].tag:null;
addEventListener("popstate",()=>{const o=OV.pop(); if(o) o.close(); ovMark()});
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
