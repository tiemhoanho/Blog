/* Sổ của Mai — Máy chủ Supabase: tải / lưu cuốn sổ, gộp khi sửa trên 2 máy cùng lúc */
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
  // ảnh + lời giới thiệu: máy này không sửa thì lấy của máy kia
  const about=same(l.about,b&&b.about)?r.about:l.about;
  return {...r,...l,pages:Math.max(l.pages||1,r.pages||1),items:out,...(about?{about}:{})};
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
