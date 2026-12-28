// Cô dâu chú rể khiêu vũ theo nhịp valse trên dải lụa, vẽ bằng nét mảnh một màu.
// Dáng người là khối ba chiều nên xoay tự nhiên; trên màn hình chỉ giữ lại đường viền và vài nếp váy (xem 'nét vẽ' bên dưới).
// Hình lấy dáng từ ảnh cưới: chú rể nâng tay cho cô dâu xoay. Lưới nhân vật nằm trong doi.js (tạo bằng tools/hinh.py).
// Váy mô phỏng theo từng vòng lụa nối nhau nên bay và trễ nhịp theo người.
// (góc quay luôn liên tục, không dùng atan2, để váy không bị giật)
// dance(khung)        : nhảy tại chỗ trên dải lụa; .leave() để hai người lướt đi, dải lụa bay theo
// dance(khung,'cross'): lướt vào, dừng giữa khung xoay hai vòng, rồi lướt ra
function dance(box,mode){
const cross=mode==='cross',BAR=1.785,BEAT=BAR/3,PI=Math.PI,TAU=2*PI,{sin,cos,sqrt,min,max,abs,exp,atan2,floor}=Math;
const cl=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
const ease=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)},soft=x=>{x=cl(x);return x*x*(3-2*x)};
const up=(t,a,b)=>ease((t-a)/(b-a)),bump=(t,a,b,c,d)=>up(t,a,b)*(1-up(t,c,d));
// ---------- véc tơ, ma trận ----------
const A=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],S=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],M=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>sqrt(dot(a,a)),N=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},V=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
// ma trận xoay lưu theo cột: [cột x, cột y, cột z]
const mul=(a,v)=>[a[0][0]*v[0]+a[1][0]*v[1]+a[2][0]*v[2],a[0][1]*v[0]+a[1][1]*v[1]+a[2][1]*v[2],a[0][2]*v[0]+a[1][2]*v[1]+a[2][2]*v[2]];
const mm=(a,b)=>b.map(c=>mul(a,c)),tr=a=>[0,1,2].map(i=>[a[0][i],a[1][i],a[2][i]]);
const RY=a=>[[cos(a),0,-sin(a)],[0,1,0],[sin(a),0,cos(a)]],RX=a=>[[1,0,0],[0,cos(a),sin(a)],[0,-sin(a),cos(a)]],RZ=a=>[[cos(a),sin(a),0],[-sin(a),cos(a),0],[0,0,1]];
const fr=(d,n)=>{d=N(d);n=N(S(n,M(d,dot(n,d))));return[X(d,n),d,n]};
const ap=(b,p)=>A(mul(b.r,S(p,b.o)),b.p);                               // xương: xoay r quanh gốc o rồi đặt vào p

// ---------- vũ đạo (đơn vị phách) ----------
// d: khoảng cách, o: 0 ôm nhau / 1 mở vòng tay, w: đang xoay dưới tay, ps: dáng chào, f: hướng của đôi, tw: vòng xoay của cô dâu, x: vị trí ngang
const LOOP=cross?33:24,spin=b=>-TAU*b;
let t1=1e9,b1=1e9;
const plan=t=>{let b=t/BEAT;
 if(cross){b=((b%LOOP)+LOOP)%LOOP;const E=4.4,q=b<9?-(1-up(b,-9,9))*2*E:b>22?up(b,22,40)*2*E:0;
  const o=bump(b,8.2,10.6,20.6,22.8);return{x:q,o,w:bump(b,10.2,11.6,17.4,18.8),ps:bump(b,17.8,19.6,20.6,22.4),f:spin(-(1-soft(b/9.6))*1.5+max(0,up(b,21,45)*4)),tw:-TAU*2*up(b,10.6,18.4)}}
 const L=cl((t-t1)/.9),e=ease(L),n=floor(b/LOOP);b-=n*LOOP;
 const o=bump(b,8.4,11,21,23.6)*(1-e),k=max(0,t-t1),go=k<.9?k*k/1.8:k-.45;
 return{x:go*2.2,o,w:bump(b,11,12.4,18,19.4)*(1-e),ps:bump(b,18.4,20.2,21,23)*(1-e),f:spin(n+soft(b/9.4)+go*.62),tw:-TAU*2*(n+(t>t1?mix(twAt(b1),Math.round(twAt(b1)),e):twAt(b)))}};
const twAt=b=>up(b,11.4,19);
const root=t=>{const s=plan(t),d=mix(mix(.45,.62,s.o),.90,s.ps*s.o),u=[cos(s.f),0,sin(s.f)],bar=t/BAR*TAU,c=[s.x,0,0];
 s.u=u;s.l=[u[2],0,-u[0]];                                            // l: bên trái chú rể
 s.g=A(A(c,u,-d/2),s.l,.05*(1-s.o));s.b=A(A(c,u,d/2),s.l,-.05*(1-s.o));
 s.gy=PI/2-s.f-.42*s.o;s.by=-PI/2-s.f+s.tw+(.35+.45*s.ps)*s.o;
 s.sw=sin(bar/2);s.rise=.5-.5*cos(bar-.9);return s};
// bàn chân: mỗi chân bước một lần trong hai phách, giữa hai bước thì đứng yên trên sàn
const s0=t=>root(t);
const foot=(t,who,i,w)=>{const b=t/BEAT-i,n=floor(b/2),k=ease((b-2*n)/.95);
 const at=m=>{const s=root((2*m+i+1.5)*BEAT),y=who?s.by:s.gy,p=who?s.b:s.g,sg=i?-1:1;return[A(p,[cos(y)*w*sg,0,-sin(y)*w*sg]),y]};
 const P=at(n-1),Q=at(n),c=who?s0(t).b:s0(t).g,h=min(.09,.018+len(S(Q[0],P[0]))*.12)*sin(PI*k);
 const p=V(P[0],Q[0],k),lim=who?.13:.30;if(who){c[0]=mix(c[0],ring[SR-4].x,.75);c[2]=mix(c[2],ring[SR-4].z,.75)}const ox=p[0]-c[0],oz=p[2]-c[2],od=sqrt(ox*ox+oz*oz);if(od>lim){const f=(lim+(od-lim)*(who?0:.25))/od;p[0]=c[0]+ox*f;p[2]=c[2]+oz*f}p[1]=h;return{p,y:mix(P[1],Q[1],k),h}};

function rigs(t,J){
 const s=root(t),{u,l,o,w,ps}=s,hold=1-o,low=-.003+.006*s.rise,out={};
 const make=(j,P,yaw,lean,side,cy,cx,cz,hy,hx,hz)=>{const R=RY(yaw),pr=mm(R,mm(RX(lean*.4),RZ(side*.4))),cr=mm(RY(yaw+cy),mm(RX(lean+cx),RZ(side+cz))),hr=mm(RY(yaw+cy+hy),mm(RX(hx),RZ(hz)));
  const pel={r:pr,o:j.pel,p:A(P,[0,j.pel[1]+low,0])},ch={r:cr,o:j.ch};ch.p=ap(pel,j.ch);const hd={r:hr,o:j.hd};hd.p=ap(ch,j.hd);return{pel,ch,hd}};
 // chú rể đứng thẳng, hơi nghiêng theo nhịp; cô dâu ngả vai và nghiêng đầu mềm hơn
 const g=make(J.g,s.g,s.gy,.03-.05*ps,.045*s.sw,.10*hold,.0,.03*s.sw,mix(.42,.10-.12*w,o),.03+.10*w,mix(.06,0,o)+.05*s.sw);
 const b=make(J.b,s.b,s.by,-.05*hold-.03*w,-.05*s.sw-.05*ps,.12*hold+.10*ps,-.07*hold-.10*ps-.05*w,-.05*s.sw+.07*ps,mix(.50,mix(0,-.30,ps),o),-.06-.08*ps-.05*w,mix(-.14,.10*ps,o)-.05*s.sw);
 // vị trí các bàn tay
 const m=V(s.g,s.b,.5),Y=(p,y)=>[p[0],y+low,p[2]];
 const hh=Y(A(A(m,l,.47),u,.02),1.40+.02*s.sw),hw=Y(A(A(s.b,u,-.17),l,.03),1.845+.012*sin(t/BEAT*TAU)),hp=Y(A(A(m,u,.0),l,.10),1.70+.02*s.sw);
 const lift=sin(PI*cl(o))*.10,H=A(V(hh,V(hw,hp,ps),o),[0,lift,0]);
 const bl=[cos(s.by),0,-sin(s.by)],bf=[sin(s.by),0,cos(s.by)],gf=[sin(s.gy),0,cos(s.gy)],gl=[cos(s.gy),0,-sin(s.gy)];
 const gr0=Y(A(A(s.b,u,.085),l,-.10),1.20),gr1=Y(A(A(s.g,gl,-.07),gf,-.175),1.06),gr=A(A(V(gr0,gr1,o),gl,-.30*sin(PI*o)),gf,-.0*o);
 const bl0=Y(A(A(s.g,l,-.195),u,.055),1.500),bl1=Y(A(A(s.b,bl,.36),bf,.20),1.10+.03*s.sw),bl2=Y(A(A(s.b,bl,.44),bf,.16),1.40+.03*sin(t/BAR*TAU)),bL=A(V(bl0,V(bl1,bl2,ps),o),bl,.14*sin(PI*o));
 // tay: gốc vai theo thân, khuỷu gập theo hướng pole
 const arm=(j,c,k,T,pole,pn,tip)=>{const sg=k==='L'?1:-1,ua=j['ua'+k],fa=j['fa'+k],ha=j['ha'+k],l1=len(S(fa,ua)),l2=len(S(ha,fa)),d0=N(S(fa,ua)),n0=N(X(d0,[0,0,-1]));
  let so=ap(c,ua);const rise=cl((T[1]-so[1])/.5)*.035;so=A(so,[0,rise,0]);so=A(so,N(S(T,so)),rise*.5);
  let v=S(T,so),D=len(v),dr=N(v);D=min(D-.0,(l1+l2)*.995);const n=N(X(dr,pole)),px=X(n,dr),a=(l1*l1-l2*l2+D*D)/(2*D),h=sqrt(max(0,l1*l1-a*a)),e=A(A(so,dr,a),px,h),W=A(so,dr,D);
  const R0=tr(fr(d0,n0)),bn=(o,p,d,nn)=>({r:mm(fr(d,nn),R0),o,p});
  const hd=tip?N(V(N(S(W,e)),tip,.9)):N(S(W,e));
  return[bn(ua,so,S(e,so),n),bn(fa,e,S(W,e),n),bn(ha,W,hd,pn||n)]};
 // hai cổ tay đặt sát hai bên điểm H, bàn tay chụm vào nhau
 const dn=[0,-1,0],gA=arm(J.g,g.ch,'L',A(A(H,u,-.040),[0,-.045,0]),N(A(A(dn,gl,.55),gf,.15)),N([u[0]*.6,.8,u[2]*.6]),V(M(u,.6),[0,.5,0],.4)),gB=arm(J.g,g.ch,'R',gr,N(A(A(dn,gl,-.75*hold-.35),gf,-.45*o)),0,V(M(l,1),V(gl,dn,.35),o));
 const bA=arm(J.b,b.ch,'L',bL,N(A(A(dn,bl,.35),bf,-.35)),0,V(V(M(u,-1),dn,.35),A(M(bl,.8),[0,.35*ps-.25,0]),o)),bB=arm(J.b,b.ch,'R',A(A(H,u,.040),[0,-.045,0]),N(A(A(dn,bl,-.6),bf,.1)),N([-u[0]*.6,.8,-u[2]*.6]),0);
 const leg=(j,c,k,f,hx)=>{const h=j['th'+k],kn=j['sh'+k],an=j['ft'+k],so=ap(c.pel,h),l1=len(S(kn,h)),l2=len(S(an,kn)),pitch=min(.7,f.h*7),fw=[sin(f.y),0,cos(f.y)];
  const T=A(A(f.p,[0,an[1]+.05*pitch,0]),fw,an[2]);let dr=S(T,so),D=min(len(dr),(l1+l2)*.9995);dr=N(dr);const n=N(X(dr,fw)),px=X(n,dr),a=(l1*l1-l2*l2+D*D)/(2*D),hh=sqrt(max(0,l1*l1-a*a)),e=A(A(so,dr,a),px,hh),W=A(so,dr,D);
  const n0=N(X([0,-1,0],[0,0,1])),bn=(o,p,d,d0)=>({r:mm(fr(d,n),tr(fr(d0,n0))),o,p});
  return[bn(h,so,S(e,so),S(kn,h)),bn(kn,e,S(W,e),S(an,kn)),{r:mm(RY(f.y),RX(pitch)),o:an,p:W}]};
 const gf0=foot(t,0,0,.075),gf1=foot(t,0,1,.075),bf0=foot(t,1,1,.055),bf1=foot(t,1,0,.055);
 // chân cô dâu ngược nhịp với chú rể
 const fL={...bf1},fR={...bf0};
 out.g=[g.pel,g.ch,g.hd,...gA,...gB,...leg(J.g,g,'L',gf0),...leg(J.g,g,'R',gf1)];
 out.b=[b.pel,b.ch,b.hd,...bA,...bB,...leg(J.b,b,'L',fL),...leg(J.b,b,'R',fR)];
 out.s=s;out.legs=[[out.g[9].p,out.g[10].p,gf0.p],[out.g[12].p,out.g[13].p,gf1.p]];return out}

// ---------- WebGL ----------
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');box.append(cv);
const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
const api={play(){},leave(){},seek(){},ready:false};
if(!gl){cv.remove();box.classList.add('tinh');return api}
const prog=(v,f)=>{const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 ['a','b','c','d'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const x=gl.getActiveUniform(p,i).name.replace('[0]','');u[x]=gl.getUniformLocation(p,x)}return{p,u}};
const CAM=`uniform vec4 cam;vec4 proj(vec3 p){float w=1.-p.z*.075;return vec4(p.x*cam.x,(p.y*.9925+(-p.z)*.122)*cam.y+cam.z*w,-p.z*.12*w,w);}`;
// ---- nét vẽ: lượt 1 ghi số hiệu mảng (áo, da, tóc...) và độ sâu vào ảnh phụ; lượt 2 kẻ nét ở chỗ hai mảng gặp nhau hoặc độ sâu gãy
const OUT=`precision highp float;varying float id,z;uniform float ink;void main(){float d=clamp(z*.2+.5,0.,.999);gl_FragColor=vec4(id/16.,floor(d*255.)/255.,fract(d*255.),ink);}`;
const body=prog(CAM+`attribute vec3 a;attribute vec4 d;uniform vec4 bn[45];varying float id,z;
vec3 rt(int i,vec3 p){return vec3(dot(bn[i].xyz,p),dot(bn[i+1].xyz,p),dot(bn[i+2].xyz,p));}
void main(){int i=int(d.x)*3,j=int(d.y)*3;vec3 t0=vec3(bn[i].w,bn[i+1].w,bn[i+2].w),t1=vec3(bn[j].w,bn[j+1].w,bn[j+2].w);
vec3 p=mix(rt(j,a)+t1,rt(i,a)+t0,d.z);id=d.w;z=-p.z;gl_Position=proj(p);}`,OUT);
const cloth=prog(CAM+`attribute vec3 a;varying float id,z;void main(){id=10.;z=-a.z;gl_Position=proj(a);}`,OUT);
const net=prog(`attribute vec3 a;varying vec2 w;void main(){w=a.xy*.5+.5;gl_Position=vec4(a.xy,0.,1.);}`,
`precision highp float;varying vec2 w;uniform sampler2D t;uniform vec2 px;uniform float rw;uniform vec3 co;uniform vec4 nen,toc;
float I(vec4 c){return floor(c.r*16.+.5);}float D(vec4 c){return (c.g*255.+c.b)/255.*5.;}
void main(){vec4 c=texture2D(t,w);float i=I(c),d=D(c),n=0.,ink=c.a*2.,sol=0.,dk=0.,full=0.;
 for(int k=0;k<8;k++){float g=float(k)*.3927;vec2 o=vec2(cos(g),sin(g))*rw*px;vec4 p=texture2D(t,w+o),q=texture2D(t,w-o);float ip=I(p),iq=I(q);
  if(ip!=i)n+=1.;if(iq!=i)n+=1.;if(ip==i&&iq==i&&i>.5){float th=i>9.5?.16:.034;if(abs(D(p)+D(q)-2.*d)>th)n+=1.6;}}
 for(int k=0;k<4;k++){vec2 o=(vec2(mod(float(k),2.),floor(float(k)*.5))-.5)*px*1.3;vec4 p=texture2D(t,w+o);float ip=I(p);ink+=p.a;if(ip>.5)full+=.25;if(ip==5.||ip==8.)sol+=.25;if(ip==7.||ip==2.)dk+=.25;}
 float l=max(smoothstep(1.6,4.6,n),max(ink/6.,sol));
 vec4 f=nen*full;f=mix(f,toc,dk*toc.a);gl_FragColor=mix(f,vec4(co,1.),l);}`);
// dải lụa: toạ độ theo đơn vị u, nếp lụa là tổng vài con sóng chạy ngang, mỗi đầu ô nhịp có một gợn lớn lướt qua
const silk=prog(`attribute vec3 a;uniform vec4 v;uniform vec4 q;varying vec2 w;varying float edge;
float H(float x,float t){return sin(x*.021-t*1.76)*.62+sin(x*.043-t*3.52+1.3)*.26;}
void main(){float x=a.x,t=q.x,k=q.z;float m=1.+k*1.6;
 float y=a.y*(.5*v.z)+(H(x,t)*5.2+H(x*1.3+60.,t)*1.5*a.y)*m;
 float s=k*k*(720.+(x)*.35);edge=x;w=vec2(x,a.y);
 y+=k*sin(x*.03-t*7.)*9.;
 gl_Position=vec4((x+s)*v.x,(y+a.z)*v.y,0.,1.);}`,
`precision highp float;varying vec2 w;uniform vec3 ca,cb;uniform float sh;varying float edge;
void main(){if(sh>.5){float al=.26*(1.-smoothstep(.72,1.,abs(w.y)));gl_FragColor=vec4(vec3(.10,.07,.03)*al,al);return;}
 float y=abs(w.y),ln=smoothstep(.014,.006,abs(y-.90));gl_FragColor=vec4(mix(ca,cb,ln),1.);}`);
const buf=(d,t=gl.ARRAY_BUFFER,m=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,m);return b};
const EL=gl.ELEMENT_ARRAY_BUFFER,attr=(i,b,n,ty=gl.FLOAT,nm=false)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,ty,nm,0,0)};
const gridIx=(w,h,wrap)=>{const I=[];for(let j=0;j<h-1;j++)for(let i=0;i<(wrap?w:w-1);i++){const a=j*w+i,b=j*w+(i+1)%w,c=a+w,d=b+w;I.push(a,c,b,b,c,d)}return new Uint16Array(I)};
// ---------- váy ----------
const SW=132,SR=30,skP=new Float32Array(SW*SR*3),skI=gridIx(SW,SR,true);
const ring=[...Array(SR)].map(()=>({th:0,w:0,x:0,z:0,vx:0,vz:0,al:0,va:0}));
const SL=1.235/(SR-1);
const SV=1.075/(SR-1);
const slope=s=>.14+.55*exp(-(((s-.10)/.13)**2))+.34*soft(s/.5)+.42*soft((s-.55)/.45);
let ringR=new Float32Array(SR),ringY=new Float32Array(SR);
function skirtStep(h,R){const w=ap(R.b[0],[0,1.075,0]),s=R.s,r0=ring[0],yw=s.by,dw=(yw-r0.th)/h;r0.w=dw;r0.th=yw;r0.vx=(w[0]-r0.x)/h;r0.vz=(w[2]-r0.z)/h;r0.x=w[0];r0.z=w[2];
 const K=5200,C=26;for(let j=1;j<SR;j++){const a=ring[j-1],b=ring[j],c=ring[j+1]||b,k=K*(1.5-j/SR);
  b.w+=((a.th+c.th-2*b.th)*k*.62+(a.w-b.w)*C-1.5*b.w)*h;b.vx+=((a.x+c.x-2*b.x)*k+(a.vx-b.vx)*C-3.4*b.vx)*h;b.vz+=((a.z+c.z-2*b.z)*k+(a.vz-b.vz)*C-3.4*b.vz)*h;
  const tg=cl(abs(b.w)/5.6)**1.5*.27*soft(j/SR*2.2);b.va+=((tg-b.al)*70-b.va*9.5)*h;b.al+=b.va*h}
 for(let j=1;j<SR;j++){const b=ring[j];b.th+=b.w*h;b.x+=b.vx*h;b.z+=b.vz*h;const dx=b.x-r0.x,dz=b.z-r0.z,D=sqrt(dx*dx+dz*dz),L=.30*(j/SR)**1.3;if(D>L){const f=(L+(D-L)*.9)/D;b.x=r0.x+dx*f;b.z=r0.z+dz*f}}}
function skirtMesh(t,R){const w=ap(R.b[0],[0,1.075,0]);let r=.108,y=w[1];const f0=[...R.legs];
 for(let j=0;j<SR;j++){const b=ring[j],s=j/(SR-1),sp=cl(abs(b.w)/6);if(j){const a=min(1.38,slope(s)+b.al);const fy=cl((y-.02)/.09);r+=SL*sin(a)*(.35+.65*fy);y-=SL*cos(a)*fy}ringR[j]=r;ringY[j]=y;
  const am=.205*s**1.25*(1-.45*sp),cx=b.x,cz=b.z,legs=f0.map(L=>{const yy=y;const[a,c,d]=yy>L[1][1]?[L[1],L[0],0]:[L[2],L[1],0];const k=cl((yy-a[1])/((c[1]-a[1])||1));const lx=mix(a[0],c[0],k)-cx,lz=mix(a[2],c[2],k)-cz;return[lx,lz,atan2(lz,lx),sqrt(lx*lx+lz*lz)]});
  for(let i=0;i<SW;i++){const g=i/SW*TAU,wv=.50*cos(8*g+.6*sin(3*g))+.30*cos(13*g+1.1+s)+.20*cos(5*g-2.)+.16*sin(3*g-t*TAU/BAR+s*4),an=g+b.th,ca=cos(an),sa=sin(an);
   // nếp vải: đỉnh nếp tròn, khe nếp hẹp; phía sau dài hơn thành đuôi váy
   const fo=(abs(wv+.25)**.85*(wv>-.25?1:-1)-.2)*am,tail=.34*max(0,-sin(g))**3*s**3*(1-.8*sp);let q=r*(1+fo)+tail;
   let dn=0;for(const L of legs){const da=an-L[2],w=exp((cos(da)-1)*2.6),z=max(0,q-max(q*.22,L[3]-.10))*w*soft(L[3]/.26);dn=max(dn,z)+min(dn,z)*.25}q=max(q*.2,q-dn);
   const k=(j*SW+i)*3;skP[k]=cx+ca*q;skP[k+2]=cz+sa*q;skP[k+1]=max(.008+.030*(1+wv)*s*s,y+.065*s*s*wv-tail*.12);}}}

// ---------- vẽ ----------
let D=null,geo={},T=0,raf=0,last=0,on=false,W=0,Hh=0,seen=false;
// nếp váy: vài đường chạy dọc theo khe nếp, thuôn hai đầu. [vị trí quanh váy, bắt đầu, kết thúc]
const NEP=[[.03,.10,.86],[.135,.42,.97],[.215,.16,.90],[.33,.34,.96],[.43,.08,.84],[.53,.40,.97],[.625,.14,.92],[.735,.30,.97],[.83,.10,.88],[.925,.44,.96],[.70,.55,.985],[.80,.60,.985],[.18,.62,.985],[.48,.66,.985]],NK=22;
const nep=new Float32Array(NEP.length*NK*2*3),nepI=(()=>{const I=[];NEP.forEach((_,n)=>{for(let i=0;i<NK-1;i++){const a=(n*NK+i)*2;I.push(a,a+1,a+2,a+2,a+1,a+3)}});return new Uint16Array(I)})();
function folds(wd){NEP.forEach(([g,s0,s1],n)=>{const at=u=>{const j=u*(SR-1),j0=min(SR-2,j|0),f=j-j0,x=g*SW+(7*sin(u*3.1+n*1.7)-4)*u,i0=floor(x),e=x-i0,q=(jj,ii,c)=>skP[(jj*SW+(ii%SW+SW)%SW)*3+c];return[0,1,2].map(c=>mix(mix(q(j0,i0,c),q(j0,i0+1,c),e),mix(q(j0+1,i0,c),q(j0+1,i0+1,c),e),f))};
 let p=at(s0);for(let i=0;i<NK;i++){const u=i/(NK-1),c=at(mix(s0,s1,u)),d=at(min(s1+.01,mix(s0,s1,u)+.02));let x=d[0]-c[0],y=d[1]-c[1]-(d[2]-c[2])*-.12;const l=sqrt(x*x+y*y)||1,h=wd*(.35+.65*sin(PI*min(1,u*1.15+.02))**.6);x*=h/l;y*=h/l;const k=(n*NK+i)*6;
  nep[k]=c[0]-y;nep[k+1]=c[1]+x;nep[k+2]=c[2]+.022;nep[k+3]=c[0]+y;nep[k+4]=c[1]-x;nep[k+5]=c[2]+.022}})}
const skirtB={p:gl.createBuffer(),i:buf(skI,EL)},nepB={p:gl.createBuffer(),i:buf(nepI,EL)};
// ảnh phụ, to gấp đôi khung để nét mịn
const tex=gl.createTexture(),dep=gl.createRenderbuffer(),fbo=gl.createFramebuffer();let FW=0,FH=0;
const target=()=>{const k=min(2,2048/W);FW=Math.round(W*k);FH=Math.round(Hh*k);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,FW,FH,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 gl.bindRenderbuffer(gl.RENDERBUFFER,dep);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,FW,FH);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dep);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
const RW=150,RH=8,rb=new Float32Array(RW*RH*3);for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const k=(j*RW+i)*3;rb[k]=mix(-250,250,i/(RW-1));rb[k+1]=1-2*j/(RH-1)}
const ribB=buf(rb),ribI=buf(gridIx(RW,RH,false),EL),qB=buf(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]));
function load(d){D=d;const raw=Uint8Array.from(atob(d.bin),c=>c.charCodeAt(0)).buffer;
 for(const w of'gb'){const o=d.who[w],n=o.v[1],a=new Int16Array(raw,o.v[0],n*6),F=new Uint16Array(raw,o.f[0],o.f[1]*3),P=new Float32Array(n*3),B=new Float32Array(n*4);
  for(let i=0;i<n;i++){P[i*3]=a[i*6]/1e4;P[i*3+1]=a[i*6+1]/1e4;P[i*3+2]=a[i*6+2]/1e4;B[i*4]=a[i*6+3]&15;B[i*4+1]=a[i*6+3]>>4;B[i*4+2]=a[i*6+4]/1e4;B[i*4+3]=a[i*6+5]+1}
  geo[w]={p:buf(P),b:buf(B),i:buf(F,EL),k:F.length}}
 api.ready=true;reset();draw()}
function size(){const d=min(2.5,max(devicePixelRatio||1,1.5));const w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(w!==W||h!==Hh){W=cv.width=w;Hh=cv.height=h;if(w&&h)target()}}
function reset(){ring.forEach(b=>{const w=root(T-1.2).b;b.x=w[0];b.z=w[2]});const R=rigs(T-1.2,JJ());ring.forEach((b,j)=>{const w=R.s.b;Object.assign(b,{th:R.s.by,w:0,x:w[0],z:w[2],vx:0,vz:0,al:0,va:0})});skirtMesh(0,R);for(let q=T-1.2;q<T;q+=1/120)sim(q,1/120)}
const JJ=()=>({g:D.who.g.j,b:D.who.b.j});
function sim(t,h){const R=rigs(t,JJ());skirtStep(h/2,R);skirtStep(h/2,R)}
const NET=cross?1.3:1.15;                                                       // bề dày nét, theo đơn vị u
const INK=[.925,.824,.635],MOSS=[.247,.322,.122],TOC=[.10,.135,.06];
const bone=new Float32Array(45*4);
function draw(){if(!D)return;size();if(!W)return;
 const R=rigs(T,JJ());skirtMesh(T,R);
 gl.viewport(0,0,W,Hh);gl.clearColor(0,0,0,0);gl.clear(16640);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(1,gl.ONE_MINUS_SRC_ALPHA);
 for(let i=0;i<4;i++)gl.disableVertexAttribArray(i);
 const uw=400*(cv.clientWidth/box.clientWidth),uh=uw*Hh/W,k=cl((T-t1-.35)/1.85);          // khung tính theo u
 if(!cross&&k<1){const tm=T/BAR*TAU/1.76/2*2;gl.useProgram(silk.p);attr(0,ribB,3);gl.bindBuffer(EL,ribI);
  const band=box.clientHeight/box.clientWidth*400;gl.uniform4f(silk.u.q,tm,0,k,0);gl.uniform3fv(silk.u.ca,MOSS);gl.uniform3fv(silk.u.cb,INK);
  gl.uniform1f(silk.u.sh,1);gl.uniform4f(silk.u.v,2/uw,2/uh,band+16,0);gl.drawElements(gl.TRIANGLES,(RW-1)*(RH-1)*6,gl.UNSIGNED_SHORT,0);
  gl.uniform1f(silk.u.sh,0);gl.uniform4f(silk.u.v,2/uw,2/uh,band,0);gl.drawElements(gl.TRIANGLES,(RW-1)*(RH-1)*6,gl.UNSIGNED_SHORT,0)}
 // lượt 1: người vào ảnh phụ
 const PM=cross?78:79,sx=PM*2/uw,sy=PM*2/uh,fl=-1+(cross?22:32)*2/uh,cam=p=>gl.uniform4f(p.u.cam,sx,sy,fl,0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,FW,FH);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.clear(16640);gl.useProgram(body.p);cam(body);gl.uniform1f(body.u.ink,0);
 for(const w of'gb'){R[w].forEach((b,i)=>{const o=mul(b.r,b.o);for(let c=0;c<3;c++){const q=(i*3+c)*4;bone[q]=b.r[0][c];bone[q+1]=b.r[1][c];bone[q+2]=b.r[2][c];bone[q+3]=b.p[c]-o[c]}});
  gl.uniform4fv(body.u.bn,bone);const g=geo[w];attr(0,g.p,3);attr(3,g.b,4);gl.bindBuffer(EL,g.i);gl.drawElements(gl.TRIANGLES,g.k,gl.UNSIGNED_SHORT,0)}
 gl.disableVertexAttribArray(3);gl.useProgram(cloth.p);cam(cloth);
 const put=(b,p,n,ink)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.bufferData(gl.ARRAY_BUFFER,p,gl.DYNAMIC_DRAW);attr(0,b.p,3);gl.bindBuffer(EL,b.i);gl.uniform1f(cloth.u.ink,ink);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_SHORT,0)};
 put(skirtB,skP,skI.length,0);folds(NET*.5/PM);put(nepB,nep,nepI.length,1);
 // lượt 2: kẻ nét lên khung
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,Hh);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.useProgram(net.p);gl.uniform2f(net.u.px,1/FW,1/FH);gl.uniform1f(net.u.rw,NET*.62*FW/uw);
 gl.uniform3fv(net.u.co,INK);const nn=cross?[0,0,0,0]:[...MOSS,1];gl.uniform4fv(net.u.nen,nn);gl.uniform4f(net.u.toc,...(cross?[.17,.22,.10]:TOC),1);attr(0,qB,3);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
// ---------- nhịp thời gian: bước mô phỏng cố định, tốc độ khẽ bám theo nhạc khi nhạc đang phát ----------
const step=1/120;let acc=0;
function advance(dt){acc+=dt;while(acc>=step){sim(T,step);T+=step;acc-=step}
 if(cross&&T>LOOP*BEAT){T=0;acc=0;reset()}}
const tick=x=>{raf=0;if(document.documentElement.classList.contains('dung')){last=0;if(on)setTimeout(()=>api.play(on),400);return}const dt=min(.05,(x-(last||x))/1000);last=x;const au=document.getElementById('au');let r=1;if(au&&!au.paused){let e=((au.currentTime-1.05-T)%BAR+BAR*1.5)%BAR-BAR/2;r=1+cl(e*.3,-.09,.09)}
 if(D){advance(dt*r);draw()}if(on)raf=requestAnimationFrame(tick)};
api.play=v=>{on=v;if(v&&!raf){last=0;raf=requestAnimationFrame(tick)}};
api.leave=()=>{if(t1<1e8)return;b1=(T/BEAT)%LOOP;t1=T};
api.seek=(t,go)=>{on=false;seen=true;cancelAnimationFrame(raf);raf=0;if(go!=null){t1=1e9;T=go;b1=(T/BEAT)%LOOP;t1=go}T=t;if(D){reset();draw()}};
if(!cross)T=.4;
const got=()=>{load(window.DOI);seen||api.play(true)};
if(window.DOI)got();else{let q=document.getElementById('doi');if(!q){q=document.createElement('script');q.id='doi';q.src='doi.js?v=10';document.head.append(q)}q.addEventListener('load',got)}
if('IntersectionObserver'in window)new IntersectionObserver(e=>{seen=true;api.play(e[e.length-1].isIntersecting)}).observe(box);
return api}
