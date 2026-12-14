/* Sổ của Mai — Sổ bí mật và các đồ vật trên bàn của chủ sổ (máy ảnh, xấp ảnh, giấy trắng, giấy nhớ) */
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
