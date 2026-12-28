from PIL import Image,ImageOps,ImageFilter;import numpy as np,io
from concurrent.futures import ThreadPoolExecutor
S='/mnt/user-data/uploads/Anh Chon - PN-DT/MIN%s.JPG';O='/home/user/thiep-cuoi-nhung-thinh/img/'
# mã ảnh, x0, y0, cỡ khung (phần của ảnh), kiểu nền
P=[('00088',.08,.125,.875,'s'),('00595',.09,.17,.83,'s'),('00168',0,0,1,'s'),('00518',0,0,1,'t'),('00344',0,0,1,'s'),
('01187',0,.07,.93,'v'),('01254',0,0,1,'v'),('01483',.08,.08,.92,'v'),('00771',.14,.27,.72,'v'),('01299',.13,.16,.84,'v')]
x=np.linspace(0,1,256)
def lut(pts): a=np.array(pts,float)/255;return np.interp(x,a[:,0],a[:,1])
def lam(i):
    n,x0,y0,s,k=P[i];im=ImageOps.exif_transpose(Image.open(S%n)).convert('RGB');W,H=im.size
    im=im.crop((int(x0*W),int(y0*H),int((x0+s)*W),int((y0+s)*H)));w=min(1080,im.width);im=im.resize((w,w*3//2),Image.LANCZOS)
    a=np.asarray(im,np.float32)/255;L=(a@np.array([.3,.59,.11],np.float32))[...,None]
    if k=='s':     # studio: tường xám xanh ngả sang ngà ấm, trắng dịu xuống bằng màu giấy
        a=a*np.array([1.03,1.0,.962],np.float32);sat=.94;top=(249,245,237)
    elif k=='t': sat=.9;top=(249,245,237)
    else:          # vườn: xanh lá bớt gắt, ngả rêu; trời trắng ngả ngà
        g=np.clip((a[...,1:2]-np.maximum(a[...,0:1],a[...,2:3]))*5,0,1)
        a=a+g*np.array([.012,-.022,-.004],np.float32);a=a*np.array([1.015,1.0,.965],np.float32);sat=.86;top=(247,243,233)
    a=np.clip(a,0,1);L=(a@np.array([.3,.59,.11],np.float32))[...,None];a=L+(a-L)*sat
    # bóng tối cùng ngả một chút xanh rêu, sáng cùng ngả màu ngà
    lo=np.array([14,18,9],np.float32)/255;hi=np.array(top,np.float32)/255;a=lo+np.clip(a,0,1)*(hi-lo)
    a=a+(a-.5)*(1-abs(2*a-1))*.10
    r=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
    if n in('00771','01187','01299'): r=r.filter(ImageFilter.UnsharpMask(1.2,45,2))
    r.save(O+f'k{i+1}.jpg',quality=84,progressive=True,subsampling=0 if w<900 else 2);return r
R=list(ThreadPoolExecutor(3).map(lam,range(10)))
o=Image.new('RGB',(5*365,2*545),(45,58,30))
for i,r in enumerate(R):o.paste(r.resize((360,540)),(i%5*365,i//5*545))
o.save('g.jpg',quality=88)
print([tuple(int(v) for v in np.asarray(r.resize((1,1),Image.BOX))[0,0]) for r in R])
