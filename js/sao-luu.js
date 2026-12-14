/* Sổ của Mai — Băng dính “Đang sửa”: sao lưu, mở bản sao lưu, quay lại bản cũ, đổi mật khẩu, hướng dẫn nút */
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
    <button data-k="pw">🔑 Đổi mật khẩu</button>
    <button data-k="help">❓ Các nút dùng để làm gì</button></div>`;
}
const HELP=[["Bút chì","Vào / thoát chế độ sửa"],["Băng dính “Đang sửa”","Mở menu này"],["Xấp ảnh","Thêm ảnh"],["Tờ giấy trắng","Vẽ tay"],
  ["Tập giấy nhớ","Thêm giấy nhớ (bấm tiếp để đổi màu)"],["Máy ảnh","Sang sổ bí mật / về sổ chính"],["Cục tẩy","Đăng xuất"],
  ["× · ⟳","Xoá món · xoay"],["⤡ · ↔ · ↕","Đổi cỡ · kéo rộng · kéo dài"],["✎","Vẽ tiếp lên tranh vẽ tay"],["i","Mô tả ảnh (cho người khiếm thị)"],
  ["‹ ›","Sang trang (hoặc vuốt ngang)"],["+ · góc “Trang mới”","Thêm trang"],["Dời lên trước / ra sau","Đổi thứ tự trang"],["Bỏ trang trống","Xoá trang không còn gì"]];
function showHelp(){
  $("bk-q").textContent="Các nút dùng để làm gì";
  $("bk-body").innerHTML=`<dl class="bk-help">${HELP.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    <div class="bk-list"><button data-k="menu">‹ Quay lại</button></div>`;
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
const fileSrcs=st=>[...new Set([...st.items.map(i=>i.src),st.about&&st.about.src].filter(s=>typeof s==="string"&&s&&!s.startsWith("data:")&&s!=="images/hoa-len.png"))];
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
  else if(k==="help") showHelp();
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
  for(const it of [...st.items,...(st.about?[st.about]:[])]){ // ảnh trên mạng đã mất thì tải lại từ file sao lưu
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
