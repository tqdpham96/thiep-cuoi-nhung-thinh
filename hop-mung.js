// Hộp mừng cưới. Điền tài khoản thật vào MUNG (bin = mã ngân hàng 6 số của Napas), đổi "mau" thành false,
// rồi chạy tools/ma-qr.py để tạo lại hai ảnh mã QR trong img/.
const MUNG={
"re":{"mau":false,"ten":"Đức Thịnh","bin":"970422","nganHang":"MB Bank","so":"0913310896","chuThe":"PHAM QUY DUC THINH"},
"dau":{"mau":false,"ten":"Phương Nhung","bin":"970418","nganHang":"BIDV","so":"8885065970","chuThe":"TRAN PHUONG NHUNG"}
};
{const q=$('qua'),o=s=>q.querySelector(s),pb=$$('.pb'),tab=[...q.querySelectorAll('.tab button')],chep=o('.chep'),luu=o('.luu');let ai='re',id=0;
const nhom=s=>s.length===10?s.replace(/(\d{4})(\d{3})(\d{3})/,'$1 $2 $3'):s.replace(/(\d{4})(?=\d)/g,'$1 '),nhan=(b,s)=>{NN.chu(b,s)};
const ve=k=>{ai=k;const m=MUNG[k];o('.ho').textContent=m.ten;o('.anhqr img').src=`img/qr-${k}.png?v=2`;o('.mau').hidden=!m.mau;NN.chu(o('.nh'),m.nganHang);o('.so').textContent=nhom(m.so);o('.chu').textContent=m.chuThe;
  tab.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));nhan(chep,'Sao chép số tài khoản')};
tab.forEach(b=>b.onclick=()=>{if(b.dataset.k===ai)return;ve(b.dataset.k);o('.ruot').animate([{opacity:0},{opacity:1}],{duration:500,easing:'ease-out'})});
// phong bì mở nắp trước, rồi tấm thẻ mới thả xuống
pb.forEach(b=>b.onclick=()=>{if(b.classList.contains('mo'))return;b.classList.add('mo');ve(b.dataset.k);setTimeout(()=>{q.showModal();q.scrollTop=0},1150)});
q.addEventListener('close',()=>pb.forEach(b=>b.classList.remove('mo')));
chep.onclick=async()=>{const s=MUNG[ai].so;let ok=true;try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement('textarea');t.value=s;t.style.cssText='position:fixed;opacity:0';q.append(t);t.select();try{ok=document.execCommand('copy')}catch{ok=false}t.remove()}
  nhan(chep,ok?'Đã sao chép':'Nhấn giữ số tài khoản để chép');clearTimeout(id);id=setTimeout(()=>nhan(chep,'Sao chép số tài khoản'),2400)};
// điện thoại: mở bảng chia sẻ để lưu thẳng vào thư viện ảnh; máy tính: tải tệp về
luu.onclick=async()=>{const src=o('.anhqr img').src,ten=`qr-mung-cuoi-${ai==='re'?'chu-re':'co-dau'}.png`;
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare)try{const f=new File([await(await fetch(src)).blob()],ten,{type:'image/png'});if(navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}
  const a=document.createElement('a');a.href=src;a.download=ten;document.body.append(a);a.click();a.remove()};
ve('re')}
