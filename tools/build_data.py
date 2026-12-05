#!/usr/bin/env python3
"""從 Goethe A1 Wortliste PDF 產生 js/data/alphabet.js。用法：python tools/build_data.py <pdf> [zh.tsv]"""
import re, subprocess, sys, json, os
pdf = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
zh = {}
p = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, 'zh.tsv')
if os.path.exists(p):
    for ln in open(p, encoding='utf-8'):
        if '=' in ln: k, v = ln.rstrip('\n').split('=', 1); zh[k.strip().lower()] = v.strip()
from collections import Counter
entries = []; cur = None
for pg in range(9, 28):
    txt = subprocess.run(['pdftotext', '-f', str(pg), '-l', str(pg), '-layout', pdf, '-'], capture_output=True, text=True).stdout
    lines = []
    for raw in txt.splitlines():
        if not raw.strip() or 'VS_02' in raw or raw.strip() == 'Inventare': continue
        raw = re.sub(r'Alphabetische|Wortliste', '', raw).rstrip()
        if raw.strip(): lines.append(raw)
    cols = Counter()
    for raw in lines:
        m = re.match(r'(\s*\S.*?\S?)(\s{2,})(\S.*)$', raw)
        if m and len(m.group(1)) < 50: cols[len(m.group(1)) + len(m.group(2))] += 1
    col = cols.most_common(1)[0][0] if cols else 50
    for raw in lines:
        ind = len(raw) - len(raw.lstrip())
        if ind >= col - 3:                  # 例句續行
            if cur is not None:
                sents = cur['s']
                if sents and not re.search(r'[.!?:"\u201c\u201d\u2026]$', sents[-1]): sents[-1] += ' ' + raw.strip()
                else: sents.append(raw.strip())
            continue
        m = re.match(r'\s*(\S.*?)(?:\s{2,}(\S.*))?$', raw)
        lem, sent = m.group(1), m.group(2)
        if re.fullmatch(r'[A-ZÄÖÜ]', lem.strip()) and not sent: continue
        if cur is not None and cur['raw'].endswith('-') and re.fullmatch(r'[a-zäöüß]+', lem) and sent and sent[0].islower():
            cur['raw'] += lem; cur['s'][-1] += ' ' + sent; continue
        cur = {'raw': lem, 's': [sent] if sent else []}; entries.append(cur)

def clean(r):
    r = r.split(',')[0].split('/')[0].replace('Anruf-beantworter', 'Anrufbeantworter').replace('Grad Celsius', 'Grad')
    r = re.sub(r'\((sich|pl\.)\)', '', r).strip()
    r = re.sub(r'[^\wäöüßÄÖÜ .\-]', '', r).strip().replace('Grad Celsius', 'Grad')
    return r
def tokens(s): return [t.strip('„“”".,!?;:–()') for t in s.split()]
def match(bare, s):
    b = bare.lower()
    for t in tokens(s):
        tl = t.lower()
        if len(tl) < 2: continue
        if tl == b: return t
        if len(b) >= 4:
            stem = b[:-2] if b.endswith('en') else b
            if len(stem) >= 3 and tl.startswith(stem) and len(tl) - len(stem) <= 3: return t
    return None
out = []; seen = set()
for e in entries:
    de = clean(e['raw'])
    if not de or de == 'der' or re.search(r'[.?!]', e['raw']) or de.endswith('-') or len(de) > 28 or de.lower() in seen: continue
    if de.startswith(('z ', 'Feier')) : continue
    seen.add(de.lower())
    bare = re.sub(r'^(der|die|das) ', '', de)
    pick = None
    for s in e['s']:
        n = len(s.split())
        a = match(bare.split(' ')[0] if ' ' in bare and not bare.startswith(('Rad', 'weh')) else bare, s)
        if a and 3 <= n <= 10 and s.count(a) >= 1: pick = (a, s); break
    key = bare.lower()
    out.append([de, zh.get(key, ''), pick[0] if pick else '', pick[1] if pick else '', ''])
if '--list' in sys.argv:
    for o in out: print(re.sub(r'^(der|die|das) ', '', o[0]))
    sys.exit()
missing = [o[0] for o in out if not o[1]]
if missing: print('缺中文：', len(missing), missing[:40])
CH = 18; units = []; i = 0
while i < len(out):
    j = min(len(out), i + CH)
    if len(out) - j < 8: j = len(out)
    grp = out[i:j]; n = len(units) + 6
    units.append({'id': f'u{n}', 'name': f"{grp[0][0][0].upper() if grp[0][0][0].isalpha() else '#'}｜{re.sub(r'^(der|die|das) ', '', grp[0][0])} – {re.sub(r'^(der|die|das) ', '', grp[-1][0])}",
                  'zh': f'字母順序 第 {len(units) + 1} 組', 'icon': '🔤', 'pet': None, 'words': grp}); i = j
os.makedirs(os.path.join(here, '..', 'js', 'data'), exist_ok=True)
with open(os.path.join(here, '..', 'js', 'data', 'alphabet.js'), 'w', encoding='utf-8') as f:
    f.write('// 由 tools/build_data.py 自動產生，請勿手改（改 tools/zh.tsv 後重跑即可）\n')
    f.write('// 單字格式：[字典形式, 中文, 句中出現的形式, 德文例句, 中文翻譯]\n')
    f.write('const PETS = ' + json.dumps(list('🐸🐵🐯🦁🐮🐷🐹🐭🦄🐝🐞🦋🐢🐙🦀🐠🐬🐳🦈🦉🦒🐘🦘🦥🦦🦔🐿️🦩🦚🦜🐧🦭🐊🦎🦖🐲🦕🐻🐨🐔'), ensure_ascii=False) + ';\n')
    f.write('export const ALPHA = ' + json.dumps(units, ensure_ascii=False, indent=0) + '.map((u, i) => ({ ...u, pet: PETS[i % PETS.length] }));\n')
print('單元', len(units), '單字', len(out), '可克漏字', sum(1 for o in out if o[3]))
