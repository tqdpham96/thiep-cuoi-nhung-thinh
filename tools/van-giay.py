import numpy as np
from PIL import Image
n=512;rs=np.random.default_rng(7);fy=np.fft.fftfreq(n)[:,None]*n;fx=np.fft.fftfreq(n)[None]*n;F=np.hypot(fx,fy)
def bp(lo,hi,ang=None,an=1):
    W=np.exp(-(F/hi)**2)*(1-np.exp(-(F/lo)**2))
    if ang is not None:
        u=fx*np.cos(ang)+fy*np.sin(ang);v=-fx*np.sin(ang)+fy*np.cos(ang)
        W=np.exp(-((u*an)**2+(v/1)**2)/hi**2)*(1-np.exp(-(F/lo)**2))
    r=np.fft.ifft2(np.fft.fft2(rs.standard_normal((n,n)))*W).real;return r/r.std()
# mặt giấy: gợn lớn + sớ giấy ngắn chạy chéo + hạt mịn
h=.35*bp(10,40)+.8*bp(30,95,np.radians(35),2.8)+.75*bp(30,95,np.radians(62),2.8)+.45*bp(30,100,np.radians(8),2.6)+.35*bp(80,190)
g=(np.roll(h,1,1)-np.roll(h,-1,1))*.8+(np.roll(h,1,0)-np.roll(h,-1,0))*1.0   # sáng từ góc trên trái
g/=g.std();cl=bp(1.5,6)
# vài sợi xơ kraft
fib=np.zeros((n,n))
for i in range(150):
    x,y=rs.uniform(0,n,2);a=rs.uniform(0,np.pi);b=rs.normal(0,.05);s=rs.choice([-1,1])*rs.uniform(.4,1)
    for k in range(int(rs.uniform(8,26))):
        fib[int(y)%n,int(x)%n]+=s;x+=np.cos(a);y+=np.sin(a);a+=b
def out(rgb,kg,kc,kf,name):
    c=np.array(rgb,float)[None,None]*(1+(kg*g+kc*cl+kf*fib)[...,None])
    Image.fromarray(np.clip(c,0,255).astype('uint8')).save(name,quality=90,method=6)
out((118,112,62),-.055,.010,.09,'img/kraft.webp')
out((247,243,234),-.013,.003,.012,'img/giay.webp')
