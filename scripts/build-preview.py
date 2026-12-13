"""Package a local single-file edition for review without a hosting step."""
from argparse import ArgumentParser
from base64 import b64encode
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
assets = root / 'assets'
html = (root / 'index.html').read_text()
for script in ['origami.js', 'journey.js', 'workbench.js', 'edition.js', 'site.js', 'desk.js', 'prints.js', 'cards.js']:
    js = (assets / script).read_text()
    assert '</script' not in js.lower()
    html = html.replace(f'<script src="assets/{script}" defer></script>', f'<script>\n{js}\n</script>')

for stylesheet in ['fonts.css', 'site.css', 'content.css', 'workbench.css', 'edition.css', 'desk.css', 'cards.css']:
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
html = html.replace('<meta name="author"', '<meta name="robots" content="noindex,nofollow">\n<meta name="author"', 1)
assert all(ref not in html for ref in ('href="assets/', 'src="assets/', 'url("fonts/'))

parser = ArgumentParser(description=__doc__)
parser.add_argument('--name', default='Aldrich-FYI', help='Preview filename without extension')
name = parser.parse_args().name
if not name or Path(name).name != name:
    parser.error('Use a filename without directories')
output = root / 'review' / f'{name}.html'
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
        f'解压后用浏览器打开 {output.name}。字体和动效已内置，预览无需联网。\n'
        '按住纸鹤拆开，移动手指或鼠标看不同角度。松手合拢，轻点切换昼夜。右上角可切换语言。\n'
        '点日晷切换城市时间。鼠标移到项目上，小图标会动。点页尾邮票可以盖上当天的邮戳。\n'
        '滚动页面或点作品名切换演示，点箭头打开项目。手机上点作品名即可切换。日报需要联网更新，离线时显示标有日期的摘录。\n'
        '投资项目可按网格或列表浏览。点项目图标打开明信片，左右滑动或按方向键翻页，也可以点「明信片」浏览整套图案。点带 ↗ 的项目可在新标签页打开官网，访问官网需要联网。\n'
        '如果系统开启了减少动态效果，动效会自动停用。\n')
with ZipFile(archive) as package:
    assert package.testzip() is None
print(f'Created {archive} ({archive.stat().st_size:,} bytes)')
