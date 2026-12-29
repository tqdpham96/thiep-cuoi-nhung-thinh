# Tạo img/qr-re.png và img/qr-dau.png từ thông tin trong hop-mung.js, theo chuẩn VietQR (Napas).
# Khi "mau" còn là true thì mã chỉ chứa một câu chữ, quét không ra tài khoản nào. Dùng: python3 ma-qr.py <thư mục thiệp>
import sys,re,json,segno
T=sys.argv[1];s=open(T+'/hop-mung.js').read();M=json.loads(re.search(r'const MUNG=(\{.*?\n\});',s,re.S).group(1))
f=lambda i,v:f'{i}{len(v):02d}{v}'
def crc(s):
    c=0xFFFF
    for b in s.encode():
        c^=b<<8
        for _ in range(8):c=(c<<1^0x1021 if c&0x8000 else c<<1)&0xFFFF
    return f'{c:04X}'
def vietqr(bin,so,loi='Mung cuoi'):
    assert re.fullmatch(r'\d{6}',bin) and re.fullmatch(r'[0-9A-Za-z]{4,19}',so)
    p=f('00','01')+f('01','11')+f('38',f('00','A000000727')+f('01',f('00',bin)+f('01',so))+f('02','QRIBFTTA'))+f('53','704')+f('58','VN')+f('62',f('08',loi))+'6304'
    return p+crc(p)
if __name__=='__main__':
    for k,m in M.items():
        nd='MA MAU - thiep cuoi Phuong Nhung va Duc Thinh 23.01.2027 - chua co tai khoan' if m['mau'] else vietqr(m['bin'],m['so'])
        segno.make(nd,error='m',micro=False).save(f'{T}/img/qr-{k}.png',scale=20,border=3,dark='#1f2a13',light='#ffffff');print(k,nd)
