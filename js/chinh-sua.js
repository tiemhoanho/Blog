/* Sổ của Mai — Chế độ chỉnh sửa: đăng nhập, chọn / kéo / xoay / đổi cỡ món, thêm ảnh, trang, đăng xuất */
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
// ảnh cuối trang đầu: đổi ảnh, viết mô tả
{
  const inp=document.createElement("input"); inp.type="file"; inp.accept="image/*"; inp.hidden=true; document.body.append(inp);
  $("ab-pic").onclick=()=>{if(editing) inp.click()};
  inp.onchange=async()=>{
    const f=inp.files[0]; inp.value=""; if(!f) return;
    try{
      say("đang tải ảnh lên…"); const src=await upload(await shrink(f));
      const a={...aboutOf(),src,alt:""}; state.about=a; save(); drawAbout(); await askAboutAlt();
    }catch(err){say("Không mở được ảnh "+f.name)}
  };
  $("ab-alt").onclick=()=>{if(editing) askAboutAlt()};
}
async function askAboutAlt(){
  const a=aboutOf();
  const v=await ask("Mô tả ngắn ảnh này (cho người khiếm thị nghe, có thể bỏ trống):",{value:a.alt||"",placeholder:"Ví dụ: Em đang móc len bên cửa sổ",yes:"Lưu",no:"Bỏ qua"});
  if(v===null||v===(a.alt||"")) return;
  state.about={...a,alt:v}; save(); drawAbout();
}
// hỏi mô tả ảnh (giúp người khiếm thị nghe được ảnh có gì); bỏ trống thì dùng chú thích
async function askAlt(it){
  const v=await ask("Mô tả ngắn ảnh này (cho người khiếm thị nghe, có thể bỏ trống):",{value:it.alt||"",placeholder:"Ví dụ: Bó hoa cẩm chướng len màu hồng",yes:"Lưu",no:"Bỏ qua"});
  if(v===null||v===(it.alt||"")) return;
  it.alt=v; save(); const d=pagesEl.querySelector(`[data-id="${it.id}"] .pic img`); if(d) d.alt=altOf(it);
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
  if(e.target.classList.contains("h-alt")){e.preventDefault();askAlt(it);return}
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
  const a=e.target.closest(".about [data-a]");
  if(a){state.about={...aboutOf(),[a.dataset.a]:a.innerText.replace(/\n$/,"")}; save(); return}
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
      const it={kind:"photo",type:addType,src,caption:"",alt:"",tape:TAPES[Math.floor(Math.random()*4)],w:260,...spot(260)};
      add(it); await askAlt(it);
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
