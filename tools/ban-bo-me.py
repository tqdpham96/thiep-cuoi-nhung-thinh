# Tạo bo-me.html, bản gửi khách của bố mẹ, từ index.html. Chạy lại mỗi khi sửa index.html.
from pathlib import Path
goc = Path(__file__).resolve().parent.parent
s = (goc / 'index.html').read_text(encoding='utf-8')
for cu, moi in [
    ('cùng hai gia đình chúng mình', 'cùng hai con chúng tớ'),
    ('property="og:url" content="https://tqdpham96.github.io/thiep-cuoi-nhung-thinh/"',
     'property="og:url" content="https://tqdpham96.github.io/thiep-cuoi-nhung-thinh/bo-me"'),
]:
    assert s.count(cu) == 1, cu
    s = s.replace(cu, moi)
(goc / 'bo-me.html').write_text(s, encoding='utf-8')
