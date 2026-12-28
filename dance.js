// Cô dâu chú rể khiêu vũ: nét vẽ dựng theo dáng trong ảnh cưới (ảnh nền Timeline), lật gương để hai người đi từ trái sang phải.
// Cô dâu là một hình xoay thật quanh trục: váy, khăn voan, tóc, tay đều tính theo góc quay nên xoay vòng tự nhiên.
// dance(svg)        : đứng tại chỗ, đung đưa rồi xoay; .leave(xong) để hai người nắm tay chạy ra khỏi khung
// dance(svg,'cross'): nắm tay chạy vào, dừng giữa khung xoay một vòng, rồi chạy tiếp ra
// Màu nét = currentColor, màu nền hình = --df.
function dance(svg,mode){
const NS='http://www.w3.org/2000/svg',PI=Math.PI,{sin,cos,hypot,max,min,abs,sqrt}=Math,LOOP=12;
svg.setAttribute('viewBox','0 8 250 290');
const P={},root=document.createElementNS(NS,'g');root.setAttribute('transform','matrix(-1 0 0 1 250 0)');svg.append(root);for(const k of ['veil0','gArmB','gLegB','gShoeB','gLegA','gShoeA','gBody','gLapel','gTie','gHead','gHair','gSpec','gEar','gArmA',
  'bBun0','bArm0','bNeck','bHead','bHair','skB','sk','fold','bBody','bTop','bArm1','bBun1','veil1','hand']){P[k]=document.createElementNS(NS,'path');root.append(P[k])}
for(const k of ['gLapel','gTie','gSpec','gEar','fold','bHair','bTop','skB'])P[k].setAttribute('class','th');
P.gHair.setAttribute('class','hr0');P.veil0.setAttribute('class','vl');P.veil1.setAttribute('class','vl');
const n=v=>v.toFixed(1);
// đường cong mềm qua các điểm
const cv=(p,z)=>{const m=p.length,g=i=>z?p[(i+m)%m]:p[max(0,min(m-1,i))];let d=`M${n(p[0][0])} ${n(p[0][1])}`;
 for(let i=0;i<(z?m:m-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${n(b[0]+(c[0]-a[0])/6)} ${n(b[1]+(c[1]-a[1])/6)} ${n(c[0]-(e[0]-b[0])/6)} ${n(c[1]-(e[1]-b[1])/6)} ${n(c[0])} ${n(c[1])}`}return d+(z?'Z':'')};
const ln=p=>'M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L');
const ease=x=>{x=max(0,min(1,x));return x*x*x*(x*(x*6-15)+10)};
const bump=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c)));
// nhịp: đung đưa, xoay một vòng, đung đưa, xoay trả lại
const sway=t=>sin(t*2*PI/3);
const LEAVE=9e9;let t1=LEAVE,k1=0;                                         // t1: lúc bắt đầu chạy ra (chế độ đứng tại chỗ)
const cross=mode==='cross',CY=11.5;                                  // một lượt đi ngang
const run=cross?t=>1-bump(t,2.5,3.5,6.7,7.6):t=>ease((t-t1)/.7);       // 0 đứng nhảy, 1 chạy
const mod=t=>((t%LOOP)+LOOP)%LOOP;
const turn=cross?t=>ease((t-3.5)/2.9):t=>{if(t>=t1)return k1+(Math.round(k1)-k1)*ease((t-t1)/.6);t=mod(t);return ease((t-2.4)/3)-ease((t-8.4)/3)};
const near=cross?t=>bump(t,3.1,4,5.9,6.8):t=>{const m=mod(t);return (bump(m,1.8,3.1,4.8,6)+bump(m,7.8,9.1,10.8,12))*(1-ease((t-t1)/.5))};
const yaw=t=>{const r=run(t);return 2.45+(PI-2.45)*r+.22*sway(t-.2)*(1-r)+2*PI*turn(t)};
// quãng đường đã đi, tính theo tốc độ để bàn chân không bị trượt
const V=175,way=[0];for(let i=1;i<=(CY+1)*50;i++)way.push(way[i-1]+(cross?run(i/50):0)*V/50);
const dist=t=>{if(!cross){let x=t-t1;return x<=0?0:x<.7?V*x*x/1.4:V*(x-.35)}const k=max(0,min(way.length-1.001,t*50)),i=k|0;return way[i]+(way[i+1]-way[i])*(k-i)};
// tay hai đốt, vẽ thành hai nét song song thuôn dần
const limb=(a,b,L,side,w0,w1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],D=max(1,hypot(dx,dy)),h=sqrt(max(0,L*L-D*D/4)),e=[(a[0]+b[0])/2-dy/D*h*side,(a[1]+b[1])/2+dx/D*h*side];
 const q=[];for(let i=0;i<=8;i++){const s=i/8,u=1-s,k=[2*e[0]-(a[0]+b[0])/2,2*e[1]-(a[1]+b[1])/2],m=.72,c=[k[0]*m+(a[0]+b[0])/2*(1-m),k[1]*m+(a[1]+b[1])/2*(1-m)];
  q.push([u*u*a[0]+2*u*s*c[0]+s*s*b[0],u*u*a[1]+2*u*s*c[1]+s*s*b[1]])}
 const l=[],r=[];q.forEach((p,i)=>{const o=q[max(0,i-1)],x=q[min(8,i+1)],X=x[0]-o[0],Y=x[1]-o[1],H=hypot(X,Y)||1,w=w0+(w1-w0)*i/8;l.push([p[0]-Y/H*w,p[1]+X/H*w]);r.unshift([p[0]+Y/H*w,p[1]-X/H*w])});
 return cv(l)+cv(r).replace('M','L')};
const circ=(x,y,a,b=a)=>`M${n(x-a)} ${n(y)}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0`;

function pose(t){
 const s0=sway(t),rn=run(t),s=s0*(1-rn),nr=near(t),a=yaw(t),w=(yaw(t+.05)-yaw(t-.05))/.1,sp=min(1,abs(w)/3.6);
 const ph=dist(t)/150*2*PI,bob=rn*(5*abs(sin(ph))-3);
 const bx=170+4.5*s-14*nr-6*rn,by=-1.6*abs(cos(t*2*PI/3))*(1-rn)-3*sp-bob*.8,gx=4*s+9*nr;
 const mix=(p,q,k)=>p+(q-p)*k;
 // hai bàn tay: đưa cao khi nhảy, hạ xuống giữa hai người khi chạy
 const H=[mix(124+4.5*s+19*nr+5*nr*cos(a),112,rn),mix(36+2.5*abs(s)-6*nr+2.5*nr*sin(a),134-bob,rn)];
 const set=(k,d)=>P[k].setAttribute('d',d);
 // ---------- chú rể: nhìn cô dâu khi nhảy, quay mặt về phía trước khi chạy ----------
 const fc=cos(PI*rn),flip=(fc<0?-1:1)*max(.5,abs(fc)),AX=50,fl=x=>AX+(x-AX)*flip,lean=15*rn;
 const body=([x,y])=>[x+gx*(1-y/292)**.8+(y<165?1.5*nr*(165-y)/60+lean*(165-y)/110:0),y-1.2*abs(s)-bob];
 const G=p=>p.map(q=>{const z=body(q);return [fl(z[0]),z[1]]});
 const seg=(p,q,c,wa,wb,wc)=>{ // ống quần: hông, gối, cổ chân
  const nrm=(u,v)=>{const X=v[0]-u[0],Y=v[1]-u[1],D=hypot(X,Y)||1;return [-Y/D,X/D]},n1=nrm(p,q),n2=nrm(q,c),nk=[(n1[0]+n2[0])/2,(n1[1]+n2[1])/2];
  const o=(u,m,k)=>[u[0]+m[0]*k,u[1]+m[1]*k];
  return cv([o(p,n1,wa),o(q,nk,wb),o(c,n2,wc)])+cv([o(c,n2,-wc),o(q,nk,-wb),o(p,n1,-wa)]).replace('M','L')};
 const leg=(hx,ph,st,sx)=>{const h=body([hx,156]),up=max(0,sin(ph));
  let A=[mix(sx+st,h[0]+4+40*cos(ph),rn),mix(279,277-46*up*(cos(ph)<0?1:.62)-bob*.4,rn)];
  const T=61,S=63,dx=A[0]-h[0],dy=A[1]-h[1],D=min(T+S-.5,hypot(dx,dy)),k=(T*T-S*S+D*D)/(2*D),q=sqrt(max(0,T*T-k*k)),D0=hypot(dx,dy);
  if(D0>D)A=[h[0]+dx/D0*D,h[1]+dy/D0*D];
  const K=[h[0]+dx/D0*k+dy/D0*q,h[1]+dy/D0*k-dx/D0*q];
  const an=rn*(up*(cos(ph)<0?1.05:-.25)+(up<.05&&cos(ph)<-.5?.35:0)),c=cos(an),z=sin(an);
  const shoe=[[-8,-1],[-9,10],[4,12],[24,12],[21,6.500],[8,-1]].map(([x,y])=>[fl(A[0]+x*c-y*z),A[1]+x*z+y*c]);
  const F=v=>[fl(v[0]),v[1]];
  return [seg(F(h),F(K),F(A),11.5,9.6,8),cv(shoe)+'Z']};
 const st=7*nr+2.5*s,l1=leg(60,ph+PI,st,61),l2=leg(44,ph,-st*.4,43);
 set('gLegB',l1[0]);set('gShoeB',l1[1]);set('gLegA',l2[0]);set('gShoeA',l2[1]);
 const sh=G([[mix(64,44,rn),82]])[0];
 set('gArmB',limb(sh,[H[0]-1,H[1]+2],mix(36,37,rn),rn>.5?1:-1,5.6,3));
 // tà áo vest bay nhẹ khi chạy
 const tl=-9*rn,tu=-5*rn*abs(sin(ph));
 set('gBody',cv(G([[43,62],[34,69],[28,79],[27,102],[31+tl*.3,128],[26+tl,161+tu]]))+cv(G([[26+tl,161+tu],[38+tl*.5,165],[52,164],[72,154]])).replace('M','L')+cv(G([[72,154],[67,126],[68,100],[66,82],[59,67]])).replace('M','L'));
 set('gLapel',cv(G([[43,62],[50,82],[61,102],[64,122],[66,154]]))+cv(G([[59,67],[62,82],[61,102]]))+cv(G([[43,62],[47,60],[58,66]])));
 set('gTie',cv(G([[56,69],[60,71],[59,75],[64,92],[61,98],[57,90],[56,75],[56,69]])));
 set('gHead',cv(G([[43,63],[43,54],[40,42],[48,30],[61,31],[64.500,39],[65,45],[68,50],[65.500,52],[65.500,56],[63,61],[56,62],[57,68]])));
 set('gHair',cv(G([[42,57],[37,50],[35,40],[40,30],[50,25],[61,26],[66,31],[63,36],[54,36],[49,40],[48,47],[45,51]]),1));
 set('gSpec',ln(G([[48,46],[58,46]]))+cv(G([[58,44],[65,44],[65,50],[59,50]]),1));
 set('gEar',cv(G([[46,49],[43,48],[43.500,53],[46,54]])));
 {const S=body([37,86]),hd=[mix(50,46+30*cos(ph+PI*.9),rn)+gx*.5,mix(155,132-10*cos(ph+PI*.9),rn)-bob];
  const F=v=>[fl(v[0]),v[1]],A=F(S),B=F(hd);set('gArmA',limb(A,B,38,flip>=0?1:-1,6,3.8)+circ(B[0]+(B[0]-A[0])*.03,B[1]+3,3.2))}
 // ---------- cô dâu ----------
 const f=[cos(a),sin(a)],r=[-sin(a),cos(a)];                         // hướng mặt, hướng vai (x, z)
 const at=(fw,sd,y)=>[bx+f[0]*fw+r[0]*sd,y+by-.16*0*(f[1]*fw+r[1]*sd),f[1]*fw+r[1]*sd];
 const half=(W,D)=>sqrt((W*r[0])**2+(D*f[0])**2);
 const bl=2.2*s*(1-nr)-7*rn,lx=y=>bl*(140-y)/60;
 const Q=(x,y)=>[x+lx(y),y+by];
 // đầu
 const hx=bx+lx(68)+f[0]*1.500,hy=68+by,rx=9.6,ry=12;
 set('bHead',circ(hx,hy,rx,ry));
 let hd='';for(const [k,tl] of [[.28,.5],[-.12,.42],[-.5,.3]]){let on=0;const R=sqrt(1-k*k);for(let i=0;i<=40;i++){const g=i/40*2*PI,u=cos(g)*R,v=sin(g)*R;
  // vòng chân tóc nghiêng về sau
  const fw=k+tl*v*-.55*-1*-1,X=f[0]*fw+r[0]*u,Z=f[1]*fw+r[1]*u,Y=-v,m=hypot(X,Y,Z);if(Z>0&&Y<.62){hd+=(on?'L':'M')+n(hx+X/m*rx)+' '+n(hy+Y/m*ry);on=1}else on=0}}
 set('bHair',hd);
 const bun=[hx-f[0]*11,hy-3.500,-f[1]],bd=circ(bun[0],bun[1],5.8,5.4)+cv([[bun[0]-3.500,bun[1]+1],[bun[0],bun[1]-2.500],[bun[0]+3,bun[1]+1.500]]);
 set('bBun0',bun[2]<=0?bd:'');set('bBun1',bun[2]>0?bd:'');
 set('bNeck',cv([Q(bx-3.600,77),Q(bx-3.400,86),Q(bx-half(12,5),92)])+cv([Q(bx+half(12,5),92),Q(bx+3.400,86),Q(bx+3.600,77)]).replace('M','L'));
 // thân áo
 const lv=[[92,12.5,5],[99,12.5,8],[107,12.5,10],[120,10,8],[135,8.4,7]],sf=f[0]*2;
 const Lf=lv.map(([y,W,D])=>Q(bx-half(W,D)+(y>95&&y<115?sf:0),y)),Rt=lv.map(([y,W,D])=>Q(bx+half(W,D)+(y>95&&y<115?sf:0),y));
 set('bBody',cv(Lf)+cv([...Rt].reverse()).replace('M','L'));
 let tp='',on=0;for(let i=0;i<=30;i++){const g=-PI*.62+i/30*PI*1.24,X=f[0]*cos(g)*9.5+r[0]*sin(g)*12.5,Z=f[1]*cos(g)*9.5+r[1]*sin(g)*12.5,y=101-3*abs(sin(g*1.7))+5*(abs(g)>1.3?(abs(g)-1.3)*2:0),q=Q(bx+X+sf*.6,y);if(Z>-.5){tp+=(on?'L':'M')+n(q[0])+' '+n(q[1]);on=1}else on=0}
 for(const e of [-1,1]){const p0=at(8,e*6,98),p1=at(-1,e*3.600,83);if(p0[2]>0)tp+=ln([Q(p0[0],98),Q(p1[0],84)])}
 set('bTop',tp);
 // tay: một tay nắm tay chú rể, một tay nâng váy
 const S=e=>{const p=at(0,e*11.5,94);return [p[0]+lx(94),p[1],p[2]]},A=S(1),B=S(-1),o=22+14*sp;
 const hb=at(6*(1-sp)-10*rn,-o,146-20*sp+3*rn*sin(ph));
 const up=limb(A,[H[0]+1,H[1]+2],31,1,3,1.500),dn=limb(B,hb,29,hb[0]<B[0]?-1:1,2.800,1.200);
 set('bArm0',(A[2]<0?up:'')+(B[2]<0?dn:''));set('bArm1',(A[2]>=0?up:'')+(B[2]>=0?dn:''));
 set('hand',cv([[H[0]-4,H[1]+3],[H[0]-2,H[1]-2.500],[H[0]+3,H[1]-2.500],[H[0]+4,H[1]+2.500],[H[0],H[1]+4]],1));
 // váy: hình chuông xoay, tà trễ nhịp so với người, nếp vải xoắn theo tốc độ
 const as=yaw(t-.16),tw=(yaw(t)-yaw(t-.5))*.62,R0=43+19*sp,drag=(sway(t-.35)-sway(t))*5,top=134,bot=289-9*sp,back=as+PI;
 const hem=g=>{const c=cos(g-back);return R0*(1+.055*cos(7*(g-as)+.6))+(1-sp)*24*max(0,c)**4};
 const wind=rn*(1+.12*sin(ph*2)),fw=(k,u)=>wind*u*u;
 const pt=(g,u)=>{const rr=7.8+(hem(g)-7.8)*(u**.82),k=g-tw*u,X=cos(k)*rr,Z=sin(k)*rr;const c1=max(0,cos(k));return [bx+X*(1+.16*wind*u*(cos(k)>0?1:-1.6))+drag*u*u+wind*u*u*(20+16*c1)+wind*3*sin(u*6-ph*2)*u,top+(bot-top)*u+by*(1-u)+Z*.17+(1.8+3*sp)*u*u*u*cos(7*(g-as)+.6)-wind*u*u*u*(6+30*c1+5*sin(ph*2+g*2)),Z]};
 // viền trái, phải của khối váy ở từng độ cao
 const edge=[];for(let j=0;j<=9;j++){const u=j/9;let l=[1e9],q=[-1e9];for(let i=0;i<48;i++){const p=pt(i/48*2*PI,u);if(p[0]<l[0])l=p;if(p[0]>q[0])q=p}edge.push([l,q])}
 const H0=[];for(let i=0;i<=96;i++)H0.push(pt(i/96*2*PI,1));
 const front=H0.slice(0,96).filter(p=>p[2]>0).sort((p,q)=>p[0]-q[0]),bk=H0.slice(0,96).filter(p=>p[2]<=0).sort((p,q)=>p[0]-q[0]);
 const el=edge.map(e=>e[0]),er=edge.map(e=>e[1]);
 set('sk',cv(el)+cv([el[9],...front.filter((p,i)=>i%3==1),er[9]]).replace('M','L')+cv([...er].reverse()).replace('M','L'));
 set('skB',sp>.25?cv([el[9],...bk.filter((p,i)=>i%4==1),er[9]]):'');
 let fd='';for(let k=0;k<11;k++){const g=as+k*2*PI/11+.25*sin(k*2.3),u0=[.05,.42,.2,.55][k%4];let q=[];for(let i=0;i<=8;i++){const p=pt(g,u0+(.97-u0)*i/8);if(p[2]>1)q.push(p);else if(q.length)break}if(q.length>2)fd+=cv(q)}
 set('fold',fd);
 // khăn voan: gắn sau búi tóc, đuổi theo vòng xoay và bay về sau khi chạy
 const va=[],vb=[];for(let i=0;i<=8;i++){const u=i/8,y0=yaw(t-.34*u),bk=[-cos(y0),-sin(y0)],sd=[-sin(y0),cos(y0)];
  const out=9+u*(9+34*sp+4*sin(t*2.1-u*3)*(1-rn)),W=3+13*u,yy=hy-5+u*(96-34*sp-46*rn)+rn*6*sin(u*5-ph*2),x0=hx+bk[0]*out+rn*u*62;
  va.push([x0+sd[0]*W-rn*u*4,yy-rn*u*9]);vb.unshift([x0-sd[0]*W+rn*u*4,yy+rn*u*13+2])}
 const vd=cv(va)+cv([va[8],[(va[8][0]+vb[0][0])/2,(va[8][1]+vb[0][1])/2+3],vb[0]]).replace('M','L')+cv(vb).replace('M','L'),vz=-sin(yaw(t-.12));
 set('veil0',vz<=.15?vd:'');set('veil1',vz>.15?vd:'');
}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// dịch cả hình theo quãng đường (đơn vị: khung vẽ rộng 250)
const place=t=>{const k=svg.clientWidth/250,half=dist(5);let x;
 if(cross){const edge=(svg.parentElement.clientWidth/2)/k+150;x=dist(t)-half;x=x*max(1,edge/half);
  svg.style.transform=`translateX(${(x*k).toFixed(1)}px)`}
 else svg.style.transform=t>t1?`translateX(${(dist(t)*k).toFixed(1)}px)`:''};
const show=t=>{pose(t);place(t)};
let raf=0,t0=0,T=0,done=null;
const step=x=>{T+=min(.05,(x-(t0||x))/1000);t0=x;if(cross&&T>CY)T=0;show(T);if(done&&T>t1+2.2){const d=done;done=null;d()}raf=requestAnimationFrame(step)};
const play=on=>{if(on&&!raf){t0=0;raf=requestAnimationFrame(step)}else if(!on&&raf){cancelAnimationFrame(raf);raf=0}};
const leave=cb=>{if(still){cb&&cb();return}done=cb;k1=turn(T);t1=T;play(true)};
if(still){T=0;pose(cross?3.45:0);return{pose,play(){},leave}}
show(0);
if('IntersectionObserver' in window)new IntersectionObserver(e=>play(e[e.length-1].isIntersecting)).observe(svg.parentElement);else play(true);
return{pose,play,leave,seek(t){play(false);T=t;show(t)},end:CY};
}
