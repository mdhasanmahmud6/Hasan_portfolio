#!/usr/bin/env python3
"""Builds the deployable site from source/*.
  python3 build_site.py            -> writes ../index.html (SEO build: external css/js + prerendered text)
  python3 build_site.py --artifact -> writes /tmp/artifact-index.html (single inline file for Claude)
Needs: playwright (chromium) for the prerender step."""
import re, sys, os, json, subprocess, tempfile, shutil
S = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(S)
rd = lambda n: open(os.path.join(S, n), encoding='utf-8').read()
head, addcss, data, body, pet, admin, studio = [rd(n) for n in ('head_style.html', 'add.css', 'site-data.js', 'body.html', 'pet.html', 'admin.html', 'studio.html')]
if '--artifact' in sys.argv:
    open('/tmp/artifact-index.html', 'w', encoding='utf-8').write(head + addcss + '</style>\n<script>\n' + data + '</script>\n' + body + pet + admin + studio)
    sys.exit(0)
# ---- split head into head tags / css
i = head.index('<style>'); head_tags = head[:i]; css = head[i + 7:] + addcss

# ---- self-hosted fonts (SEO build only): no render-blocking Google Fonts request, no font-swap layout shift
FONTS = [('bricolage', 'Bricolage Grotesque', 'normal', '200 800', ''),
         ('figtree', 'Figtree', 'normal', '300 900', ''),
         ('instrument-serif', 'Instrument Serif', 'normal', '400', ''),
         ('instrument-serif-italic', 'Instrument Serif', 'italic', '400', ''),
         ('jetbrains-mono-400', 'JetBrains Mono', 'normal', '400', ''),
         ('jetbrains-mono-500', 'JetBrains Mono', 'normal', '500', '')]
head_tags = re.sub(r'<link rel="preconnect" href="https://fonts\.g[^>]*>\n?', '', head_tags)
head_tags = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>\n?', '', head_tags)
head_tags += ''.join('<link rel="preload" href="/fonts/%s.woff2" as="font" type="font/woff2" crossorigin>\n' % n for n, *_ in FONTS)
css = ''.join("@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:optional;src:url(/fonts/%s.woff2) format('woff2')}\n" % (fam, st, w, n) for n, fam, st, w, _ in FONTS) + css
# the head file's <style> is closed in add.css assembly; head_style.html itself ends inside the style block
markup, scripts = [], [data]
for part in (body, pet, admin, studio):
    for m in re.finditer(r'<script>(.*?)</script>', part, re.S): scripts.append(m.group(1))
    markup.append(re.sub(r'<script>.*?</script>', '', part, flags=re.S))
markup = ''.join(markup)
# home view visible in the static HTML (JS hides it when another route is open) -> no footer jump / layout shift on load
markup = markup.replace('<div class="view" data-view="home" hidden>', '<div class="view" data-view="home">', 1)
open(os.path.join(OUT, 'style.css'), 'w', encoding='utf-8').write(css)
open(os.path.join(OUT, 'app.js'), 'w', encoding='utf-8').write('\n'.join(scripts))
def shell(m):
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
            + head_tags + '<link rel="stylesheet" href="style.css">\n<script src="app.js" defer></script>\n</head>\n'
            '<body itemscope itemtype="https://schema.org/WebSite">\n<meta itemprop="name" content="Md Hasan Mahmud">\n<meta itemprop="url" content="https://hasan-motion-portfolio.vercel.app/">\n' + m + '\n</body>\n</html>\n')
# ---- mark tags for prerender
TAG = re.compile(r'<([a-zA-Z][a-zA-Z0-9]*)((?:\s[^<>]*?)?)>')
CONT = ('navlinks', 'f-links', 'f-social', 'svc-slide')
def wanted(tag, attrs):
    return tag == 'a' or re.search(r'\sdata-(?:t|h|p)=', attrs) or any(('id="%s"' % c) in attrs for c in CONT)
def mark(html):
    n = [0]
    def f(m):
        if not wanted(m.group(1), m.group(2)): return m.group(0)
        n[0] += 1; return '<%s%s data-ssr="%d">' % (m.group(1), m.group(2), n[0])
    return TAG.sub(f, html)
tmp = tempfile.mkdtemp()
for f in ('style.css', 'app.js'): shutil.copy(os.path.join(OUT, f), tmp)
for f in os.listdir(OUT):
    if f.endswith(('.jpg', '.png', '.mp4')): shutil.copy(os.path.join(OUT, f), tmp)
open(os.path.join(tmp, 'marked.html'), 'w', encoding='utf-8').write(shell(mark(markup)))
js = r"""
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
await p.goto('file://' + process.argv[2] + '/marked.html#home'); await p.waitForTimeout(2500);
const r = await p.evaluate(() => { const o = {}; document.querySelectorAll('[data-ssr]').forEach(e => { o[e.dataset.ssr] = { h: e.innerHTML.replace(/ data-ssr="\d+"/g, ''), a: ['href', 'title', 'target', 'rel'].reduce((q, k) => { if (e.getAttribute(k)) q[k] = e.getAttribute(k); return q; }, {}) }; }); return o; });
require('fs').writeFileSync(process.argv[2] + '/ssr.json', JSON.stringify(r)); await b.close(); })();
"""
open(os.path.join(tmp, 'ssr.js'), 'w').write(js)
env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
subprocess.run(['node', os.path.join(tmp, 'ssr.js'), tmp], check=True, env=env)
ssr = json.load(open(os.path.join(tmp, 'ssr.json')))
esc = lambda v: v.replace('&', '&amp;').replace('"', '&quot;')
n = [0]; filled = [0]
def fill(m):
    tag, attrs = m.group(1), m.group(2)
    if not wanted(tag, attrs): return m.group(0)
    n[0] += 1; d = ssr.get(str(n[0])); out = '<%s%s' % (tag, attrs)
    if d:
        h = d['h']
        if re.search(r'\sdata-h=', attrs):
            h = re.sub(r'<span class="ch"[^>]*>(.*?)</span>', r'\1', h)
            h = re.sub(r'<span class="w"[^>]*>(.*?)</span>', r'\1', h)
        h = h.replace(' aria-current="page"', '')
        d = dict(d, h=h)
    if d:
        for k, v in d['a'].items():
            if tag == 'a' and not re.search(r'\s%s=' % k, attrs): out += ' %s="%s"' % (k, esc(v))
    out += '>'
    if d and d['h'].strip() and not re.search(r'\sdata-ssr', attrs):
        nxt = markup[m.end():m.end() + len(tag) + 3]
        if nxt == '</%s>' % tag: out += d['h']; filled[0] += 1
    return out
final = TAG.sub(fill, markup)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(shell(final))
shutil.rmtree(tmp); print('prerendered fields:', filled[0], '| index.html', os.path.getsize(os.path.join(OUT, 'index.html')) // 1024, 'KB')
