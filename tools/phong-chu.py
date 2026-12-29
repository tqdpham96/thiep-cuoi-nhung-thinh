# Cắt phông tiếng Hàn (Gowun Batang) theo đúng các chữ có trong ngon-ngu.js, và dấu Đức, Pháp cho phông tiêu đề (Cinzel).
# Dùng: python3 phong-chu.py <thư mục chứa GowunBatang-*.ttf và Cinzel[wght].ttf> <thư mục thiệp>
import sys,re
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
S,T=sys.argv[1:3]
han=''.join(sorted(set(re.findall('[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]',open(T+'/ngon-ngu.js').read()))))
def cat(f,chu,ra):
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern','ccmp','locl'];s=subset.Subsetter(o);s.populate(text=chu);s.subset(f);f.flavor='woff2';f.save(f'{T}/fonts/{ra}')
cat(TTFont(S+'/GowunBatang-Regular.ttf'),han,'han-400.woff2');cat(TTFont(S+'/GowunBatang-Bold.ttf'),han,'han-700.woff2')
for w in(400,700):cat(instantiateVariableFont(TTFont(S+'/Cinzel[wght].ttf'),{'wght':w}),'äöüßÄÖÜëËçÇûÛîÎïÏœŒ',f'dau-{w}.woff2')
print(len(han),'chữ Hàn')
