/* Sổ của Mai — Khởi động trang (file cuối cùng) */
layout();
let ready=false;
const start=()=>{if(ready)return;ready=true;render()};
loadState().then(ok=>{if(!ready){loadOk=ok;start()}});
setTimeout(start,6000); // mạng chậm quá thì hiện trang mẫu (không cho sửa để khỏi ghi đè)
// điện thoại đôi khi báo kích thước màn hình muộn: tính lại thêm vài lần
setTimeout(layout,300); setTimeout(layout,1000); addEventListener("orientationchange",()=>setTimeout(layout,300));
