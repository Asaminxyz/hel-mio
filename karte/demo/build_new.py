"""新しい見た目の案（new.html）を作る。元の index.html は変えない。元が更新されたら、もう一度実行するだけでよい
使い方：python3 karte/demo/build_new.py"""
import pathlib
d=pathlib.Path(__file__).parent;h=(d/'index.html').read_text(encoding='utf8')
assert 'look.js' not in h
F='<link href="https://fonts.googleapis.com/css2?family=LINE+Seed+JP:wght@400;700;800&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="look.css?v=1">\n</head>'
assert h.count('</head>')==1 and h.count('</body>')==1
h=h.replace('</head>',F).replace('</body>','<script src="look.js?v=1"></script>\n</body>')
(d/'new.html').write_text(h,encoding='utf8')
