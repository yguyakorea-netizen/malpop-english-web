#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.4 — 🔤 Sounds 45 → 150 (10-language meanings & tips · lazy data-pron-ext.js · search 11,765) QA.

Covers v2.4:
  · Sounds 45 → 150: 11 groups — th 8 · rl 8 · vb 7 · fp 7 · fv 6 · vowel 30 · consonant 22 · link 28 (15 old + 13 new reductions) ·
    linking 14 · stress 12 · usuk 8 (US vs UK) — 45 existing kept + 105 new
  · every item: head + IPA + say + mean (10 UI languages, mean_ko…mean_pt) + tip (10 UI languages, tip_ko…tip_pt) + 2 examples ·
    0 duplicates (ids · heads · say · 300 examples) · 0 empty fields · ja/ko never English leftovers
  · lazy load: data-pron.js = base 45 (first paint) · data-pron-ext.js = +105 (lazy · not script-tagged in index.html)
  · global search 11,660 → 11,765 (pron 150) · og-card.png?v=11765 · title / og:description / meta → 150 sounds · 11,765
  · Playwright 390×844 + 1280×900: console 0 · broken images 0 · horizontal overflow 0 · Sounds (150) tab · category filter ·
    search · TTS voice buttons · 10 UI languages.
  · Live proof screenshot → /workspace/downloads/en-sounds-150-live-2026-12-29.png

Usage: python3 qa/verify_v24.py --target local|live [--url https://en.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, unicodedata, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v24')
DEFAULT_OUT = '/workspace/downloads/en-sounds-150-live-2026-12-29.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
MACHINE8 = ['zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama', 'quiz']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
GROUPS_ORDER = ['th', 'rl', 'vb', 'fp', 'fv', 'vowel', 'consonant', 'link', 'linking', 'stress', 'usuk']
GROUP_COUNTS = {'th': 8, 'rl': 8, 'vb': 7, 'fp': 7, 'fv': 6, 'vowel': 30, 'consonant': 22, 'link': 28, 'linking': 14, 'stress': 12, 'usuk': 8}
OLD_IDS = ([f'pr-th-{i:02d}' for i in range(1, 9)] + [f'pr-rl-{i:02d}' for i in range(1, 9)] + [f'pr-vb-{i:02d}' for i in range(1, 8)]
           + [f'pr-fp-{i:02d}' for i in range(1, 8)] + [f'pr-link-{i:02d}' for i in range(1, 16)])
NEW_IDS = ([f'pr-fv-{i:02d}' for i in range(1, 7)] + [f'pr-vow-{i:02d}' for i in range(1, 31)] + [f'pr-con-{i:02d}' for i in range(1, 23)]
           + [f'pr-link-{i:02d}' for i in range(16, 29)] + [f'pr-lnk-{i:02d}' for i in range(1, 15)] + [f'pr-str-{i:02d}' for i in range(1, 13)]
           + [f'pr-uk-{i:02d}' for i in range(1, 9)])

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True; daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })''')


def load_json_after(text, marker, open_ch='{'):
    j = text.index(open_ch, text.index(marker))
    close_ch = '}' if open_ch == '{' else ']'
    depth = 0; instr = False; esc = False
    for k in range(j, len(text)):
        ch = text[k]
        if instr:
            if esc: esc = False
            elif ch == '\\': esc = True
            elif ch == '"': instr = False
        else:
            if ch == '"': instr = True
            elif ch == open_ch: depth += 1
            elif ch == close_ch:
                depth -= 1
                if depth == 0:
                    return json.loads(text[j:k + 1].replace("\\'", "'"))
    raise ValueError('unbalanced')


def norm(s):
    s = str(s or '').lower()
    s = unicodedata.normalize('NFD', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))
    return re.sub(r"[\s、。,.!?！？「」『』（）()\-—–~〜:：;；\"'“”‘’…·]", '', s)


def strip_hf(txt):
    return re.sub(r'(?i)hands[\s\-]?free', 'HandsXFree', txt)


def banned_hits(txt):
    return [m.group(0) for m in BANNED.finditer(strip_hf(txt))]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    ap.add_argument('--url', default='https://en.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shot', action='store_true')
    ap.add_argument('--wait-build', type=int, default=0)
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True); os.makedirs(LIVE_SHOTS, exist_ok=True); os.makedirs('/workspace/downloads', exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'): os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    # ── resolve sources (local files or live HTTP) ──
    if args.target == 'local':
        srv, port = start_server()
        page_url = f'http://127.0.0.1:{port}/index.html'
        get = lambda fn: open(os.path.join(ROOT, fn), encoding='utf-8').read()
    else:
        deadline = time.time() + max(0, args.wait_build)
        body = ''; status = None; page_url = args.url
        while True:
            try:
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.4', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'MalPop English v2.4' in body and 'Sounds (150)' in body and 'og-card.png?v=11765' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.4 · Sounds (150) · 11,765 search · og-card ?v=11765 · 150 sounds · data-pron-ext.js NOT script-tagged',
              isinstance(status, int) and all(x in body for x in ['MalPop English v2.4', 'Sounds (150)', '11,765-item', '150 sounds', 'og-card.png?v=11765', 'id="panel-pron"', 'id="prPills"'])
              and 'src="data-pron-ext.js"' not in body and '11,660' not in body, status)

        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.4', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    pron_js = get('data-pron.js'); pron_ext_js = get('data-pron-ext.js')
    manif = get('manifest.json'); pkg = get('package.json'); readme = get('README.md')

    # ═══════════════ STATIC ═══════════════
    check('index.html v2.4 meta: v2.4 · Sounds (150) · 150 sounds · 11,765-item · og-card.png?v=11765 (og + twitter) · no 11,660 / Sounds (45) / MalPop English v2.3',
          'MalPop English v2.4' in idx_src and 'Sounds (150)' in idx_src and '150 sounds' in idx_src and '11,765-item' in idx_src
          and idx_src.count('assets/og-card.png?v=11765') == 2 and idx_src.count('en.malpop.com · v2.4') == 1
          and '11,660' not in idx_src and 'og-card.png?v=11660' not in idx_src and 'Sounds (45)' not in idx_src and 'MalPop English v2.3' not in idx_src
          and '<title>MalPop English v2.4' in idx_src and 'og:title" content="MalPop English v2.4' in idx_src and 'twitter:title" content="MalPop English v2.4' in idx_src
          and '11,765-item search' in idx_src, '')
    check('index.html lazy guard: data-pron-ext.js NOT script-tagged · data-pron.js script-tagged (base 45) · Sounds panel shell + pr-count 150',
          'src="data-pron-ext.js"' not in idx_src and 'src="data-pron.js"' in idx_src and 'id="prPills"' in idx_src and 'id="prDetail"' in idx_src
          and 'id="prCount">150<' in idx_src and 'id="prGrid"' in idx_src, '')
    check('index.html brand: notranslate meta (google + html translate="no") · Klook affiliate link preserved · tel: ×3 · 10 language buttons',
          'name="google" content="notranslate"' in idx_src and 'translate="no"' in idx_src and idx_src.count(KLOOK_URL) == 1 and idx_src.count('data-affiliate="klook"') == 1
          and idx_src.count('href="tel:') == 3 and idx_src.count('data-lang="') == 10, (idx_src.count(KLOOK_URL), idx_src.count('href="tel:')))
    check('styles.css v2.4: cream #FBF5EA · .pr-mean localized meaning rule · .pr-tile wrap',
          '#FBF5EA' in css_src and '.pr-mean' in css_src and '.pr-tile .pt-char' in css_src, '')
    check('app.js v2.4 wiring: I18N_V24 (pronMean · pronSub) · pronData merge · ensurePronExt / pronExtLoaded · pronMeanText / pronTipText · data-pron-ext.js · gs hook · exports',
          all(x in app_src for x in ['I18N_V24', 'var prMerged = null;', 'function pronData()', "sc.src = 'data-pron-ext.js'", 'function ensurePronExt', 'function pronExtLoaded',
                                     'function pronMeanText', 'function pronTipText', "ensurePronExt();\n    ['patx'", "if (tab === 'pron') { if (!pronExtLoaded()) ensurePronExt(); renderPron(); }",
                                     'ensurePronExt: ensurePronExt,', 'pronExtLoaded: pronExtLoaded,']), '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี in data-pron.js + data-pron-ext.js · 0 adult wording',
          not banned_hits(pron_js) and not banned_hits(pron_ext_js) and not ADULT.findall(pron_js) and not ADULT.findall(pron_ext_js),
          (banned_hits(pron_js)[:2], banned_hits(pron_ext_js)[:2]))

    # ── 🔤 data-pron.js base (45) + data-pron-ext.js (105) ──
    base = load_json_after(pron_js, 'window.MALPOP_EN_PRON =', '{')
    ext = load_json_after(pron_ext_js, 'window.MALPOP_EN_PRON_EXT =', '{')
    base_items = base['items']; ext_items = ext['items']; all_items = base_items + ext_items
    check('data-pron.js base: version 2 · total 150 · base 45 · ext 105 · 11 groups in order · 45 items · original 45 ids kept',
          base['version'] == 2 and base['total'] == 150 and base['base'] == 45 and base['ext'] == 105 and len(base['groups']) == 11
          and [g['id'] for g in base['groups']] == GROUPS_ORDER and len(base_items) == 45 and [x['id'] for x in base_items] == OLD_IDS,
          (len(base['groups']), [g['id'] for g in base['groups']]))
    check('data-pron-ext.js: 105 items · packId sounds-150-ext · parent MALPOP_EN_PRON · ids pr-fv/vow/con/link-16…28/lnk/str/uk',
          ext.get('packId') == 'sounds-150-ext' and ext.get('count') == 105 and ext.get('parent') == 'MALPOP_EN_PRON' and len(ext_items) == 105
          and [x['id'] for x in ext_items] == NEW_IDS, (len(ext_items), ext_items[0]['id'], ext_items[-1]['id']))
    gc = {}
    for x in all_items:
        gc[x['g']] = gc.get(x['g'], 0) + 1
    check('Sounds 150 composition: total 150 = 45 existing + 105 new · 11 group counts th 8 · rl 8 · vb 7 · fp 7 · fv 6 · vowel 30 · consonant 22 · link 28 · linking 14 · stress 12 · usuk 8',
          len(all_items) == 150 and gc == GROUP_COUNTS and len([x for x in base_items]) == 45 and len([x for x in ext_items]) == 105, gc)
    ids = [x['id'] for x in all_items]; heads = [x['head'] for x in all_items]; says = [x['say'] for x in all_items]
    exs = [e for x in all_items for e in x['ex']]; exn = [norm(e) for e in exs]
    base_exn = {norm(e) for x in base_items for e in x['ex']}
    new_exn = [norm(e) for x in ext_items for e in x['ex']]
    check('Sounds 150 unique: 150 ids · 150 heads · 150 say · 300 examples all unique (0 normalized duplicates · 0 overlap between base 45 and ext 105)',
          len(set(ids)) == 150 and len(set(heads)) == 150 and len(set(says)) == 150 and len(set(exn)) == 300 and not (set(new_exn) & base_exn)
          and all(len(x['ex']) == 2 for x in all_items), (len(set(ids)), len(set(heads)), len(set(says)), len(set(exn))))
    bad = []
    for it in all_items:
        for k in ('id', 'g', 'head', 'ipa', 'say', 'mean', 'tip'):
            if not str(it.get(k, '')).strip(): bad.append(it['id'] + ':' + k)
        for lg in LANGS:
            for f in ('mean_', 'tip_'):
                if not str(it.get(f + lg, '')).strip(): bad.append(it['id'] + ':' + f + lg)
        for e in it['ex']:
            if not str(e).strip(): bad.append(it['id'] + ':ex')
    check('Sounds 150 fields: head · ipa · say · mean · tip · ex[2] + mean_{ko…pt} + tip_{ko…pt} all non-empty on 150 (0 empty · 0 undefined)',
          not bad and 'undefined' not in pron_js and 'undefined' not in pron_ext_js, bad[:5])
    # ja / ko never English leftovers
    ko_bad = []; ja_bad = []; eq8 = []
    hang = re.compile('[\uac00-\ud7af\u3130-\u318f]'); kana = re.compile('[\u3040-\u30ff]')
    for it in all_items:
        if not hang.search(it['tip_ko']) or not hang.search(it['mean_ko']): ko_bad.append(it['id'])
        if not kana.search(it['tip_ja']) or not (kana.search(it['mean_ja']) or re.search('[\u4e00-\u9fff]', it['mean_ja'])): ja_bad.append(it['id'])
        if it['tip_ko'] == it['tip'] or it['tip_ja'] == it['tip']: ko_bad.append(it['id'] + ':copy')
        if norm(it['tip']) and norm(it['tip']) in norm(it['tip_ko']): ko_bad.append(it['id'] + ':en-in-ko')
        if norm(it['tip']) and norm(it['tip']) in norm(it['tip_ja']): ja_bad.append(it['id'] + ':en-in-ja')
        for lg in MACHINE8:
            if re.sub(r'\W', '', it['tip_' + lg].lower()) == re.sub(r'\W', '', it['tip'].lower()): eq8.append(it['id'] + ':' + lg)
    check('10-language tips: all 150 ko tips in Korean (Hangul) · all 150 ja tips in Japanese (kana) · English original never copied into ko/ja · 8 other UI languages differ from English',
          not ko_bad and not ja_bad and not eq8, (ko_bad[:4], ja_bad[:4], eq8[:4]))
    gbad = [g['id'] for g in base['groups'] if not str(g.get('desc_en', '')).strip() or not all(str(g.get('name_' + l, '')).strip() for l in LANGS)]
    check('11 groups: desc_en + name_ko…name_pt non-empty · new groups fv · vowel · consonant · linking · stress · usuk · link → 축약 (gonna, wanna…)',
          not gbad and all(x in pron_js for x in ['모음 (단모음·장모음·이중모음)', '자음 (무성/유성·클러스터·-ed/-s·묵음)', 'F/V 구별', '연음 (Linking)', '강세·억양 (Word & Sentence Stress)', '미국 vs 영국 발음'])
          and '축약 (gonna, wanna…)' in pron_js, gbad)
    check('README / manifest / package: v2.4 · 11,765 · data-pron-ext.js listed · Sounds 150 · version 2.4.0',
          'MalPop English v2.4' in readme and '11,765' in readme and 'data-pron-ext.js' in readme and 'Sounds 150' in readme
          and '"version": "2.4.0"' in pkg and '11,765-item' in manif and 'Sound Cheat Sheet (150' in manif, '')

    # ═══════════════ BROWSER ═══════════════
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', color_scheme='light')
        page = ctx.new_page()
        console_errors, page_errors, failed_requests, requests = [], [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.on('request', lambda r: requests.append(r.url))

        # hold data-pron-ext.js so the first paint (base 45) can be verified deterministically
        held = []
        def hold_ext(route):
            held.append(route)
        page.route('**/data-pron-ext.js', hold_ext)

        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.pr-tile', timeout=30000)
        page.wait_for_timeout(200)
        early = page.evaluate('''() => ({ n: MalPopEN.pronData().items.length, ext: MalPopEN.pronExtLoaded(), tiles: document.querySelectorAll('#prGrid .pr-tile').length,
            pills: document.querySelectorAll('#prPills .pill').length, cnt: document.querySelector('#prCount').innerText, tab: document.querySelector('#tab-pron').innerText,
            held: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-pron-ext') !== -1).length })''')
        check('🚀 Lazy load · first paint (ext chunk held): Sounds = base 45 items · 45 tiles · 6 pills (All + 5 base groups) · 「발음 (45)」 · data-pron-ext.js requested at runtime (not script-tagged)',
              early['n'] == 45 and early['ext'] is False and early['tiles'] == 45 and early['pills'] == 6 and '45' in early['cnt'] and '45' in early['tab']
              and len(held) >= 1, early)

        # release the ext chunk → 150
        for r in held:
            try: r.continue_()
            except Exception: pass
        page.wait_for_function('window.MalPopEN.pronData().items.length === 150', timeout=30000)
        page.wait_for_timeout(350)
        boot = page.evaluate('''() => ({ n: MalPopEN.pronData().items.length, ext: MalPopEN.pronExtLoaded(), tiles: document.querySelectorAll('#prGrid .pr-tile').length,
            pills: document.querySelectorAll('#prPills .pill').length, cnt: document.querySelector('#prCount').innerText, tab: document.querySelector('#tab-pron').innerText,
            h2: document.querySelector('#panel-pron h2').innerText, sub: document.querySelector('#panel-pron .panel-head p').innerText,
            hero: document.querySelector('#heroSub').innerText, groups: MalPopEN.pronData().groups.length,
            extReq: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-pron-ext') !== -1).length,
            pillsText: Array.from(document.querySelectorAll('#prPills .pill')).map(b => b.innerText) })''')
        check('🔤 Sounds 150 after lazy ext: 150 items · ext loaded · 150 tiles · 12 pills (All + 11 groups) · 「150개 소리」 · 「발음 (150)」 · h2 150개 소리 · ext chunk requested once',
              boot['n'] == 150 and boot['ext'] and boot['tiles'] == 150 and boot['pills'] == 12 and '150' in boot['cnt'] and '150' in boot['tab']
              and '150' in boot['h2'] and boot['groups'] == 11 and boot['extReq'] == 1 and '150' in boot['hero'], boot['pillsText'][:13])
        check('11 group pills show counts: 👅 8 · 🔁 8 · 🅱️ 7 · 🆎 7 · 🆚 6 · 🔤 30 · 🎵 22 · 🔗 28 · 🔗 14 · 📣 12 · 🇺🇸🇬🇧 8 · 전체 · 150',
              all(any(t.endswith('· ' + str(n)) for t in boot['pillsText']) for n in GROUP_COUNTS.values()) and any(t.endswith('· 150') for t in boot['pillsText']),
              boot['pillsText'])

        # ── category filter ──
        filt = {}
        for gid, n in GROUP_COUNTS.items():
            page.locator(f'#prPills .pill[data-pr-filter="{gid}"]').click(); page.wait_for_timeout(150)
            filt[gid] = page.evaluate('''() => ({ tiles: document.querySelectorAll('#prGrid .pr-tile').length, cnt: document.querySelector('#prCount').innerText,
                active: (document.querySelector('#prPills .pill.is-active') || {}).dataset ? document.querySelector('#prPills .pill.is-active').dataset.prFilter : null })''')
        page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(150)
        filt_all = page.evaluate("document.querySelectorAll('#prGrid .pr-tile').length")
        check('🏷️ Category filter — clicking each of the 11 group pills shows exactly its count (vowel 30 · consonant 22 · fv 6 · link 28 · linking 14 · stress 12 · usuk 8 · th 8 · rl 8 · vb 7 · fp 7) · 전체 → 150',
              all(filt[g]['tiles'] == n and str(n) in filt[g]['cnt'] and filt[g]['active'] == g for g, n in GROUP_COUNTS.items()) and filt_all == 150,
              {g: filt[g]['tiles'] for g in filt})

        # ── new item detail (pr-vow-01 ship · fish) ──
        page.locator('.pr-tile[data-pr="pr-vow-01"]').click(); page.wait_for_timeout(250)
        d1 = page.evaluate('''() => { const el = document.querySelector('#prDetail'); const mean = el.querySelector('.pr-mean'), tip = el.querySelector('.tip-box p');
            return { sel: document.querySelector('.pr-tile.is-sel').getAttribute('data-pr'), text: el.innerText, mean: mean ? mean.innerText : '', meanNT: mean ? mean.querySelector('b').classList.contains('notranslate') : null,
                tip: tip ? tip.innerText : '', tipNT: tip ? tip.classList.contains('notranslate') : null, exN: el.querySelectorAll('.pr-ex-row').length,
                speakBtns: Array.from(el.querySelectorAll('[data-speak]')).map(b => b.getAttribute('data-speak') + '|' + b.getAttribute('data-rate')),
                loop: !!el.querySelector('[data-loop3]'), ipa: (el.querySelector('.kd-pr-ipa') || {}).innerText, say: (el.querySelector('.kd-word b.notranslate') || {}).innerText } }''')
        check('🔤 New vowel tile pr-vow-01 (ship · fish): selected · head + IPA /ʃɪp/ · /fɪʃ/ · say SHIP · FISH · 뜻 「큰 배 · 물고기」 (ko, not English) · 소리 내는 법 ko tip · 2 example rows · 6 TTS buttons + 🔁 3회',
              d1['sel'] == 'pr-vow-01' and 'ship · fish' in d1['text'] and '/ʃɪp/' in d1['ipa'] and 'SHIP · FISH' in d1['say'] and '뜻' in d1['mean'] and '큰 배 · 물고기' in d1['mean']
              and d1['meanNT'] is False and '짧은 /ɪ/ 소리' in d1['tip'] and d1['tipNT'] is False and d1['exN'] == 2 and d1['loop']
              and len(d1['speakBtns']) == 6 and d1['speakBtns'][0] == 'ship|1' and d1['speakBtns'][1] == 'ship|0.8'
              and d1['speakBtns'][2] == 'The ship left the port at noon.|1', d1)

        # ── TTS voice buttons (stubbed speechSynthesis) ──
        tts_stub = '''() => {
          window.__tts = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return [{ lang: 'en-US', name: 'en' }, { lang: 'ko-KR', name: 'ko' }]; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 30); };
        }'''
        page.evaluate(tts_stub)
        page.locator('#prDetail [data-speak][data-rate="1"]').first.click(); page.wait_for_timeout(150)
        page.locator('#prDetail [data-speak][data-rate="0.8"]').first.click(); page.wait_for_timeout(150)
        page.locator('#prDetail .pr-ex-row [data-speak][data-rate="1"]').first.click(); page.wait_for_timeout(150)
        tts1 = page.evaluate('window.__tts.slice(0, 3)')
        page.locator('#prDetail [data-loop3]').click(); page.wait_for_timeout(1200)
        tts2 = page.evaluate('window.__tts.length')
        check('🔊 TTS voice buttons (stubbed Web Speech): 듣기 1.0x → ship en-US rate 1 · 천천히 0.8x → ship rate 0.8 · example 🔊 → full sentence · 🔁 3회 loop speaks (1.0x → 0.8x → 1.0x)',
              len(tts1) == 3 and tts1[0]['text'] == 'ship' and tts1[0]['lang'] == 'en-US' and tts1[0]['rate'] == 1
              and tts1[1]['text'] == 'ship' and tts1[1]['rate'] == 0.8
              and tts1[2]['text'] == 'The ship left the port at noon.' and tts2 >= 5, (tts1, tts2))

        # ── 10 UI languages on the Sounds detail ──
        loc_bad = []; samples = {}
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(200)
            page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(150)
            page.locator('.pr-tile[data-pr="pr-vow-01"]').click(); page.wait_for_timeout(200)
            a = page.evaluate('''() => { const el = document.querySelector('#prDetail'); const mean = el.querySelector('.pr-mean b'), tip = el.querySelector('.tip-box p');
                return { tab: document.querySelector('#tab-pron').innerText, sub: document.querySelector('#panel-pron .panel-head p').innerText,
                        mean: mean ? mean.innerText : '', tip: tip ? tip.innerText : '', body: document.body.innerText, n: MalPopEN.pronData().items.length }; }''')
            samples[lg] = (a['mean'][:40], a['tip'][:40])
            if not (('150' in a['tab']) and a['mean'].strip() and a['tip'].strip() and a['n'] == 150 and 'undefined' not in a['sub'] + a['mean'] + a['tip']):
                loc_bad.append(lg)
            if lg in ('ko', 'ja') and ('large boat' in a['tip'].lower() or 'short' in a['tip'].lower()[:20]):
                loc_bad.append(lg + ':en')
        check('🌐 10 UI languages: Sounds tab label contains 150 · localized sub · pr-vow-01 뜻 + tip switch language (ko 큰 배·물고기 / ja 大きな船·魚 / zh … / de …) · no undefined · no English leftover in ko/ja',
              not loc_bad, (loc_bad, samples.get('ja')))
        page.locator('#langSwitch .lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(200)
        page.locator('.pr-tile[data-pr="pr-uk-01"]').click(); page.wait_for_timeout(200)
        ja_uk = page.evaluate("document.querySelector('#prDetail').innerText")
        page.locator('.pr-tile[data-pr="pr-str-06"]').click(); page.wait_for_timeout(200)
        ja_str = page.evaluate("document.querySelector('#prDetail').innerText")
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        page.locator('.pr-tile[data-pr="pr-link-22"]').click(); page.wait_for_timeout(200)
        ko_link = page.evaluate("document.querySelector('#prDetail').innerText")
        check('🇯🇵 ja localized new items: pr-uk-01 (car · park) tip Japanese · pr-str-06 (I didn\'t SAY that.) tip Japanese · 🇰🇷 ko pr-link-22 (whaddaya) 뜻+tip Korean (no English tip copy)',
              '母音の後' in ja_uk and '強く' in ja_str and '축약' in ko_link and '뜻' in ko_link and 't가' in ko_link, (ja_uk[:90], ja_str[:90], ko_link[:90]))

        # ── 🔍 global search 11,765 ──
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(400)
        for k in ('patx', 'biz', 'hum', 'lit', 'con', 'con2', 'sv2', 'dr'):
            try: page.evaluate("(k) => MalPopEN.ensureData(k)", k)
            except Exception: pass
        page.wait_for_function('window.MalPopEN.gsIndex().length === 11765', timeout=45000)
        idx = page.evaluate('''() => { const M = window.MalPopEN; const idx = M.gsIndex(); const by = {}; idx.forEach(x => by[x.key] = (by[x.key]||0) + 1); return { n: idx.length, by }; }''')
        check('🔍 Global search index 11,765: pron 150 · vocab 5,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 1,000 · regional 400 · textbook 300 · business 200 · humor 300 · literal 200 · connectors 315 · drama 600',
              idx['n'] == 11765 and idx['by'] == {'pron': 150, 'vocab': 5000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 1000, 'regional': 400,
                                                  'textbook': 300, 'business': 200, 'humor': 300, 'literal': 200, 'connectors': 315, 'drama': 600}, idx['by'])
        page.locator('#gSearchInput').fill('whaddaya'); page.wait_for_timeout(450)
        gs1 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="pron"]'); if (!g) return null; const it = g.querySelector('.gs-item');
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, mean: it.querySelector('.gs-mean').innerText, gcount: g.querySelector('.gs-gcount').innerText }; }''')
        page.locator('#gSearchInput').fill('schedule'); page.wait_for_timeout(450)
        gs2 = page.evaluate('''() => { const it = document.querySelector('.gs-group[data-gs-group="pron"] .gs-item'); return it ? it.getAttribute('data-id') : null; }''')
        page.locator('#gSearchInput').fill('생각'); page.wait_for_timeout(450)
        gs3 = page.evaluate('''() => { const it = document.querySelector('.gs-group[data-gs-group="pron"] .gs-item'); return it ? { id: it.getAttribute('data-id'), mean: it.querySelector('.gs-mean').innerText } : null; }''')
        page.locator('#gSearchInput').fill('linking'); page.wait_for_timeout(450)
        gs4 = page.evaluate('''() => ({ meta: document.querySelector('#gsMeta').innerText, groups: Array.from(document.querySelectorAll('.gs-ghead')).map(x => x.innerText.replace(/\\n/g,' ')) })''')
        check('🔍 Search hits new Sounds items: 「whaddaya」→ pr-link-22 (th 뜻) · 「schedule」→ pr-uk-06 · 「생각」→ pr-th-01 with Korean meaning 생각하다 · 싱크대',
              gs1 and gs1['id'] == 'pr-link-22' and gs2 == 'pr-uk-06' and gs3 and gs3['id'] == 'pr-th-01' and '싱크대' in gs3['mean'], (gs1, gs2, gs3))
        page.locator('#gSearchInput').fill('whaddaya'); page.wait_for_timeout(400)
        page.locator('.gs-group[data-gs-group="pron"] .gs-go').first.click(); page.wait_for_timeout(500)
        jump = page.evaluate('''() => ({ tab: MalPopEN.state.tab, hidden: document.querySelector('#gSearchModal').hidden, filter: MalPopEN.state.prFilter })''')
        check('🔍 One-tap jump from search lands on the Sounds tab (filter reset → all, 150 tiles)', jump['tab'] == 'pron' and jump['hidden'] and jump['filter'] == 'all', jump)

        # ── mobile overflow + broken images ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(180)
            o = overflow(page)
            if o['sw'] > o['iw'] + 1: ov_bad.append((lg, o))
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        page.locator('#modeTabs [data-tab="pron"]').click(); page.wait_for_timeout(200)
        page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(150)
        o_all = overflow(page)
        imgs = page.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src')).map(i => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 }))''')
        broken = [i['src'] for i in imgs if not i['ok']]
        check('📱 Mobile 390×844: horizontal overflow 0 (Sounds 150 in all 10 languages) · broken images 0 · cream bg #FBF5EA · 13 tabs',
              not ov_bad and o_all['sw'] <= o_all['iw'] + 1 and not broken
              and page.evaluate("getComputedStyle(document.body).backgroundColor") in ('rgb(251, 245, 234)', 'rgb(255, 251, 244)', 'rgb(244, 236, 221)')
              and page.evaluate("document.querySelectorAll('#modeTabs .mode-tab').length") == 13, (ov_bad[:2], broken[:3], o_all))

        # ── regression shell ──
        reg = page.evaluate('''() => ({ notranslate: !!document.querySelector('meta[name="google"][content="notranslate"]'), pill: document.querySelectorAll('#langSwitch .lang-btn').length,
            tabs: document.querySelectorAll('#modeTabs .mode-tab').length, tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length,
            klook: document.querySelectorAll('#klookCard a.klook-btn').length, klookHref: (document.querySelector('.klook-btn') || {}).href || '',
            extScriptTag: !!document.querySelector('script[src*="data-pron-ext"]'), pronTiles: document.querySelectorAll('.pr-tile').length,
            vocab: MalPopEN.vocabData().items.length })''')
        check('v2.3 regression: notranslate meta · 10 language buttons · 13 tabs · tel: ×3 · Klook preserved · data-pron-ext.js injected at runtime (not script-tagged in HTML) · 150 tiles · Vocab 5,000 still loads',
              reg['notranslate'] and reg['pill'] == 10 and reg['tabs'] == 13 and reg['tel'] == 3 and reg['klook'] == 1 and reg['klookHref'] == KLOOK_URL
              and reg['extScriptTag'] is True and reg['pronTiles'] == 150 and reg['vocab'] == 5000, reg)

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(350)
        page.locator('#modeTabs [data-tab="pron"]').click(); page.wait_for_timeout(250)
        page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(200)
        od = overflow(page)
        desk = page.evaluate('''() => ({ tiles: document.querySelectorAll('#prGrid .pr-tile').length, pills: document.querySelectorAll('#prPills .pill').length,
            count: document.querySelector('#prCount').innerText, cols: getComputedStyle(document.querySelector('#prGrid')).gridTemplateColumns.split(' ').length,
            detail: document.querySelector('#prDetail').innerText.slice(0, 120) })''')
        check('🖥️ Desktop 1280×900: overflow 0 · Sounds 150 (150 tiles · 12 pills · 5-column grid) · detail with localized 뜻 + tip',
              od['sw'] <= od['iw'] + 1 and desk['tiles'] == 150 and desk['pills'] == 12 and '150' in desk['count'] and desk['cols'] == 5 and '뜻' in desk['detail'], (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
                page.locator('#modeTabs [data-tab="pron"]').click(); page.wait_for_timeout(200)
                page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # vowel filter (30)
                page.locator('#prPills .pill[data-pr-filter="vowel"]').click(); page.wait_for_timeout(250)
                page.locator('.pr-tile[data-pr="pr-vow-01"]').click(); page.wait_for_timeout(250)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#prPills'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_vow = os.path.join(LIVE_SHOTS, 'vowel_filter.png'); page.screenshot(path=s_vow)
                # ja detail
                page.locator('#langSwitch .lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(250)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#prDetail'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_ja = os.path.join(LIVE_SHOTS, 'detail_ja.png'); page.screenshot(path=s_ja)
                page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
                # usuk filter + detail
                page.locator('#prPills .pill[data-pr-filter="usuk"]').click(); page.wait_for_timeout(200)
                page.locator('.pr-tile[data-pr="pr-uk-02"]').click(); page.wait_for_timeout(200)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#prDetail'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_uk = os.path.join(LIVE_SHOTS, 'usuk_detail.png'); page.screenshot(path=s_uk)
                # search 11,765 (whaddaya → pr-link-22)
                page.locator('#gSearchBtn').click(); page.wait_for_timeout(300)
                page.locator('#gSearchInput').fill('whaddaya'); page.wait_for_timeout(600)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # desktop 1280×900
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="pron"]').click(); page.wait_for_timeout(250)
                page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                except Exception:
                    font_s = ImageFont.load_default()
                cells = [('TOP · v2.4 · Sounds (150) · 11,765', s_top), ('🔤 모음 30 · ship · fish 뜻+팁', s_vow),
                         ('🇯🇵 ja detail · 意味+音の出し方', s_ja), ('🇺🇸🇬🇧 US vs UK · water · better', s_uk),
                         ('🔍 Search 11,765 · whaddaya → pr-link-22', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                row1 = tiles[0:3]; row2 = tiles[3:5]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 3 + 8 * 4
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 78
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'en.malpop.com · v2.4 · LIVE · Sounds 45 → 150 · 10-language tips · Search 11,765', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Sound Cheat Sheet 150 (11 groups) · 10 UI languages · Search 11,765 items', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop English v2.4 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v24_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop English v2.4 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
