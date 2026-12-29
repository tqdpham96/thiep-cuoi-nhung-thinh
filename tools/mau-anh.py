# Cắt và chỉnh nhẹ 10 ảnh album (k1..k10) và ảnh trang cuối từ bộ 50 ảnh đã chỉnh. Dùng: python3 mau-anh.py <thư mục ảnh gốc> <thư mục img>
import sys,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps
S,O=sys.argv[1],sys.argv[2]
# mã ảnh, x0, y0, cỡ khung (phần chiều ngang), kiểu: s = studio, v = vườn
P=[('00088',.05,.09,.91,'s'),('00595',.09,.16,.84,'s'),('00518',0,0,1,'s'),('09904',0,.12,.88,'s'),('00168',0,0,1,'s'),
('00810',0,.17,.83,'v'),('01254',0,0,1,'v'),('01121',0,0,1,'v'),('00771',.12,.25,.75,'v'),('01284',.07,.27,.73,'v')]
def mau(im,k):
    a=np.asarray(im,np.float32)/255;a=a*np.array([1.022,1,.972] if k=='s' else [1.012,1,.975],np.float32)
    L=(a@np.array([.3,.59,.11],np.float32))[...,None];a=L+(a-L)*(.96 if k=='s' else .9)
    return Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
def mo(n): im=Image.open(f'{S}/MIN{n}.jpg');im.draft('RGB',(1800,1800));return ImageOps.exif_transpose(im).convert('RGB')
def lam(i):
    n,x0,y0,s,k=P[i];im=mo(n);W,H=im.size;w=s*W;im=im.crop((int(x0*W),int(y0*H),int(x0*W+w),int(min(H,y0*H+w*1.5)))).resize((1080,1620),Image.LANCZOS)
    im=mau(im,k);im.save(f'{O}/k{i+1}.jpg',quality=84,progressive=True);return im
if __name__=='__main__':
    R=list(ThreadPoolExecutor(3).map(lam,range(10)))
    im=mo('01198');W,H=im.size;im=im.crop((0,int(.17*H),W,int(1*H)));im=mau(im.resize((1320,im.height*1320//W),Image.LANCZOS),'v');im.save(f'{O}/end.jpg',quality=85,progressive=True);print(im.size)
    im=mo('01074');W,H=im.size;im=im.crop((int(.174*W),0,int(.874*W),int(.99*H)));im=mau(im.resize((1200,2546),Image.LANCZOS),'v');im.save(f'{O}/just3.jpg',quality=82,progressive=True)
    print([tuple(int(v) for v in np.asarray(r.resize((1,1),Image.BOX))[0,0]) for r in R])
    o=Image.new('RGB',(2000,610));[o.paste(r.resize((198,297)),(i%10*200,0)) for i,r in enumerate(R)];o.save('/tmp/a2/k.jpg')
