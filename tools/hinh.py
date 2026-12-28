# Dựng hai nhân vật khiêu vũ (chú rể, cô dâu) thành lưới tam giác có xương, ghi ra doi.js cho dance.js
# Chạy: python3 tools/hinh.py   (cần numpy, scipy, scikit-image, fast-simplification)
import numpy as np,json,os
from skimage.measure import marching_cubes
import fast_simplification,base64
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
v3=lambda *a:np.array(a,float)
L=lambda q:np.sqrt((q*q).sum(-1))
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def cone(p,a,b,r0,r1):
    a,b=np.array(a,float),np.array(b,float);d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1);return L(p-a-t[...,None]*d)-(r0+(r1-r0)*t)
def ell(p,c,r):
    r=np.array(r,float);q=p-np.array(c,float);k0=L(q/r);k1=L(q/r**2);return k0*(k0-1)/np.maximum(k1,1e-6)
def loft(p,T,pw=2.0):
    # T: các mặt cắt (y, nửa rộng x, nửa dày z, tâm z)
    T=np.array(T,float);y=p[...,1];from scipy.interpolate import PchipInterpolator as I
    yy=np.clip(y,T[0,0],T[-1,0]);a,b,c=(I(T[:,0],T[:,i])(yy) for i in(1,2,3))
    k=(np.abs(p[...,0]/a)**pw+np.abs((p[...,2]-c)/b)**pw)**(1/pw);d=(k-1)*np.minimum(a,b)*.92
    return np.maximum(d,np.maximum(T[0,0]-y,y-T[-1,0]))
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def poly(P,y):return np.interp(y,[q[0] for q in P],[q[1] for q in P])

# tay: góc nghỉ 35 độ dưới phương ngang
AN=np.radians(35);AD=v3(np.cos(AN),-np.sin(AN),0)
def rig(shx,shy,ua,fa,ha,hip,hx,kn,an,ch,nk):
    R={}
    for s,n in((1,'L'),(-1,'R')):
        d=AD*v3(s,1,1);a=v3(s*shx,shy,0);b=a+d*ua;c=b+d*fa
        R['ua'+n]=a;R['fa'+n]=b;R['ha'+n]=c;R['ti'+n]=c+d*ha
        R['th'+n]=v3(s*hx,hip,0);R['sh'+n]=v3(s*hx,kn,.006);R['ft'+n]=v3(s*hx,an,-.012)
    R['pel']=v3(0,hip,0);R['ch']=v3(0,ch,0);R['hd']=v3(0,nk,-.005);return R
BN=['pel','ch','hd','uaL','faL','haL','uaR','faR','haR','thL','shL','ftL','thR','shR','ftR']
def weights(V,R,kind):
    # trả về (chỉ số xương 1, 2, trọng số xương 1)
    n=len(V);W=np.zeros((n,15));y=V[:,1]
    if kind=='head':W[:,2]=1
    elif kind=='neck':
        t=ss(R['hd'][1]-.03,R['hd'][1]+.05,y);W[:,1]=1-t;W[:,2]=t
    elif kind=='leg':
        for s,o in((1,9),(-1,12)):
            m=(V[:,0]*s>=0);h=ss(R['thL'][1]-.02,R['thL'][1]+.09,y);k=ss(R['shL'][1]-.05,R['shL'][1]+.05,y)
            W[:,0]+=m*h;W[:,o]+=m*(1-h)*k;W[:,o+1]+=m*(1-h)*(1-k)
    elif kind=='foot':
        for s,o in((1,11),(-1,14)):W[:,o]+=(V[:,0]*s>=0)
    else:
        t=ss(R['pel'][1]+.06,R['ch'][1],y);W[:,0]=1-t;W[:,1]=t
        for s,o,c in((1,3,'L'),(-1,6,'R')):
            d=AD*v3(s,1,1);q=V-R['ua'+c];u=q@d;far=L(q-np.outer(np.clip(u,0,2),d))
            m=ss(-.075,.085,u)*(1-ss(.095,.185,far))*ss(.04,.09,V[:,0]*s)
            if kind=='arm':m=ss(-.045,.055,u)*(V[:,0]*s>0)
            e=np.linalg.norm(R['fa'+c]-R['ua'+c]);w=np.linalg.norm(R['ha'+c]-R['ua'+c])
            k1=ss(e-.04,e+.04,u);k2=ss(w-.015,w+.02,u)
            W*=(1-m)[:,None];W[:,o]+=m*(1-k1);W[:,o+1]+=m*k1*(1-k2);W[:,o+2]+=m*k2
    i=np.argsort(-W,1)[:,:2];w=np.take_along_axis(W,i,1);return i,w[:,0]/np.maximum(w.sum(1),1e-9)
def mesh(f,lo,hi,h):
    ax=[np.arange(a-h*2,b+h*2.5,h) for a,b in zip(lo,hi)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
    V,F,_,_=marching_cubes(f(G),0,spacing=(h,)*3);V+=[a[0] for a in ax]
    # làm mượt lưới nhẹ và dính về mặt gốc
    return V,F
parts={'g':[],'b':[]}
def add(who,R,mat,f,lo,hi,h,kind):
    V,F=mesh(f,lo,hi,h);n=max(300,int(len(F)*.36))
    if len(F)>n:V,F=fast_simplification.simplify(V.astype(np.float32),F.astype(np.int32),target_count=n)
    i,w=weights(V,R,kind);parts[who].append((mat,V,F,i,w));print(who,mat,len(V),len(F))

# ================= chú rể =================
R=G=rig(.172,1.452,.285,.255,.17,.93,.082,.50,.085,1.30,1.515)
def arms(p,R,r,to='ha',ext=0):
    o=None
    for s in 'LR':
        a,b,c=R['ua'+s],R['fa'+s],R['ha'+s];c=c+(c-b)/np.linalg.norm(c-b)*ext
        d=np.minimum(cone(p,a,b,r[0],r[1]),cone(p,b,c,r[1],r[2]));o=d if o is None else np.minimum(o,d)
    return o
JT=[(.80,.170,.118,-.004),(.90,.172,.122,-.004),(1.0,.158,.112,.0),(1.10,.148,.106,.004),(1.20,.160,.114,.006),(1.32,.182,.122,.004),(1.40,.182,.112,-.004),(1.45,.160,.090,-.012),(1.49,.100,.066,-.018),(1.52,.062,.056,-.018)]
SHT=[(y,a-.030 if y<1.44 else a-.012,b-.012,c) for y,a,b,c in JT]
VEE=[(1.12,0),(1.17,.012),(1.42,.066),(1.50,.070),(1.6,.07)]
def torso(p):return loft(p,JT,2.25)
def jacket(p):
    d=smin(torso(p),arms(p,R,(.060,.050,.041)),.045)
    q=p*v3(1,1,1);x=np.abs(q[...,0]);v=(x-poly(VEE,q[...,1]))*.9;v=np.where(q[...,2]>-.01,v,1.)
    # hở nhẹ ở vạt dưới
    s=(x-(1.0-q[...,1])*.22)*.9;s=np.where((q[...,2]>0)&(q[...,1]<1.0),s,1.)
    return np.maximum(d,-np.minimum(v,s))
def lapel(p):
    x=np.abs(p[...,0]);y=p[...,1];v=poly(VEE,y);w=poly([(1.14,0),(1.20,.022),(1.36,.058),(1.375,.060),(1.385,.036),(1.47,.030),(1.52,.02)],y)
    d=np.abs(torso(p)-.004)-.0065;return np.maximum(np.maximum(d,np.maximum(v-x,x-v-w)*.8),np.maximum(-p[...,2]-.01,1.14-y))
def shirt(p):
    d=loft(p,SHT,2.25);d=np.maximum(d,1.08-p[...,1])
    c=np.maximum(np.abs(np.hypot(p[...,0]/1.0,(p[...,2]+.012)/1.05)-.060)-.006,np.abs(p[...,1]-1.522-.25*(-p[...,2]-.012)*.6)-.024);return np.minimum(d,c)
def tie(p):
    y=p[...,1];w=poly([(1.10,.028),(1.30,.024),(1.455,.013),(1.462,.020),(1.505,.024)],y);z=poly([(1.10,.110),(1.2,.118),(1.32,.122),(1.40,.112),(1.45,.092),(1.51,.060)],y)
    q=np.stack([p[...,0]/w,(p[...,2]-z)/.013],-1);return np.maximum((L(q)-1)*.013,np.maximum(1.10-y,y-1.508))
def trous(p):
    q=p.copy();q[...,0]=np.abs(p[...,0]);h=.082
    d=smin(cone(q,(h,.90,0),(h,.50,.008),.088,.063),cone(q,(h,.50,.008),(h,.09,-.008),.063,.053),.03)
    return np.maximum(smin(d,ell(q,(0,.95,-.006),(.15,.12,.105)),.03),.075-p[...,1])
def shoe(p):
    q=p.copy();q[...,0]=np.abs(p[...,0])-.082;d=smin(ell(q,(0,.045,-.02),(.040,.050,.062)),ell(q,(.004,.030,.085),(.043,.034,.105)),.03);return np.maximum(d,-q[...,1])
def hands(p,R,k=1.):
    o=None
    for s,n in((1,'L'),(-1,'R')):
        d=AD*v3(s,1,1);c=R['ha'+n];u=np.cross(d,v3(0,0,1))*s
        a=c+d*.0;b=c+d*.085*k;t=c+d*.165*k
        h=smin(cone(p,a-d*.02,b,.024*k,.030*k),cone(p,b,t,.027*k,.012*k),.02)
        q=p-c;z=np.abs(q@v3(0,0,1));h=smax(h,(z-.017*k),.012)
        th=cone(p,c+d*.03*k+v3(0,0,.012),c+d*.085*k+v3(0,0,.050*k),.012*k,.009*k);h=smin(h,th,.012);o=h if o is None else np.minimum(o,h)
    return o
HC=v3(0,1.672,.004)
def ghead(p):
    q=p-HC;d=ell(q,(0,.022,-.012),(.076,.090,.092));d=smin(d,ell(q,(0,-.052,.022),(.056,.062,.066)),.045)
    d=smin(d,cone(q,(0,.004,.078),(0,-.022,.098),.007,.012),.016)       # mũi
    d=smin(d,ell(q,(0,-.062,.078),(.022,.009,.012)),.012)               # môi
    x=q.copy();x[...,0]=np.abs(q[...,0]);d=smin(d,ell(x,(.079,-.008,-.012),(.010,.026,.017)),.006)
    return smin(d,cone(p,(0,1.50,-.018),(0,1.60,-.010),.052,.050),.02)
def ghair(p):
    q=p-HC;d=ell(q,(0,.026,-.016),(.086,.102,.102))
    d=smin(d,ell(q,(.022,.098,.046),(.062,.034,.052)),.03)               # mái vuốt lệch
    d=smin(d,ell(q,(-.030,.094,.030),(.050,.026,.055)),.03)
    # chừa mặt: phía trước dưới chân tóc
    face=np.maximum(.030+.22*np.maximum(0,q[...,1]-.03)-q[...,2],q[...,1]-.066-.12*q[...,0])*-1
    side=np.maximum(q[...,1]+.012,q[...,2]+.030)*-1                       # quanh tai
    nape=-(q[...,1]+.070)
    return np.maximum(np.maximum(smax(d,-np.maximum(.034-q[...,2],q[...,1]-.066-.10*q[...,0]),.008),-np.maximum(q[...,1]-.012,-.036-q[...,2])),nape)
def glasses(p):
    q=p-HC;x=np.abs(q[...,0]);r=(np.abs((x-.036)/.029)**3+np.abs((q[...,1]+.002)/.021)**3)**(1/3)
    rim=np.hypot((r-1)*.022,q[...,2]-.090+.25*np.maximum(0,x-.03))-.0050
    br=np.maximum(np.hypot(q[...,1]-.006,q[...,2]-.093)-.0045,x-.010)
    ar=np.maximum(np.hypot(x-.076-.06*np.clip(.07-q[...,2],0,.1)*.6,q[...,1]-.006)-.0045,np.maximum(q[...,2]-.082,-.01-q[...,2]));return np.minimum(np.minimum(rim,br),ar)
add('g',R,'suit',trous,(-.2,.07,-.14),(.2,1.06,.14),.017,'leg')
add('g',R,'shoe',shoe,(-.14,-.01,-.1),(.14,.1,.2),.012,'foot')
add('g',R,'suit',jacket,(-.68,.78,-.16),(.68,1.55,.16),.0125,'body')
add('g',R,'lapel',lapel,(-.15,1.1,-.03),(.15,1.54,.15),.0075,'body')
add('g',R,'shirt',lambda p:np.minimum(shirt(p),np.maximum(arms(p,R,(.03,.03,.034),ext=.018),-(np.abs(p[...,0])-.59)*1.)),(-.66,1.0,-.14),(.66,1.57,.15),.0095,'body')
def khan(p):return np.maximum(np.abs(torso(p)-.004)-.009,np.maximum(np.abs(p[...,0]-.108)-.020,np.abs(p[...,1]-1.318-.25*(p[...,0]-.108))-.009)+np.where(p[...,2]<0,1,0))
add('g',R,'shirt',khan,(.08,1.29,.03),(.14,1.35,.15),.006,'body')
add('g',R,'tie',tie,(-.04,1.1,.02),(.04,1.52,.15),.007,'body')
add('g',R,'skin',lambda p:hands(p,R),(-.8,.98,-.06),(.8,1.2,.09),.0085,'arm')
add('g',R,'skin',ghead,(-.1,1.5,-.12),(.1,1.8,.13),.0088,'neck')
add('g',R,'hair',ghair,(-.11,1.56,-.14),(.11,1.83,.13),.0088,'head')
add('g',R,'glass',glasses,(-.09,1.63,-.03),(.09,1.71,.12),.0048,'head')

# ================= cô dâu =================
B=R=rig(.140,1.372,.255,.228,.155,.93,.075,.50,.12,1.22,1.44)
BT=[(1.00,.112,.090,-.004),(1.05,.102,.082,.0),(1.10,.098,.078,.002),(1.16,.108,.084,.006),(1.22,.122,.090,.008),(1.28,.130,.088,.004),(1.34,.130,.074,-.004),(1.385,.105,.058,-.010),(1.42,.055,.046,-.012),(1.45,.038,.040,-.012)]
def bt(p):
    q=p.copy();q[...,0]=np.abs(p[...,0]);return smin(loft(p,BT,2.1),ell(q,(.050,1.245,.066),(.050,.048,.044)),.035)
def bskin(p):
    d=smin(bt(p),arms(p,R,(.036,.030,.021)),.035);return np.maximum(smin(d,cone(p,(0,1.40,-.012),(0,1.52,-.004),.036,.034),.02),1.02-p[...,1])
def bod(p):
    x=np.abs(p[...,0]);y=p[...,1];z=p[...,2]
    top=np.where(z>0,1.262+.020*np.cos(np.clip(np.abs(x-.055)/.06,0,1)*np.pi)*1.-.10*np.clip(.03-x,0,.03)/.03*.45,1.17+.9*np.clip(z+.07,0,.09)*1.1)
    d=bt(p)-.0085;b=np.maximum(d,(y-top)*.85)
    # dây cổ yếm
    c=np.interp(y,[1.25,1.34,1.42,1.46],[.068,.060,.042,.030]);st=np.maximum(np.maximum(bt(p)-.010,(np.abs(x-c)-.0125)*.95),np.maximum(-z-.01 if False else (-.022-z),1.25-y));return np.maximum(np.minimum(b,np.maximum(st,y-1.445)),1.035-y)
def belt(p):return np.maximum(bt(p)-.014,np.abs(p[...,1]-1.085)-.016)
BH=v3(0,1.592,.010)
def bhead(p):
    q=p-BH;d=ell(q,(0,.016,-.010),(.068,.082,.084));d=smin(d,ell(q,(0,-.048,.022),(.044,.056,.056)),.045)
    d=smin(d,cone(q,(0,.0,.070),(0,-.022,.084),.005,.0085),.014)
    x=q.copy();x[...,0]=np.abs(q[...,0]);return smin(d,ell(x,(.070,-.012,-.010),(.008,.021,.014)),.006)
def lips(p):
    q=p-BH;return np.minimum(ell(q,(0,-.050,.0755),(.017,.0055,.0075)),ell(q,(0,-.058,.0735),(.013,.0055,.0075)))
def eyes(o,yy,zz,w):
    def f(p):
        q=p-o;x=np.abs(q[...,0])-.031;y0=yy+7*x*x*(-1)+.0;return np.maximum(np.hypot(q[...,1]-(yy+9*x*x),q[...,2]-(zz-.35*np.maximum(0,x)-9*x*x))-.0042,np.abs(x)-w)
    return f
def bhair(p):
    q=p-BH;d=ell(q,(0,.022,-.016),(.078,.092,.094))
    x=np.abs(q[...,0]);d=smin(d,ell(np.stack([x,q[...,1],q[...,2]],-1),(.046,.062,.026),(.040,.034,.050)),.03)
    hl=.060-7.*np.clip(x-.0,0,.07)**2                                  # chân tóc rẽ ngôi giữa
    cut=np.maximum(.016-q[...,2],q[...,1]-hl);d=smax(d,-cut,.010)
    d=np.maximum(d,-np.maximum(q[...,1]+.012,-.030-q[...,2]));d=np.maximum(d,-(q[...,1]+.062))
    b=ell(q,(0,-.006,-.118),(.050,.050,.042));b=b-.0035*np.sin(np.arctan2(q[...,1]+.006,q[...,0])*3+L(q-v3(0,-.006,-.118))*90);return smin(d,b,.014)
def flowers(p):
    q=p-BH;o=None
    for i in range(9):
        a=np.pi*(-.02+i/8*1.04);c=v3(np.cos(a)*.056,np.sin(a)*.060-.004,-.086+.004*(i%2));d=ell(q,c,(.013,.013,.012));o=d if o is None else np.minimum(o,d)
    return o
def ear(p):
    q=p-BH;q=q.copy();q[...,0]=np.abs(q[...,0]);return np.minimum(ell(q,(.073,-.040,-.006),(.0055,.0085,.0055)),ell(q,(.073,-.056,-.006),(.007,.009,.007)))
def bleg(p):
    q=p.copy();q[...,0]=np.abs(p[...,0]);h=.075;return smin(cone(q,(h,.90,0),(h,.50,.004),.07,.043),smin(cone(q,(h,.50,.004),(h,.34,-.008),.043,.045),cone(q,(h,.34,-.008),(h,.12,-.010),.045,.022),.02),.02)
def bshoe(p):
    q=p.copy();q[...,0]=np.abs(p[...,0])-.075;d=smin(cone(q,(0,.105,-.022),(0,.030,.088),.026,.023),ell(q,(0,.018,.115),(.027,.017,.045)),.02);return np.minimum(d,cone(q,(0,.10,-.035),(0,.006,-.042),.012,.006))
add('b',R,'skin',bleg,(-.15,.1,-.08),(.15,.62,.08),.015,'leg')
add('b',R,'satin',bshoe,(-.12,-.01,-.07),(.12,.14,.18),.010,'foot')
add('b',R,'skin',bskin,(-.58,1.02,-.11),(.58,1.5,.13),.0095,'body')
add('b',R,'satin',bod,(-.15,1.03,-.11),(.15,1.46,.14),.0072,'body')
add('b',R,'gold',belt,(-.12,1.065,-.11),(.12,1.105,.11),.008,'body')
add('b',R,'skin',lambda p:hands(p,R,.86),(-.72,.95,-.05),(.72,1.14,.08),.0078,'arm')
add('b',R,'skin',bhead,(-.09,1.48,-.1),(.09,1.71,.12),.0082,'head')
add('b',R,'lip',lips,(-.02,1.52,.07),(.02,1.55,.1),.004,'head')
add('b',R,'hair',bhair,(-.1,1.5,-.18),(.1,1.73,.12),.0082,'head')
add('b',R,'satin',flowers,(-.08,1.56,-.1),(.08,1.68,-.05),.0065,'head')
add('b',R,'gold',ear,(-.09,1.52,-.02),(.09,1.57,.02),.0045,'head')
# mi mắt khép, chân mày
def face(who,R,o,yy,zz,w):add(who,R,'hair',eyes(o,yy,zz,w),(-.06,o[1]-.03,.05),(.06,o[1]+.05,.13),.0036,'head')
face('b',B,BH,-.006,.0735,.014)
face('g',G,HC,-.006,.081,.013)

# ================= ghi file =================
MAT=['suit','shoe','lapel','shirt','tie','skin','hair','glass','satin','gold','lip']
meta={'mat':MAT,'who':{}};blob=b''
for who,R in(('g',G),('b',B)):
    vs=[];fs=[];o=0
    for mat,V,F,i,w in parts[who]:
        a=np.zeros((len(V),6),np.int16);a[:,:3]=np.round(V*10000);a[:,3]=i[:,0]+i[:,1]*16;a[:,4]=np.round(w*10000);a[:,5]=MAT.index(mat);vs.append(a);fs.append(F+o);o+=len(V)
    v=np.vstack(vs);f=np.vstack(fs);assert len(v)<65536
    meta['who'][who]={'v':[len(blob),len(v)],'f':[len(blob)+v.nbytes,len(f)],'j':{k:[round(float(x),4) for x in R[k]] for k in R}}
    blob+=v.tobytes()+f.astype(np.uint16).tobytes();blob+=b'\0'*(-len(blob)%4);print(who,len(v),len(f))
meta['bin']=base64.b64encode(blob).decode();js='window.DOI='+json.dumps(meta,separators=(',',':'))+';'
open(OUT+'/doi.js','w').write(js)
import gzip;print(len(js),len(gzip.compress(js.encode())))
