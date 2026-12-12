"""Package a local single-file edition for review without a hosting step."""
from base64 import b64encode
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
assets = root / 'assets'
html = (root / 'index.html').read_text()
js = (assets / 'site.js').read_text()
assert '</script' not in js.lower()

for stylesheet in ['fonts.css', 'site.css', 'content.css']:
    css = (assets / stylesheet).read_text()
    if stylesheet == 'fonts.css':
        for font in ['BodoniModa', 'BodoniModa-Italic', 'Inter']:
            payload = (assets / 'fonts' / f'{font}.woff2').read_bytes()
            encoded = b64encode(payload).decode('ascii')
            css = css.replace(f'fonts/{font}.woff2', f'data:font/woff2;base64,{encoded}')
        for family in ['BodoniModa', 'Inter']:
            license_text = (assets / 'fonts' / f'{family}-OFL.txt').read_text()
            assert '*/' not in license_text
            css += f'\n/* {family} license\n{license_text}\n*/\n'
    assert '</style' not in css.lower()
    html = html.replace(f'<link rel="stylesheet" href="assets/{stylesheet}">', f'<style>\n{css}\n</style>')

icon = b64encode((assets / 'favicon.svg').read_bytes()).decode('ascii')
html = html.replace('href="assets/favicon.svg"', f'href="data:image/svg+xml;base64,{icon}"')
html = html.replace('<script src="assets/site.js" defer></script>', f'<script>\n{js}\n</script>')
html = html.replace('<meta name="author"', '<meta name="robots" content="noindex,nofollow">\n<meta name="author"', 1)
assert all(ref not in html for ref in ('href="assets/', 'src="assets/', 'url("fonts/'))

output = root / 'review/Aldrich-FYI.html'
output.parent.mkdir(exist_ok=True)
output.write_text(html)
print(f'Created {output} ({output.stat().st_size:,} bytes)')
archive = output.with_suffix('.zip')
with ZipFile(archive, 'w', ZIP_DEFLATED) as package:
    package.write(output, output.name)
    package.write(assets / 'favicon.svg', 'Brand/FYI-icon.svg')
    package.write(assets / 'crane-cover.png', 'Brand/Aldrich-FYI-share.png')
    package.writestr('READ-ME.txt',
        'Aldrich FYI · 昼与夜\n\n'
        '解压后用浏览器打开 Aldrich-FYI.html。字体和动效已内置，预览无需联网。\n'
        '点击纸鹤，或用封面底部的按钮切换昼夜。右上角可切换语言。\n'
        '投资项目可以按网格或列表阅读。网页会在浏览器允许时记住你的选择。\n'
        '如果系统开启了减少动态效果，动效会自动停用。\n')
with ZipFile(archive) as package:
    assert package.testzip() is None
print(f'Created {archive} ({archive.stat().st_size:,} bytes)')
