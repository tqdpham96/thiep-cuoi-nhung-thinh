const $=i=>document.getElementById(i), $$=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const WED=new Date('2027-01-23T11:00:00+07:00'), Y=2027, M=1, D=23;
const ALBUM=[
  ['k1','Hai bạn nắm tay giơ cao như đang khiêu vũ, dưới chân là hoa trắng','rgb(200,194,177)'],
  ['k2','Cô dâu thì thầm vào tai chú rể trên chiếc ghế gỗ','rgb(198,192,175)'],
  ['k3','Cô dâu ôm chầm lấy chú rể, cả hai cười nhắm mắt','rgb(183,177,161)'],
  ['k4','Hai bàn tay đeo nhẫn cưới đặt lên nhau','rgb(147,132,112)'],
  ['k5','Hai bạn hôn nhau sau bó hoa trắng','rgb(171,160,142)'],
  ['k6','Chú rể cầm tấm voan dài chạy qua trước cô dâu','rgb(92,97,68)'],
  ['k7','Hai bạn nắm tay, cô dâu cười sau bó tulip trắng','rgb(96,98,75)'],
  ['k8','Cô dâu ngồi trên bãi cỏ, tà váy trải rộng','rgb(117,121,96)'],
  ['k9','Chú rể bế bổng cô dâu giữa những cánh hoa bay','rgb(111,115,84)'],
  ['k10','Hai bạn đứng nhìn nhau trên bãi cỏ','rgb(86,92,64)']];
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

// ----- album: mỗi ảnh [tên file, mô tả, màu quầng sáng quanh khung] -----
{const al=$('al'),kh=al.querySelector('.khung'),voan=al.querySelector('.voan'),tu=$('tu'),lb=$('lb'),n=ALBUM.length;let cur=-1,z=0,luot=0,thay=false,giu=false,dung=false;
kh.prepend(...ALBUM.map(([,t],i)=>{const f=document.createElement('figure');f.innerHTML=`<img alt="${t}" draggable="false" width="720" height="1080">`;f.ariaHidden='true';return f}));
$('vach').innerHTML='<i></i>'.repeat(n);
const F=[...kh.querySelectorAll('figure')],V=[...$('vach').children],nap=i=>{const m=F[(i+n)%n].firstChild;if(!m.src)m.src=`img/${ALBUM[(i+n)%n][0]}.jpg`;return m};
const nghi=()=>al.classList.toggle('nghi',!thay||giu||dung||lb.open);
const go=async(i,h=1)=>{i=(i+n)%n;if(i===cur)return;const k=++luot,m=nap(i),dau=cur<0;await Promise.race([m.decode?.().catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);if(k!==luot)return;
  cur=i;const f=F[i];f.className='';void f.offsetWidth;f.style.zIndex=++z;f.style.setProperty('--h',h);f.className='hien'+(dau?'':h>0?' toi':' toi lui');
  F.forEach((e,j)=>e.ariaHidden=j===i?null:'true');al.style.setProperty('--mau',ALBUM[i][2]);
  const xong=()=>F.forEach(e=>{if(+e.style.zIndex<+f.style.zIndex)e.className=''});
  if(!dau){f.onanimationend=e=>{if(e.animationName==='lo'){f.classList.remove('toi','lui');xong()}};
    voan.animate([{transform:`translateX(${h*75}%)`,opacity:0},{opacity:1,offset:.25},{opacity:1,offset:.7},{transform:`translateX(${h*-75}%)`,opacity:0}],{duration:1900,easing:'cubic-bezier(.45,.05,.3,1)'})}
  V.forEach((v,j)=>v.className=j<i?'qua':'');void V[i].offsetWidth;V[i].className='dang';tu.firstChild.textContent=`${i+1} / ${n}`;nap(i+1);nap(i-1)};
tu.firstChild.textContent=`1 / ${n}`;
$('vach').addEventListener('animationend',()=>go(cur+1));
$('nx').onclick=()=>go(cur+1);$('pv').onclick=()=>go(cur-1,-1);
tu.onclick=()=>{dung=!dung;tu.setAttribute('aria-pressed',dung);tu.setAttribute('aria-label',dung?'Tiếp tục chuyển ảnh':'Tạm dừng chuyển ảnh');nghi()};
const to=()=>{const m=lb.querySelector('img');m.src=F[cur].firstChild.src;m.alt=ALBUM[cur][1];lb.showModal();nghi()};lb.addEventListener('close',nghi);
al.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(cur+d,d)}else if(e.key==='Enter')to()};
// vuốt ngang để chuyển ảnh, giữ tay để dừng lại ngắm, chạm nhẹ để phóng to
let x0=null,t0=0;al.onpointerdown=e=>{if(e.button)return;x0=e.clientX;t0=e.timeStamp;giu=true;nghi()};
const buong=e=>{if(x0===null)return;const d=e.clientX-x0,cham=e.timeStamp-t0<350;x0=null;giu=false;nghi();if(e.type!=='pointerup')return;if(Math.abs(d)>32)go(cur-Math.sign(d),-Math.sign(d));else if(cham&&Math.abs(d)<8&&al.contains(e.target))to()};
addEventListener('pointerup',buong);addEventListener('pointercancel',buong);
if(window.IntersectionObserver){new IntersectionObserver(([x],o)=>{if(x.isIntersecting){o.disconnect();go(0)}},{rootMargin:'600px'}).observe(al);new IntersectionObserver(([x])=>{thay=x.intersectionRatio>=.4;nghi()},{threshold:[0,.4]}).observe(al)}else{thay=true;go(0);nghi()}}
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
const play=()=>{want=true;au.play().catch(()=>{if(want)doiCham()})};
// thiệp tự mở thì trình duyệt chưa cho phát nhạc: đợi lần chạm đầu tiên của khách rồi mới phát
const CHAM=['pointerup','touchend','keydown'],cham=e=>{if(e.target.closest?.('#mu'))return;CHAM.forEach(n=>removeEventListener(n,cham,true));if(want&&au.paused)play()},doiCham=()=>CHAM.forEach(n=>addEventListener(n,cham,{capture:true,passive:true}));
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
  // luôn mở từ đầu thiệp, kể cả khi tải lại trang hay mở link có đuôi #rsvp (chỉ ?xem mới bỏ qua bìa, dùng khi chỉnh sửa)
  if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch{}
  const dau=()=>scrollTo({top:0,behavior:'instant'});
  if(new URLSearchParams(location.search).has('xem')){cover.remove();start()}
  else{
    root.classList.add('lock');dau();addEventListener('load',()=>root.classList.contains('lock')&&dau());
    const pic=hero.querySelector('img');
    Promise.race([Promise.all([document.fonts?.ready,pic.decode?.().catch(()=>{})]),new Promise(k=>setTimeout(k,4000))]).then(()=>{cover.querySelectorAll(FX).forEach(show);duoBia.seek(1.1);duoBia.play();hen()});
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
    const duoBia=veDoi(cover.querySelector('.band'),{net:'#3f521f',vua:.81,san:.125,day:2.4});
    // hai cách mở: khách chạm vào bìa, hoặc chờ CHO giây thì thiệp tự mở (chỉ đếm khi trang đang được nhìn thấy)
    const CHO=1.7;let gio=0;cover.style.setProperty('--hen',CHO+'s');
    const hen=()=>{clearTimeout(gio);cover.classList.remove('hen');if(document.hidden||!cover.onclick||root.classList.contains('dung'))return;void cover.offsetWidth;cover.classList.add('hen');gio=setTimeout(()=>cover.onclick?.(),CHO*1000)};
    document.addEventListener('visibilitychange',hen);$('mo').addEventListener('click',()=>setTimeout(hen));
    cover.onclick=()=>{cover.onclick=null;clearTimeout(gio);dau();ro?.disconnect();play();$('open').blur();cover.classList.add('go');
      setTimeout(()=>{cover.classList.add('open');vao();hero.classList.remove('cho');setTimeout(()=>{root.classList.remove('lock');start()},1050);setTimeout(()=>{duoBia.pause();doi.delete(duoBia);cover.remove()},2100)},600)};
  }
}
// chiều cao trang ảnh, để giấy bắt đầu phủ đúng lúc khách xem hết ảnh
{const set=e=>e.style.setProperty('--h',e.offsetHeight+'px');[...$$('.pin'),end].forEach(e=>{set(e);if(window.ResizeObserver)new ResizeObserver(()=>set(e)).observe(e)})}
// chuột có con lăn: mỗi nấc cuộn ngắn hơn và trôi êm (bàn di chuột, màn cảm ứng giữ nguyên cách cuộn của máy)
{let to=0,id=0,t0=0;const stop=()=>{cancelAnimationFrame(id);id=0};
const f=t=>{const y=scrollY,d=to-y,k=1-Math.exp(-Math.min(50,t-t0)/170);t0=t;if(Math.abs(d)<1)return stop();scrollTo({top:y+(Math.abs(d*k)<1?Math.sign(d):d*k),behavior:'instant'});id=requestAnimationFrame(f)};
addEventListener('wheel',e=>{if(e.ctrlKey||e.shiftKey||root.classList.contains('lock')||e.target.closest('dialog,textarea')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
const d=e.deltaMode===1?e.deltaY*33:e.deltaY;if(Math.abs(d)<50)return stop();
e.preventDefault();if(!id){to=scrollY;t0=performance.now();id=requestAnimationFrame(f)}to=Math.max(0,Math.min(root.scrollHeight-innerHeight,to+Math.sign(d)*Math.min(Math.abs(d),240)*.6))},{passive:false});
for(const n of['pointerdown','touchstart','keydown'])addEventListener(n,stop,{passive:true})}
// phần kết: hai người chạy ngang qua trên chữ Thank you, chỉ vẽ khi khách nhìn thấy
{const s=end.querySelector('.stage'),d=veDoi(s,{net:'#ecd2a2',vua:.86,san:.05,day:2});
if(window.IntersectionObserver)new IntersectionObserver(([x])=>{d.thay=x.isIntersecting;d.thay&&!root.classList.contains('dung')?d.play():d.pause()}).observe(s);else d.play()}
// hai người tiến lại gần nhau theo nhịp cuộn
{const duo=$('duo');let q=0;
const f=()=>{q=0;const r=duo.getBoundingClientRect(),v=innerHeight,p=Math.min(1,Math.max(0,(v-r.top)/Math.min(v,r.height*1.15)));if(r.bottom>-200&&r.top<v+300)duo.style.setProperty('--m',((1-p)**2).toFixed(4))};
addEventListener('scroll',()=>{q||=requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()}
// máy đang tắt hiệu ứng (Windows: Animation effects, iPhone: Giảm chuyển động): thiệp vẫn chạy, kèm nút để khách tạm dừng
{const b=$('mo');b.hidden=!matchMedia('(prefers-reduced-motion:reduce)').matches;
b.onclick=()=>{const p=root.classList.toggle('dung');doi.forEach(d=>p?d.pause():d.thay&&d.play());b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'Chạy chuyển động':'Tạm dừng chuyển động')}}
// nút "Xác nhận tham dự" cuộn tới form mà không ghi #rsvp vào địa chỉ
$$('a[href="#rsvp"]').forEach(e=>e.onclick=v=>{v.preventDefault();$('rsvp').scrollIntoView({behavior:'smooth'})});
// nền hoa hai bên trôi chậm theo nhịp cuộn
{const n=$('side').firstElementChild;let q=0;const f=()=>{q=0;const o=Math.min(innerWidth,460)/400*104;n.style.transform=`translate3d(0,${-(scrollY*.16%o)}px,0)`};if(matchMedia('(min-width:461px)').matches)addEventListener('scroll',()=>{q||=requestAnimationFrame(f)},{passive:true})}
// phần kết: cánh hoa trắng rơi và những đốm sáng vàng, vẽ dưới lớp chữ
{const c=document.createElement('canvas'),g=c.getContext('2d');end.querySelector('figure').after(c);let W=0,H=0,raf=0,t0=0,T=0;
const R=(a,b)=>a+Math.random()*(b-a),dom=document.createElement('canvas');dom.width=dom.height=64;{const x=dom.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,240,200,1)');r.addColorStop(.18,'rgba(250,222,160,.55)');r.addColorStop(1,'rgba(236,210,162,0)');x.fillStyle=r;x.fillRect(0,0,64,64)}
const hoa=Array.from({length:20},()=>({x:R(-.1,1.1),y:R(-.1,1.05),v:R(.035,.075),s:R(5,10.5),l:R(.02,.05),p:R(0,7),w:R(.5,1.1),q:R(0,7),a:R(.55,.95)})),sang=Array.from({length:16},()=>({x:R(0,1),y:R(.05,.95),s:R(7,22),p:R(0,7),w:R(.3,.8)}));
const cat=()=>{const d=Math.min(2,devicePixelRatio||1);W=end.clientWidth;H=end.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)};
const ve=n=>{const dt=Math.min(.05,(n-(t0||n))/1000);t0=n;T+=dt;g.clearRect(0,0,W,H);const u=W/400;
 for(const o of sang){g.globalAlpha=.12+.5*Math.max(0,Math.sin(T*o.w+o.p))**2;const s=o.s*u,x=(o.x+.03*Math.sin(T*.21+o.p))*W,y=(o.y+.025*Math.cos(T*.17+o.p))*H;g.drawImage(dom,x-s/2,y-s/2,s,s)}
 for(const o of hoa){o.y+=o.v*dt;if(o.y>1.05){o.y=-.05;o.x=R(-.1,1.1)}const x=(o.x+o.l*Math.sin(T*o.w+o.p))*W,y=o.y*H,s=o.s*u;g.save();g.translate(x,y);g.rotate(o.q+T*o.w*.6);g.scale(1,.35+.65*Math.abs(Math.cos(T*o.w+o.p)));g.globalAlpha=o.a*Math.min(1,(1.05-o.y)*7);g.fillStyle='#fbf6e8';g.beginPath();g.moveTo(-s*.5,0);g.bezierCurveTo(-s*.3,-s*.62,s*.42,-s*.6,s*.55,-s*.08);g.bezierCurveTo(s*.5,s*.42,-s*.2,s*.5,-s*.5,0);g.fill();g.globalAlpha*=.3;g.strokeStyle='#b9a77c';g.lineWidth=.7;g.beginPath();g.moveTo(-s*.45,0);g.quadraticCurveTo(0,-s*.12,s*.4,-s*.05);g.stroke();g.restore()}
 g.globalAlpha=1;raf=requestAnimationFrame(ve)};
const d={thay:false,play(){if(!raf){t0=0;raf=requestAnimationFrame(ve)}},pause(){cancelAnimationFrame(raf);raf=0}};doi.add(d);cat();
if(window.ResizeObserver)new ResizeObserver(cat).observe(end);
if(window.IntersectionObserver)new IntersectionObserver(([x])=>{d.thay=x.isIntersecting&&!root.classList.contains('lock');if(d.thay)end.classList.add('vao');d.thay&&!root.classList.contains('dung')?d.play():d.pause()}).observe(end)}
