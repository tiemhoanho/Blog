/* Sổ của Mai — Bảng vẽ tay */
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
// khoá phóng to của trình duyệt (điện thoại) khi đang vẽ: đặt tạm maximum-scale=1 thì trang tự về cỡ mặc định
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
    else {add({kind:"photo",type:"ve",src,caption:"",alt:"Tranh vẽ tay",tape:TAPES[Math.floor(Math.random()*4)],w,...spot(w)}); say("Đã dán tranh vào sổ ✿")}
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
