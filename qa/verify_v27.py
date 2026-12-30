#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.7 — 📚 Vocab 6,000 → 7,500 (+1,500 · 15 new categories × 100 · data-vocab-ext3a/b/c.js lazy) ·
🧳 Travel Survival 1,235 → 2,000 (+765 · 15 new situations × 51 · data-survival-pack4a/b/c.js lazy) ·
🧩 Core Patterns 3,000 → 3,735 (+735 · data-patterns-ext2.js lazy · 1,245 per level) ·
🔊 smart TTS voice picker (exact-locale first · quality scoring · session-once no-voice toast) · global search 16,000 QA.

Usage: python3 qa/verify_v27.py --target local|live [--url https://en.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, unicodedata, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v27')
DEFAULT_OUT = '/workspace/downloads/malpop-en-16k-live-2026-12-30.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama', 'quiz']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
NEW_VOCAB_CATS = ['money', 'housing', 'legal', 'grocery', 'email', 'mind', 'art', 'eco', 'career', 'party', 'tools', 'parcel', 'hobby', 'culture', 'disaster']
NEW_SURV_CATS = ['beach', 'camp', 'spa', 'cinema', 'post', 'salon', 'laundry', 'sim', 'delivery', 'family', 'pet', 'school', 'neighbor', 'weather', 'stadium']
SURV_CAT_COUNTS = {'airport': 108, 'immigration': 102, 'hotel': 107, 'restaurant': 108, 'taxi': 101, 'cafe': 101, 'shopping': 107,
                   'hospital': 96, 'emergency': 90, 'transit': 40, 'phone': 40, 'bank': 47, 'pharmacy': 47, 'tour': 47, 'car': 47, 'lost': 47,
                   'beach': 51, 'camp': 51, 'spa': 51, 'cinema': 51, 'post': 51, 'salon': 51, 'laundry': 51, 'sim': 51, 'delivery': 51,
                   'family': 51, 'pet': 51, 'school': 51, 'neighbor': 51, 'weather': 51, 'stadium': 51}
GS_EXPECT = {'pron': 150, 'vocab': 7500, 'vibe': 100, 'rizz': 200, 'patterns': 3735, 'survival': 2000, 'regional': 400,
             'textbook': 300, 'business': 200, 'humor': 300, 'literal': 200, 'connectors': 315, 'drama': 600}
SURV4_FILES = ['data-survival-pack4a.js', 'data-survival-pack4b.js', 'data-survival-pack4c.js']
VOC3_FILES = ['data-vocab-ext3a.js', 'data-vocab-ext3b.js', 'data-vocab-ext3c.js']
HOLD_PATTERNS = ['**/data-vocab-ext3a.js', '**/data-vocab-ext3b.js', '**/data-vocab-ext3c.js']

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


def strip_hf(txt):
    return re.sub(r'(?i)hands[\s\-]?free', 'HandsXFree', txt)


def banned_hits(txt):
    return [m.group(0) for m in BANNED.finditer(strip_hf(txt))]


def no_old_numbers(txt):
    """Old v2.5/v2.6 counts must be gone (16,000 is stripped first so its substring 6,000 never false-positives)."""
    t = txt.replace('16,000', '')
    return [x for x in ('13,000', '6,000', '3,000', '1,235', '13000', 'v2.5', 'v2.6', 'MalPop English v2.4') if x in t]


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
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.7', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'MalPop English v2.7' in body and 'og-card.png?v=16000' in body and '16,000-item' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.7 · Vocab (7,500) · Patterns (3,735) · Survival (2,000) · 16,000-item · og-card ?v=16000 · ext3 / pack4 / patterns-ext2 NOT script-tagged · no old numbers',
              isinstance(status, int) and all(x in body for x in ['MalPop English v2.7', 'Vocab (7,500)', 'Patterns (3,735)', 'Survival (2,000)', '16,000-item', 'og-card.png?v=16000', 'id="panel-survival"', 'id="vocPills"'])
              and all(('src="' + f + '"') not in body for f in VOC3_FILES + SURV4_FILES + ['data-patterns-ext2.js'])
              and not no_old_numbers(body), status)

        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.7', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(9000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    voc3_js = [get(f) for f in VOC3_FILES]
    surv4_js = [get(f) for f in SURV4_FILES]
    pat2_js = get('data-patterns-ext2.js')
    manif = get('manifest.json'); pkg = get('package.json'); readme = get('README.md'); sitemap = get('sitemap.xml')

    # ═══════════════ STATIC ═══════════════
    check('index.html v2.7 meta: v2.7 · Vocab (7,500) · Patterns (3,735) · Survival (2,000) · 16,000-item · 55 categories · 31 situations · 3 levels × 1,245 · og-card.png?v=16000 (og + twitter) · no old 13,000 / 6,000 / 3,000 / 1,235 / v2.5 / v2.6',
          'MalPop English v2.7' in idx_src and 'Vocab (7,500)' in idx_src and 'Patterns (3,735)' in idx_src and 'Survival (2,000)' in idx_src and '16,000-item' in idx_src
          and '7,500 essential words (55 categories)' in idx_src and '2,000 Travel Survival phrases (31 situations' in idx_src and '3,735 Core Patterns (3 levels × 1,245)' in idx_src
          and idx_src.count('assets/og-card.png?v=16000') == 2 and idx_src.count('en.malpop.com · v2.7') == 1
          and not no_old_numbers(idx_src)
          and '<title>MalPop English v2.7' in idx_src and 'og:title" content="MalPop English v2.7' in idx_src and 'twitter:title" content="MalPop English v2.7' in idx_src
          and '16,000-item search' in idx_src and '7,500 Words' in idx_src and '3,735 Patterns' in idx_src and '>7,500 words<' in idx_src and '>2,000 phrases<' in idx_src and '>3,735 patterns<' in idx_src, no_old_numbers(idx_src))
    check('index.html lazy guard: data-vocab-ext3a/b/c.js · data-survival-pack4a/b/c.js · data-patterns-ext2.js NOT script-tagged · base data-vocab.js / data-survival.js / data-patterns.js script-tagged · Vocab / Survival / Patterns shells present',
          all(('src="' + f + '"') not in idx_src for f in VOC3_FILES + SURV4_FILES + ['data-patterns-ext2.js'])
          and 'src="data-vocab.js"' in idx_src and 'src="data-survival.js"' in idx_src and 'src="data-patterns.js"' in idx_src
          and 'id="vocPills"' in idx_src and 'id="survPills"' in idx_src and 'id="patPills"' in idx_src
          and 'data-vocab-ext3' not in idx_src and 'data-survival-pack4' not in idx_src and 'data-patterns-ext2' not in idx_src, '')
    check('index.html brand: notranslate meta (google + html translate="no") · Klook affiliate link preserved · tel: ×3 · 10 language buttons · 13 tabs',
          'name="google" content="notranslate"' in idx_src and 'translate="no"' in idx_src and idx_src.count(KLOOK_URL) == 1 and idx_src.count('data-affiliate="klook"') == 1
          and idx_src.count('href="tel:') == 3 and idx_src.count('data-lang="') == 10 and idx_src.count('role="tab"') == 13,
          (idx_src.count(KLOOK_URL), idx_src.count('href="tel:'), idx_src.count('role="tab"')))
    check('app.js v2.7 wiring: I18N_V27 (55 categories · 31 situations · ttsNoVoice ×10 · v2.7) · ensureVocabExt3 · survival() merges SURVIVAL_4 · patternsData() merges PATTERNS_EXT2 · LAZY pat2 / sv4a / sv4b / sv4c · ensureAll(patx, pat2) · ensureAll(sv2, sv3, sv4a, sv4b, sv4c) · dataCounts 7,500 / 2,000 / 3,735 · voiceScore / notifyNoVoice · exports',
          all(x in app_src for x in ['I18N_V27', "var I18N_V27 = ", "'data-vocab-ext3a.js'", "'data-vocab-ext3b.js'", "'data-vocab-ext3c.js'", 'function vocExt3Loaded', 'function ensureVocabExt3',
                                     'window.MALPOP_EN_SURVIVAL_4', 'window.MALPOP_EN_PATTERNS_EXT2', "pat2: { src: 'data-patterns-ext2.js'", "sv4a: { src: 'data-survival-pack4a.js'",
                                     "sv4b: { src: 'data-survival-pack4b.js'", "sv4c: { src: 'data-survival-pack4c.js'",
                                     "ensureAll(['patx', 'pat2']", "ensureAll(['sv2', 'sv3', 'sv4a', 'sv4b', 'sv4c']",
                                     '55개 카테고리', '31가지 실제 상황', 'VOICE_BOOST_RE', 'VOICE_PENALTY_RE', 'function voiceScore', 'function notifyNoVoice', 'ttsNoVoice',
                                     'ensureVocabExt3: ensureVocabExt3,', 'vocExt3Loaded: vocExt3Loaded,', 'voiceFor: voiceFor,', 'dataCounts: dataCounts,',
                                     "ensureVocabExt3();\n    ensurePronExt();", "'sv4a', 'sv4b', 'sv4c', 'dr']"])
          and app_src.count('"ttsNoVoice":') == 10 and 'MalPop English v2.7 — app logic' in app_src, '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี in data-vocab-ext3a/b/c.js + data-survival-pack4a/b/c.js + data-patterns-ext2.js · 0 adult wording · 0 undefined',
          not any(banned_hits(x) for x in voc3_js + surv4_js + [pat2_js]) and not any(ADULT.findall(x) for x in voc3_js + surv4_js + [pat2_js])
          and not any('undefined' in x for x in voc3_js + surv4_js + [pat2_js]),
          ([banned_hits(x)[:2] for x in voc3_js + surv4_js + [pat2_js] if banned_hits(x)][:2]))
    check('README / manifest / package / sitemap: v2.7 · 16,000 · 7,500 · 3,735 · 2,000 · data-vocab-ext3a/b/c.js + data-survival-pack4a/b/c.js + data-patterns-ext2.js listed · qa/verify_v27.py · version 2.7.0 · no old numbers',
          'MalPop English v2.7' in readme and '16,000' in readme and all(f in readme for f in ['data-vocab-ext3a/b/c.js', 'data-survival-pack4a/b/c.js', 'data-patterns-ext2.js']) and 'verify_v27.py' in readme
          and '13,000' not in readme and '13000' not in readme and '3,000 + 1,000' not in readme
          and '"version": "2.7.0"' in pkg and '16,000' in pkg and '13,000' not in pkg
          and '7,500 essential words (55 categories)' in manif and '2,000 Travel Survival phrases (31 situations' in manif and '16,000-item global search' in manif and '3,735 Core Patterns (3 levels × 1,245)' in manif
          and '<lastmod>2026-12-30</lastmod>' in sitemap and '13,000' not in app_src and '13,000' not in manif,
          ('13,000' in readme, '13,000' in pkg, '13,000' in manif))
    check('data-vocab-ext3a/b/c.js headers: v2.7 · +500 words × 3 → 7,500 · V._loaded.ext3a/b/c · counts {total:7500,sample:275,pro:7225} after all 3 · 15 new categories × 100 · 5 SAMPLE per category',
          all(('Vocab Ext 3,000 (+500 words' in x) and ('chunk A' in x or 'chunk B' in x or 'chunk C' in x) and ('V._loaded.ext3' in x) for x in voc3_js)
          and all('V.counts={total:7500,sample:275,pro:7225};V.total=7500;' in x for x in voc3_js)
          and all('V._ext3n=(V._ext3n||0)+1;if(V._ext3n>=3)' in x for x in voc3_js)
          and all(('5 new categories × 100' in x) for x in voc3_js), '')
    check('data-survival-pack4a/b/c.js headers: v2.7 · +255 phrases × 3 → 2,000 · 31 situations · 15 NEW situations × 51 · 5 SAMPLE + 46 PRO per situation · packId survival-2000-ext · lazy (sv4a/b/c)',
          all(('Travel Survival Pack 4 (+255 phrases' in x) and ('survival-2000-ext' in x) and ('31 situations' in x) for x in surv4_js)
          and all(('S._loaded.' + c + '=1') in x for c, x in zip('abc', surv4_js)), '')
    check('data-patterns-ext2.js header: v2.7 · EXTENSION 2 (+735 · beginner 245 · travel 245 · polite 245 → 3,735 total · 1,245 per level) · MALPOP_EN_PATTERNS_EXT2 · all PRO · 1,470 new examples',
          'Core Patterns EXTENSION 2 (+735 = beginner 245 · travel 245 · polite 245' in pat2_js and 'window.MALPOP_EN_PATTERNS_EXT2 = ' in pat2_js
          and '"total": 735' in pat2_js and '"packId": "core-3735-ext2"' in pat2_js and '"tier": "pro"' in pat2_js, len(pat2_js))

    # ═══════════════ BROWSER ═══════════════
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', color_scheme='light')
        page = ctx.new_page()
        console_errors, page_errors, failed_requests = [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))

        # hold the 3 new vocab ext3 chunks so first paint (without ext3) can be verified deterministically
        held = []
        for patt in HOLD_PATTERNS:
            page.route(patt, lambda route: held.append(route))

        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.mode-tab', timeout=30000)
        page.wait_for_timeout(1700)   # pron-ext loads at 900 ms; ext3 chunks are still held
        early = page.evaluate('''() => ({ voc: MalPopEN.vocabData().items.length, ext3: MalPopEN.vocExt3Loaded(), ext2: MalPopEN.vocExt2Loaded(),
            tabs: document.querySelector('#tab-vocab').innerText, tabP: document.querySelector('#tab-patterns').innerText, tabS: document.querySelector('#tab-survival').innerText,
            hero: document.querySelector('#heroSub').innerText, wp: document.querySelector('.wp-txt').innerText,
            req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext3') !== -1).length,
            counts: MalPopEN.dataCounts() })''')
        check('🚀 Lazy load · first paint (ext3a/b/c held): Vocab = 6,000 (ext2k loaded, ext3 not yet) · tab labels STILL 7,500 / 3,735 / 2,000 (count engine) · data-vocab-ext3*.js requested at runtime (not script-tagged) · hero 7,500 / 3,735 / 2,000',
              early['voc'] == 6000 and early['ext3'] is False and early['ext2'] is True and len(held) >= 3
              and '7,500' in early['tabs'] and '3,735' in early['tabP'] and '2,000' in early['tabS']
              and '7,500' in early['hero'] and '3,735' in early['hero'] and '2,000' in early['hero']
              and early['counts']['voc'] == 7500 and early['counts']['pat'] == 3735 and early['counts']['surv'] == 2000, (early['voc'], early['ext3'], early['ext2'], len(held), early['hero'], early['counts']))

        # release the held chunks → 7,500
        for r in held:
            try: r.continue_()
            except Exception: pass
        for patt in HOLD_PATTERNS:
            try: page.unroute(patt)
            except Exception: pass
        page.wait_for_function('window.MalPopEN.vocExt3Loaded() && window.MalPopEN.vocabData().items.length === 7500', timeout=45000)
        page.wait_for_timeout(300)
        boot = page.evaluate('''() => ({ voc: MalPopEN.vocabData().items.length, cats: MalPopEN.vocabData().categories.length, counts: MalPopEN.vocabData().counts,
            ext3: MalPopEN.vocExt3Loaded(), tabV: document.querySelector('#tab-vocab').innerText, tabP: document.querySelector('#tab-patterns').innerText,
            tabS: document.querySelector('#tab-survival').innerText, hero: document.querySelector('#heroSub').innerText, wp: document.querySelector('.wp-txt').innerText,
            req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext3') !== -1).length })''')
        check('📚 Vocab 7,500 after lazy ext3a/b/c: 7,500 items · 55 categories · counts {total 7500, sample 275, pro 7225} · 3 chunk requests · 「단어 (7,500)」 · hero 7,500 / 3,735 / 2,000 · wpText v2.7',
              boot['voc'] == 7500 and boot['cats'] == 55 and boot['counts'] == {'total': 7500, 'sample': 275, 'pro': 7225} and boot['ext3'] and boot['req'] == 3
              and '7,500' in boot['tabV'] and '3,735' in boot['tabP'] and '2,000' in boot['tabS'] and '7,500' in boot['hero'] and 'v2.7' in boot['wp'], boot)

        # ── Vocab tab: 55 categories + new money category ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(1200)
        vp = page.evaluate('''() => ({ cnt: document.querySelector('#vocCount').innerText, pills: document.querySelectorAll('#vocPills .pill').length,
            pillsText: Array.from(document.querySelectorAll('#vocPills .pill')).map(b => b.innerText), sub: document.querySelector('#panel-vocab .panel-head p').innerText,
            h2: document.querySelector('#panel-vocab h2').innerText })''')
        ICONS15 = ['💰', '🏘️', '⚖️', '🛒', '✉️', '🧠', '🎨', '♻️', '🚀', '🎉', '🔧', '📦', '🎯', '🎭', '🚨']
        new_pills = [t for t in vp['pillsText'] if any(t.strip().startswith(ic) for ic in ICONS15) and t.strip().endswith('· 100')]
        check('📚 Vocab tab 7,500: count 「7,500개 단어」 · 57 pills (전체 · 55 categories · 저장됨) · 15 NEW category pills × 100 (💰 돈·은행·결제 … 🚨 재난·응급·구조) · sub 「55개 카테고리」',
              '7,500' in vp['cnt'] and vp['pills'] == 57 and len(new_pills) == 15 and '55개 카테고리' in vp['sub'] and '7,500' in vp['h2'], (vp['cnt'], vp['pills'], len(new_pills), new_pills[:3]))
        page.locator('#vocPills .pill[data-voc-cat="money"]').click(); page.wait_for_timeout(500)
        money = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#vocList .voc-card'));
            const c0 = cards[0]; const first5 = cards.slice(0, 5), rest = cards.slice(5);
            return { n: cards.length, count: document.querySelector('#vocCount').innerText, banner: document.querySelector('#vocBanner').innerText.replace(/\\n/g, ' | '),
                ids: cards.map(c => c.getAttribute('data-id')), locked: cards.map(c => c.classList.contains('is-locked')),
                c0: c0 ? c0.innerText : '', c0say: (c0 && c0.querySelector('.phonetic')) ? c0.querySelector('.phonetic').innerText : '',
                sampleBadge: first5.filter(c => c.querySelector('.sample-badge')).length, first5Locked: first5.filter(c => c.classList.contains('is-locked')).length,
                restLocked: rest.filter(c => c.classList.contains('is-locked')).length, more: document.querySelector('#vocMore').innerText } }''')
        check('💰 New category money: 100 words · banner 💰 돈·은행·결제 · 100 · 5 SAMPLE · page 1 = 12 cards (voc-money-01 … 12) · first 5 SAMPLE unlocked · 6–12 locked 🔒 PRO · more 「더 보기」',
              money['n'] == 12 and '100' in money['count'] and '돈·은행·결제' in money['banner'] and '5 SAMPLE' in money['banner']
              and money['ids'][0] == 'voc-money-01' and money['ids'][11] == 'voc-money-12' and money['sampleBadge'] == 5 and money['first5Locked'] == 0
              and money['restLocked'] == 7 and '더 보기' in money['more'], (money['ids'][:2], money['first5Locked'], money['restLocked']))
        money0 = page.evaluate('''() => { const c = document.querySelector('#vocList .voc-card'); return { badge: !!c.querySelector('.sample-badge'), btns: c.querySelectorAll('[data-speak]').length, tier: c.querySelector('.pro-badge') ? 'pro' : 'sample' }; }''')
        check('💰 First card voc-money-01: bank teller · BANK TEL-er · ko 뜻 은행 창구… · tip Stress TEL. · example 「The bank teller counted my cash twice.」 · SAMPLE badge · 3 TTS buttons on the card',
              'bank teller' in money['c0'] and 'BANK TEL-er' in money['c0'] and '은행' in money['c0']
              and 'Stress TEL.' in money['c0'] and 'The bank teller counted my cash twice.' in money['c0'] and money0['badge'] and money0['btns'] == 3, (money['c0'][:140], money0))

        # Pro lock: clicking a locked card opens the Pro sheet
        page.locator('#vocList .voc-card.is-locked').first.click(); page.wait_for_timeout(350)
        prolk = page.evaluate('''() => ({ pro: MalPopEN.isPro(), open: !document.querySelector('#proModal').hidden })''')
        check('🔒 Pro lock: isPro() false · clicking a locked money PRO card (voc-money-06) opens the Pro sheet', prolk['pro'] is False and prolk['open'], prolk)
        try:
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(250)
        except Exception:
            page.keyboard.press('Escape'); page.wait_for_timeout(200)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)

        # ── 🔊 355 MP3 files: HTTP 200 + click playback (MP3-first still intact; 155 + 200 core-200 2026-12-30) ──
        mp3 = page.evaluate('''async () => {
            const map = MalPopEN.sampleAudioMap; const urls = Array.from(new Set(Object.values(map)));
            const out = await Promise.all(urls.map(async u => { try { const r = await fetch(u, { cache: 'no-store' }); const b = await r.blob(); return [u, r.status, b.size]; } catch (e) { return [u, 'ERR', 0]; } }));
            return { keys: Object.keys(map).length, urls: urls.length, bad: out.filter(x => x[1] !== 200).slice(0, 5), badN: out.filter(x => x[1] !== 200).length };
        }''')
        check('🔊 MP3 355 files: SAMPLE_AUDIO_MAP 355 keys → 355 unique audio/sample/*.mp3 · every file HTTP 200 · 0 bad',
              mp3['keys'] == 355 and mp3['urls'] == 355 and mp3['badN'] == 0, mp3)

        # TTS stub (records utterances; getVoices fakeable)
        tts_stub = '''() => {
          window.__spoken = []; window.__voices = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return window.__voices; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__spoken.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice ? u.voice.name : null }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 20); };
        }'''
        page.evaluate(tts_stub)
        page.locator('#vocPills .pill[data-voc-cat="greet"]').click(); page.wait_for_timeout(450)
        page.evaluate('() => { window.__spoken.length = 0; }')
        page.locator('#vocList .voc-card .speak-big').first.click(); page.wait_for_timeout(450)
        mp3a = page.evaluate('''() => ({ state: MalPopEN.sampleAudioState(), spoken: window.__spoken.length, toast: document.querySelector('#toast').textContent, playing: MalPopEN.sampleAudioState().playing })''')
        page.locator('#vocList .voc-card .voc-ex [data-rate="0.8"]').first.click(); page.wait_for_timeout(450)
        mp3b = page.evaluate('''() => ({ state: MalPopEN.sampleAudioState(), spoken: window.__spoken.length })''')
        check('🔊 MP3-first click playback: 「hello」대화 → voc-greet-01.mp3 1.0x (sampleAudio.playing/last) · 예문 천천히 0.8x → voc-greet-01-ex.mp3 rate 0.8 · no speechSynthesis call (spoken 0) · no toast',
              mp3a['state']['last'] and mp3a['state']['last']['text'] == 'hello' and 'voc-greet-01.mp3' in mp3a['state']['last']['file'] and mp3a['state']['last']['rate'] == 1
              and mp3b['state']['last']['text'] == 'Hello! Nice to meet you.' and 'voc-greet-01-ex.mp3' in mp3b['state']['last']['file'] and mp3b['state']['last']['rate'] == 0.8
              and mp3a['spoken'] == 0 and mp3b['spoken'] == 0 and mp3a['toast'] == '', (mp3a['state']['last'], mp3b['state']['last'], mp3a['spoken'], mp3a['toast']))
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(250)

        # ── smart voice selection (fake getVoices injection) ──
        vsel = page.evaluate('''() => {
          const names = vs => vs.map(v => v.name);
          const F1 = [{lang:'en-US',name:'English US compact',localService:true},{lang:'en-US',name:'Samantha (Enhanced)',localService:true},{lang:'en-GB',name:'Google UK English Female',localService:false}];
          const F2 = [{lang:'en-GB',name:'Google UK English Female',localService:false},{lang:'en-AU',name:'Karen',localService:true}];
          const F3 = [{lang:'en-US',name:'eSpeak English',localService:true},{lang:'en-US',name:'Microsoft Aria Natural',localService:false}];
          const F4 = [{lang:'en-US',name:'English US compact',localService:true},{lang:'en-GB',name:'Daniel (Enhanced)',localService:true}];
          const F5 = [{lang:'en-US',name:'eSpeak',localService:true},{lang:'en-US',name:'Alex',localService:true}];
          const pick = (vs, lang) => { window.__voices = vs; MalPopEN.resetVoiceCache(); const v = MalPopEN.voiceFor(lang); return v ? v.name : null; };
          const r1us = pick(F1, 'en-US'), r1gb = pick(F1, 'en-GB'), r1au = pick(F1, 'en-AU');
          const r2 = pick(F2, 'en-US');
          const r3 = pick(F3, 'en-US');
          const r4 = pick(F4, 'en-US');
          const r5 = pick(F5, 'en-US');
          window.__voices = F1; MalPopEN.resetVoiceCache();
          window.__spoken.length = 0;
          MalPopEN.speak('Totally unmapped sentence about apples.', 1, 'en-US');
          const talkUs = window.__spoken[0] ? window.__spoken[0].voice : null;
          window.__spoken.length = 0;
          MalPopEN.speak('Totally unmapped sentence about oranges.', 1, 'en-GB');
          const talkGb = window.__spoken[0] ? window.__spoken[0].voice : null;
          return { r1us, r1gb, r1au, r2, r3, r4, r5, talkUs, talkGb };
        }''')
        check('🎙️ Smart voice picker (fake getVoices): en-US exact → Samantha (Enhanced) not compact · regional tab en-GB → Google UK English Female · fallback en-US→en-GB Google · Natural beats eSpeak · exact-locale compact beats en-GB Enhanced · Alex beats eSpeak · speak() assigns chosen voice',
              vsel['r1us'] == 'Samantha (Enhanced)' and vsel['r1gb'] == 'Google UK English Female' and vsel['r1au'] == 'Google UK English Female'
              and vsel['r2'] == 'Google UK English Female' and vsel['r3'] == 'Microsoft Aria Natural' and vsel['r4'] == 'English US compact'
              and vsel['r5'] == 'Alex' and vsel['talkUs'] == 'Samantha (Enhanced)' and vsel['talkGb'] == 'Google UK English Female', vsel)

        # ── no-voice toast once per session ──
        nv = page.evaluate('''() => {
          window.__voices = []; MalPopEN.resetVoiceCache();
          const el = document.querySelector('#toast'); el.textContent = '';
          try { sessionStorage.removeItem('malpop_en_tts_novoice_v1'); } catch (e) {}
          MalPopEN.speak('Totally unmapped sentence about pears.', 1, 'en-US');
          const first = el.textContent; const flag = sessionStorage.getItem('malpop_en_tts_novoice_v1');
          el.textContent = '';
          MalPopEN.speak('Totally unmapped sentence about plums.', 1, 'en-US');
          const second = el.textContent;
          return { first, flag, second };
        }''')
        check('🔇 No voice (getVoices → []): first speak shows ttsNoVoice toast 「이 기기에서 쓸 수 있는 음성이 없어요…」 once · sessionStorage flag set · second speak → no second toast',
              nv['first'].startswith('이 기기에서 쓸 수 있는 음성이 없어요') and nv['flag'] == '1' and nv['second'] == '', nv)
        # restore voices for later checks
        page.evaluate('''() => { window.__voices = [{lang:'en-US',name:'Samantha (Enhanced)',localService:true}]; MalPopEN.resetVoiceCache(); }''')

        # ── Survival tab: 31 situations 2,000 ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(1500)
        page.wait_for_function('window.MalPopEN.survival().items.length === 2000', timeout=30000)
        page.wait_for_timeout(200)
        sp = page.evaluate('''() => ({ count: document.querySelector('#survCount').innerText, pills: document.querySelectorAll('#survPills .pill').length,
            pillsText: Array.from(document.querySelectorAll('#survPills .pill')).map(b => b.innerText),
            sub: document.querySelector('#panel-survival .panel-head p').innerText, h2: document.querySelector('#panel-survival h2').innerText,
            svN: MalPopEN.survival().items.length, svCats: MalPopEN.survival().categories.length })''')
        ICONS_S15 = ['🏖️', '⛺', '💆', '🎬', '📮', '💇', '🧺', '📱', '🛵', '👨‍👩‍👧', '🐕', '🎓', '🤝', '🌦️', '🏟️']
        new_surv = [t for t in sp['pillsText'] if any(t.strip().startswith(ic) for ic in ICONS_S15) and t.strip().endswith('· 51')]
        check('🧳 Survival tab 2,000: 2,000 phrases · 31 categories · 33 pills (전체 · 31 · 저장됨) · 15 NEW pills × 51 (🏖️ 해변·해수욕장 … 🏟️ 경기장·스포츠 관람) · sub 「31가지 실제 상황」',
              '2,000' in sp['count'] and sp['pills'] == 33 and sp['svN'] == 2000 and sp['svCats'] == 31 and len(new_surv) == 15 and '31가지 실제 상황' in sp['sub'],
              (sp['count'], sp['pills'], len(new_surv)))
        page.locator('#survPills .pill[data-surv-cat="beach"]').click(); page.wait_for_timeout(500)
        beach = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#survList .card'));
            const first5 = cards.slice(0, 5), rest = cards.slice(5);
            return { n: cards.length, count: document.querySelector('#survCount').innerText, banner: document.querySelector('#survBanner').innerText.replace(/\\n/g, ' | '),
                ids: cards.map(c => c.getAttribute('data-id')), first5Locked: first5.filter(c => c.classList.contains('is-locked')).length,
                restLocked: rest.filter(c => c.classList.contains('is-locked')).length, first: cards[0] ? cards[0].innerText : '' } }''')
        check('🏖️ New situation beach: 51 phrases · banner 🏖️ 해변·해수욕장 · 5 SAMPLE · page 1 = 12 cards (sv-beach-01 … 12) · first 5 SAMPLE unlocked · 6–12 locked 🔒 PRO · first 「Where is the nearest public beach?」',
              beach['n'] == 12 and '51' in beach['count'] and '해변·해수욕장' in beach['banner'] and '5 SAMPLE' in beach['banner']
              and beach['ids'][0] == 'sv-beach-01' and beach['ids'][11] == 'sv-beach-12' and beach['first5Locked'] == 0 and beach['restLocked'] == 7
              and 'Where is the nearest public beach?' in beach['first'], (beach['ids'][:2], beach['first5Locked'], beach['restLocked']))
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(250)

        # ── Patterns tab: 3,735 (1,245 per level) ──
        page.locator('#modeTabs [data-tab="patterns"]').click(); page.wait_for_timeout(1500)
        page.wait_for_function('window.MalPopEN.patternsData().items.length === 3735', timeout=30000)
        page.wait_for_timeout(250)
        pat = page.evaluate('''() => { const P = MalPopEN.patternsData(); const lv = {beginner:0,travel:0,polite:0}; P.items.forEach(x => lv[x.level]++);
            return { n: P.items.length, lv, count: document.querySelector('#patCount').innerText, pills: Array.from(document.querySelectorAll('#patPills .pill')).map(b => b.innerText),
                sub: document.querySelector('#panel-patterns .panel-head p').innerText, h2: document.querySelector('#panel-patterns h2').innerText,
                sample: P.items.filter(x => x.tier === 'sample').length, cards: document.querySelectorAll('#patList .pat-card').length } }''')
        check('🧩 Patterns tab 3,735: 3,735 patterns (beginner 1,245 · travel 1,245 · polite 1,245) · 30 SAMPLE · count 「3,735개 패턴」 · pills show 1,245 ×3 · sub 1,245 / 1,245 / 1,245',
              pat['n'] == 3735 and pat['lv'] == {'beginner': 1245, 'travel': 1245, 'polite': 1245} and pat['sample'] == 30 and '3,735' in pat['count']
              and sum(1 for t in pat['pills'] if '1245' in t or '1,245' in t) == 3 and '1,245' in pat['sub'] and '3,735' in pat['h2'] and pat['cards'] > 0,
              (pat['lv'], pat['count'], pat['pills']))

        # ── 🔍 global search 16,000 ──
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(400)
        page.wait_for_function('window.MalPopEN.gsIndex().length === 16000', timeout=60000)
        idx = page.evaluate('''() => { const idx = window.MalPopEN.gsIndex(); const by = {}; idx.forEach(x => by[x.key] = (by[x.key]||0) + 1); return { n: idx.length, by }; }''')
        check('🔍 Global search index 16,000: pron 150 · vocab 7,500 · vibe 100 · rizz 200 · patterns 3,735 · survival 2,000 · regional 400 · textbook 300 · business 200 · humor 300 · literal 200 · connectors 315 · drama 600',
              idx['n'] == 16000 and idx['by'] == GS_EXPECT, idx['by'])
        page.locator('#gSearchInput').fill('bank teller'); page.wait_for_timeout(450)
        gs1 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="vocab"]'); if (!g) return null;
            const it = Array.from(g.querySelectorAll('.gs-item')).find(x => x.getAttribute('data-id') === 'voc-money-01'); if (!it) return { id: null };
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, py: it.querySelector('.gs-py').innerText, mean: it.querySelector('.gs-mean').innerText }; }''')
        page.locator('#gSearchInput').fill('postmark'); page.wait_for_timeout(450)
        gs2 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="vocab"]'); if (!g) return null;
            const it = Array.from(g.querySelectorAll('.gs-item')).find(x => (x.getAttribute('data-id') || '').indexOf('voc-parcel-') === 0 && x.querySelector('.gs-zh').innerText.trim().toLowerCase() === 'postmark'); if (!it) return { id: null };
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, py: it.querySelector('.gs-py').innerText }; }''')
        page.locator('#gSearchInput').fill('jellyfish sting'); page.wait_for_timeout(450)
        gs3 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="survival"]'); if (!g) return null; const it = g.querySelector('.gs-item');
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, gcount: g.querySelector('.gs-gcount').innerText }; }''')
        page.locator('#gSearchInput').fill('poste restante'); page.wait_for_timeout(450)
        gs4 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="survival"]'); if (!g) return null;
            const it = Array.from(g.querySelectorAll('.gs-item')).find(x => (x.getAttribute('data-id') || '').indexOf('sv-post-') === 0); if (!it) return { id: null };
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText }; }''')
        page.locator('#gSearchInput').fill('은행 창구'); page.wait_for_timeout(450)
        gs5 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="vocab"]'); if (!g) return { meta: document.querySelector('#gsMeta').innerText };
            const ids = Array.from(g.querySelectorAll('.gs-item')).map(x => x.getAttribute('data-id'));
            return { meta: document.querySelector('#gsMeta').innerText, ids: ids.slice(0, 4), gcount: g.querySelector('.gs-gcount').innerText }; }''')
        page.locator('#gSearchInput').fill('trying a new café'); page.wait_for_timeout(450)
        gs6 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="patterns"]'); if (!g) return null; const it = g.querySelector('.gs-item');
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, gcount: g.querySelector('.gs-gcount').innerText }; }''')
        check('🔍 Search new content: 「bank teller」→ voc-money-01 (BANK TEL-er · ko 뜻) · 「postmark」→ voc-parcel-* · 「jellyfish sting」→ sv-beach-20 · 「poste restante」→ sv-post-* · 「은행 창구」→ money vocab (ko meaning search) · 「trying a new café」→ patterns ext2 pt-b-1001',
              gs1 and gs1['id'] == 'voc-money-01' and gs1['py'] == 'BANK TEL-er' and '은행' in gs1['mean']
              and gs2 and gs2['id'] and gs2['id'].startswith('voc-parcel-') and gs2['main'].lower() == 'postmark'
              and gs3 and gs3['id'] == 'sv-beach-20' and 'jellyfish' in gs3['main'].lower()
              and gs4 and gs4['id'] and gs4['id'].startswith('sv-post-')
              and gs5 and any(x.startswith('voc-money-') for x in gs5.get('ids', []))
              and gs6 and gs6['id'] == 'pt-b-1001', (gs1, gs2, gs3, gs4, gs5, gs6))

        # jump from search to the new money word's tab
        page.locator('#gSearchInput').fill('bank teller'); page.wait_for_timeout(450)
        page.locator('.gs-group[data-gs-group="vocab"] .gs-go').first.click(); page.wait_for_timeout(700)
        jump = page.evaluate('''() => ({ tab: MalPopEN.state.tab, hidden: document.querySelector('#gSearchModal').hidden, cat: MalPopEN.state.vocCat, count: document.querySelector('#vocCount').innerText })''')
        check('🔍 One-tap jump from search to Vocab tab (cat all · 7,500 words · modal closed)', jump['tab'] == 'vocab' and jump['hidden'] and jump['cat'] == 'all' and '7,500' in jump['count'], jump)

        # ── data integrity in browser (all 7,500 vocab + 2,000 survival + 3,735 patterns) ──
        integ = page.evaluate(r'''() => {
          const N = s => String(s == null ? '' : s).toLowerCase().replace(/[\s、。,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/g, '');
          const V = MalPopEN.vocabData(), S = MalPopEN.survival(), P = MalPopEN.patternsData();
          const bad = [];
          const NEWV = /^voc-(money|housing|legal|grocery|email|mind|art|eco|career|party|tools|parcel|hobby|culture|disaster)-/;
          const oldV = V.items.filter(x => !NEWV.test(x.id)), newV = V.items.filter(x => NEWV.test(x.id));
          const oldW = new Set(oldV.map(x => N(x.w))), oldEx = new Set(oldV.map(x => N(x.ex)));
          const newW = newV.map(x => N(x.w)), newEx = newV.map(x => N(x.ex));
          const dupW = newW.length - new Set(newW).size, dupEx = newEx.length - new Set(newEx).size;
          const overlapW = newW.filter(k => oldW.has(k)).length, overlapEx = newEx.filter(k => oldEx.has(k)).length;
          const catCount = {}; V.items.forEach(x => catCount[x.cat] = (catCount[x.cat] || 0) + 1);
          const samples = V.items.filter(x => x.tier === 'sample').length, pros = V.items.filter(x => x.tier === 'pro').length;
          const newCatCount = {}; newV.forEach(x => newCatCount[x.cat] = (newCatCount[x.cat] || 0) + 1);
          const newSample = newV.filter(x => x.tier === 'sample').length;
          const reSay = /^[A-Za-z\-' ]+$/;
          const hang = /[\uac00-\ud7af]/, kana = /[\u3040-\u30ff]/, han = /[\u4e00-\u9fff]/, thai = /[\u0e00-\u0e7f]/;
          const LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt'];
          for (const x of newV) {
            for (const k of ['id', 'cat', 'w', 'pos', 'say', 'tip', 'ex', 'tier']) if (!String(x[k] || '').trim()) bad.push(x.id + ':' + k);
            for (const lg of LANGS) if (!String(x['m_' + lg] || '').trim()) bad.push(x.id + ':m_' + lg);
            if (!reSay.test(x.say)) bad.push(x.id + ':say');
            if (x.tip.length > 68) bad.push(x.id + ':tip>68');
            if (x.ex.length > 72) bad.push(x.id + ':ex>72');
            if (x.ex.toLowerCase().indexOf(x.w.toLowerCase()) === -1) bad.push(x.id + ':w-not-in-ex');
            if (!hang.test(x.m_ko)) bad.push(x.id + ':m_ko');
            if (!kana.test(x.m_ja)) bad.push(x.id + ':m_ja');
            if (!han.test(x.m_zh)) bad.push(x.id + ':m_zh');
            if (!thai.test(x.m_th)) bad.push(x.id + ':m_th');
            if (x.m_ko.trim() === x.w.trim() || x.m_ja.trim() === x.w.trim()) bad.push(x.id + ':en-copy');
          }
          const NEWS = /^sv-(beach|camp|spa|cinema|post|salon|laundry|sim|delivery|family|pet|school|neighbor|weather|stadium)-/;
          const oldS = S.items.filter(x => !NEWS.test(x.id)), newS = S.items.filter(x => NEWS.test(x.id));
          const oldSk = new Set(oldS.map(x => N(x.en)));
          const newSk = newS.map(x => N(x.en));
          const dupS = newSk.length - new Set(newSk).size;
          const overlapS = newSk.filter(k => oldSk.has(k)).length;
          const sc = {}; S.items.forEach(x => sc[x.cat] = (sc[x.cat] || 0) + 1);
          const svS = S.items.filter(x => x.tier === 'sample').length;
          const newSPro = newS.filter(x => x.tier === 'pro').length, newSSample = newS.filter(x => x.tier === 'sample').length;
          const sbad = []; newS.forEach(x => { if (!x.en || !x.tip || !x.cat || !x.id) sbad.push(x.id); if (x.tip.length > 72) sbad.push(x.id + ':tip>72'); if (x.en.length > 60) sbad.push(x.id + ':en>60'); });
          const isNewP = id => { const m = /^pt-[btp]-(\d+)$/.exec(id || ''); return !!m && +m[1] >= 1001; };
          const oldP = P.items.filter(x => !isNewP(x.id)), newP = P.items.filter(x => isNewP(x.id));
          const oldF = new Set(oldP.map(x => N(x.formula)));
          const oldH = new Set(); oldP.forEach(x => (x.ex || []).forEach(e => oldH.add(N(e.h))));
          const newF = newP.map(x => N(x.formula)), dupF = newF.length - new Set(newF).size, overlapF = newF.filter(k => oldF.has(k)).length;
          const newHeads = []; newP.forEach(x => (x.ex || []).forEach(e => newHeads.push(N(e.h))));
          const dupH = newHeads.length - new Set(newHeads).size, overlapH = newHeads.filter(k => oldH.has(k)).length;
          const plv = { beginner: 0, travel: 0, polite: 0 }; P.items.forEach(x => plv[x.level]++);
          const nplv = { beginner: 0, travel: 0, polite: 0 }; newP.forEach(x => nplv[x.level]++);
          const pbad = []; newP.forEach(x => { if (!x.formula || !x.slot || !x.nuance || !x.ex || x.ex.length !== 2 || x.ex.some(e => !e.h || !e.n)) pbad.push(x.id); if (x.tier !== 'pro') pbad.push(x.id + ':tier'); });
          const uniq = (arr) => arr.length - new Set(arr).size;
          return { voc: V.items.length, dupW, dupEx, overlapW, overlapEx, idUniq: uniq(V.items.map(x => x.id)), catCount, samples, pros, newItems: newV.length, newCatCount, newSample,
                   badN: bad.length, bad: bad.slice(0, 8),
                   sv: S.items.length, dupS, overlapS, sidUniq: uniq(S.items.map(x => x.id)), sc, svS, newS: newS.length, newSPro, newSSample, sbadN: sbad.length, sbad: sbad.slice(0, 5),
                   pat: P.items.length, lv: plv, nplv, newP: newP.length, dupF, overlapF, dupH, overlapH, newHeadsN: newHeads.length, pbadN: pbad.length, pbad: pbad.slice(0, 5),
                   patSample: P.items.filter(x => x.tier === 'sample').length };
        }''')
        _cc = integ['catCount']; _vals = list(_cc.values())
        OLD200 = ['greet', 'time', 'food', 'travel', 'work', 'tech', 'feel', 'home', 'body', 'verb', 'adj', 'phrasal', 'idioms', 'shopping', 'love', 'daily', 'biz', 'sns', 'beauty', 'medical']
        OLD100 = ['life', 'trip', 'biztalk', 'drama', 'trend', 'itwork', 'news', 'study', 'fitness', 'talk', 'cook', 'weather', 'pets', 'drive', 'music', 'nature', 'sports', 'science', 'garden', 'baby']
        cat_ok = (len(_cc) == 55 and _vals.count(200) == 20 and _vals.count(100) == 35
                  and all(_cc.get(c) == 200 for c in OLD200) and all(_cc.get(c) == 100 for c in OLD100) and all(_cc.get(c) == 100 for c in NEW_VOCAB_CATS))
        check('📚 Vocab data integrity: 7,500 items · ext3 1,500 = 15 cats × 100 (0 dup words / examples inside · 0 overlap vs existing 6,000) · 0 dup ids · 55 categories (20 × 200 + 35 × 100) · 275 SAMPLE / 7,225 PRO · 75 new SAMPLE',
              integ['voc'] == 7500 and integ['dupW'] == 0 and integ['dupEx'] == 0 and integ['overlapW'] == 0 and integ['overlapEx'] == 0 and integ['idUniq'] == 0 and cat_ok
              and integ['samples'] == 275 and integ['pros'] == 7225 and integ['newItems'] == 1500 and len(integ['newCatCount']) == 15
              and all(v == 100 for v in integ['newCatCount'].values()) and integ['newSample'] == 75,
              (integ['dupW'], integ['dupEx'], integ['overlapW'], integ['overlapEx'], integ['samples'], integ['pros'], integ['newItems'], integ['newSample'], integ['idUniq'], cat_ok))
        check('📚 New 1,500 vocab fields: 0 empty (word · pos · say · tip · ex · 10-language meanings) · say Easy Phonetic chars · tip ≤ 68 · ex ≤ 72 · word inside example · ko/ja/zh/th localized · 0 English copy',
              integ['badN'] == 0, integ['bad'])
        check('🧳 Survival data integrity: 2,000 items · pack4 765 = 15 × 51 (0 dup inside · 0 overlap vs existing 1,235) · 0 dup ids · 31 situations with exact counts (16 old + 15 × 51) · 129 SAMPLE · 75 new SAMPLE / 690 new PRO',
              integ['sv'] == 2000 and integ['dupS'] == 0 and integ['overlapS'] == 0 and integ['sidUniq'] == 0 and integ['sc'] == SURV_CAT_COUNTS and integ['svS'] == 129
              and integ['newS'] == 765 and integ['newSPro'] == 690 and integ['newSSample'] == 75, (integ['sv'], integ['dupS'], integ['overlapS'], integ['sc'], integ['svS'], integ['newSPro'], integ['newSSample']))
        check('🧳 New 765 survival phrases: 0 empty · tip ≤ 72 · en ≤ 60', integ['sbadN'] == 0, integ['sbad'])
        check('🧩 Patterns data integrity: 3,735 items (beginner 1,245 · travel 1,245 · polite 1,245) · ext2 735 = 3 × 245 · 0 dup/overlap formulas vs 3,000 · 0 dup/overlap examples (1,470 new) · all ext2 PRO · 30 SAMPLE',
              integ['pat'] == 3735 and integ['lv'] == {'beginner': 1245, 'travel': 1245, 'polite': 1245} and integ['nplv'] == {'beginner': 245, 'travel': 245, 'polite': 245}
              and integ['newP'] == 735 and integ['dupF'] == 0 and integ['overlapF'] == 0 and integ['dupH'] == 0 and integ['overlapH'] == 0
              and integ['newHeadsN'] == 1470 and integ['pbadN'] == 0 and integ['patSample'] == 30,
              (integ['pat'], integ['lv'], integ['nplv'], integ['newP'], integ['dupF'], integ['overlapF'], integ['dupH'], integ['overlapH'], integ['newHeadsN'], integ['pbadN'], integ['patSample'], integ['pbad']))

        # ── 10 UI languages ──
        loc_bad = []; loc_samples = {}
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(250)
            page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(250)
            a = page.evaluate('''() => ({ tv: document.querySelector('#tab-vocab').innerText, tp: document.querySelector('#tab-patterns').innerText, ts: document.querySelector('#tab-survival').innerText,
                vsub: document.querySelector('#panel-vocab .panel-head p').innerText, ssub: document.querySelector('#panel-survival .panel-head p').innerText,
                hero: document.querySelector('#heroSub').innerText, cnt: document.querySelector('#vocCount').innerText })''')
            page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(250)
            b = page.evaluate('''() => ({ cnt: document.querySelector('#survCount').innerText, wp: document.querySelector('.wp-txt').innerText, foot: document.querySelector('.foot-copy').innerText,
                tts: (function(){ try { var I = null; return typeof document.querySelector('#toast').textContent === 'string'; } catch (e) { return false; } })() })''')
            loc_samples[lg] = (a['vsub'][:30], a['ssub'][:30])
            ok = ('7,500' in a['tv'] and '3,735' in a['tp'] and '2,000' in a['ts'] and '55' in a['vsub'] and '31' in a['ssub']
                  and '7,500' in a['hero'] and '3,735' in a['hero'] and '2,000' in a['hero'] and '2,000' in b['cnt']
                  and 'v2.7' in b['wp'] and 'v2.7' in b['foot'] and 'undefined' not in a['vsub'] + a['ssub'] + a['hero'] and '{' not in a['vsub'] + a['ssub'] + a['hero'])
            if not ok:
                loc_bad.append((lg, a['tv'], a['tp'], a['ts'], a['vsub'][:40], a['ssub'][:40]))
        check('🌐 10 UI languages: tab labels Vocab (7,500) · Patterns (3,735) · Survival (2,000) · vocSub says 55 categories · survSub says 31 situations · hero 7,500 / 3,735 / 2,000 · foot v2.7 · no undefined / braces',
              not loc_bad, (loc_bad[:2], loc_samples.get('ja')))
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)

        # ── mobile overflow across 10 languages (Vocab + Survival + Patterns tabs) ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            for tab in ('vocab', 'survival', 'patterns'):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(220)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, o))
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        imgs = page.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src')).map(i => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 }))''')
        broken = [i['src'] for i in imgs if not i['ok']]
        check('📱 Mobile 390×844: horizontal overflow 0 (Vocab 7,500 + Survival 2,000 + Patterns 3,735 in all 10 languages) · broken images 0',
              not ov_bad and not broken, (ov_bad[:2], broken[:3]))

        # ── regression: 13 tabs + other counts intact ──
        reg = page.evaluate('''() => { const c = MalPopEN; return { tabs: document.querySelectorAll('#modeTabs .mode-tab').length,
            labels: Array.from(document.querySelectorAll('#modeTabs .mode-tab')).map(b => b.innerText),
            pron: c.pronData().items.length, vibe: c.vibeData().items.length, rizz: c.rizzData().items.length, pat: c.patternsData().items.length,
            rg: c.regionalData().items.length, tb: c.textbookData().items.length, bz: c.businessData().items.length, hm: c.humorData().items.length,
            lt: c.literalData().items.length, gw: c.connectorsData().items.length, dr: c.dramaData().items.length, voc: c.vocabData().items.length, sv: c.survival().items.length,
            klook: (document.querySelector('.klook-btn') || {}).href || '', tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length } }''')
        check('Regression: 13 tabs · Vocab 7,500 · Patterns 3,735 · Survival 2,000 · Sounds 150 · Vibe 100 · Rizz 200 · US vs UK 400 · Textbook 300 · Business 200 · Humor 300 · Literal 200 · Glue 315 · US Drama 600 · tel ×3 · Klook preserved',
              reg['tabs'] == 13 and reg['pron'] == 150 and reg['vibe'] == 100 and reg['rizz'] == 200 and reg['pat'] == 3735 and reg['rg'] == 400 and reg['tb'] == 300
              and reg['bz'] == 200 and reg['hm'] == 300 and reg['lt'] == 200 and reg['gw'] == 315 and reg['dr'] == 600 and reg['voc'] == 7500 and reg['sv'] == 2000
              and reg['klook'] == KLOOK_URL and reg['tel'] == 3, reg)
        check('Tab labels: 발음 (150) · 단어 (7,500) · 바이브 (100) · 패턴 (3,735) · 생존 (2,000) · US vs UK (400) · 교과서 vs 현실 (300) · 비즈니스 (200) · 유머·속뜻 (300) · 직역→자연 (200) · 연결어 (315) · 미드 (600) · 퀴즈',
              '7,500' in reg['labels'][1] and '3,735' in reg['labels'][3] and '2,000' in reg['labels'][4] and '600' in reg['labels'][11], reg['labels'])

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
        od = overflow(page)
        desk = page.evaluate('''() => ({ cnt: document.querySelector('#vocCount').innerText, cards: document.querySelectorAll('#vocList .voc-card').length,
            cols: getComputedStyle(document.querySelector('#vocList')).gridTemplateColumns.split(' ').length, tabs: document.querySelectorAll('#modeTabs .mode-tab').length })''')
        check('🖥️ Desktop 1280×900: overflow 0 · Vocab 7,500 · 12 cards grid · 13 tabs',
              od['sw'] <= od['iw'] + 1 and '7,500' in desk['cnt'] and desk['cards'] == 12 and desk['tabs'] == 13, (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(300)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # new money category
                page.locator('#vocPills .pill[data-voc-cat="money"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocPills'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_money = os.path.join(LIVE_SHOTS, 'money.png'); page.screenshot(path=s_money)
                # survival beach category (2,000 shown in the count)
                page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(400)
                page.locator('#survPills .pill[data-surv-cat="beach"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#survPills'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_beach = os.path.join(LIVE_SHOTS, 'beach.png'); page.screenshot(path=s_beach)
                # search 16,000 — postmark → voc-parcel-99
                page.locator('#gSearchBtn').click(); page.wait_for_timeout(400)
                page.wait_for_function('window.MalPopEN.gsIndex().length === 16000', timeout=60000)
                page.locator('#gSearchInput').fill('postmark'); page.wait_for_timeout(600)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # desktop
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(250)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                    font_foot = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 15)
                except Exception:
                    font_s = ImageFont.load_default(); font_foot = font_s
                cells = [('TOP · v2.7 · Vocab 7,500 · Survival 2,000', s_top), ('NEW money · 100 words · bank teller (SAMPLE)', s_money),
                         ('NEW beach · 51 phrases · Survival 2,000', s_beach), ('Search 16,000 · postmark', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                row1 = tiles[0:2]; row2 = tiles[2:4]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 2 + 8 * 3
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 78
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'en.malpop.com · v2.7 LIVE · Vocab 7,500 · Patterns 3,735 · Survival 2,000', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        fcap = font_s
                        while fcap.size > 10 and dr.textlength(cap, font=fcap) > cw - 10:
                            try: fcap = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', fcap.size - 1)
                            except Exception: break
                        dr.text((x + 4, y + 6), cap, font=fcap, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 7,500 (55 cats) · Patterns 3,735 · Survival 2,000 (31 situations)', font=font_foot, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop English v2.7 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v27_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop English v2.7 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
