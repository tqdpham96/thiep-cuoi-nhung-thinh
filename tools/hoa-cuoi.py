# Vẽ nét hoa trong bó hoa cưới của Nhung (thuỷ tiên, tulip trắng, cỏ rủ) thành symbol #bo cho trang bìa.
from math import sin,cos,radians as rd
out=[]
def P(d,c): out.append(f'<path class="{c}" d="{d}"/>')
f=lambda v:f'{v:.1f}'
def tr(x,y,a,s,ky=1):
    a=rd(a)
    def T(u,v): v*=ky; return f(x+s*(u*cos(a)-v*sin(a)))+' '+f(y+s*(u*sin(a)+v*cos(a)))
    return T
def than(pts):           # cuống: hai nét sát nhau
    (x0,y0),(x1,y1),(x2,y2)=pts
    P(f'M{x0-1.3} {y0}Q{x1-1.3} {y1} {x2-.8} {y2}',"n");P(f'M{x0+1.3} {y0}Q{x1+1.3} {y1} {x2+.8} {y2}',"n")
def co(x0,y0,x1,y1,x2,y2,x3,y3): P(f'M{x0} {y0}C{x1} {y1} {x2} {y2} {x3} {y3}',"m")
def la(x0,y0,x1,y1,x2,y2,w):
    P(f'M{x0-w*.4} {y0}Q{x1-w} {y1} {x2} {y2}Q{x1+w} {y1} {x0+w*.4} {y0}Z',"p");P(f'M{x0} {y0}Q{x1} {y1} {x2} {y2}',"m")
def thuytien(x,y,a,s,ky):
    T=tr(x,y,0,s,ky)
    for ring,k0 in((30,1),(0,.94)):
        for i in range(3):
            b=a+ring*2+i*120
            def R(u,v,b=b): 
                q=rd(b);return T(u*cos(q)-v*sin(q),u*sin(q)+v*cos(q))
            L=21*k0*(1+.06*sin(i*2+ring))
            P(f'M{R(3,0)}C{R(6,-8.5)} {R(15,-9)} {R(L,-.6)}C{R(15.5,8.5)} {R(6,8)} {R(3,0)}Z',"p")
            P(f'M{R(6,.4)}Q{R(11,-1)} {R(L-5,-.2)}',"m")
    # tràng nhỏ gợn sóng ở giữa
    n=9;d=''
    for i in range(n):
        q0,q1,q2=[rd(i*360/n+k*360/n) for k in(0,.5,1)]
        if i==0:d='M'+T(6*cos(q0),6*sin(q0))
        d+=f'Q{T(8.3*cos(q1),8.3*sin(q1))} {T(6*cos(q2),6*sin(q2))}'
    P(d+'Z',"v")
    for i in range(5):
        q=rd(i*72+20);P(f'M{T(1.2*cos(q),1.2*sin(q))}L{T(3.7*cos(q),3.7*sin(q))}',"m")
def tulip(x,y,a,s):
    T=tr(x,y,a,s)   # gốc hoa ở (x,y), ngọn hướng -v
    P(f'M{T(-3,0)}C{T(-13,-6)} {T(-12,-24)} {T(-5,-35)}C{T(-1,-30)} {T(1,-30)} {T(4,-36)}C{T(12,-25)} {T(13,-7)} {T(3,0)}Q{T(0,2)} {T(-3,0)}Z',"p")
    P(f'M{T(-1,1)}C{T(-10,-9)} {T(-7,-25)} {T(1,-37)}C{T(9,-25)} {T(9,-9)} {T(-1,1)}Z',"p")
    P(f'M{T(0,-4)}Q{T(-2,-17)} {T(1,-29)}',"m");P(f'M{T(3,-6)}Q{T(5,-15)} {T(3.5,-23)}',"m")
# khung 130 x 330, gốc ở đáy bên phải (sát ô cửa), ngọn toả lên và ra ngoài
co(92,330,70,240,30,215,8,262);co(96,330,84,215,58,150,30,150);co(88,330,60,262,28,262,14,300);co(100,330,100,220,92,120,66,78);co(97,330,96,190,80,60,98,18)
la(94,330,74,238,34,176,6);la(100,330,110,215,96,112,5);la(86,330,52,290,16,226,5)
than([(97,330),(92,190),(74,84)]);than([(93,330),(74,238),(52,196)]);than([(99,330),(104,240),(92,166)]);than([(90,330),(70,282),(32,276)]);than([(95,330),(88,285),(76,254)]);than([(93,330),(62,246),(22,186)])
tulip(74,85,-13,1.05);tulip(22,187,-30,.95)
tulip(92,167,6,.82)
thuytien(50,190,12,1.12,.92);thuytien(76,250,40,1.2,.95);thuytien(31,274,-8,1.0,.86)
s='<symbol id="bo" viewBox="0 0 130 330">'+''.join(out)+'</symbol>'
h=open('index.html').read()
import re
if 'id="bo"' in h: h=re.sub(r'<symbol id="bo".*?</symbol>',s,h)
else: h=h.replace('<symbol id="hoa"',s+'<symbol id="hoa"',1)
open('index.html','w').write(h);print(len(s))
