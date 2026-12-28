#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.3 — 📚 Vocab 5,000 + 🃏 3D swipe flashcard QA (local or live) + v2.2 regression.

Covers v2.3 (Global search 11,660):
  · 📚 Vocab 4,000 → 5,000 (+1,000 · 10 new categories × 100 · data-vocab-ext1k.js LAZY-loaded · 50 SAMPLE / 950 PRO)
  · 10 UI-language meanings on every new word (ko·ja·zh·es·vi·th·fr·de·id·pt) · 0 normalized duplicates vs the 4,000 existing words
  · 🃏 3D swipe flashcard: 3D flip (tap / Space) · swipe ← Still confused → auto SRS · → Got it! · ←/→ keys · shuffle ·
    auto-play (en-US TTS) · Hands-Free link · N / M progress bar · category pills + search filter
  · 🔍 global search 10,660 → 11,660 · 30 categories · 150 SAMPLE / 4,850 PRO
  · Regression: 10 UI languages, notranslate, cream #FBF5EA, Klook, tel: ×3, 13 tabs, console errors 0, overflow 0.
  · Live proof screenshot → /workspace/downloads/en-vocab5k-flashcard-live-2026-12-28.png

Usage: python3 qa/verify_v23.py --target local|live [--url https://en.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, unicodedata, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v23')
DEFAULT_OUT = '/workspace/downloads/en-vocab5k-flashcard-live-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama', 'quiz']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
EXT_CATS = ['life', 'trip', 'biztalk', 'drama', 'trend', 'itwork', 'news', 'study', 'fitness', 'talk']
OLD_CHUNKS = ['data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-vocab-pack2.js']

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
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.3', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'v2.3' in body and 'Vocab (5,000)' in body and 'og-card.png?v=11660' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.3 · Vocab (5,000) · 3D flashcard wrapper · 11,660 items · og-card ?v=11660 · ext1k NOT script-tagged',
              isinstance(status, int) and all(x in body for x in ['v2.3', 'Vocab (5,000)', 'id="vocFlashWrap"', 'id="vocModeFlash"', '11,660-item', 'og-card.png?v=11660', 'id="panel-vocab"'])
              and 'src="data-vocab-ext1k.js"' not in body, status)
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.3', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    vbase_js = get('data-vocab.js'); vext_js = get('data-vocab-ext1k.js')
    manif = get('manifest.json'); pkg = get('package.json'); readme = get('README.md')

    # ═══════════════ STATIC ═══════════════
    check('index.html: lazy ext1k NOT script-tagged (initial load keeps 4,000) · data-vocab.js script-tagged as before',
          'src="data-vocab-ext1k.js"' not in idx_src and 'src="data-vocab.js"' in idx_src, len(idx_src))
    check('index.html v2.3 meta: 5,000 words (30 categories) · 3D swipe flashcards · 11,660 items · og-card.png?v=11660 (og + twitter) · v2.3 label',
          '5,000 essential words (30 categories)' in idx_src and '11,660-item' in idx_src and '3D swipe flashcards' in idx_src
          and idx_src.count('assets/og-card.png?v=11660') == 2 and 'en.malpop.com · v2.3' in idx_src and 'Vocab (5,000)' in idx_src
          and '5,000 words' in idx_src and 'og-card.png?v=22' not in idx_src and '10,660' not in idx_src and '4,000' not in idx_src, '')
    check('index.html flashcard shell: mode row (List / Flashcard) · flash wrap · prev/next · progressbar · shuffle/auto/HF tools · swipe hint · acts',
          all(x in idx_src for x in ['id="vocModeRow"', 'data-voc-mode="list"', 'data-voc-mode="flash"', 'id="vocFlashWrap"', 'id="vocFlashPrev"', 'id="vocFlashNext"',
                                     'id="vocFlashProg"', 'id="vocFlashProgFill"', 'id="vocFlashShuffle"', 'id="vocFlashAuto"', 'id="vocFlashHf"', 'id="vocFlashScene"', 'id="vocFlashHint"', 'id="vocFlashActs"']), '')
    check('index.html brand: notranslate meta (google + html translate="no") · Klook affiliate link preserved · tel: ×3 · 10 language buttons',
          'name="google" content="notranslate"' in idx_src and 'translate="no"' in idx_src and idx_src.count(KLOOK_URL) == 1 and idx_src.count('data-affiliate="klook"') == 1
          and idx_src.count('href="tel:') == 3 and idx_src.count('data-lang="') == 10, (idx_src.count(KLOOK_URL), idx_src.count('href="tel:')))
    check('styles.css v2.3: cream #FBF5EA · 3D flashcard rules (perspective · preserve-3d · rotateY(180deg) · backface-visibility · swipe out · progress · tools)',
          '#FBF5EA' in css_src and all(x in css_src for x in ['.voc-mode-row', '.vcf-card', 'perspective: 1200px', 'transform-style: preserve-3d', '.vcf-card.is-flipped .vcf-inner', 'rotateY(180deg)',
                                                             'backface-visibility: hidden', '.vcf-card.is-out-left', '.vcf-card.is-out-right', '.vcf-prog', '.vcf-tool.is-on']), '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี in data-vocab-ext1k.js + new index shell (flashcard labels)',
          not banned_hits(vext_js) and not banned_hits(re.sub(r'data-i18n="[^"]*"', '', idx_src.split('id="vocFlashWrap"')[0][-400:]) + idx_src.split('id="vocFlashWrap"')[1].split('</section>')[0]), banned_hits(vext_js)[:3])

    # ── 📚 data-vocab-ext1k.js static ──
    vbase = load_json_after(vbase_js, 'window.MALPOP_EN_VOCAB =', '{')
    vold = list(vbase['items'])
    for fn in OLD_CHUNKS:
        vold += load_json_after(get(fn), 'V.items=V.items.concat(', '[')
    vcats_old = list(vbase['categories'])
    vcats_new = load_json_after(vext_js, 'V.categories=V.categories.concat(', '[')
    vitems = load_json_after(vext_js, 'V.items=V.items.concat(', '[')
    check('📚 data-vocab-ext1k.js: lazy chunk wired to MALPOP_EN_VOCAB · 10 new categories × 100 · ids voc-<cat>-01…100 · counts meta 5000/150/4850',
          "if(V._loaded.ext1k)return;V._loaded.ext1k=1" in vext_js and "V.counts={total:5000,sample:150,pro:4850}" in vext_js
          and [c['id'] for c in vcats_new] == EXT_CATS
          and [x['id'] for x in vitems] == [f'voc-{c}-{k:02d}' if k < 100 else f'voc-{c}-100' for c in EXT_CATS for k in range(1, 101)],
          (len(vcats_new), len(vitems)))
    old_norm = {norm(x['w']) for x in vold}
    old_ex = {norm(x['ex']) for x in vold}
    new_norm = [norm(x['w']) for x in vitems]
    check('📚 Vocab 5,000 static: 4,000 existing + ext1k 1,000 = 5,000 · 30 categories · 150 SAMPLE / 4,850 PRO · first 5 per new category SAMPLE · 0 normalized dup vs existing · 1,000 unique new words/examples',
          len(vold) == 4000 and len(vcats_old) == 20 and len(vcats_old) + len(vcats_new) == 30 and len(vitems) == 1000
          and sum(1 for x in vitems if x['tier'] == 'sample') == 50 and sum(1 for x in vitems if x['tier'] == 'pro') == 950
          and all([x['tier'] for x in vitems if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in EXT_CATS)
          and len(set(new_norm)) == 1000 and not (set(new_norm) & old_norm)
          and len({norm(x['ex']) for x in vitems}) == 1000 and not ({norm(x['ex']) for x in vitems} & old_ex)
          and len({x['id'] for x in vold + vitems}) == 5000,
          (len(vold), len(vcats_old), len(set(new_norm)), len(set(new_norm) & old_norm)))
    vbad = []; same_en = 0
    for it in vitems:
        for k in ('id', 'cat', 'w', 'pos', 'say', 'tip', 'ex', 'tier'):
            if not str(it.get(k, '')).strip(): vbad.append(it['id'] + ':' + k)
        for lg in LANGS:
            if not str(it.get('m_' + lg, '')).strip(): vbad.append(it['id'] + ':m_' + lg)
            elif lg != 'ko' and str(it.get('m_' + lg, '')).strip().lower() == str(it.get('w', '')).strip().lower(): same_en += 1
    vcatbad = [c['id'] for c in vcats_new if not all(str(c.get('name_' + l, '')).strip() for l in LANGS) or not str(c.get('desc_en', '')).strip() or c.get('count') != 100]
    check('📚 Vocab ext1k fields: w·pos·say·tip·ex + m_{ko,ja,zh,es,vi,th,fr,de,id,pt} complete on all 1,000 · 10 categories with 10-language name + desc_en (0 empty)',
          not vbad and not vcatbad and 'undefined' not in vext_js, (vbad[:4], vcatbad))
    check('📚 Vocab ext1k 10-language meanings: 0 meaning left as the English word itself · all 10 languages non-empty', same_en == 0 and all(str(it.get('m_' + lg, '')).strip() for it in vitems for lg in LANGS), same_en)
    check('📚 Vocab ext1k audit: 0 fake FREE wording · 0 adult wording · all 10 categories populated (100 each)', not banned_hits(vext_js) and not ADULT.findall(vext_js) and all(sum(1 for x in vitems if x['cat'] == c) == 100 for c in EXT_CATS), banned_hits(vext_js)[:3])
    check('app.js v2.3 wiring: I18N_V23 · ensureVocabExt (lazy <script>) · renderVocFlash · keyboard ←/→/Space · SRS auto-add · search hook · prefetch · exports',
          all(x in app_src for x in ['I18N_V23', 'function ensureVocabExt', 'data-vocab-ext1k.js', 'function renderVocFlash', 'function vocFlashSwipe',
                                     "srsAdd(snap, { wrong: true, toast: false })", 'function flipVocFlash', 'function toggleVocFlashShuffle', 'function toggleVocFlashAuto',
                                     'ArrowLeft', 'ArrowRight', "ensureVocabExt(); } catch (e) {}", 'gsRender();\n    loadVocabChunks(function () { gsRender(); });\n    ensureVocabExt();',
                                     "if (tab === 'vocab') { if (!vocExtLoaded()) ensureVocabExt(); renderVocab(); }"]), '')
    check('README / manifest / package: v2.3 · Vocab 5,000 · 11,660 search · ext1k listed',
          'MalPop English v2.3' in readme and '11,660' in readme and 'data-vocab-ext1k.js' in readme and '5,000' in readme
          and '"version": "2.3.0"' in pkg and '5,000 essential words' in manif and '11,660-item' in manif, '')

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
        t0 = time.time()
        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.pr-tile', timeout=30000)
        early_ext = any('data-vocab-ext1k' in u for u in requests)
        early_voc = page.evaluate('window.MalPopEN.vocabData().items.length')
        check('🚀 Lazy load: at first paint Vocab ≤ 4,000 (core 500 → chunks → 4,000) and data-vocab-ext1k.js is NOT requested (initial load unchanged)',
              early_voc <= 4000 and not early_ext, (early_voc, early_ext))
        page.wait_for_function('window.MalPopEN.vocabData().items.length === 5000', timeout=30000)
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(300)
        page.wait_for_function('window.MalPopEN.gsIndex().length === 11660', timeout=30000)
        page.keyboard.press('Escape'); page.wait_for_timeout(250)
        boot = page.evaluate('''() => { const M = window.MalPopEN; const idx = M.gsIndex(); const by = {}; idx.forEach(x => by[x.key] = (by[x.key]||0)+1);
          const V = M.vocabData();
          return { gs: idx.length, by, tabs: document.querySelectorAll('#modeTabs .mode-tab').length, cats: V.categories.length,
                   total: V.counts.total, sample: V.counts.sample, pro: V.counts.pro, items: V.items.length,
                   uniqW: new Set(V.items.map(x=>x.w.toLowerCase())).size, extLoaded: M.vocExtLoaded(),
                   tabV: document.querySelector('#tab-vocab').innerText, hero: document.querySelector('#heroSub').innerText,
                   extReq: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext1k') !== -1).length }; }''')
        check('📚 Boot after lazy load: Vocab 5,000 (30 categories · 150 SAMPLE / 4,850 PRO) · global search 11,660 (vocab 5,000) · 13 tabs · ext1k requested once',
              boot['total'] == 5000 and boot['sample'] == 150 and boot['pro'] == 4850 and boot['cats'] == 30 and boot['items'] == 5000 and boot['uniqW'] == 5000
              and boot['gs'] == 11660 and boot['by'].get('vocab') == 5000 and boot['tabs'] == 13 and boot['extLoaded'] and boot['extReq'] == 1,
              {'total': boot['total'], 'gs': boot['gs'], 'cats': boot['cats'], 'extReq': boot['extReq']})
        check('🔍 Global search index breakdown = 11,660 (pron 45 · vocab 5,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 1,000 · regional 400 · textbook 300 · business 200 · humor 300 · literal 200 · connectors 315 · drama 600)',
              boot['by'] == {'pron': 45, 'vocab': 5000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 1000, 'regional': 400, 'textbook': 300, 'business': 200, 'humor': 300, 'literal': 200, 'connectors': 315, 'drama': 600}, boot['by'])
        check('🏷️ Static labels live-updated: tab 「📚 단어 (5,000)」 · hero 「단어 5,000」',
              '5,000' in boot['tabV'] and '단어 5,000' in boot['hero'], (boot['tabV'], boot['hero'][:70]))

        # ── Vocab tab list mode ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(400)
        v1 = page.evaluate('''() => ({ mode: MalPopEN._vocFlash().mode, listVisible: !document.querySelector('#vocList').hidden, flashHidden: document.querySelector('#vocFlashWrap').hidden,
            pills: document.querySelectorAll('#vocPills .pill').length, count: document.querySelector('#vocCount').innerText, hint: document.querySelector('#vocHint').innerText,
            cards: document.querySelectorAll('#vocList .voc-card').length, modeBtns: document.querySelectorAll('#vocModeRow .voc-mode').length })''')
        check('📚 Vocab list (default): 32 pills (All + 30 categories + ⭐ Saved) · count 5,000개 단어 · hint 150 SAMPLE · 4,850 PRO · 12 cards first page · List/Flashcard switch',
              v1['mode'] == 'list' and v1['listVisible'] and v1['flashHidden'] and v1['pills'] == 32 and '5,000' in v1['count'] and '150' in v1['hint'] and '4,850' in v1['hint']
              and v1['cards'] == 12 and v1['modeBtns'] == 2, v1)

        # search box finds a new ext1k word in list mode (Korean meaning)
        page.locator('#vocSearch').fill('zip code'); page.wait_for_timeout(400)
        v2 = page.evaluate('''() => { const c = document.querySelector('#vocList .voc-card'); return { count: document.querySelector('#vocCount').innerText,
            id: c ? c.getAttribute('data-id') : null, w: c ? c.querySelector('.jp-big').innerText : '', mean: c ? c.querySelector('.meaning').innerText : '' }; }''')
        check('🔎 Vocab search 「zip code」 → new ext1k word voc-life-01 first hit · Korean meaning shows 우편번호',
              v2['id'] == 'voc-life-01' and 'zip code' in v2['w'] and '우편번호' in v2['mean'], v2)
        page.locator('#langSwitch .lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(350)
        ja_mean = page.evaluate("() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || ''")
        page.locator('#langSwitch .lang-btn[data-lang="de"]').click(); page.wait_for_timeout(350)
        de_mean = page.evaluate("() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || ''")
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(350)
        check('🌐 ext1k word meaning follows UI language (ja 郵便番号… · de Postleitzahl… — not English fallback)',
              ja_mean.strip() and de_mean.strip() and '郵便番号' in ja_mean and 'Postleitzahl' in de_mean and 'zip code' not in (ja_mean + de_mean).lower(), (ja_mean, de_mean))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(350)

        # ── 🃏 Flashcard mode ──
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(450)
        f0 = page.evaluate('''() => ({ wrap: !document.querySelector('#vocFlashWrap').hidden, listHidden: document.querySelector('#vocList').hidden, mode: MalPopEN._vocFlash().mode,
            count: document.querySelector('#vocFlashCount').innerText, progMax: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'), progNow: document.querySelector('#vocFlashProg').getAttribute('aria-valuenow'),
            fill: document.querySelector('#vocFlashProgFill').style.width, frontWord: document.querySelector('.vcf-front .vcf-word').innerText, frontSay: document.querySelector('.vcf-front .vcf-say').innerText,
            backMean: document.querySelector('.vcf-back .vcf-mean').innerText, backEx: document.querySelector('.vcf-back .vcf-ex-en').innerText,
            hint: document.querySelector('#vocFlashHint').innerText, notranslate: document.querySelector('.vcf-front .vcf-word').classList.contains('notranslate'),
            tools: document.querySelectorAll('.vcf-tools .vcf-tool').length, swipeTags: document.querySelectorAll('.vcf-swipe-tag').length,
            acts: Array.from(document.querySelectorAll('#vocFlashActs button')).map(b => b.getAttribute('data-speak') ? 'speak' : b.getAttribute('data-loop3') ? 'loop3' : b.getAttribute('data-srs-add') ? 'srs' : b.getAttribute('data-voc-star') ? 'star' : 'other') })''')
        check('🃏 Flashcard mode opens: list hidden · «1 / 5000» · progressbar max 5000 now 1 · front hello+heh-LOH (notranslate) · back meaning+example · swipe hint · 3 tools · 2 swipe tags · 5 acts',
              f0['wrap'] and f0['listHidden'] and f0['mode'] == 'flash' and f0['count'] == '1 / 5000' and f0['progMax'] == '5000' and f0['progNow'] == '1' and f0['fill'].startswith('0.02')
              and f0['frontWord'] == 'hello' and f0['frontSay'] == 'heh-LOH' and f0['backMean'] and f0['backEx'] and f0['notranslate']
              and f0['tools'] == 3 and f0['swipeTags'] == 2 and '←' in f0['hint'] and '→' in f0['hint']
              and f0['acts'].count('speak') == 2 and f0['acts'].count('loop3') == 1 and f0['acts'].count('srs') == 1 and f0['acts'].count('star') == 1, f0)

        # 3D flip by tap
        page.locator('#vocFlash').click(); page.wait_for_timeout(650)
        fl1 = page.evaluate('''() => ({ flipped: document.querySelector('#vocFlash').classList.contains('is-flipped'), pressed: document.querySelector('#vocFlash').getAttribute('aria-pressed'),
            inner: getComputedStyle(document.querySelector('.vcf-inner')).transform, backVis: getComputedStyle(document.querySelector('.vcf-back')).backfaceVisibility,
            persp: getComputedStyle(document.querySelector('#vocFlash')).perspective })''')
        check('🃏 3D flip on tap: .is-flipped → .vcf-inner rotateY(180deg) matrix3d · perspective 1200px · backface hidden · aria-pressed true',
              fl1['flipped'] and fl1['pressed'] == 'true' and fl1['inner'].startswith('matrix3d') and fl1['backVis'] == 'hidden' and fl1['persp'] == '1200px', fl1)

        # Space flips, → Got it, ← Still confused → SRS auto
        page.keyboard.press('Space'); page.wait_for_timeout(620)
        fl2 = page.evaluate("document.querySelector('#vocFlash').classList.contains('is-flipped')")
        page.keyboard.press('ArrowRight'); page.wait_for_timeout(450)
        r1 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, toast: document.querySelector('#toast').innerText,
            srs: Object.keys(MalPopEN.srsLoad().items).length, word: document.querySelector('.vcf-front .vcf-word').innerText })''')
        page.keyboard.press('ArrowLeft'); page.wait_for_timeout(450)
        r2 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, toast: document.querySelector('#toast').innerText,
            srs: Object.keys(MalPopEN.srsLoad().items), ls: localStorage.getItem('malpop_en_srs_v1'),
            due: (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })() })''')
        srs_key = r2['srs'][0] if r2['srs'] else ''
        srs_entry = page.evaluate('(id) => MalPopEN.srsLoad().items[id] || null', srs_key) if srs_key else None
        check('⌨️ Keyboard: Space flips back · → 「Got it!」 advances «2 / 5000» (toast, SRS untouched) · ← 「Still confused」 advances «3 / 5000» and auto-adds v:<id> to SRS (due tomorrow, box 0, wrong 1)',
              (not fl2) and r1['count'] == '2 / 5000' and '외웠어' in r1['toast'] and r1['srs'] == 0 and r1['word'].lower() == 'hi'
              and r2['count'] == '3 / 5000' and '복습 노트북' in r2['toast'] and len(r2['srs']) == 1 and srs_key == 'v:voc-greet-02'
              and srs_entry and srs_entry['due'] == r2['due'] and srs_entry['box'] == 0 and srs_entry['wrong'] == 1
              and '"items"' in (r2['ls'] or ''), (r1, r2, srs_entry, srs_key))

        # pointer swipe (touch-like drag) on next card → got it
        box = page.locator('#vocFlash').bounding_box()
        cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        page.mouse.move(cx, cy); page.mouse.down(); page.mouse.move(cx + 40, cy, steps=4); page.mouse.move(cx + 120, cy, steps=6); page.wait_for_timeout(120)
        drag_state = page.evaluate("document.querySelector('#vocFlash').classList.contains('swipe-right')")
        page.mouse.up(); page.wait_for_timeout(500)
        sw = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, srs: Object.keys(MalPopEN.srsLoad().items).length })''')
        check('👆 Pointer drag swipe right: live swipe tag (.swipe-right) → card flies out → «4 / 5000»', drag_state and sw['count'] == '4 / 5000' and sw['srs'] == 1, (drag_state, sw))
        # pointer drag left → SRS auto-add
        box = page.locator('#vocFlash').bounding_box(); cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        page.mouse.move(cx, cy); page.mouse.down(); page.mouse.move(cx - 40, cy, steps=4); page.mouse.move(cx - 120, cy, steps=6); page.wait_for_timeout(120)
        drag_l = page.evaluate("document.querySelector('#vocFlash').classList.contains('swipe-left')")
        page.mouse.up(); page.wait_for_timeout(500)
        sw2 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, srs: Object.keys(MalPopEN.srsLoad().items) })''')
        check('👆 Pointer drag swipe left: live tag (.swipe-left) → next card «5 / 5000» · SRS 2 entries (auto-registered)', drag_l and sw2['count'] == '5 / 5000' and len(sw2['srs']) == 2, (drag_l, sw2))

        # shuffle
        before_shuf = page.evaluate('window.MalPopEN.vocFlashItems().slice(0, 5).map(x => x.id).join(",")')
        page.locator('#vocFlashShuffle').click(); page.wait_for_timeout(350)
        after_shuf = page.evaluate('''() => ({ order: window.MalPopEN.vocFlashItems().slice(0, 5).map(x => x.id).join(","), st: window.MalPopEN._vocFlash(),
            pressed: document.querySelector('#vocFlashShuffle').getAttribute('aria-pressed'), count: document.querySelector('#vocFlashCount').innerText })''')
        check('🔀 Shuffle: order changes (seeded Fisher–Yates over 5,000) · button pressed · resets to «1 / 5000» · keeps all 5,000',
              after_shuf['order'] != before_shuf and after_shuf['st']['shuffle'] and after_shuf['pressed'] == 'true' and after_shuf['count'] == '1 / 5000' and after_shuf['st']['count'] == 5000, after_shuf)

        # category filter
        page.locator('#vocPills .pill[data-voc-cat="life"]').click(); page.wait_for_timeout(400)
        cf = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, max: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'),
            firstCat: window.MalPopEN.vocFlashItems()[0].cat, n: window.MalPopEN.vocFlashItems().length, word: document.querySelector('.vcf-front .vcf-word').innerText })''')
        check('🏷️ Category filter (🏡 미국 생활 밀착) applies to flashcard: «1 / 100» · progressbar max 100 · only life items (first zip code)',
              cf['count'] == '1 / 100' and cf['max'] == '100' and cf['firstCat'] == 'life' and cf['n'] == 100 and cf['word'] == 'zip code', cf)

        # search box inside flashcard mode (all categories)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
        page.locator('#vocSearch').fill('YOLO'); page.wait_for_timeout(450)
        sf = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, word: document.querySelector('.vcf-front .vcf-word').innerText, id: window.MalPopEN.vocFlashItems()[0].id })''')
        check('🔎 Search inside flashcard mode 「YOLO」 → 1 / 1 · voc-trend-17', sf['count'] == '1 / 1' and sf['word'] == 'YOLO' and sf['id'] == 'voc-trend-17', sf)
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(350)

        # auto-play with stubbed TTS (en-US 1.0x → flip → next)
        tts_stub = '''() => {
          window.__tts = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return [{ lang: 'en-US', name: 'en' }, { lang: 'ko-KR', name: 'ko' }]; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 40); };
        }'''
        page.evaluate(tts_stub)
        page.locator('#vocFlashAuto').click(); page.wait_for_timeout(500)
        au1 = page.evaluate('''() => ({ st: window.MalPopEN._vocFlash(), tts: window.__tts.slice(0, 1), flipped: document.querySelector('#vocFlash').classList.contains('is-flipped'),
            pressed: document.querySelector('#vocFlashAuto').getAttribute('aria-pressed'), lbl: document.querySelector('#vocFlashAuto .vcf-tool-lbl').innerText, word: document.querySelector('.vcf-front .vcf-word').innerText })''')
        page.wait_for_timeout(1900)
        au2 = page.evaluate('''() => ({ st: window.MalPopEN._vocFlash(), tts: window.__tts.slice(0, 3), count: document.querySelector('#vocFlashCount').innerText })''')
        page.locator('#vocFlashAuto').click(); page.wait_for_timeout(300)
        au3 = page.evaluate('''() => ({ st: window.MalPopEN._vocFlash(), pressed: document.querySelector('#vocFlashAuto').getAttribute('aria-pressed') })''')
        check('▶ Auto-play: speaks current word en-US @1.0x → flips card to meaning → after 1.5s advances to next card (auto still on) · tap again stops (⏸ label)',
              au1['st']['auto'] and au1['tts'] and au1['tts'][0]['lang'] == 'en-US' and au1['tts'][0]['rate'] == 1 and au1['flipped'] and au1['pressed'] == 'true'
              and au2['st']['auto'] and au2['st']['idx'] >= 1 and au3['st']['auto'] is False and au3['pressed'] == 'false', (au1, au2, au3))

        # Hands-Free link from flashcard (vocab queue = full filtered Vocab deck 5,000)
        page.locator('#vocFlashHf').click(); page.wait_for_timeout(700)
        hf = page.evaluate("() => { const s = window.MalPopEN.handsfreeState(); return { active: s.active, kind: s.kind, total: s.total }; }")
        check('🎧 Flashcard → Hands-Free: opens continuous player on the same Vocab filter (queue = full filtered Vocab deck 5,000)',
              hf['active'] and hf['kind'] == 'vocab' and hf['total'] == 5000, hf)
        page.keyboard.press('Escape'); page.wait_for_timeout(300)

        # back to all + list mode
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(350)
        page.locator('#vocModeList').click(); page.wait_for_timeout(350)
        back = page.evaluate('''() => ({ list: !document.querySelector('#vocList').hidden, wrapHidden: document.querySelector('#vocFlashWrap').hidden,
            mode: MalPopEN._vocFlash().mode, count: document.querySelector('#vocCount').innerText })''')
        check('📋 Back to List mode: list restored · flash hidden · count 5,000개 단어', back['list'] and back['wrapHidden'] and back['mode'] == 'list' and '5,000' in back['count'], back)

        # ── Global search 11,660 ──
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(350)
        page.locator('#gSearchInput').fill('zip code'); page.wait_for_timeout(550)
        gs = page.evaluate('''() => { const it = document.querySelector('.gs-group[data-gs-group="vocab"] .gs-item'); return { meta: document.querySelector('#gsMeta').innerText.trim(),
            voc: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-item').length, firstId: it ? it.getAttribute('data-id') : null,
            mean: it ? it.querySelector('.gs-mean').innerText : '' }; }''')
        page.locator('.gs-group[data-gs-group="vocab"] .gs-go').first.click(); page.wait_for_timeout(700)
        gj = page.evaluate('''() => ({ tab: MalPopEN.state.tab, hidden: document.querySelector('#gSearchModal').hidden })''')
        check('🔍 Search 「zip code」 → Vocab hit voc-life-01 (new ext1k) with meaning → one-tap jump lands on the Vocab tab',
              gs['voc'] >= 1 and gs['firstId'] == 'voc-life-01' and gs['mean'] and gj['tab'] == 'vocab' and gj['hidden'], (gs, gj))
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(250)
        gs_n = page.evaluate('''() => { function hit(q) { const qq = q.toLowerCase().replace(/[^a-z0-9]/g, ''); let n = 0; window.MalPopEN.gsIndex().forEach(x => { if (x.hay.indexOf(qq) !== -1) n++; }); return n; }
          return { total: window.MalPopEN.gsIndex().length, zc: hit('zip code'), hello: hit('hello'), yolo: hit('yolo') }; }''')
        page.keyboard.press('Escape'); page.wait_for_timeout(200)
        check('🔍 Search index 11,660 · new ext1k words searchable 「zip code」 ≥1 · 「yolo」 ≥1 · existing 「hello」 ≥1',
              gs_n['total'] == 11660 and gs_n['zc'] >= 1 and gs_n['yolo'] >= 1 and gs_n['hello'] >= 1, gs_n)

        # ── 10 UI languages: vocab tab label, flashcard hint/tools translated, no undefined ──
        loc_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(220)
            page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(200)
            page.locator('#vocModeFlash').click(); page.wait_for_timeout(250)
            a = page.evaluate('''() => ({ tabV: document.querySelector('#tab-vocab').innerText, hint: document.querySelector('#vocFlashHint').innerText,
                tools: document.querySelector('#vocFlashAuto .vcf-tool-lbl').innerText, hf: document.querySelector('#vocFlashHf .vcf-tool-lbl').innerText,
                modeBtn: document.querySelector('#vocModeFlash').innerText, body: document.body.innerText, mode: MalPopEN._vocFlash().mode })''')
            if not any(s in a['tabV'] for s in ('5,000', '5.000', '5 000')): loc_bad.append(lg + ':vocab-tab')
            if 'undefined' in a['body'] or 'NaN' in a['body']: loc_bad.append(lg + ':undefined')
            if '←' not in a['hint'] or '→' not in a['hint'] or 'vocFlash' in a['hint']: loc_bad.append(lg + ':hint')
            if not a['tools'] or 'vocFlash' in a['tools'] or not a['hf'] or 'vocFlash' in a['hf']: loc_bad.append(lg + ':tool')
            if a['mode'] != 'flash': loc_bad.append(lg + ':mode')
            page.locator('#vocModeList').click(); page.wait_for_timeout(180)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(220)
        check('10 UI languages: Vocab tab label 「5,000」 · flashcard hint/tools/HF translated (no undefined / NaN) · mode switch works in every language', not loc_bad, loc_bad[:6])

        # i18n: flashcard hint text differs by language where expected (not the key name) — ko vs ja vs de samples
        i18n_txt = {}
        for lg in ('ko', 'ja', 'de'):
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(180)
            page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(200)
            page.locator('#vocModeFlash').click(); page.wait_for_timeout(200)
            i18n_txt[lg] = page.evaluate("() => [document.querySelector('#vocFlashShuffle').innerText, document.querySelector('#vocFlashHint').innerText, document.querySelector('#vocFlashAuto .vcf-tool-lbl').innerText]")
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        check('🌐 I18N_V23: flashcard labels localized per UI language (ko · ja · de differ, none left as raw keys)',
              all(t and 'vocFlash' not in ' '.join(t) for t in i18n_txt.values()) and len({tuple(v) for v in i18n_txt.values()}) == 3, i18n_txt)

        # ── overflow: 390×844 every language, both modes ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(200)
            page.locator('#vocModeList').click(); page.wait_for_timeout(150)
            o = overflow(page)
            if o['sw'] > o['iw'] + 1: ov_bad.append((lg, 'vocab', 'list', o))
            page.locator('#vocModeFlash').click(); page.wait_for_timeout(200)
            o = overflow(page)
            if o['sw'] > o['iw'] + 1: ov_bad.append((lg, 'vocab', 'flash', o))
            page.locator('#vocFlash').click(); page.wait_for_timeout(300)
            o = overflow(page)
            if o['sw'] > o['iw'] + 1: ov_bad.append((lg, 'vocab', 'flash-back', o))
            for tab in ('survival', 'connectors'):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(200)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, 'x', o))
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(200)
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(200)
        check('📱 Mobile 390×844: horizontal overflow 0 — Vocab list + flashcard front/back + Survival + Glue Words in all 10 languages', not ov_bad, ov_bad[:3])

        # ── regression shell ──
        reg = page.evaluate('''() => ({ pronTiles: document.querySelectorAll('.pr-tile').length, notranslate: !!document.querySelector('meta[name="google"][content="notranslate"]'),
            pill: document.querySelectorAll('#langSwitch .lang-btn').length, cream: getComputedStyle(document.body).backgroundColor,
            tabs: document.querySelectorAll('#modeTabs .mode-tab').length, tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length,
            klook: document.querySelectorAll('#klookCard a.klook-btn').length, klookHref: (document.querySelector('.klook-btn') || {}).href || '',
            extScriptTag: !!document.querySelector('script[src*="data-vocab-ext1k"]') })''')
        check('v2.2 regression: 45 pron tiles · notranslate meta · 10 language buttons · 13 tabs · cream bg · tel: ×3 · Klook preserved (affiliate href) · ext1k injected at runtime (not script-tagged in HTML)',
              reg['pronTiles'] == 45 and reg['notranslate'] and reg['pill'] == 10 and reg['tabs'] == 13 and reg['cream'] in ('rgb(251, 245, 234)', 'rgb(255, 251, 244)', 'rgb(244, 236, 221)')
              and reg['tel'] == 3 and reg['klook'] == 1 and reg['klookHref'] == KLOOK_URL and reg['extScriptTag'], reg)

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(350)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(350)
        od = overflow(page); desk = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, word: document.querySelector('.vcf-front .vcf-word').innerText,
            maxW: getComputedStyle(document.querySelector('.vcf-scene')).maxWidth })''')
        check('🖥️ Desktop 1280×900: overflow 0 · flashcard visible · deck 1 / 5000 · scene max-width 560px', od['sw'] <= od['iw'] and desk['count'] == '1 / 5000' and desk['maxW'] == '560px', (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))
        sq = page.evaluate('''() => { try { return typeof window.MalPopEN.vocExtLoaded === 'function' && window.MalPopEN.vocExtLoaded() && document.documentElement.scrollWidth <= window.innerWidth; } catch (e) { return false; } }''')
        check('🔒 Final state sanitized: ext1k loaded · no horizontal overflow after tests', sq, '')

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # 📚 Vocab 5,000 list — life category (ext1k)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
                page.locator('#vocModeList').click(); page.wait_for_timeout(250)
                page.locator('#vocPills .pill[data-voc-cat="life"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_voc = os.path.join(LIVE_SHOTS, 'vocab_list.png'); page.screenshot(path=s_voc)
                # 🃏 Flashcard front (life zip code)
                page.locator('#vocModeFlash').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocFlashWrap'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_ff = os.path.join(LIVE_SHOTS, 'flash_front.png'); page.screenshot(path=s_ff)
                # flip → back (meaning · phonetic · example)
                page.locator('#vocFlash').click(); page.wait_for_timeout(650)
                s_fb = os.path.join(LIVE_SHOTS, 'flash_back.png'); page.screenshot(path=s_fb)
                # → next card
                page.keyboard.press('ArrowRight'); page.wait_for_timeout(450)
                s_fn = os.path.join(LIVE_SHOTS, 'flash_next.png'); page.screenshot(path=s_fn)
                # 🔍 search — 11,660 items (zip code)
                page.locator('#gSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('zip code'); page.wait_for_timeout(550)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # desktop 1280×900
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
                page.locator('#vocModeFlash').click(); page.wait_for_timeout(300)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                except Exception:
                    font_s = ImageFont.load_default()
                cells = [('TOP · v2.3 · 13 tabs · Vocab 5,000 · 11,660', s_top), ('📚 Vocab 5,000 · 🏡 미국 생활 밀착 (new)', s_voc),
                         ('🃏 3D Flashcard front · zip code 1/100', s_ff), ('🃏 Flashcard back · meaning · example', s_fb),
                         ('🃏 → Got it! next card · 2 / 100', s_fn), ('🔍 Search 11,660 · zip code → ext1k', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                row1 = tiles[0:3]; row2 = tiles[3:6]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 3 + 8 * 4
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 78
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'en.malpop.com · v2.3 · LIVE · Vocab 5,000 · 3D Flashcard · Search 11,660', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 5,000 (30 categories) · 🃏 3D swipe flashcard · Search 11,660 items', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop English v2.3 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v23_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop English v2.3 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
