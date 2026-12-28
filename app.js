const $=i=>document.getElementById(i), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const WED=new Date('2027-01-23T11:00:00+07:00'), Y=2027, M=1, D=23;
const ALBUM=['a2','a1','a3','manh2','a4','bride','groom','a5','a6','a7','a8','a9','a10','a11'];
// Google Form nhận câu trả lời: link .../formResponse và mã entry của từng câu
const GF={url:'https://docs.google.com/forms/d/e/1FAIpQLSdAd9jjCc8Yw9JYJjIw4fy_CZ3n7_iDIxzuqAxfbhENHpeIqg/formResponse',ten:'entry.1996515951','loi-nhan':'entry.1555842566','tham-du':'entry.1768482207','so-nguoi':'entry.2003505056','khach-cua':'entry.1642000134'};

// ----- lịch -----
{const off=(new Date(Y,M-1,1).getDay()+6)%7,n=new Date(Y,M,0).getDate();
$('grid').innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<b>${d}</b>`).join('')+'<i></i>'.repeat(off)+Array.from({length:n},(_,i)=>i+1===D?`<span class="d"><svg viewBox="0 0 40 38"><path d="M20 35C6 25 2 18 3 11 4 3 15 1 20 10 25 1 36 3 37 11c1 7-4 14-17 24Z"/></svg>${D}</span>`:`<span>${i+1}</span>`).join('')}

// ----- đếm ngược -----
{const p=n=>String(n).padStart(2,'0');
$('cd').innerHTML=['ngày','giờ','phút','giây'].map(t=>`<div><b class="key"></b><small>${t}</small></div>`).join('');
const s=[...$('cd').querySelectorAll('b')];
const tick=()=>{const t=Math.max(0,Math.floor((WED-Date.now())/1000));[Math.floor(t/86400),p(Math.floor(t/3600)%24),p(Math.floor(t/60)%60),p(t%60)].forEach((v,i)=>{if(s[i].textContent!=v)s[i].textContent=v})};tick();setInterval(tick,1000)}

// ----- album -----
{const rail=$('rail');let cur=0;
rail.innerHTML=ALBUM.map((n,i)=>`<button type="button" class="${i?'':'on'}" aria-label="Phóng to ảnh ${i+1}"><img src="img/${n}.jpg" alt="Ảnh cưới ${i+1}" loading="lazy"></button>`).join('');
const k=[...rail.children];
const go=i=>{i=(i+k.length)%k.length;rail.scrollTo({left:k[i].offsetLeft-(rail.clientWidth-k[i].offsetWidth)/2,behavior:'smooth'})};
const mark=i=>{cur=i;k.forEach((b,j)=>b.classList.toggle('on',j===i));$('bar').style.setProperty('--p',(i+1)/k.length)};mark(0);
$('pv').onclick=()=>go(cur-1);$('nx').onclick=()=>go(cur+1);
rail.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(cur+d)}};
rail.addEventListener('scroll',()=>{const i=Math.max(0,Math.min(k.length-1,Math.round(rail.scrollLeft/(k[1].offsetLeft-k[0].offsetLeft))));if(i!==cur)mark(i)},{passive:true});
k.forEach((b,i)=>b.onclick=()=>{if(i!==cur)return go(i);$('lb').querySelector('img').src=b.firstChild.src;$('lb').showModal()})}
$$('dialog').forEach(d=>d.onclick=e=>{if(e.target===d||e.target.closest('.x'))d.close()});

// ----- xác nhận tham dự -----
{const f=$('f'),so=$('so');
const sync=()=>{const no=f.elements['tham-du'].value.startsWith('Xin lỗi');so.hidden=so.disabled=no};
f.addEventListener('change',sync);
f.onsubmit=async e=>{e.preventDefault();const b=$('send'),t=b.textContent,er=$('er'),d=new FormData(f),p=new URLSearchParams();
er.hidden=true;b.disabled=true;b.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';
for(const k in GF)if(k!=='url'&&d.get(k))p.append(GF[k],d.get(k).replace(/\s*\n\s*/g,' '));
try{if(!d.get('bo-trong'))await fetch(GF.url,{method:'POST',mode:'no-cors',body:p});f.reset();sync();$('ty').showModal()}catch{er.hidden=false}
b.disabled=false;b.textContent=t}}

// ----- nhạc: bắt đầu khi khách chạm "Mở thiệp" -----
const au=$('au'),mu=$('mu');let want=false;
const play=()=>{want=true;au.play().catch(()=>{})};
mu.onclick=()=>{if(au.paused)play();else{want=false;au.pause()}};
au.onplay=au.onpause=()=>{const on=!au.paused;mu.classList.toggle('on',on);mu.setAttribute('aria-pressed',on)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)au.pause();else if(want)play()});

// ----- cô dâu chú rể trên đai giấy và ở phần kết (vẽ trong nhay.js) -----
const doi=new Set(),veDoi=(e,o)=>{const c=document.createElement('canvas');e.append(c);const d=nhay(c,o);d.thay=true;doi.add(d);return d};

// ----- hiệu ứng -----
$$('.wr').forEach(e=>{const w=document.createElement('span');w.append(...e.childNodes);e.append(w)});
const show=e=>e.classList.add('in'),FX='.r,.wr,.dw,.mono,#grid,#tl li',hero=$('hero'),end=$('end');
const watch=(els,o)=>{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){show(x.target);io.unobserve(x.target)}}),o);els.forEach(e=>io.observe(e))};
const start=()=>{hero.classList.add('go');hero.querySelectorAll(FX).forEach(show)};
if(!('IntersectionObserver' in window)){root.classList.remove('js');root.classList.remove('lock')}
else{
  watch($$(FX).filter(e=>!hero.contains(e)&&!end.contains(e)&&!e.closest('#cover')),{threshold:.1,rootMargin:'0px 0px -7% 0px'});
  // phần kết nằm sẵn dưới tờ giấy: đợi mép giấy nhấc lên mới chạy
  const nhac=()=>{if($('lift').getBoundingClientRect().top<innerHeight*.7){end.querySelectorAll(FX).forEach(show);removeEventListener('scroll',nhac)}};addEventListener('scroll',nhac,{passive:true});

  const cover=$('cover'),guest=(new URLSearchParams(location.search).get('khach')||'').normalize('NFC').trim().slice(0,60);
  if(guest){$('guest').textContent=guest;$('guest').hidden=false}
  if(location.hash){cover.remove();start()}
  else{
    root.classList.add('lock');scrollTo(0,0);
    const pic=hero.querySelector('img');
    Promise.race([Promise.all([document.fonts?.ready,pic.decode?.().catch(()=>{})]),new Promise(k=>setTimeout(k,4000))]).then(()=>cover.querySelectorAll(FX).forEach(show));
    // ô cửa vòm khoét trên giấy bìa: đo chỗ trống trong cột chữ, cắt giấy đúng chỗ đó và thu ảnh mở đầu vào vừa khung
    const cua=cover.querySelector('.cua'),to=cover.querySelector('.to'),fig=hero.querySelector('figure');hero.classList.add('cho');
    let den;const do_=()=>{const r=cua.getBoundingClientRect(),W=innerWidth,H=innerHeight,w=r.width,h=r.height+cover.querySelector('.band').offsetHeight*.4,x=r.left,y=r.top,R=w/2,s=(k,v)=>cover.style.setProperty(k,v);
      s('--x',x+'px');s('--y',y+'px');s('--w',w+'px');s('--h',h+'px');
      to.style.clipPath=`path(evenodd,"M0 0H${W}V${H}H0ZM${x} ${y+h}V${y+R}A${R} ${R} 0 0 1 ${x+w} ${y+R}V${y+h}Z")`;
      // hai gương mặt nằm quanh điểm (.56, .37) của ảnh gốc 2:3
      const f=fig.getBoundingClientRect(),iw=Math.max(f.width,f.height/1.5),ih=iw*1.5,px=(f.width-iw)*.5+iw*.56,py=(f.height-ih)*.34+ih*.37,k=Math.max(w*1.2/f.width,h*1.13/f.height),cx=x+w/2-f.left,cy=y+r.height*.5-f.top;
      const giu=(v,a,b)=>Math.min(a,Math.max(b,v)),tx=giu(cx-px*k,x-f.left,x+w-f.left-f.width*k),ty=giu(cy-py*k,y-f.top,y+h-f.top-f.height*k);
      hero.style.setProperty('--thu',`translate(${tx}px,${ty}px) scale(${k})`);den={tx,ty,k,K:Math.max(W/w,H/h)*1.6}};
    do_();const ro=window.ResizeObserver?new ResizeObserver(do_):null;ro?.observe(cua);ro?.observe(cover);
    // ô cửa và ảnh cùng phóng lên như ống kính tiến tới; ảnh dừng êm ở cỡ thật, còn ô cửa đi tiếp ra ngoài màn hình
    const vao=()=>{const {tx,ty,k,K}=den,n=48,A=[],B=[];for(let i=0;i<=n;i++){const t=i/n,e=t*t*(3-2*t),S=K**e,z=k*S,q=i<n?z/(1+z**10)**.1:1,m=(1-q)/(1-k);A.push({transform:`scale(${S})`});B.push({transform:`translate(${tx*m}px,${ty*m}px) scale(${q})`})}
      const o={duration:2000,easing:'linear',fill:'forwards'};cover.querySelector('.lop').animate(A,o);const b=hero.querySelector('img').animate(B,o);b.onfinish=()=>b.cancel()};
    // chạm vào nút hay bất cứ đâu trên bìa: đai giấy tuột xuống, rồi khách đi xuyên qua ô cửa vào trong ảnh
    const duoBia=veDoi(cover.querySelector('.band'),{net:'#3f521f',vua:.81,san:.125,day:2.4});duoBia.play();
    cover.onclick=()=>{cover.onclick=null;ro?.disconnect();play();$('open').blur();cover.classList.add('go');
      setTimeout(()=>{cover.classList.add('open');vao();hero.classList.remove('cho');setTimeout(()=>{root.classList.remove('lock');start()},1050);setTimeout(()=>{duoBia.pause();doi.delete(duoBia);cover.remove()},2100)},600)};
  }
}
// chiều cao trang ảnh, để giấy bắt đầu phủ đúng lúc khách xem hết ảnh
{const set=e=>e.style.setProperty('--h',e.offsetHeight+'px');$$('.pin').forEach(e=>{set(e);if(window.ResizeObserver)new ResizeObserver(()=>set(e)).observe(e)})}
// chuột có con lăn: mỗi nấc cuộn ngắn hơn và trôi êm (bàn di chuột, màn cảm ứng giữ nguyên cách cuộn của máy)
{let to=0,id=0,t0=0;const stop=()=>{cancelAnimationFrame(id);id=0};
const f=t=>{const y=scrollY,d=to-y,k=1-Math.exp(-Math.min(50,t-t0)/170);t0=t;if(Math.abs(d)<1)return stop();scrollTo({top:y+(Math.abs(d*k)<1?Math.sign(d):d*k),behavior:'instant'});id=requestAnimationFrame(f)};
addEventListener('wheel',e=>{if(e.ctrlKey||e.shiftKey||root.classList.contains('lock')||e.target.closest('dialog,textarea')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
const d=e.deltaMode===1?e.deltaY*33:e.deltaY;if(Math.abs(d)<50)return stop();
e.preventDefault();if(!id){to=scrollY;t0=performance.now();id=requestAnimationFrame(f)}to=Math.max(0,Math.min(root.scrollHeight-innerHeight,to+Math.sign(d)*Math.min(Math.abs(d),240)*.6))},{passive:false});
for(const n of['pointerdown','touchstart','keydown'])addEventListener(n,stop,{passive:true})}
// phần kết: hai người chạy ngang qua trên chữ Thank you, chỉ vẽ khi khách nhìn thấy
{const s=end.querySelector('.stage'),d=veDoi(s,{net:'#ecd2a2',cao:.72,san:12,day:1.9});
if(window.IntersectionObserver)new IntersectionObserver(([x])=>{d.thay=x.isIntersecting;d.thay&&!root.classList.contains('dung')?d.play():d.pause()}).observe(s);else d.play()}
// hai người tiến lại gần nhau theo nhịp cuộn
{const duo=$('duo');let q=0;
const f=()=>{q=0;const r=duo.getBoundingClientRect(),v=innerHeight,p=Math.min(1,Math.max(0,(v-r.top)/Math.min(v,r.height*1.15)));if(r.bottom>-200&&r.top<v+300)duo.style.setProperty('--m',((1-p)**2).toFixed(4))};
addEventListener('scroll',()=>{q||=requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()}
// máy đang tắt hiệu ứng (Windows: Animation effects, iPhone: Giảm chuyển động): thiệp vẫn chạy, kèm nút để khách tạm dừng
{const b=$('mo');b.hidden=!matchMedia('(prefers-reduced-motion:reduce)').matches;
b.onclick=()=>{const p=root.classList.toggle('dung');doi.forEach(d=>p?d.pause():d.thay&&d.play());b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'Chạy chuyển động':'Tạm dừng chuyển động')}}
