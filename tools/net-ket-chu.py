# thêm nét kết uốn lượn (ss01) cho e s t u y vào NT Script
import numpy as np,sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
import subprocess
import os;os.chdir(os.path.dirname(os.path.abspath(__file__)));SRC='orig-script.woff2'
f=TTFont(SRC);gs=f.getGlyphSet();c=f.getBestCmap()
def cat(P,n=26):
    P=np.array(P,float);out=[]
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]])
    for i in range(1,len(Q)-2):
        a,b,d,e=Q[i-1:i+3]
        t0=0;t1=t0+np.linalg.norm(b-a)**.5;t2=t1+np.linalg.norm(d-b)**.5;t3=t2+np.linalg.norm(e-d)**.5
        for t in np.linspace(t1,t2,n,endpoint=False):
            A1=(t1-t)/(t1-t0)*a+(t-t0)/(t1-t0)*b;A2=(t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*d;A3=(t3-t)/(t3-t2)*d+(t-t2)/(t3-t2)*e
            B1=(t2-t)/(t2-t0)*A1+(t-t0)/(t2-t0)*A2;B2=(t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3
            out.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
    out.append(P[-1]);return np.array(out)
def stroke(P,W):
    C=cat(P);d=np.gradient(C,axis=0);d/=np.linalg.norm(d,axis=1)[:,None];n=np.c_[-d[:,1],d[:,0]]
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))];s/=s[-1]
    w=np.interp(s,*zip(*W))[:,None]/2
    k=np.ones(9)/9;w=np.convolve(np.pad(w[:,0],4,'edge'),k,'valid')[:,None]
    L=C+n*w;R=C-n*w
    return np.vstack([R,L[::-1]])     # ngược chiều kim đồng hồ? kiểm tra dấu bên dưới
def area(p):x,y=p.T;return .5*np.sum(x*np.roll(y,-1)-np.roll(x,-1)*y)
def segs(p):
    # mỗi đỉnh lẻ làm điểm điều khiển bậc hai
    return p[::2]
def curl(E,k=1.):
    E=np.array(E,float)
    R=[(-86,-84),(-40,-46),(24,16),(150,120),(330,232),(530,282),(690,226),(716,80),(610,-86),(436,-170),(280,-140),(236,-10),(330,124),(480,164),(586,92),(548,-20),(440,-48),(388,6)]
    return [tuple(E+np.array(r)*k) for r in R]
WC=[(0,10),(.05,20),(.11,13),(.24,11),(.34,18),(.42,34),(.5,24),(.6,12),(.76,11),(.85,18),(.93,13),(1,22)]
SW={'e':(curl((276,152)),WC),'s':(curl((256,152)),WC),'t':(curl((168,152)),WC),'u':(curl((326,152)),WC),
 # y: đuôi vòng xuống, lượn ngược lại dưới chữ rồi cuộn ở bên phải
 'y':([(-500,-528),(-580,-500),(-612,-440),(-590,-372),(-500,-330),(-360,-352),(-160,-440),(80,-524),(380,-520),(640,-420),(720,-262),(600,-150),(440,-196),(410,-318),(520,-372),(600,-300)],[(0,12),(.05,30),(.12,34),(.2,16),(.35,11),(.5,17),(.64,26),(.76,14),(.88,11),(1,20)])}
order=f.getGlyphOrder()[:]
for ch,(P,W) in SW.items():
    n=c[ord(ch)];new=n+'.fin';pen=TTGlyphPen(gs);rec=DecomposingRecordingPen(gs);gs[n].draw(rec)
    if ch=='y':
        # bỏ móc cuối của đuôi cũ: giữ nguyên, nét mới đè lên
        pass
    rec.replay(pen)
    p=stroke(P,W);p=p[::2]
    # chiều của nét cho khớp nét gốc (TrueType: ngoài theo chiều kim)
    if area(p)>0:p=p[::-1]
    pen.moveTo(tuple(map(float,p[0])));
    for q in p[1:]:pen.lineTo(tuple(map(float,q)))
    pen.closePath()
    g=pen.glyph();g.recalcBounds(f['glyf']) if False else None
    f['glyf'][new]=g;adv=f['hmtx'][n][0]
    f['hmtx'][new]=(adv,0)
f.setGlyphOrder(f.getGlyphOrder())
for ch in SW:
    n=c[ord(ch)]+'.fin';g=f['glyf'][n];
    from fontTools.ttLib.tables.ttProgram import Program
    g.coordinates.toInt();g.recalcBounds(f['glyf']);f['hmtx'][n]=(f['hmtx'][n][0],g.xMin)
g0=f['GSUB'].table
# nối thêm vào GSUB có sẵn
from fontTools.ttLib import newTable
from fontTools.otlLib.builder import buildSingleSubstSubtable,buildLookup
import fontTools.ttLib.tables.otTables as ot
lk=buildLookup([buildSingleSubstSubtable({c[ord(k)]:c[ord(k)]+'.fin' for k in SW})]);g0.LookupList.Lookup.append(lk);g0.LookupList.LookupCount=len(g0.LookupList.Lookup)
fr=ot.FeatureRecord();fr.FeatureTag='ss01';fr.Feature=ot.Feature();fr.Feature.FeatureParams=None;fr.Feature.LookupListIndex=[len(g0.LookupList.Lookup)-1];fr.Feature.LookupCount=1
g0.FeatureList.FeatureRecord.append(fr);g0.FeatureList.FeatureCount=len(g0.FeatureList.FeatureRecord);ix=g0.FeatureList.FeatureCount-1
for s in g0.ScriptList.ScriptRecord:
    for l in ([s.Script.DefaultLangSys] if s.Script.DefaultLangSys else [])+[x.LangSys for x in s.Script.LangSysRecord]:l.FeatureIndex.append(ix);l.FeatureCount=len(l.FeatureIndex)
f.flavor='woff2';f.save('../fonts/nt-script-2.woff2')
