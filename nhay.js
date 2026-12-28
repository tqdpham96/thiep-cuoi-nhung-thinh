// Cô dâu chú rể nắm tay chạy vào, nâng tay xoay một vòng rồi chạy tiếp. Nét bút thon hai đầu, mặt để trống, váy là vài đường cong lớn.
// Đơn vị: chú rể cao 200, mặt đất y = 0, y âm là lên cao. Nền canvas trong suốt để thấy vân giấy bên dưới.
function nhay(cv,opt){
const o=Object.assign({net:'#e9dcae',day:2.1,cao:.68,san:20,vong:7.6},opt),g=cv.getContext('2d');
const PI=Math.PI,TAU=2*PI,{sin,cos,sqrt,min,max,abs,exp,atan2,hypot,sign}=Math;
const mix=(a,b,k)=>a+(b-a)*k,mp=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)],cl=(x,a=0,b=1)=>max(a,min(b,x)),es=x=>{x=cl(x);return x*x*(3-2*x)};
const bump=(t,a,b,c,d)=>es((t-a)/(b-a))*(1-es((t-c)/(d-c)));

// ---------- bút vẽ ----------
// tiếp tuyến theo độ dài đoạn, nên điểm thưa dày lẫn nhau vẫn không gãy nét
const tt=(a,b,c)=>{const h=hypot(b[0]-a[0],b[1]-a[1]),k=hypot(c[0]-b[0],c[1]-b[1]);if(h<1e-6||k<1e-6){const n=h+k||1;return[(c[0]-a[0])/n,(c[1]-a[1])/n]}return[0,1].map(i=>((b[i]-a[i])/h*k+(c[i]-b[i])/k*h)/(h+k))};
// chia đường cong qua các điểm P thành nhiều đoạn ngắn; z: khép kín
const cong=(P,z)=>{const n=P.length,G=i=>z?P[(i+n)%n]:P[cl(i,0,n-1)],R=[];for(let i=0;i<(z?n:n-1);i++){const b=G(i),c=G(i+1),a=b[2]?b:G(i-1),d=c[2]?c:G(i+2),m=hypot(c[0]-b[0],c[1]-b[1]);if(m<1e-6)continue;const T=tt(a,b,c),U=tt(b,c,d),N=max(3,min(12,m/2|0));
 for(let j=0;j<N;j++){const t=j/N,q=t*t,s=q*t,A=2*s-3*q+1,B=(s-2*q+t)*m,C=3*q-2*s,D=(s-q)*m;R.push([A*b[0]+B*T[0]+C*c[0]+D*U[0],A*b[1]+B*T[1]+C*c[1]+D*U[1]])}}R.push(z?R[0]:P[n-1]);return R};
// một nét bút: thân đậm, hai đầu thon. a, b: độ thon của đầu và cuối (0 = nhọn, 1 = giữ nguyên)
const net=(P,w=1,a=.45,b=.3)=>{const Q=cong(P),n=Q.length,S=[0];for(let i=1;i<n;i++)S[i]=S[i-1]+hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);const T=S[n-1]||1,dau=min(16,T*.4),L=[],R=[];
 for(let i=0;i<n;i++){const p=Q[max(0,i-1)],q=Q[min(n-1,i+1)],x=q[0]-p[0],y=q[1]-p[1],D=hypot(x,y)||1,k=o.day*w*.5*min(mix(a,1,es(S[i]/dau)),mix(b,1,es((T-S[i])/dau)));L.push([Q[i][0]-y/D*k,Q[i][1]+x/D*k]);R.push([Q[i][0]+y/D*k,Q[i][1]-x/D*k])}
 g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let i=n;i--;)g.lineTo(R[i][0],R[i][1]);g.closePath();g.fill();
 for(const[i,k]of[[0,a],[n-1,b]]){g.beginPath();g.arc(Q[i][0],Q[i][1],o.day*w*.5*k,0,TAU);g.fill()}};
const to=P=>{const Q=cong(P,1);g.beginPath();Q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
const xoa=P=>{g.globalCompositeOperation='destination-out';to(P);g.globalCompositeOperation='source-over'};   // che phần nằm sau
const khac=(P,w)=>{g.globalCompositeOperation='destination-out';net(P,w,.2,.2);g.globalCompositeOperation='source-over'};
const at=(c,a,f=1)=>{const s=sin(a),k=cos(a);return p=>{const x=p[0]*f,y=p[1],q=[c[0]+x*k-y*s,c[1]+x*s+y*k];if(p[2])q[2]=1;return q}};

// ---------- tay, chân ----------
const ik=(a,b,l1,l2,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],D=hypot(dx,dy)||1,m=min(D,(l1+l2)*.998);dx/=D;dy/=D;const h=(l1*l1-l2*l2+m*m)/(2*m),q=sqrt(max(0,l1*l1-h*h))*s;return[[a[0]+dx*h-dy*q,a[1]+dy*h+dx*q],[a[0]+dx*m,a[1]+dy*m]]};
// ống thuôn hai đốt; trả về hai mép. L ở bên trái khi nhìn dọc từ gốc tới ngọn (trên màn hình: tay chĩa xuống thì L ở bên phải)
const tube=(a,e,b,w,r=.3)=>{const p1=mp(e,a,r),p2=mp(e,b,r),Q=[];for(let i=0;i<8;i++)Q.push(mp(a,p1,i/8));for(let i=0;i<=16;i++){const t=i/16,u=1-t;Q.push([u*u*p1[0]+2*u*t*e[0]+t*t*p2[0],u*u*p1[1]+2*u*t*e[1]+t*t*p2[1]])}for(let i=1;i<=8;i++)Q.push(mp(p2,b,i/8));
 const S=[0];for(let i=1;i<Q.length;i++)S[i]=S[i-1]+hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);
 const n=10,C=[];for(let i=0,j=1;i<n;i++){const d=S[S.length-1]*i/(n-1);while(j<Q.length-1&&S[j]<d)j++;C.push(mp(Q[j-1],Q[j],cl((d-S[j-1])/(S[j]-S[j-1]||1))))}
 const L=[],R=[];C.forEach((c,i)=>{const q=C[max(0,i-1)],s=C[min(n-1,i+1)],X=s[0]-q[0],Y=s[1]-q[1],D=hypot(X,Y)||1,k=i/(n-1)*2,v=k<1?mix(w[0],w[1],k):mix(w[1],w[2],k-1);L.push([c[0]+Y/D*v,c[1]-X/D*v]);R.push([c[0]-Y/D*v,c[1]+X/D*v])});return[L,R]};
const che=([L,R])=>xoa([...L.map((p,i)=>i==L.length-1?[p[0],p[1],1]:p),...R.slice().reverse()]);
// bàn tay thon, và nắm tay
const ban=(w,a,f=1,k=1)=>{const T=at(w,a),q=p=>T([p[0]*k,p[1]*f*k]);xoa([[-1,-2],[5,-2.600],[12,0],[5,2.600],[-1,2]].map(q));net([[-.5,-2],[3.500,-2.700],[8,-1.700],[12.500,.3],[9,1.300],[5,2.300],[-.5,2]].map(q),.8,.6,.6);net([[3.500,-2.600],[6.500,-4],[8.300,-3.200]].map(q),.65)};
const nam=(w,a,k=1)=>{const T=at(w,a),q=p=>T([p[0]*k,p[1]*k]),P=[[-1,-2.600],[3,-3.600],[7,-2.400],[7.800,.8],[5.500,3.400],[1.500,3.500],[-1,2.400]].map(q);xoa(P);net(P,.85,.6,.6);net([[3,-.8],[5.200,-.2],[5.600,1.600]].map(q),.6)};

// ================= CHÚ RỂ =================
function dauG(c,a,f){const T=at(c,a,f),M=P=>P.map(T);
 xoa(M([[7,-8],[10,2],[7,11],[0,11],[-6,3],[-7,-8],[0,-13]]));
 net(M([[8,-9.500],[8.300,-4.500],[10.400,1],[8.900,3.600],[8.800,7.500],[6.600,11],[2.300,11.300],[-1.500,8.500]]),.9,.5,.3);
 // tóc: phần gáy là mảng nét đậm, mái hất lên thành mấy lọn hở
 to(M([[-3.200,5.500,1],[-3.600,.5],[-1.800,-2.500],[-2.600,-5],[.5,-6.800],[1.500,-9.200],[-1,-12],[-5.500,-12.500],[-9.500,-8],[-9.800,-2],[-7.200,2.500]]));
 net(M([[-8.500,-9.500],[-6.500,-14],[-2,-16.500],[3.500,-17.300],[8.500,-16],[11,-13],[10,-10],[7.600,-8.300],[5,-9.300],[1.500,-6.800]]),1,.5,.3);net(M([[-3.500,-16],[-1,-18.200],[2.500,-18.800]]),.7);
 net(M([[-1.500,-12.300],[3,-14.300],[8,-13.800]]),.7);net(M([[.8,-9.500],[4,-11.600],[8.300,-11.200]]),.7);
 khac(M([[-7.800,-7],[-5,-9.500],[-1.500,-9.200]]),.5);khac(M([[-7.500,-2],[-5.500,-5.500],[-3,-6.500]]),.5)}
function groom(s){const{hip,lean,legs,hand:H,head,fx,armA,flap:q}=s,B=at(hip,lean,fx),M=P=>P.map(B),d=fx<0?-1:1;
 // fx > 0: người hướng sang phải, tay gần (S1) nắm tay cô dâu; fx < 0: quay lại nhìn cô dâu, tay xa nắm, tay gần buông
 const S1=B([-12.500,-56]),S2=B([12.500,-57]),nam1=d>0;
 const hold=S=>{const v=[H[0]-S[0],H[1]-S[1]],D=hypot(...v),W=[H[0]-v[0]/D*5,H[1]-v[1]/D*5],l=max(27,D*.505-2.5),[e,w]=ik(S,W,l,l*.97,-1);return[tube(S,e,w,[6.400,5,3.700],.42),w,atan2(H[1]-w[1],H[0]-w[0])]};
 const rest=S=>{const e=[S[0]+27*sin(armA[0]),S[1]+27*cos(armA[0])],w=[e[0]+24*sin(armA[1]),e[1]+24*cos(armA[1])];return[tube(S,e,w,[6.200,5.200,3.900],.42),w,PI/2-armA[1]]};
 const A=nam1?hold(S1):rest(S1),Z=nam1?rest(S2):hold(S2);
 // tay xa ở sau thân
 const ve=(X,o1)=>{nam(X[1],X[2],o1?.9:.95);che(X[0]);const[L,R]=X[0];net([L[9],mp(L[9],R[9],.5),R[9]],.8,.8,.8)};
 ve(Z,nam1?0:1);
 // chân
 legs.forEach((l,i)=>{const h=[hip[0]+l.dx,hip[1]-3],T=at(l.f,l.a,d);
  xoa([[-4,-3],[-5,3],[-4,6],[12,6],[13,4],[5,-1]].map(T));to([[-3.600,-1.500],[-5,3],[-5,7.300,1],[-1.500,7.300,1],[-.5,6,1],[4,7.200],[12.500,7.300],[14.500,5.800],[11,3.300],[5.500,1.500],[3.800,-1.500]].map(T));khac([[-3.500,2.600],[2,3.200],[6,2.600]].map(T),.45);
  const E=tube(h,l.k,l.f,[9.800,7,5],.36);che(E);const[L,R]=E;net(L,1,.6,.8);net(R,1,.6,.8);net([L[9],R[9]],.9,.8,.8)});
 // thân: áo khoác mở, tà sau hất nhẹ
 xoa(M([[-6,-66],[-13,-60],[-14,-30],[-20+q,-4],[-20+q*1.300,5],[-11+q,8],[0,2],[9,6],[13.500,5],[13,-10],[14,-40],[13.500,-59],[7,-66]]));
 net(M([[4.500,-15.500],[7.500,-14.300],[11,-14.800]]),.8,.6,.6);
 net(M([[12.700,-43],[12.300,-30],[11,-12],[9.800+q*.2,3]]),1,.4,.6);
 net(M([[8.300,-59],[10,-46],[8.600,-30],[8.800,-17]]),.75,.5,.2);
 net(M([[-13,-44],[-13.800,-30],[-18+q,-9],[-21+q*1.300,2],[-17.500+q*1.200,7],[-9+q*.7,6.500],[-1,-2],[3.800,-17],[4.300,-34],[1,-50],[-3.500,-63]]),1,.3,.4);
 net(M([[-6,-64],[-7,-54],[-3.500,-50.500],[-1,-42],[2.200,-32]]),.75,.6,.15);
 // cổ, nơ
 const hc=B([head[0],-82+head[1]]),HT=at(hc,lean*.3+head[2],d),kg=HT([-5.500,3]),kc=HT([1.800,11]);
 xoa([kg,B([-6,-65]),B([1,-61]),B([7,-65]),kc]);net([kg,B([-5,-72]),B([-5.600,-66])],.9,.5,.5);net([kc,B([3.300,-68]),B([4.500,-65.500])],.8,.4,.5);
 to(M([[2.800,-62],[-1.500,-65],[-2,-60],[2.800,-61],[4,-62.300,1],[8.300,-64.500],[8.200,-59.300],[4,-61,1]]));
 dauG(hc,lean*.3+head[2],d);
 // vai xa liền vào tay xa
 const mep=(X,phai)=>phai?X[0][0]:X[0][1],Zp=d>0?1:0; // mép ngoài của tay: bên phải màn hình là L khi tay chĩa xuống
 const zn=nam1?mep(Z,1):mep(Z,0),zt=nam1?mep(Z,0):mep(Z,1);
 net([B([6.500,-65.500]),B([10.500,-64]),...zn.slice(nam1?1:2)],1,.4,.8);net(nam1?zt.slice(3):[B([12.800,-40]),B([12.700,-46]),...zt.slice(2)],1,.3,.8);
 // tay gần ở trước thân
 che(A[0]);nam(A[1],A[2],.95);che(A[0]);const an=nam1?mep(A,0):mep(A,1),at2=nam1?mep(A,1):mep(A,0);
 net([B([-5.500,-65.500]),B([-9.500,-64]),...an.slice(1)],1,.4,.8);net(at2.slice(2),1,.3,.8);net([an[9],mp(an[9],at2[9],.5),at2[9]],.8,.8,.8)}

// ================= CÔ DÂU =================
function dauB(c,a,view){const f=view===2?-1:1,T=at(c,a,f),M=P=>P.map(T);
 const bui=(x,y)=>{const m=P=>M(P.map(p=>[p[0]+x,p[1]+y]));xoa(m([[-6,0],[-3,-6],[3,-6],[6,0],[3,5.500],[-3,5.500]]));
  net(m([[2.500,-5.800],[-1.500,-6.600],[-4.700,-4.500],[-3.600,-1.800],[-.8,-2.600]]),.8);net(m([[-4,-3],[-6.800,-.5],[-5.800,3],[-2.800,2.800],[-2.200,.4]]),.8);net(m([[-5,3],[-3.300,6],[.5,6.300],[2,3.800],[.2,2.200]]),.8);net(m([[1.500,5.800],[4.800,4.800],[5.800,1.500],[3.600,-.3],[1.500,.8]]),.8);net(m([[-.5,-1],[1.800,-2.600],[4,-1.500]]),.65)};
 if(view===1){xoa(M([[-8,-3],[-6,-10],[0,-13.500],[6,-10],[8,-3],[5,6],[0,8],[-5,6]]));
  net(M([[-4.500,5.500],[-7.800,.5],[-7.800,-6],[-4,-11.800],[1,-13.300],[6,-10.500],[8,-4.500],[7.300,1.500],[4.500,5.500]]),.95,.4,.4);
  net(M([[-5.800,-7],[-4,-3],[-1,0]]),.65);net(M([[-1,-11],[-.8,-6.500],[.5,-2]]),.65);net(M([[5.800,-7],[4.500,-3],[2.200,0]]),.65);bui(0,3.500);return}
 if(view===3){bui(-3,-12);xoa(M([[-7,-4],[-6.500,4],[0,11.800],[6.500,4],[7,-4],[0,-12]]));net(M([[-7,-1.500],[-6.300,4],[-3.500,9],[.3,11.300],[4,9],[6.700,4],[7.300,-1.500]]),.9);
  net(M([[1.500,-9.500],[-3,-7.500],[-6.300,-2.500],[-7.600,3],[-8.800,-3],[-6.500,-9.500],[-1,-12.800],[4.500,-11.500],[8,-6.500],[8.500,-1],[7.300,2.500],[5.800,-3.500],[1.500,-9.500]]),.9);net(M([[-1,-11],[-5.500,-7.500],[-7.300,-3]]),.6);net(M([[3.500,-9.500],[6.300,-6],[7.200,-2]]),.6);return}
 xoa(M([[4,-11],[9,-3],[9.500,4],[6,11.500],[0,9],[-6,4],[-8,-5],[-3,-12]]));
 // mặt chỉ là một nét: trán, mũi, cằm
 net(M([[4.200,-10.500],[7.300,-5.500],[7.900,-1.800],[10.200,2.300],[8.500,4.300],[8.500,7],[6.700,10.600],[3,11.300],[-.5,8.800]]),.9,.5,.3);
 bui(-10,2.500);
 // tóc vấn lỏng về phía búi
 net(M([[5,-11],[1,-13.300],[-4.500,-12.500],[-8.800,-8.500],[-9.800,-3.500]]),1,.4,.3);
 net(M([[4.800,-10.300],[3.500,-6.500],[-.5,-3.500],[-4,-1.800],[-6.200,1.500]]),.85,.4,.3);net(M([[2.500,-11],[-1.500,-8.800],[-5.800,-4],[-7.500,-.5]]),.65);net(M([[-1,-11.800],[-5.500,-8.800],[-8,-4.500]]),.6);
 net(M([[-2.500,-1.500],[-3,2],[-1.800,4],[-2.600,6.500]]),.6,.4,.2)}

// váy là một mặt cong: v chạy từ sau (0) ra trước (1), u từ eo (0) xuống gấu (1)
const cat=(P,u)=>{const m=P.length-1,x=cl(u*m,0,m-1e-6),i=x|0,f=x-i,a=P[max(0,i-1)],b=P[i],c=P[i+1],e=P[min(m,i+2)],h=j=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-e[j])*f*f+(3*b[j]-a[j]-3*c[j]+e[j])*f*f*f);return[h(0),h(1)]};
function vay(W,s,t){const{wind:w,sw,knee,rot}=s,G=-W[1];
 const pha=t*4.600,song=(u,k)=>u*u*sin(u*3.600-pha+k);
 const m2=(a,b)=>a.map((p,i)=>[mix(p[0],b[i][0],w),mix(p[1],b[i][1],w)]);
 // hai mép: đứng yên / chạy; khi xoay thì xoè rộng và gấu nhấc lên
 const b0=[[-6.500,0],[-26-sw*4,10-sw],[-56-sw*8,31-sw*5],[-78-sw*10,61-sw*9],[-90-sw*12,91-sw*15]],bw=[[-6.500,0],[-28,13],[-62,24],[-101,33],[-126,60]];
 const f0=[[6,0],[21+sw*5,11-sw],[39+sw*11,36-sw*3],[49+sw*17,69-sw*7],[59+sw*22,101-sw*13]],fw=[[6,0],[15+knee*2,20],[21+knee*4,50],[21+knee*2,80],[29+knee,100]];
 const E0=m2(b0,bw),E1=m2(f0,fw),dr=s.dr||0;
 const back=u=>{const p=cat(E0,u);return[W[0]+p[0]+dr*u*u+song(u,0)*4,W[1]+p[1]+song(u,1.300)*mix(2,11,w)]},front=u=>{const p=cat(E1,u);return[W[0]+p[0]+dr*.6*u*u+song(u,2.400)*2.500,W[1]+p[1]]};
 const B1=back(1),F1=front(1),C=[mix(B1[0],F1[0],mix(.46,.30,w))+song(1,2)*3,W[1]+mix(G+2-sw*3,G+9,w)];
 const hem=v=>{const u=1-v;return[u*u*B1[0]+2*u*v*C[0]+v*v*F1[0],min(-1.500,u*u*B1[1]+2*u*v*C[1]+v*v*F1[1])]};
 const P=(v,u)=>{const a=back(u),b=front(u),h=hem(v),l=mp(B1,F1,v),k=u*u*mix(u,1,.4),q=mp(a,b,v);return[q[0]+(h[0]-l[0])*k,q[1]+(h[1]-l[1])*k]};
 // nếp chia đều quanh váy, xoay cùng người; gấu trễ hơn eo nên khi xoay nếp cuốn chéo
 const M=10,az=(k,u)=>(((k+.35)*TAU/M+rot(t-.34*(u-.2)))%TAU+TAU)%TAU,vz=a=>.5-.5*cos(a);
 let K=[];for(let k=0;k<M;k++){const a=az(k,1);if(a>.42&&a<PI-.55)K.push({k,v:vz(a),d:es((a-.36)/.40)*es((PI-.49-a)/.40)})}K.sort((a,b)=>a.v-b.v);
 const mocs=[{v:0},...K,{v:1}],mui=[];
 // mỗi múi gấu là một cung phồng ra ngoài
 for(let i=0;i<mocs.length-1;i++){const a=hem(mocs[i].v),b=hem(mocs[i+1].v),x=b[0]-a[0],y=b[1]-a[1],D=hypot(x,y)||1,h=min(11,D*.27)*(1+.25*sin(t*4+i*2)),n=[-y/D,x/D],q=(k,z)=>[mix(a[0],b[0],k)+n[0]*h*z,min(-.8,mix(a[1],b[1],k)+n[1]*h*z)];mui.push([a,q(.14,.62),q(.36,1),q(.64,.98),q(.86,.55),b])}
 const bl=[],fl=[];for(let i=0;i<=8;i++){bl.push(back(i/8));fl.push(front(i/8))}
 if(w>.45||sw>.6)s.foot();
 xoa([...bl.map((p,i)=>i?p:[...p,1]),...mui.flatMap(m=>m.slice(1)),...fl.slice(0,-1).reverse().map((p,i)=>i==7?[...p,1]:p)]);
 const X={bl:[...bl.slice(1),...mui[0].slice(1,5)],fl:fl.slice(1)};
 // nếp: đường chữ S từ eo đổ về phía đuôi; nếp chẵn lượn liền vào múi gấu, nếp lẻ tan dần giữa chừng
 K.forEach(({k,v,d},i)=>{const ch=k%2===0,u0=ch?.05+.05*(k%3):.24+.07*(k%3),u1=ch?1:.90,Q=[];for(let j=0;j<=9;j++){const u=mix(u0,u1,j/9),A=az(k,u);if(A>PI-.12||A<.12){Q.length=0;continue}
   const v0=vz(A),vv=v0+(v-v0)*es((u-.6)/.4),c=mix(.10,.05,sw)*sin(PI*vv)*sin(PI*u)*(1+.35*sin(pha*.6+k));Q.push(P(cl(vv**(1/(1+.9*(1-u)*(1-sw)))+c),u))}
  if(Q.length<4)return;const m=mui[i+1];
  if(ch){Q.pop();net([...Q,m[0],...m.slice(1,5)],mix(.45,.9,d),.15,.2)}else{net(Q,mix(.2,.8,d),.15,.12);net(m.slice(1,5).concat([mp(m[4],m[5],.7)]),.95,.35,.2)}});
 // nếp ngắn ở hông cho váy có độ phồng
 net([P(.18,.13),P(.14,.27),P(.12,.44)],.6,.1,.1);if(w<.6)net([P(.86,.12),P(.86,.26),P(.83,.42)],.6,.1,.1);
 return X}
function bride(s,t){const{waist,lean,view,head,H,free}=s,B=at(waist,lean),M=P=>P.map(B),f=view===2?-1:1,bk=view===1;
 const hc=B([head[0],-59+head[1]]),HT=at(hc,head[2],f),sym=view===1||view===3;
 let k1=HT(sym?[-3.200,6]:[-4,5]),k2=HT(sym?[3.200,6.500]:[1,9.800]);if(f<0)[k1,k2]=[k2,k1];
 const w3=[3.200,2.600,1.700],S1=B([-8.800,-37]),S2=B([8,-37]);
 // tay dang phía sau
 const l1=max(12,hypot(free.p[0]-S1[0],free.p[1]-S1[1])*.52),[e1,w1]=ik(S1,free.p,l1,l1*.97,1),A=tube(S1,e1,w1,w3,.6);
 // tay nắm chú rể
 const d=[H[0]-S2[0],H[1]-S2[1]],D=hypot(...d),W=[H[0]-d[0]/D*4,H[1]-d[1]/D*4],l2=D*.505-1,[e2,w2]=ik(S2,W,l2,l2*.97,1),Z=tube(S2,e2,w2,w3,.6),cao=H[1]<S2[1]+4;
 const tayZ=()=>{che(Z);ban(w2,atan2(H[1]-w2[1],H[0]-w2[0]),1,.62);net(Z[1].slice(cao?2:0),.95,.4,.7);if(!cao)net(Z[0],.95,.4,.7)};
 if(!cao)tayZ();
 const X=vay(waist,s,t);
 // thân
 xoa([k1,...M([[-4,-46],[-9,-40],[-8.500,-28],[-6,-6],[-6.500,1],[6,1],[6.500,-7],[10.500,-26],[8,-38],[4,-45]]),k2]);
 if(cao)tayZ();
 const nguc=cao?M([[9.300,-31],[9.600,-24],[7.300,-12],[5.800,-3]]):M([[10.200,-33],[11.600,-27],[8.800,-16],[6,-5]]);
 // nét trước: ngực, eo rồi đổ thẳng xuống tà váy
 net(cao?[...Z[1].slice(1,3).reverse(),...nguc,...X.fl]:[k2,...M([[2.800,-46],[4.800,-41.500]]),...nguc,...X.fl],1,cao?.2:.4,.35);
 if(cao)net([k2,...M([[2.800,-46.500],[5.500,-42.500]]),...Z[0].slice(2)],1,.4,.7);
 // nét sau: gáy, vai, mép trên cánh tay
 che(A);ban(w1,atan2(w1[1]-e1[1],w1[0]-e1[0])+free.a,1,.72);
 net([k1,...M([[-3.300,-47],[-5.500,-42.800]]),...A[1].slice(1)],1,.4,.7);
 net([...A[0].slice(2).reverse(),...M([[-8.300,-29],[-7.900,-17],[-5.800,-5]]),...X.bl],1,.7,.35);
 // viền áo ngực / lưng áo khoét
 if(bk)net(M([[-8,-30],[-4.500,-21],[0,-17.500],[4.500,-21],[9,-31]]),.75,.4,.4);
 else if(view===3)net(M([[-7.800,-29.500],[-4.500,-33],[.5,-29.500],[5,-33],[9,-30.500]]),.75,.4,.4);
 else net((f>0?[[-1.500,-31],[2.500,-32.500],[5.500,-29.300],[8.500,-31.500]]:[[2,-31],[-1.500,-32.500],[-4.500,-29.300],[-7.500,-31.500]]).map(B),.75,.2,.4);
 dauB(hc,head[2],view)}

// ================= CHUYỂN ĐỘNG =================
// chạy vào, chậm lại nhưng vẫn lướt đi, nâng tay xoay một vòng, hạ tay rồi chạy tiếp
const V=200,L=o.vong,nhayT=t=>bump(t,1.75,2.45,4.75,5.45),R=t=>1-.74*nhayT(t),SB=.45;
const N=600,way=[0],buoc=[0];for(let i=1;i<=N;i++){const r=R(i/N*L),v=r*V*L/N;way[i]=way[i-1]+v;buoc[i]=buoc[i-1]+v/mix(44,V*SB,(r-.26)/.74)*PI}
const tra=(A,t)=>{const x=cl(t/L)*N,i=min(N-1,x|0);return mix(A[i],A[i+1],x-i)},X=t=>tra(way,t)-tra(way,3.6);
function pose(t){const p=nhayT(t),r=1-p,x=X(t),ph=tra(buoc,t);
 const vg=t=>es((t-2.550)/1.900),tn=vg(t),dg=50+360*tn,view=dg<125?0:dg<235?1:dg<322?2:dg<382?3:0,spin=bump(t,2.500,3.250,3.900,4.900);
 const rot=t=>-TAU*vg(t)-.30*bump(t,3.800,4.400,4.400,5.500);
 const up=bump(t,1.900,2.600,4.700,5.400),H=[x-13-3*sin(PI*up)+2*up,mix(-100-2.500*abs(sin(ph)),-193-2*spin,up)+0];
 // chú rể
 const quay=mix(1,-1,es((t-1.900)/.34)*(1-es((t-4.950)/.34))),fx=(quay<0?-1:1)*max(.5,abs(quay))**.5;
 const leg=(ps,dx)=>{const c=((ps%TAU)+TAU)%TAU,z=c>5.5?c-TAU:c,th=mix(.02+.25*cos(c),.10+.58*cos(c),r),kn=mix(.10+.42*exp(-(((z-1.500*PI)/.8)**2)),.18+1.400*exp(-(((z-1.440*PI)/.98)**2))+.16*exp(-(((z-.35)/.5)**2)),r);return{th,kn,dx}};
 const A=leg(ph,2.500),C=leg(ph+PI,-2.500),fk=l=>{const k=[45*sin(l.th),45*cos(l.th)],a=l.th-l.kn;return[k,[k[0]+44*sin(a),k[1]+44*cos(a)],a]};
 const fa=fk(A),fc=fk(C),hy=-(max(fa[1][1],fc[1][1])+7.300)+3-r*3*abs(sin(ph+.5)),hip=[x+mix(41,43,p),hy];
 const mk=(F,l)=>({dx:l.dx,k:[hip[0]+l.dx+F[0][0],hip[1]-3+F[0][1]],f:[hip[0]+l.dx+F[1][0],hip[1]-3+F[1][1]],a:cl(-F[2]*.9,-.3,1.25)*mix(.5,1,r)});
 const sg=sin(ph+PI*.5);
 // cô dâu
 const by=-113-2.500*abs(sin(ph+.9))*r-2*spin+1.500*sin(ph)*p,waist=[x-mix(56,56,p)-3*spin,by],bl=mix(.13,.01,p)-.05*spin*cos(tn*TAU);
 const ra=mix(47,mix(43,39,sin(PI*tn)**2),p),fr=[waist[0]-ra+2*sin(ph*.5),waist[1]+mix(-7,-16,p)-6*spin+2.500*sin(t*3.200)];
 bride({waist,lean:bl,view,head:[mix(3,1,p),0,mix(.02,-.12,p)*(view===3||view===1?.3:1)+.02*sin(ph)],H,rot,free:{p:fr,a:-.25+.12*sin(t*3.200-1)},wind:r**.8,sw:spin,knee:sin(ph),dr:22*(R(max(0,t-.30))-R(t))-6*spin*sin(tn*TAU),
  foot:()=>{const c=sin(ph),q=at([waist[0]+mix(12+11*c,18+6*c,p),-6.200-4*max(0,cos(ph))*r],mix(.05+.30*c,.05,p));net([[-6,-9],[-5,-3],[-6.500,3.500],[-4.500,4.500],[-1.500,1.500],[4,4.800],[10,5.500],[11,4],[5,.5],[1,-4],[0,-9]].map(q),.8)}},t);
 groom({hip,lean:mix(.16,-.05,p),legs:[mk(fc,C),mk(fa,A)],hand:H,fx,head:[mix(2,1,p),0,mix(.04,.06*sign(fx),p)],armA:quay>0?[.20-.42*sg,.75-.55*sg]:[mix(.4,.12+.06*sg,p),mix(.7,.20+.08*sg,p)],flap:-3*r-2.500*r*sin(ph*2)-1*p})}

let T=0,raf=0,last=0;
function ve(t){const d=min(3,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 // vua: cỡ hình theo chiều cao khung (người cao vừa đai); khung rộng hơn quãng chạy gốc thì kéo dài quãng chạy cho ra hẳn hai mép
 const k=o.vua?o.vua*h/215:o.cao*w/400,them=o.vua?(X(t)-26)*max(0,w/k/660-1)*k:0;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.translate(w/2+them-(o.theo?(X(t)-26)*k:0),o.vua?h*(1-o.san):h-o.san*w/400);g.scale(k,k);g.fillStyle=o.net;pose(t)}
const tick=x=>{T=(T+min(.05,(x-(last||x))/1000)*(api.toc||1))%(L+.5);last=x;ve(min(T,L));raf=requestAnimationFrame(tick)};
const api={play(){if(!raf){last=0;raf=requestAnimationFrame(tick)}},pause(){cancelAnimationFrame(raf);raf=0},seek(t){api.pause();T=t;ve(t)},get t(){return T},dai:L,X,toc:1};return api}
